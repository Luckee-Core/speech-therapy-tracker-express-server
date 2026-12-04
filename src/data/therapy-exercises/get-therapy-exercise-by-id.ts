import type { TherapyExercise } from '../../model/therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads a therapy exercise by id.
 */
export const getTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<TherapyExercise | null> =>
  invokeCanonicalDataOperation<TherapyExercise | null>(client, 'getTherapyExerciseById', [id]);
