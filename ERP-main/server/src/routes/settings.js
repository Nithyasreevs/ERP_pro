import express from 'express';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { authenticate } from '../middleware/authenticate.js';
import { requireRole } from '../middleware/requireRole.js';
import { audit } from '../middleware/audit.js';
import { AppError, asyncHandler } from '../utils/AppError.js';

const router = express.Router();

const SETTING_VALIDATORS = {
  headApprovalLimitPaise: z.number().int().nonnegative(),
  fineCapPercent: z.number().int().min(0).max(100),
  disputeHours: z.number().int().min(1).max(720),
  pfPercent: z.number().int().min(0).max(100),
  pfCeilingPaise: z.number().int().nonnegative(),
  paidLeavesPerYear: z.number().int().min(0).max(365),
  workingDaysPerMonth: z.number().int().min(1).max(31),
  incrementTiers: z
    .array(
      z.object({
        min: z.number().int().min(0).max(100),
        pct: z.number().int().min(0).max(100),
      })
    )
    .min(1),
  incentive: z.object({
    perAdmissionPaise: z.number().int().nonnegative(),
    bonusPaise: z.number().int().nonnegative(),
  }),
};

router.use(authenticate, requireRole('OWNER'));

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const settings = await prisma.setting.findMany({
      orderBy: { key: 'asc' },
    });
    return res.json({ settings });
  })
);

router.put(
  '/:key',
  asyncHandler(async (req, res) => {
    const { key } = req.params;
    const validator = SETTING_VALIDATORS[key];
    if (!validator) {
      throw new AppError(400, `Unknown setting key: ${key}`, 'INVALID_SETTING_KEY');
    }

    const bodySchema = z.object({ value: validator });
    const { value } = bodySchema.parse(req.body);

    const existing = await prisma.setting.findUnique({ where: { key } });

    const setting = await prisma.setting.upsert({
      where: { key },
      update: {
        value,
        updatedBy: req.user.id,
      },
      create: {
        key,
        value,
        updatedBy: req.user.id,
      },
    });

    await audit('SETTING_UPDATE', 'Setting')(req, {
      entityId: setting.id,
      oldValue: existing ? { key, value: existing.value } : null,
      newValue: { key, value: setting.value },
    });

    return res.json({ setting });
  })
);

export default router;
