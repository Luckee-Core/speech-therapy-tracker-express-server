import type { TherapyExercise, UpdateTherapyExerciseInput } from '../../model/therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a therapy exercise by id.
 */
export const updateTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateTherapyExerciseInput,
): Promise<TherapyExercise | null> =>
  invokeCanonicalDataOperation<TherapyExercise | null>(client, 'updateTherapyExerciseById', [id, input]);
