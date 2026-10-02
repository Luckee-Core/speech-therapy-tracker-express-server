import type { Pool } from 'pg';

/**
 * Deletes a physical therapy exercise by id.
 */
export const deletePhysicalTherapyExerciseById = async (
  pool: Pool,
  id: string,
): Promise<boolean> => {
  const result = await pool.query('DELETE FROM physical_therapy_exercises WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
};
