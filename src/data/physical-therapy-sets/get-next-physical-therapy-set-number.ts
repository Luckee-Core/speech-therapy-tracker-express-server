import type { Pool } from 'pg';

/**
 * Returns the next set number for an exercise on a date.
 */
export const getNextPhysicalTherapySetNumber = async (
  pool: Pool,
  exerciseId: string,
  logDate: string,
): Promise<number> => {
  const result = await pool.query<{ next_set_number: number }>(
    `SELECT COALESCE(MAX(set_number), 0) + 1 AS next_set_number
     FROM physical_therapy_sets
     WHERE exercise_id = $1 AND log_date = $2`,
    [exerciseId, logDate],
  );
  return result.rows[0]?.next_set_number ?? 1;
};
