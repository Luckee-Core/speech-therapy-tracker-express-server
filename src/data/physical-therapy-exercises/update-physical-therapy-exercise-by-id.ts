import type { Pool } from 'pg';
import type {
  PhysicalTherapyExercise,
  UpdatePhysicalTherapyExerciseInput,
} from '../../model/physical-therapy-exercise';
import { PHYSICAL_THERAPY_EXERCISE_SELECT } from './select-columns';

/**
 * Updates a physical therapy exercise by id.
 */
export const updatePhysicalTherapyExerciseById = async (
  pool: Pool,
  id: string,
  input: UpdatePhysicalTherapyExerciseInput,
): Promise<PhysicalTherapyExercise | null> => {
  const fields: string[] = [];
  const values: unknown[] = [];
  let index = 1;

  const setField = (column: string, value: unknown): void => {
    fields.push(`${column} = $${index}`);
    values.push(value);
    index += 1;
  };

  if (input.name !== undefined) setField('name', input.name);
  if (input.notes !== undefined) setField('notes', input.notes);
  if (input.is_active !== undefined) setField('is_active', input.is_active);
  if (input.sort_order !== undefined) setField('sort_order', input.sort_order);

  if (fields.length === 0) {
    const existing = await pool.query<PhysicalTherapyExercise>(
      `SELECT ${PHYSICAL_THERAPY_EXERCISE_SELECT}
       FROM physical_therapy_exercises
       WHERE id = $1`,
      [id],
    );
    return existing.rows[0] ?? null;
  }

  fields.push('updated_at = now()');
  values.push(id);

  const result = await pool.query<PhysicalTherapyExercise>(
    `UPDATE physical_therapy_exercises
     SET ${fields.join(', ')}
     WHERE id = $${index}
     RETURNING ${PHYSICAL_THERAPY_EXERCISE_SELECT}`,
    values,
  );
  return result.rows[0] ?? null;
};
