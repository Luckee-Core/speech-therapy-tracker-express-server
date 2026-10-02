import { Router } from 'express';
import { deletePhysicalTherapySetHandler } from './routes/delete-physical-therapy-set-handler';
import { getPhysicalTherapySetsHandler } from './routes/get-physical-therapy-sets-handler';
import { patchPhysicalTherapySetHandler } from './routes/patch-physical-therapy-set-handler';
import { postPhysicalTherapySetHandler } from './routes/post-physical-therapy-set-handler';

/**
 * Factory for physical therapy sets router.
 */
export const createPhysicalTherapySetsRouter = (): Router => {
  const router = Router();
  router.get('/', getPhysicalTherapySetsHandler);
  router.post('/', postPhysicalTherapySetHandler);
  router.patch('/:id', patchPhysicalTherapySetHandler);
  router.delete('/:id', deletePhysicalTherapySetHandler);
  return router;
};
