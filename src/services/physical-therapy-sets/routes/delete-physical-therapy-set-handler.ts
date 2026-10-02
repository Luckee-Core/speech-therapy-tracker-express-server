import type { Request, Response } from 'express';
import { processDeletePhysicalTherapySetById } from '../process-delete-physical-therapy-set-by-id';
import {
  requirePgPool,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/physical-therapy-sets/:id.
 */
export const deletePhysicalTherapySetHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 DELETE /api/data/physical-therapy-sets/:id');
  const pool = requirePgPool(res);
  if (!pool) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    await processDeletePhysicalTherapySetById(pool, id);
    console.log('✅ DELETE /api/data/physical-therapy-sets/:id');
    sendSuccess(res, { id });
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/physical-therapy-sets/:id');
  }
};
