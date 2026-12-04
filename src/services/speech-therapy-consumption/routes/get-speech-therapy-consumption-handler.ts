import type { Request, Response } from 'express';
import { processGetAllSpeechTherapyConsumption } from '../process-get-all-speech-therapy-consumption';
import {
  requireDataClient,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles GET /api/data/speech-therapy-consumption.
 */
export const getSpeechTherapyConsumptionHandler = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 GET /api/data/speech-therapy-consumption');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllSpeechTherapyConsumption(client);
    console.log('✅ GET /api/data/speech-therapy-consumption');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/speech-therapy-consumption');
  }
};
