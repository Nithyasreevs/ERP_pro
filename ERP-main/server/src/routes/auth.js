import express from 'express';
import bcrypt from 'bcrypt';
import rateLimit from 'express-rate-limit';
import { authenticator } from 'otplib';
import QRCode from 'qrcode';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { AppError, asyncHandler } from '../utils/AppError.js';
import {
  decryptText,
  encryptText,
  generateRandomToken,
  sha256,
} from '../utils/crypto.js';
import {
  signAccessToken,
  signTemp2FAToken,
  verifyAccessToken,
  verifyTemp2FAToken,
} from '../utils/jwt.js';
import { sanitizeUser } from '../utils/serializers.js';
import { authenticate } from '../middleware/authenticate.js';
import { getClientIp, writeAuditLog } from '../middleware/audit.js';
import { emailService } from '../services/emailService.js';

authenticator.options = { window: 1 };

const REFRESH_COOKIE_NAME = 'refreshToken';
const BCRYPT_COST = 12;
const LOCKOUT_THRESHOLD = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000;
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

function getRefreshCookieOptions() {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/auth',
    maxAge: env.REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000,
  };
}

function clearRefreshCookie(res) {
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/auth',
  });
}

const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1, 'Password is required').max(128),
});

const twoFactorLoginSchema = z.object({
  tempToken: z.string().min(1),
  code: z.string().trim().regex(/^\d{6}$/, '2FA code must be a 6-digit number'),
});

const forgotPasswordSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
});

const passwordRule = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password must not exceed 128 characters');

const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  newPassword: passwordRule,
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: passwordRule,
});

const verify2FASchema = z.object({
  code: z.string().trim().regex(/^\d{6}$/, '2FA code must be a 6-digit number'),
});

const disable2FASchema = z.object({
  password: z.string().min(1, 'Password is required'),
  code: z.string().trim().regex(/^\d{6}$/, '2FA code must be a 6-digit number'),
});

async function issueSession(req, res, user) {
  const rawRefreshToken = generateRandomToken(48);
  const tokenHash = sha256(rawRefreshToken);
  const expiresAt = new Date(Date.now() + env.REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000);

  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash,
      userAgent: req.get('user-agent')?.slice(0, 512) || null,
      ip: getClientIp(req),
      expiresAt,
    },
  });

  res.cookie(REFRESH_COOKIE_NAME, rawRefreshToken, getRefreshCookieOptions());

  const accessToken = signAccessToken(user);
  return {
    accessToken,
    user: sanitizeUser(user),
  };
}

