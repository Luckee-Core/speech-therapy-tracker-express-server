import type { Request, Response } from 'express';
import { processGetAllTherapyExerciseImportAiExchanges } from '../process-get-all-therapy-exercise-import-ai-exchanges';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/therapy-exercise-import-ai-exchanges.
 */
export const getTherapyExerciseImportAiExchangesHandler = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 GET /api/data/therapy-exercise-import-ai-exchanges');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllTherapyExerciseImportAiExchanges(client);
    console.log('✅ GET /api/data/therapy-exercise-import-ai-exchanges');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/therapy-exercise-import-ai-exchanges');
  }
};
