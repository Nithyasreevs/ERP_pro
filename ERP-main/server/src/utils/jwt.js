import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      branchId: user.branchId,
    },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.ACCESS_TTL }
  );
}

export function verifyAccessToken(token) {
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
  if (payload.purpose) {
    throw new Error('Invalid token purpose');
  }
  return payload;
}

export function signTemp2FAToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      purpose: '2fa',
    },
    env.JWT_ACCESS_SECRET,
    { expiresIn: '5m' }
  );
}

export function verifyTemp2FAToken(token) {
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
  if (payload.purpose !== '2fa') {
    throw new Error('Invalid 2FA token');
  }
  return payload;
}
