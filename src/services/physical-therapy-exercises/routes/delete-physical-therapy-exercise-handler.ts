import type { Request, Response } from 'express';
import { processDeletePhysicalTherapyExerciseById } from '../process-delete-physical-therapy-exercise-by-id';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/physical-therapy-exercises/:id.
 */
export const deletePhysicalTherapyExerciseHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 DELETE /api/data/physical-therapy-exercises/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    await processDeletePhysicalTherapyExerciseById(client, id);
    console.log('✅ DELETE /api/data/physical-therapy-exercises/:id');
    sendSuccess(res, { id });
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/physical-therapy-exercises/:id');
  }
};
