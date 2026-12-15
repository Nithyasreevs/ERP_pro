// Handles HTTP responses for owner-only dashboard summary requests.
import { getOwnerSummary } from '../services/ownerService.js';

export async function ownerSummary(_req, res) {
  return res.json({ summary: await getOwnerSummary() });
}
