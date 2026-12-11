import { prisma } from '../config/prisma.js';
import { AppError, asyncHandler } from '../utils/AppError.js';

export const branchScope = asyncHandler(async (req, _res, next) => {
  if (!req.user) {
    throw new AppError(401, 'Authentication required', 'UNAUTHORIZED');
  }

  if (req.user.role === 'OWNER') {
    const branchParam = typeof req.query.branch === 'string' ? req.query.branch.trim() : 'all';

    if (!branchParam || branchParam === 'all') {
      const branches = await prisma.branch.findMany({
        select: { id: true },
      });
      req.scope = {
        branchIds: branches.map((b) => b.id),
        selectedBranch: 'all',
      };
      return next();
    }

    const branch = await prisma.branch.findUnique({
      where: { id: branchParam },
      select: { id: true },
    });

    if (!branch) {
      throw new AppError(400, 'Invalid branch filter', 'INVALID_BRANCH');
    }

    req.scope = {
      branchIds: [branch.id],
      selectedBranch: branch.id,
    };
    return next();
  }

  // All non-owner roles are strictly locked to their own branch, ignoring ?branch=
  if (!req.user.branchId) {
    throw new AppError(403, 'User is not assigned to a branch', 'NO_BRANCH_ASSIGNED');
  }

  req.scope = {
    branchIds: [req.user.branchId],
    selectedBranch: req.user.branchId,
  };
  return next();
});

export function scopedWhere(req) {
  if (!req.scope || !Array.isArray(req.scope.branchIds)) {
    throw new AppError(500, 'Branch scope middleware not applied', 'MISSING_SCOPE');
  }
  return {
    branchId: {
      in: req.scope.branchIds,
    },
  };
}
