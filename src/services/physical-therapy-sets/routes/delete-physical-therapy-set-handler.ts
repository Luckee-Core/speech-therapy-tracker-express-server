import type { Request, Response } from 'express';
import { processDeletePhysicalTherapySetById } from '../process-delete-physical-therapy-set-by-id';
import {
  requireDataClient,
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
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    await processDeletePhysicalTherapySetById(client, id);
    console.log('✅ DELETE /api/data/physical-therapy-sets/:id');
    sendSuccess(res, { id });
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/physical-therapy-sets/:id');
  }
};
