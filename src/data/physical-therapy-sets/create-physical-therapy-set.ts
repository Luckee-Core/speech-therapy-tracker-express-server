import type { Pool } from 'pg';
import type { PhysicalTherapySet } from '../../model/physical-therapy-set';
import { PHYSICAL_THERAPY_SET_SELECT } from './select-columns';

type CreatePhysicalTherapySetRow = {
  exercise_id: string;
  log_date: string;
  set_number: number;
  reps: number;
  weight: number;
};

/**
 * Creates a physical therapy set record.
 */
export const createPhysicalTherapySet = async (
  pool: Pool,
  input: CreatePhysicalTherapySetRow,
): Promise<PhysicalTherapySet> => {
  console.log('💾 createPhysicalTherapySet');
  const result = await pool.query<PhysicalTherapySet>(
    `INSERT INTO physical_therapy_sets (exercise_id, log_date, set_number, reps, weight)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${PHYSICAL_THERAPY_SET_SELECT}`,
    [input.exercise_id, input.log_date, input.set_number, input.reps, input.weight],
  );
  return result.rows[0];
};
