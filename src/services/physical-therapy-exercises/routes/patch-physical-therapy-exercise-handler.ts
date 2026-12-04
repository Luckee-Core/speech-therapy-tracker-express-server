import type { Request, Response } from 'express';
import type { UpdatePhysicalTherapyExerciseInput } from '../../../model/physical-therapy-exercise';
import { processUpdatePhysicalTherapyExerciseById } from '../process-update-physical-therapy-exercise-by-id';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles PATCH /api/data/physical-therapy-exercises/:id.
 */
export const patchPhysicalTherapyExerciseHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 PATCH /api/data/physical-therapy-exercises/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    const updated = await processUpdatePhysicalTherapyExerciseById(
      client,
      id,
      req.body as UpdatePhysicalTherapyExerciseInput,
    );
    console.log('✅ PATCH /api/data/physical-therapy-exercises/:id');
    sendSuccess(res, updated);
  } catch (error) {
    sendHandlerError(res, error, 'PATCH /api/data/physical-therapy-exercises/:id');
  }
};
