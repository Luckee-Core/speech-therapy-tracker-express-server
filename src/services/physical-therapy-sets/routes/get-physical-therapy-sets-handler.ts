import type { Request, Response } from 'express';
import { processGetAllPhysicalTherapySets } from '../process-get-all-physical-therapy-sets';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/physical-therapy-sets.
 */
export const getPhysicalTherapySetsHandler = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 GET /api/data/physical-therapy-sets');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllPhysicalTherapySets(client);
    console.log('✅ GET /api/data/physical-therapy-sets');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/physical-therapy-sets');
  }
};
