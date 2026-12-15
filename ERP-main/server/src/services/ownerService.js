// Builds Owner dashboard summaries from persisted records.
import { readOwnerSummary } from '../models/ownerModel.js';

export async function getOwnerSummary() {
  const data = await readOwnerSummary();
  const branchSummaries = data.branches.map((branch) => {
    const counts = data.users.filter((item) => item.branchId === branch.id);
    return {
      ...branch,
      staffCount: counts.reduce((total, item) => total + item._count._all, 0),
      roleCounts: Object.fromEntries(counts.map((item) => [item.role, item._count._all])),
    };
  });
  return {
    branches: branchSummaries,
    staffCount: branchSummaries.reduce((total, item) => total + item.staffCount, 0),
    recentAudit: data.recentAudit.map((entry) => ({
      id: entry.id,
      action: entry.action,
      entity: entry.entity,
      createdAt: entry.createdAt,
      user: entry.user,
      branch: entry.branch,
    })),
  };
}
