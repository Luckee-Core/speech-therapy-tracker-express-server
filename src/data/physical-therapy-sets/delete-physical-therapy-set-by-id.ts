import type { Pool } from 'pg';

/**
 * Deletes a physical therapy set by id.
 */
export const deletePhysicalTherapySetById = async (pool: Pool, id: string): Promise<boolean> => {
  const result = await pool.query('DELETE FROM physical_therapy_sets WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
};
