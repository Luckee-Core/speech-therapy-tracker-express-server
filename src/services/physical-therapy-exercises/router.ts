import { Router } from 'express';
import { deletePhysicalTherapyExerciseHandler } from './routes/delete-physical-therapy-exercise-handler';
import { getPhysicalTherapyExercisesHandler } from './routes/get-physical-therapy-exercises-handler';
import { patchPhysicalTherapyExerciseHandler } from './routes/patch-physical-therapy-exercise-handler';
import { postPhysicalTherapyExerciseHandler } from './routes/post-physical-therapy-exercise-handler';

/**
 * Factory for physical therapy exercises router.
 */
export const createPhysicalTherapyExercisesRouter = (): Router => {
  const router = Router();
  router.get('/', getPhysicalTherapyExercisesHandler);
  router.post('/', postPhysicalTherapyExerciseHandler);
  router.patch('/:id', patchPhysicalTherapyExerciseHandler);
  router.delete('/:id', deletePhysicalTherapyExerciseHandler);
  return router;
};
