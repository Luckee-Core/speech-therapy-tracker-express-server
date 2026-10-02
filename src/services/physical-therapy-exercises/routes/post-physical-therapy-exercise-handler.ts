import type { Request, Response } from 'express';
import type { CreatePhysicalTherapyExerciseInput } from '../../../model/physical-therapy-exercise';
import { processCreatePhysicalTherapyExercise } from '../process-create-physical-therapy-exercise';
import {
  requirePgPool,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles POST /api/data/physical-therapy-exercises.
 */
export const postPhysicalTherapyExerciseHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 POST /api/data/physical-therapy-exercises');
  const pool = requirePgPool(res);
  if (!pool) return;

  const body = req.body as CreatePhysicalTherapyExerciseInput;
  if (!body?.name?.trim()) {
    sendClientError(res, 'name is required');
    return;
  }

  try {
    const created = await processCreatePhysicalTherapyExercise(pool, body);
    console.log('✅ POST /api/data/physical-therapy-exercises');
    sendSuccess(res, created);
  } catch (error) {
    sendHandlerError(res, error, 'POST /api/data/physical-therapy-exercises');
  }
};
