import express from 'express';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { authenticate } from '../middleware/authenticate.js';
import { requireRole } from '../middleware/requireRole.js';
import { branchScope, scopedWhere } from '../middleware/branchScope.js';
import { audit } from '../middleware/audit.js';
import { AppError, asyncHandler } from '../utils/AppError.js';
import { generateTempPassword } from '../utils/crypto.js';
import { sanitizeUser } from '../utils/serializers.js';

const router = express.Router();

const createStaffSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().toLowerCase(),
  phone: z.string().trim().min(7).max(20).optional().nullable(),
  role: z.enum(['HEAD', 'ADMIN', 'ACCOUNTANT', 'TEACHER']),
  branchId: z.string().trim().min(1, 'Branch is required for staff'),
  department: z.string().trim().max(100).optional().nullable(),
  designation: z.string().trim().max(100).optional().nullable(),
  salaryPaise: z.union([z.number().int().nonnegative(), z.string().regex(/^\d+$/)]).default(0),
  joinedOn: z.string().trim().optional().nullable(),
});

router.get(
  '/',
  authenticate,
  requireRole('OWNER', 'HEAD'),
  branchScope,
  asyncHandler(async (req, res) => {
    const users = await prisma.user.findMany({
      where: {
        ...scopedWhere(req),
      },
      include: {
        branch: { select: { id: true, name: true, code: true } },
      },
      orderBy: [{ createdAt: 'desc' }],
    });

    return res.json({
      users: users.map(sanitizeUser),
    });
  })
);

router.post(
  '/',
  authenticate,
  requireRole('OWNER'),
  asyncHandler(async (req, res) => {
    const data = createStaffSchema.parse(req.body);

    const branch = await prisma.branch.findUnique({
      where: { id: data.branchId },
    });
    if (!branch) {
      throw new AppError(400, 'Selected branch does not exist', 'INVALID_BRANCH');
    }

    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) {
      throw new AppError(409, 'A user with this email already exists', 'EMAIL_EXISTS');
    }

    const temporaryPassword = generateTempPassword(12);
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);

    const created = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        passwordHash,
        role: data.role,
        branchId: data.branchId,
        department: data.department || null,
        designation: data.designation || null,
        salaryPaise: BigInt(data.salaryPaise),
        joinedOn: data.joinedOn ? new Date(data.joinedOn) : new Date(),
        isActive: true,
        mustChangePassword: true,
      },
      include: {
        branch: { select: { id: true, name: true, code: true } },
      },
    });

    await audit('USER_CREATE', 'User')(req, {
      entityId: created.id,
      branchId: created.branchId,
      newValue: {
        name: created.name,
        email: created.email,
        role: created.role,
        branchId: created.branchId,
        salaryPaise: created.salaryPaise.toString(),
      },
    });

    return res.status(201).json({
      user: sanitizeUser(created),
      temporaryPassword,
    });
  })
);

export default router;
