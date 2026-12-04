import type { Request, Response } from 'express';
import { processGetAllFeedLogs } from '../process-get-all-feed-logs';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/feed-logs.
 */
export const getFeedLogsHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/feed-logs');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllFeedLogs(client);
    console.log('✅ GET /api/data/feed-logs');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/feed-logs');
  }
};
