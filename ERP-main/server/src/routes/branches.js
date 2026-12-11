import express from 'express';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { authenticate } from '../middleware/authenticate.js';
import { requireRole } from '../middleware/requireRole.js';
import { branchScope } from '../middleware/branchScope.js';
import { audit } from '../middleware/audit.js';
import { AppError, asyncHandler } from '../utils/AppError.js';

const router = express.Router();

const updateBranchSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  latitude: z.number().min(-90).max(90).nullable().optional(),
  longitude: z.number().min(-180).max(180).nullable().optional(),
  isActive: z.boolean().optional(),
});

router.get(
  '/',
  authenticate,
  branchScope,
  asyncHandler(async (req, res) => {
    // Owner receives full branch list (for branch selector & settings); non-owners only receive their own branch.
    const where =
      req.user.role === 'OWNER'
        ? {}
        : {
            id: { in: req.scope.branchIds },
          };

    const branches = await prisma.branch.findMany({
      where,
      orderBy: { code: 'asc' },
    });

    return res.json({ branches });
  })
);

router.put(
  '/:id',
  authenticate,
  requireRole('OWNER'),
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const data = updateBranchSchema.parse(req.body);

    const existing = await prisma.branch.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError(404, 'Branch not found', 'NOT_FOUND');
    }

    const updated = await prisma.branch.update({
      where: { id },
      data,
    });

    await audit('BRANCH_UPDATE', 'Branch')(req, {
      entityId: id,
      branchId: id,
      oldValue: {
        name: existing.name,
        latitude: existing.latitude,
        longitude: existing.longitude,
        isActive: existing.isActive,
      },
      newValue: {
        name: updated.name,
        latitude: updated.latitude,
        longitude: updated.longitude,
        isActive: updated.isActive,
      },
    });

    return res.json({ branch: updated });
  })
);

export default router;