export function createAuthRouter() {
  const router = express.Router();

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many login attempts from this IP. Please try again in 15 minutes.',
      },
    },
  });

  router.post(
    '/login',
    loginLimiter,
    asyncHandler(async (req, res) => {
      const { email, password } = loginSchema.parse(req.body);
      const ip = getClientIp(req);

      const user = await prisma.user.findUnique({
        where: { email },
        include: {
          branch: { select: { id: true, name: true, code: true, isActive: true } },
        },
      });

      if (!user) {
        await writeAuditLog({
          userId: null,
          userRole: 'UNKNOWN',
          branchId: null,
          action: 'LOGIN_FAILURE',
          entity: 'User',
          newValue: { email, reason: 'USER_NOT_FOUND' },
          ip,
        });
        throw new AppError(401, 'Invalid email or password', 'INVALID_CREDENTIALS');
      }

      if (!user.isActive) {
        await writeAuditLog({
          userId: user.id,
          userRole: user.role,
          branchId: user.branchId,
          action: 'LOGIN_FAILURE',
          entity: 'User',
          entityId: user.id,
          newValue: { reason: 'ACCOUNT_INACTIVE' },
          ip,
        });
        throw new AppError(401, 'Account is deactivated', 'ACCOUNT_INACTIVE');
      }

      const now = new Date();
      if (user.lockedUntil && user.lockedUntil > now) {
        await writeAuditLog({
          userId: user.id,
          userRole: user.role,
          branchId: user.branchId,
          action: 'LOGIN_FAILURE',
          entity: 'User',
          entityId: user.id,
          newValue: { reason: 'ACCOUNT_LOCKED', lockedUntil: user.lockedUntil },
          ip,
        });
        throw new AppError(
          423,
          'Account is locked due to multiple failed login attempts. Try again later.',
          'ACCOUNT_LOCKED'
        );
      }

      const passwordValid = await bcrypt.compare(password, user.passwordHash);
      if (!passwordValid) {
        const nextFailCount =
          user.lockedUntil && user.lockedUntil <= now ? 1 : user.failedLoginCount + 1;
        const shouldLock = nextFailCount >= LOCKOUT_THRESHOLD;
        const lockedUntil = shouldLock ? new Date(Date.now() + LOCKOUT_DURATION_MS) : null;

        await prisma.user.update({
          where: { id: user.id },
          data: {
            failedLoginCount: nextFailCount,
            lockedUntil,
          },
        });

        await writeAuditLog({
          userId: user.id,
          userRole: user.role,
          branchId: user.branchId,
          action: 'LOGIN_FAILURE',
          entity: 'User',
          entityId: user.id,
          newValue: { failedLoginCount: nextFailCount, reason: 'INVALID_PASSWORD' },
          ip,
        });

        if (shouldLock) {
          await writeAuditLog({
            userId: user.id,
            userRole: user.role,
            branchId: user.branchId,
            action: 'ACCOUNT_LOCKOUT',
            entity: 'User',
            entityId: user.id,
            newValue: { failedLoginCount: nextFailCount, lockedUntil },
            ip,
          });
        }

        throw new AppError(401, 'Invalid email or password', 'INVALID_CREDENTIALS');
      }

      if (user.failedLoginCount > 0 || user.lockedUntil) {
        await prisma.user.update({
          where: { id: user.id },
          data: { failedLoginCount: 0, lockedUntil: null },
        });
      }

      if (user.twoFactorEnabled) {
        const tempToken = signTemp2FAToken(user);
        return res.json({
          requires2FA: true,
          tempToken,
        });
      }

      const session = await issueSession(req, res, user);

      await writeAuditLog({
        userId: user.id,
        userRole: user.role,
        branchId: user.branchId,
        action: 'LOGIN_SUCCESS',
        entity: 'User',
        entityId: user.id,
        ip,
      });

      return res.json(session);
    })
  );

  router.post(
    '/login/2fa',
    loginLimiter,
    asyncHandler(async (req, res) => {
      const { tempToken, code } = twoFactorLoginSchema.parse(req.body);
      const ip = getClientIp(req);

      let payload;
      try {
        payload = verifyTemp2FAToken(tempToken);
      } catch {
        throw new AppError(401, 'Invalid or expired 2FA session', 'INVALID_2FA_TOKEN');
      }

      const user = await prisma.user.findUnique({
        where: { id: payload.sub },
        include: {
          branch: { select: { id: true, name: true, code: true, isActive: true } },
        },
      });

      if (!user || !user.isActive || !user.twoFactorEnabled || !user.twoFactorSecret) {
        throw new AppError(401, '2FA verification unavailable', 'INVALID_2FA_SESSION');
      }

      const secret = decryptText(user.twoFactorSecret);
      const isValid = authenticator.check(code, secret);

      if (!isValid) {
        await writeAuditLog({
          userId: user.id,
          userRole: user.role,
          branchId: user.branchId,
          action: 'LOGIN_FAILURE',
          entity: 'User',
          entityId: user.id,
          newValue: { reason: 'INVALID_2FA_CODE' },
          ip,
        });
        throw new AppError(401, 'Invalid 2FA verification code', 'INVALID_2FA_CODE');
      }

      const session = await issueSession(req, res, user);

      await writeAuditLog({
        userId: user.id,
        userRole: user.role,
        branchId: user.branchId,
        action: 'LOGIN_SUCCESS',
        entity: 'User',
        entityId: user.id,
        newValue: { twoFactorVerified: true },
        ip,
      });

      return res.json(session);
    })
  );

  router.post(
    '/refresh',
    asyncHandler(async (req, res) => {
      const rawToken = req.cookies?.[REFRESH_COOKIE_NAME];
      if (!rawToken) {
        throw new AppError(401, 'Refresh token missing', 'REFRESH_TOKEN_MISSING');
      }

      const tokenHash = sha256(rawToken);
      const existing = await prisma.refreshToken.findUnique({
        where: { tokenHash },
      });

      if (!existing) {
        clearRefreshCookie(res);
        throw new AppError(401, 'Invalid refresh token', 'INVALID_REFRESH_TOKEN');
      }

      const now = new Date();

      // Reuse detection: if a revoked token is presented again, revoke ALL tokens for that user
      if (existing.revokedAt !== null) {
        await prisma.refreshToken.updateMany({
          where: { userId: existing.userId, revokedAt: null },
          data: { revokedAt: now },
        });
        clearRefreshCookie(res);
        throw new AppError(
          401,
          'Refresh token reuse detected. All sessions revoked.',
          'TOKEN_REUSE_DETECTED'
        );
      }

      if (existing.expiresAt <= now) {
        await prisma.refreshToken.update({
          where: { id: existing.id },
          data: { revokedAt: now },
        });
        clearRefreshCookie(res);
        throw new AppError(401, 'Refresh token expired', 'REFRESH_TOKEN_EXPIRED');
      }

      const user = await prisma.user.findUnique({
        where: { id: existing.userId },
        include: {
          branch: { select: { id: true, name: true, code: true, isActive: true } },
        },
      });

      if (!user || !user.isActive) {
        await prisma.refreshToken.updateMany({
          where: { userId: existing.userId, revokedAt: null },
          data: { revokedAt: now },
        });
        clearRefreshCookie(res);
        throw new AppError(401, 'Account is inactive or not found', 'ACCOUNT_INACTIVE');
      }

      const newRawToken = generateRandomToken(48);
      const newTokenHash = sha256(newRawToken);
      const newExpiresAt = new Date(Date.now() + env.REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000);

      await prisma.$transaction([
        prisma.refreshToken.update({
          where: { id: existing.id },
          data: { revokedAt: now },
        }),
        prisma.refreshToken.create({
          data: {
            userId: user.id,
            tokenHash: newTokenHash,
            userAgent: req.get('user-agent')?.slice(0, 512) || null,
            ip: getClientIp(req),
            expiresAt: newExpiresAt,
          },
        }),
      ]);

      res.cookie(REFRESH_COOKIE_NAME, newRawToken, getRefreshCookieOptions());

      const accessToken = signAccessToken(user);
      return res.json({
        accessToken,
        user: sanitizeUser(user),
      });
    })
  );

  router.post(
    '/logout',
    asyncHandler(async (req, res) => {
      const rawToken = req.cookies?.[REFRESH_COOKIE_NAME];
      const ip = getClientIp(req);
      let userInfo = null;

      if (rawToken) {
        const tokenHash = sha256(rawToken);
        const existing = await prisma.refreshToken.findUnique({
          where: { tokenHash },
          include: { user: { select: { id: true, role: true, branchId: true } } },
        });
        if (existing) {
          userInfo = existing.user;
          if (!existing.revokedAt) {
            await prisma.refreshToken.update({
              where: { id: existing.id },
              data: { revokedAt: new Date() },
            });
          }
        }
      }

      if (!userInfo && req.headers.authorization?.startsWith('Bearer ')) {
        try {
          const payload = verifyAccessToken(req.headers.authorization.slice(7).trim());
          userInfo = { id: payload.sub, role: payload.role, branchId: payload.branchId };
        } catch {
          // Ignore expired/invalid bearer during logout
        }
      }

      clearRefreshCookie(res);

      if (userInfo) {
        await writeAuditLog({
          userId: userInfo.id,
          userRole: userInfo.role,
          branchId: userInfo.branchId,
          action: 'LOGOUT',
          entity: 'User',
          entityId: userInfo.id,
          ip,
        });
      }

      return res.json({ message: 'Logged out successfully' });
    })
  );

  router.get(
    '/me',
    authenticate,
    asyncHandler(async (req, res) => {
      return res.json({ user: sanitizeUser(req.user) });
    })
  );

  router.post(
    '/forgot-password',
    asyncHandler(async (req, res) => {
      const { email } = forgotPasswordSchema.parse(req.body);

      const user = await prisma.user.findUnique({
        where: { email },
        select: { id: true, name: true, email: true, isActive: true },
      });

      if (user && user.isActive) {
        const rawToken = generateRandomToken(32);
        const tokenHash = sha256(rawToken);
        const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);

        await prisma.passwordResetToken.create({
          data: {
            userId: user.id,
            tokenHash,
            expiresAt,
          },
        });

        const resetUrl = `${env.CLIENT_URL}/reset-password?token=${rawToken}`;
        await emailService.sendPasswordResetEmail({
          to: user.email,
          name: user.name,
          resetUrl,
        });
      }

      return res.json({
        message: 'If an account with that email exists, a password reset link has been sent.',
      });
    })
  );

  router.post(
    '/reset-password',
    asyncHandler(async (req, res) => {
      const { token, newPassword } = resetPasswordSchema.parse(req.body);
      const tokenHash = sha256(token);
      const now = new Date();

      const resetRecord = await prisma.passwordResetToken.findUnique({
        where: { tokenHash },
        include: { user: true },
      });

      if (!resetRecord || resetRecord.usedAt !== null || resetRecord.expiresAt <= now) {
        throw new AppError(400, 'Invalid or expired password reset token', 'INVALID_RESET_TOKEN');
      }

      const passwordHash = await bcrypt.hash(newPassword, BCRYPT_COST);

      await prisma.$transaction([
        prisma.user.update({
          where: { id: resetRecord.userId },
          data: {
            passwordHash,
            mustChangePassword: false,
            failedLoginCount: 0,
            lockedUntil: null,
          },
        }),
        prisma.passwordResetToken.update({
          where: { id: resetRecord.id },
          data: { usedAt: now },
        }),
        prisma.refreshToken.updateMany({
          where: { userId: resetRecord.userId, revokedAt: null },
          data: { revokedAt: now },
        }),
      ]);

      await writeAuditLog({
        userId: resetRecord.user.id,
        userRole: resetRecord.user.role,
        branchId: resetRecord.user.branchId,
        action: 'PASSWORD_RESET',
        entity: 'User',
        entityId: resetRecord.user.id,
        ip: getClientIp(req),
      });

      return res.json({ message: 'Password has been reset successfully' });
    })
  );

  router.post(
    '/change-password',
    authenticate,
    asyncHandler(async (req, res) => {
      const { currentPassword, newPassword } = changePasswordSchema.parse(req.body);
      const ip = getClientIp(req);

      const valid = await bcrypt.compare(currentPassword, req.user.passwordHash);
      if (!valid) {
        throw new AppError(400, 'Current password is incorrect', 'INVALID_CURRENT_PASSWORD');
      }

      if (currentPassword === newPassword) {
        throw new AppError(
          400,
          'New password must be different from the current password',
          'SAME_PASSWORD'
        );
      }

      const passwordHash = await bcrypt.hash(newPassword, BCRYPT_COST);
      const now = new Date();

      const currentRefreshRaw = req.cookies?.[REFRESH_COOKIE_NAME];
      const currentRefreshHash = currentRefreshRaw ? sha256(currentRefreshRaw) : null;

      await prisma.$transaction([
        prisma.user.update({
          where: { id: req.user.id },
          data: {
            passwordHash,
            mustChangePassword: false,
          },
        }),
        prisma.refreshToken.updateMany({
          where: {
            userId: req.user.id,
            revokedAt: null,
            ...(currentRefreshHash ? { NOT: { tokenHash: currentRefreshHash } } : {}),
          },
          data: { revokedAt: now },
        }),
      ]);

      await writeAuditLog({
        userId: req.user.id,
        userRole: req.user.role,
        branchId: req.user.branchId,
        action: 'PASSWORD_CHANGE',
        entity: 'User',
        entityId: req.user.id,
        ip,
      });

      return res.json({ message: 'Password changed successfully' });
    })
  );

  router.post(
    '/2fa/setup',
    authenticate,
    asyncHandler(async (req, res) => {
      if (req.user.twoFactorEnabled) {
        throw new AppError(400, '2FA is already enabled on this account', '2FA_ALREADY_ENABLED');
      }

      const secret = authenticator.generateSecret();
      const encryptedSecret = encryptText(secret);
      const otpauthUrl = authenticator.keyuri(req.user.email, 'ARROW Institute ERP', secret);
      const qrCodeDataUrl = await QRCode.toDataURL(otpauthUrl);

      await prisma.user.update({
        where: { id: req.user.id },
        data: {
          twoFactorSecret: encryptedSecret,
          twoFactorEnabled: false,
        },
      });

      return res.json({
        otpauthUrl,
        qrCodeDataUrl,
        secret,
      });
    })
  );

  router.post(
    '/2fa/verify',
    authenticate,
    asyncHandler(async (req, res) => {
      const { code } = verify2FASchema.parse(req.body);
      const ip = getClientIp(req);

      if (req.user.twoFactorEnabled) {
        throw new AppError(400, '2FA is already enabled', '2FA_ALREADY_ENABLED');
      }

      if (!req.user.twoFactorSecret) {
        throw new AppError(400, 'Run 2FA setup before verifying', '2FA_NOT_INITIALIZED');
      }

      const secret = decryptText(req.user.twoFactorSecret);
      const isValid = authenticator.check(code, secret);

      if (!isValid) {
        throw new AppError(400, 'Invalid 2FA verification code', 'INVALID_2FA_CODE');
      }

      await prisma.user.update({
        where: { id: req.user.id },
        data: { twoFactorEnabled: true },
      });

      await writeAuditLog({
        userId: req.user.id,
        userRole: req.user.role,
        branchId: req.user.branchId,
        action: '2FA_ENABLED',
        entity: 'User',
        entityId: req.user.id,
        ip,
      });

      return res.json({
        message: 'Two-factor authentication enabled successfully',
        twoFactorEnabled: true,
      });
    })
  );

  router.post(
    '/2fa/disable',
    authenticate,
    asyncHandler(async (req, res) => {
      const { password, code } = disable2FASchema.parse(req.body);
      const ip = getClientIp(req);

      if (!req.user.twoFactorEnabled || !req.user.twoFactorSecret) {
        throw new AppError(400, '2FA is not enabled on this account', '2FA_NOT_ENABLED');
      }

      const passwordValid = await bcrypt.compare(password, req.user.passwordHash);
      if (!passwordValid) {
        throw new AppError(401, 'Invalid password', 'INVALID_PASSWORD');
      }

      const secret = decryptText(req.user.twoFactorSecret);
      const isCodeValid = authenticator.check(code, secret);
      if (!isCodeValid) {
        throw new AppError(400, 'Invalid 2FA verification code', 'INVALID_2FA_CODE');
      }

      await prisma.user.update({
        where: { id: req.user.id },
        data: {
          twoFactorEnabled: false,
          twoFactorSecret: null,
        },
      });

      await writeAuditLog({
        userId: req.user.id,
        userRole: req.user.role,
        branchId: req.user.branchId,
        action: '2FA_DISABLED',
        entity: 'User',
        entityId: req.user.id,
        ip,
      });

      return res.json({
        message: 'Two-factor authentication disabled successfully',
        twoFactorEnabled: false,
      });
    })
  );

  return router;
}
