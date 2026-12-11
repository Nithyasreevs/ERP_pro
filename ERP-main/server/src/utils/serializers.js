export function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    branchId: user.branchId,
    branch: user.branch
      ? {
          id: user.branch.id,
          name: user.branch.name,
          code: user.branch.code,
        }
      : undefined,
    department: user.department,
    designation: user.designation,
    salaryPaise: user.salaryPaise != null ? user.salaryPaise.toString() : '0',
    joinedOn: user.joinedOn,
    isActive: user.isActive,
    mustChangePassword: Boolean(user.mustChangePassword),
    twoFactorEnabled: Boolean(user.twoFactorEnabled),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
