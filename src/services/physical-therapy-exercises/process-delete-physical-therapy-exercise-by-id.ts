import type { Pool } from 'pg';
import { deletePhysicalTherapyExerciseById } from '../../data/physical-therapy-exercises';

/**
 * Deletes a physical therapy exercise by id.
 */
export const processDeletePhysicalTherapyExerciseById = async (
  pool: Pool,
  id: string,
): Promise<void> => {
  const deleted = await deletePhysicalTherapyExerciseById(pool, id);
  if (!deleted) throw new Error('Physical therapy exercise not found');
};
