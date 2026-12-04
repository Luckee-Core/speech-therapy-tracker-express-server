import type { Request, Response } from 'express';
import { processGetAllFeedFormulas } from '../process-get-all-feed-formulas';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/feed-formulas.
 */
export const getFeedFormulasHandler = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 GET /api/data/feed-formulas');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllFeedFormulas(client);
    console.log('✅ GET /api/data/feed-formulas');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/feed-formulas');
  }
};
