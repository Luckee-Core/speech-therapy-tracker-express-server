import type { Pool } from 'pg';
import type { PhysicalTherapyExercise } from '../../model/physical-therapy-exercise';
import { PHYSICAL_THERAPY_EXERCISE_SELECT } from './select-columns';

/**
 * Loads all physical therapy exercises ordered for the catalog.
 */
export const getAllPhysicalTherapyExercises = async (
  pool: Pool,
): Promise<PhysicalTherapyExercise[]> => {
  const result = await pool.query<PhysicalTherapyExercise>(
    `SELECT ${PHYSICAL_THERAPY_EXERCISE_SELECT}
     FROM physical_therapy_exercises
     ORDER BY sort_order ASC, lower(name) ASC`,
  );
  return result.rows;
};
