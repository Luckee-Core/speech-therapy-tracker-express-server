import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteTherapyExerciseById } from '../../data/therapy-exercises';

/**
 * Deletes a therapy exercise by id.
 */
export const processDeleteTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> => {
  const deleted = await deleteTherapyExerciseById(client, id);
  if (!deleted) {
    throw new Error('Therapy exercise not found');
  }
};
