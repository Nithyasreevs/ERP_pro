// Defines validated owner-only dashboard API routes.
import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { requireRole } from '../middleware/requireRole.js';
import { asyncHandler } from '../utils/AppError.js';
import { ownerSummary } from '../controllers/ownerController.js';

const router = express.Router();
router.use(authenticate, requireRole('OWNER'));
router.get('/summary', asyncHandler(ownerSummary));

export default router;
