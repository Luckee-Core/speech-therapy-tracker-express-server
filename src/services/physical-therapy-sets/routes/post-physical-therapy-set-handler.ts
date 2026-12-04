import type { Request, Response } from 'express';
import type { CreatePhysicalTherapySetInput } from '../../../model/physical-therapy-set';
import { processCreatePhysicalTherapySet } from '../process-create-physical-therapy-set';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles POST /api/data/physical-therapy-sets.
 */
export const postPhysicalTherapySetHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 POST /api/data/physical-therapy-sets');
  const client = requireDataClient(res);
  if (!client) return;

  const body = req.body as CreatePhysicalTherapySetInput;
  if (!body?.exercise_id?.trim()) {
    sendClientError(res, 'exercise_id is required');
    return;
  }
  if (!body?.log_date?.trim()) {
    sendClientError(res, 'log_date is required');
    return;
  }

  try {
    const created = await processCreatePhysicalTherapySet(client, body);
    console.log('✅ POST /api/data/physical-therapy-sets');
    sendSuccess(res, created);
  } catch (error) {
    sendHandlerError(res, error, 'POST /api/data/physical-therapy-sets');
  }
};
