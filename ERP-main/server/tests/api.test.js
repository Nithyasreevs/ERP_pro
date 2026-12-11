import 'dotenv/config';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcrypt';
import { createApp } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';

describe('ARROW ERP Foundation API', () => {
  const app = createApp();
  const suffix = Date.now();
  const createdUserIds = [];

  let branchB1;
  let branchB2;
  let ownerToken;
  let headB1Token;
  let headB1User;
  let staffB2User;
  let lockoutUser;
  let refreshUser;

  const ownerEmail = 'owner@arrow.local';
  const ownerPassword = process.env.SEED_OWNER_PASSWORD || 'ChangeMe@123';
  const testPassword = 'TestUser@123';

  beforeAll(async () => {
    const branches = await prisma.branch.findMany({ orderBy: { code: 'asc' } });
    branchB1 = branches.find((b) => b.code === 'B1');
    branchB2 = branches.find((b) => b.code === 'B2');

    if (!branchB1 || !branchB2) {
      throw new Error('Database must be seeded before running integration tests (npm run db:seed)');
    }

    const passwordHash = await bcrypt.hash(testPassword, 12);

    headB1User = await prisma.user.create({
      data: {
        name: 'Test Head B1',
        email: `test.head.b1.${suffix}@arrow.local`,
        passwordHash,
        role: 'HEAD',
        branchId: branchB1.id,
        isActive: true,
      },
    });
    createdUserIds.push(headB1User.id);

    staffB2User = await prisma.user.create({
      data: {
        name: 'Test Staff B2',
        email: `test.staff.b2.${suffix}@arrow.local`,
        passwordHash,
        role: 'TEACHER',
        branchId: branchB2.id,
        isActive: true,
      },
    });
    createdUserIds.push(staffB2User.id);

    lockoutUser = await prisma.user.create({
      data: {
        name: 'Test Lockout User',
        email: `test.lockout.${suffix}@arrow.local`,
        passwordHash,
        role: 'ADMIN',
        branchId: branchB1.id,
        isActive: true,
      },
    });
    createdUserIds.push(lockoutUser.id);

    refreshUser = await prisma.user.create({
      data: {
        name: 'Test Refresh User',
        email: `test.refresh.${suffix}@arrow.local`,
        passwordHash,
        role: 'ACCOUNTANT',
        branchId: branchB1.id,
        isActive: true,
      },
    });
    createdUserIds.push(refreshUser.id);
  });

  afterAll(async () => {
    if (createdUserIds.length > 0) {
      await prisma.refreshToken.deleteMany({
        where: { userId: { in: createdUserIds } },
      });
      await prisma.passwordResetToken.deleteMany({
        where: { userId: { in: createdUserIds } },
      });
      await prisma.user.deleteMany({
        where: { id: { in: createdUserIds } },
      });
    }
    await prisma.$disconnect();
  });

  it('GET /health returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('logs in owner successfully and returns access token + refresh cookie without secrets', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: ownerEmail,
      password: ownerPassword,
    });

    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeTypeOf('string');
    expect(res.body.user.email).toBe(ownerEmail);
    expect(res.body.user.role).toBe('OWNER');
    expect(res.body.user.passwordHash).toBeUndefined();
    expect(res.body.user.twoFactorSecret).toBeUndefined();

    const cookies = res.headers['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies.some((c) => c.startsWith('refreshToken=') && c.includes('HttpOnly'))).toBe(true);

    ownerToken = res.body.accessToken;
  });

  it('rejects login with invalid password and logs failure', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: ownerEmail,
      password: 'WrongPassword!99',
    });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('INVALID_CREDENTIALS');

    // Reset owner failedLoginCount so owner remains clean
    await prisma.user.update({
      where: { email: ownerEmail },
      data: { failedLoginCount: 0, lockedUntil: null },
    });
  });

  it('locks account after 5 failed password attempts', async () => {
    for (let i = 0; i < 5; i++) {
      const failRes = await request(app).post('/api/auth/login').send({
        email: lockoutUser.email,
        password: 'WrongPassword!1',
      });
      expect(failRes.status).toBe(401);
    }

    // 6th attempt even with correct password must be blocked with 423 Locked
    const lockedRes = await request(app).post('/api/auth/login').send({
      email: lockoutUser.email,
      password: testPassword,
    });
    expect(lockedRes.status).toBe(423);
    expect(lockedRes.body.error.code).toBe('ACCOUNT_LOCKED');
  });

  it('rotates refresh token and revokes all user tokens on reuse detection', async () => {
    // Use a fresh app instance so IP login rate limiter does not interfere across tests
    const isolatedApp = createApp();

    const loginRes = await request(isolatedApp).post('/api/auth/login').send({
      email: refreshUser.email,
      password: testPassword,
    });
    expect(loginRes.status).toBe(200);
    const cookie1 = loginRes.headers['set-cookie'][0].split(';')[0];

    // First refresh succeeds and rotates token
    const refresh1 = await request(isolatedApp)
      .post('/api/auth/refresh')
      .set('Cookie', [cookie1]);
    expect(refresh1.status).toBe(200);
    expect(refresh1.body.accessToken).toBeTypeOf('string');
    const cookie2 = refresh1.headers['set-cookie'][0].split(';')[0];
    expect(cookie2).not.toBe(cookie1);

    // Reusing the already-revoked cookie1 triggers reuse detection
    const reuseRes = await request(isolatedApp)
      .post('/api/auth/refresh')
      .set('Cookie', [cookie1]);
    expect(reuseRes.status).toBe(401);
    expect(reuseRes.body.error.code).toBe('TOKEN_REUSE_DETECTED');

    // cookie2 must now also be revoked because all tokens for this user were invalidated
    const followUpRes = await request(isolatedApp)
      .post('/api/auth/refresh')
      .set('Cookie', [cookie2]);
    expect(followUpRes.status).toBe(401);
  });

  it('allows owner access to /api/settings and /api/audit-logs, denies non-owner with 403', async () => {
    const isolatedApp = createApp();

    const headLogin = await request(isolatedApp).post('/api/auth/login').send({
      email: headB1User.email,
      password: testPassword,
    });
    expect(headLogin.status).toBe(200);
    headB1Token = headLogin.body.accessToken;

    // Non-owner blocked on owner-only endpoints
    const headSettings = await request(isolatedApp)
      .get('/api/settings')
      .set('Authorization', `Bearer ${headB1Token}`);
    expect(headSettings.status).toBe(403);

    const headUpdateSetting = await request(isolatedApp)
      .put('/api/settings/disputeHours')
      .set('Authorization', `Bearer ${headB1Token}`)
      .send({ value: 48 });
    expect(headUpdateSetting.status).toBe(403);

    const headAudit = await request(isolatedApp)
      .get('/api/audit-logs')
      .set('Authorization', `Bearer ${headB1Token}`);
    expect(headAudit.status).toBe(403);

    // Owner allowed
    const ownerSettings = await request(isolatedApp)
      .get('/api/settings')
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(ownerSettings.status).toBe(200);
    const originalDisputeHours = ownerSettings.body.settings.find(
      (s) => s.key === 'disputeHours'
    )?.value;

    const updateRes = await request(isolatedApp)
      .put('/api/settings/disputeHours')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ value: 36 });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.setting.value).toBe(36);

    // Restore original value
    await request(isolatedApp)
      .put('/api/settings/disputeHours')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ value: originalDisputeHours ?? 24 });
  });

  it('forces branchScope for HEAD to their own branch even when querying another branch', async () => {
    // Owner filtering by B2 sees staffB2User and not headB1User
    const ownerFilteredRes = await request(app)
      .get(`/api/users?branch=${branchB2.id}`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(ownerFilteredRes.status).toBe(200);
    const ownerIds = ownerFilteredRes.body.users.map((u) => u.id);
    expect(ownerIds).toContain(staffB2User.id);
    expect(ownerIds).not.toContain(headB1User.id);

    // HEAD from B1 trying to query B2 is forced to B1
    const headAttemptRes = await request(app)
      .get(`/api/users?branch=${branchB2.id}`)
      .set('Authorization', `Bearer ${headB1Token}`);
    expect(headAttemptRes.status).toBe(200);
    const headVisibleIds = headAttemptRes.body.users.map((u) => u.id);
    expect(headVisibleIds).toContain(headB1User.id);
    expect(headVisibleIds).not.toContain(staffB2User.id);

    // HEAD calling /api/branches only receives their own branch
    const headBranchesRes = await request(app)
      .get(`/api/branches?branch=${branchB2.id}`)
      .set('Authorization', `Bearer ${headB1Token}`);
    expect(headBranchesRes.status).toBe(200);
    expect(headBranchesRes.body.branches).toHaveLength(1);
    expect(headBranchesRes.body.branches[0].id).toBe(branchB1.id);
  });

  it('allows owner to create staff with temporary password and forced password change', async () => {
    const isolatedApp = createApp();
    const newStaffEmail = `test.created.${suffix}@arrow.local`;

    const createRes = await request(isolatedApp)
      .post('/api/users')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        name: 'Created Teacher',
        email: newStaffEmail,
        role: 'TEACHER',
        branchId: branchB1.id,
        salaryPaise: 3500000,
      });

    expect(createRes.status).toBe(201);
    expect(createRes.body.temporaryPassword).toBeTypeOf('string');
    expect(createRes.body.user.mustChangePassword).toBe(true);
    expect(createRes.body.user.salaryPaise).toBe('3500000');

    createdUserIds.push(createRes.body.user.id);

    const staffLogin = await request(isolatedApp).post('/api/auth/login').send({
      email: newStaffEmail,
      password: createRes.body.temporaryPassword,
    });
    expect(staffLogin.status).toBe(200);
    expect(staffLogin.body.user.mustChangePassword).toBe(true);
  });
});
