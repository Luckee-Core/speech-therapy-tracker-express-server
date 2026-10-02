import type { Request, Response } from 'express';
import { processGetAllPhysicalTherapySets } from '../process-get-all-physical-therapy-sets';
import { requirePgPool, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/physical-therapy-sets.
 */
export const getPhysicalTherapySetsHandler = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 GET /api/data/physical-therapy-sets');
  const pool = requirePgPool(res);
  if (!pool) return;

  try {
    const rows = await processGetAllPhysicalTherapySets(pool);
    console.log('✅ GET /api/data/physical-therapy-sets');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/physical-therapy-sets');
  }
};
