import type { Request, Response } from 'express';
import { processGetAllPhysicalTherapyExercises } from '../process-get-all-physical-therapy-exercises';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/physical-therapy-exercises.
 */
export const getPhysicalTherapyExercisesHandler = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 GET /api/data/physical-therapy-exercises');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllPhysicalTherapyExercises(client);
    console.log('✅ GET /api/data/physical-therapy-exercises');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/physical-therapy-exercises');
  }
};
