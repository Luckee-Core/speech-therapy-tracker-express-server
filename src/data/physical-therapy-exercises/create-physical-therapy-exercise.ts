import type { Pool } from 'pg';
import type {
  CreatePhysicalTherapyExerciseInput,
  PhysicalTherapyExercise,
} from '../../model/physical-therapy-exercise';
import { PHYSICAL_THERAPY_EXERCISE_SELECT } from './select-columns';

/**
 * Creates a physical therapy exercise record.
 */
export const createPhysicalTherapyExercise = async (
  pool: Pool,
  input: CreatePhysicalTherapyExerciseInput,
): Promise<PhysicalTherapyExercise> => {
  console.log('💾 createPhysicalTherapyExercise');
  const result = await pool.query<PhysicalTherapyExercise>(
    `INSERT INTO physical_therapy_exercises (name, notes, is_active, sort_order)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PHYSICAL_THERAPY_EXERCISE_SELECT}`,
    [input.name, input.notes ?? null, input.is_active ?? true, input.sort_order ?? 0],
  );
  return result.rows[0];
};
