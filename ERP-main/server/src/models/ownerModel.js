// Reads Owner summary data directly from the existing MySQL ERP schema.
import { pool } from '../config/database.js';

export async function readOwnerSummary() {
  const [[branches], [users], [recentAudit]] = await Promise.all([
    pool.query(
      `SELECT id, name, code
       FROM branches
       WHERE is_active = 1 AND deleted_at IS NULL
       ORDER BY code ASC`
    ),
    pool.query(
      `SELECT u.branch_id AS branchId, r.code AS role, COUNT(*) AS staffCount
       FROM users u
       JOIN roles r ON r.id = u.role_id
       WHERE u.is_active = 1 AND u.deleted_at IS NULL AND u.branch_id IS NOT NULL
       GROUP BY u.branch_id, r.code`
    ),
    pool.query(
      `SELECT a.id, a.action, a.entity_type AS entity, a.created_at AS createdAt,
              CASE WHEN u.id IS NULL THEN NULL
                   ELSE JSON_OBJECT('id', u.id, 'name', COALESCE(s.name, u.username))
              END AS user,
              CASE WHEN b.id IS NULL THEN NULL
                   ELSE JSON_OBJECT('id', b.id, 'name', b.name)
              END AS branch
       FROM audit_logs a
       LEFT JOIN users u ON u.id = a.user_id
       LEFT JOIN staff s ON s.user_id = u.id
       LEFT JOIN branches b ON b.id = a.branch_id
       ORDER BY a.created_at DESC, a.id DESC
       LIMIT 10`
    ),
  ]);

  return {
    branches,
    users: users.map((row) => ({
      branchId: row.branchId,
      role: row.role,
      _count: { _all: Number(row.staffCount) },
    })),
    recentAudit: recentAudit.map((row) => ({
      ...row,
      user: typeof row.user === 'string' ? JSON.parse(row.user) : row.user,
      branch: typeof row.branch === 'string' ? JSON.parse(row.branch) : row.branch,
    })),
  };
}
