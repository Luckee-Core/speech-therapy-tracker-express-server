import type { Request, Response } from 'express';
import { processDeleteTherapyExerciseById } from '../process-delete-therapy-exercise-by-id';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/therapy-exercises/:id.
 */
export const deleteTherapyExerciseHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 DELETE /api/data/therapy-exercises/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    await processDeleteTherapyExerciseById(client, id);
    console.log('✅ DELETE /api/data/therapy-exercises/:id');
    sendSuccess(res, { id });
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/therapy-exercises/:id');
  }
};
