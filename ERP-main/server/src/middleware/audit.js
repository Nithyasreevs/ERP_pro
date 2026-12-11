import { prisma } from '../config/prisma.js';

function toJsonSafe(value) {
  if (value === undefined || value === null) return value;
  return JSON.parse(
    JSON.stringify(value, (_key, val) => (typeof val === 'bigint' ? val.toString() : val))
  );
}

export async function writeAuditLog({
  userId = null,
  userRole = 'SYSTEM',
  branchId = null,
  action,
  entity,
  entityId = null,
  oldValue = null,
  newValue = null,
  ip = null,
}) {
  return prisma.auditLog.create({
    data: {
      userId,
      userRole,
      branchId,
      action,
      entity,
      entityId: entityId ? String(entityId) : null,
      oldValue: oldValue !== null ? toJsonSafe(oldValue) : undefined,
      newValue: newValue !== null ? toJsonSafe(newValue) : undefined,
      ip: ip ? String(ip).slice(0, 64) : null,
    },
  });
}

export function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || null;
}

/**
 * Helper factory: const log = audit('SETTING_UPDATE', 'Setting'); await log(req, { ... });
 */
export function audit(action, entity) {
  return async (req, details = {}) => {
    const userId = details.userId !== undefined ? details.userId : req?.user?.id || null;
    const userRole =
      details.userRole !== undefined ? details.userRole : req?.user?.role || 'ANONYMOUS';
    const branchId =
      details.branchId !== undefined ? details.branchId : req?.user?.branchId || null;
    const ip = details.ip !== undefined ? details.ip : req ? getClientIp(req) : null;

    return writeAuditLog({
      userId,
      userRole,
      branchId,
      action,
      entity,
      entityId: details.entityId ?? null,
      oldValue: details.oldValue ?? null,
      newValue: details.newValue ?? null,
      ip,
    });
  };
}
