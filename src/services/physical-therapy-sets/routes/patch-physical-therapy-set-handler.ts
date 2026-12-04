import type { Request, Response } from 'express';
import type { UpdatePhysicalTherapySetInput } from '../../../model/physical-therapy-set';
import { processUpdatePhysicalTherapySetById } from '../process-update-physical-therapy-set-by-id';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles PATCH /api/data/physical-therapy-sets/:id.
 */
export const patchPhysicalTherapySetHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 PATCH /api/data/physical-therapy-sets/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    const updated = await processUpdatePhysicalTherapySetById(
      client,
      id,
      req.body as UpdatePhysicalTherapySetInput,
    );
    console.log('✅ PATCH /api/data/physical-therapy-sets/:id');
    sendSuccess(res, updated);
  } catch (error) {
    sendHandlerError(res, error, 'PATCH /api/data/physical-therapy-sets/:id');
  }
};
