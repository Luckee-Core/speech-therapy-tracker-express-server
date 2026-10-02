import type { Pool } from 'pg';
import type {
  PhysicalTherapySet,
  UpdatePhysicalTherapySetInput,
} from '../../model/physical-therapy-set';
import { PHYSICAL_THERAPY_SET_SELECT } from './select-columns';

/**
 * Updates reps and weight on a physical therapy set.
 */
export const updatePhysicalTherapySetById = async (
  pool: Pool,
  id: string,
  input: UpdatePhysicalTherapySetInput,
): Promise<PhysicalTherapySet | null> => {
  const fields: string[] = [];
  const values: unknown[] = [];
  let index = 1;

  const setField = (column: string, value: unknown): void => {
    fields.push(`${column} = $${index}`);
    values.push(value);
    index += 1;
  };

  if (input.reps !== undefined) setField('reps', input.reps);
  if (input.weight !== undefined) setField('weight', input.weight);

  if (fields.length === 0) {
    const existing = await pool.query<PhysicalTherapySet>(
      `SELECT ${PHYSICAL_THERAPY_SET_SELECT} FROM physical_therapy_sets WHERE id = $1`,
      [id],
    );
    return existing.rows[0] ?? null;
  }

  fields.push('updated_at = now()');
  values.push(id);

  const result = await pool.query<PhysicalTherapySet>(
    `UPDATE physical_therapy_sets
     SET ${fields.join(', ')}
     WHERE id = $${index}
     RETURNING ${PHYSICAL_THERAPY_SET_SELECT}`,
    values,
  );
  return result.rows[0] ?? null;
};
