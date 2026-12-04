import type { CanonicalDataClient } from '../canonical-data-client';
import { deletePhysicalTherapyExerciseById } from '../../data/physical-therapy-exercises';

/**
 * Deletes a physical therapy exercise by id.
 */
export const processDeletePhysicalTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> => {
  const deleted = await deletePhysicalTherapyExerciseById(client, id);
  if (!deleted) throw new Error('Physical therapy exercise not found');
};
