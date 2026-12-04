import type { CanonicalDataClient } from '../../services/canonical-data-client';
import { getTherapyExerciseById } from '../../data/therapy-exercises';

/**
 * Asserts a therapy exercise exists.
 */
export const assertTherapyExerciseExists = async (
  client: CanonicalDataClient,
  exerciseId: string,
): Promise<void> => {
  const row = await getTherapyExerciseById(client, exerciseId);
  if (!row) {
    throw new Error('Therapy exercise not found');
  }
};
