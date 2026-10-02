import type { Pool } from 'pg';
import type { PhysicalTherapyExercise } from '../../model/physical-therapy-exercise';
import { PHYSICAL_THERAPY_EXERCISE_SELECT } from './select-columns';

/**
 * Loads a physical therapy exercise by id.
 */
export const getPhysicalTherapyExerciseById = async (
  pool: Pool,
  id: string,
): Promise<PhysicalTherapyExercise | null> => {
  const result = await pool.query<PhysicalTherapyExercise>(
    `SELECT ${PHYSICAL_THERAPY_EXERCISE_SELECT}
     FROM physical_therapy_exercises
     WHERE id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
};
