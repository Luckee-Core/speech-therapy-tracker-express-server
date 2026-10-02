import type { Pool } from 'pg';
import type { PhysicalTherapySet } from '../../model/physical-therapy-set';
import { PHYSICAL_THERAPY_SET_SELECT } from './select-columns';

/**
 * Loads a physical therapy set by id.
 */
export const getPhysicalTherapySetById = async (
  pool: Pool,
  id: string,
): Promise<PhysicalTherapySet | null> => {
  const result = await pool.query<PhysicalTherapySet>(
    `SELECT ${PHYSICAL_THERAPY_SET_SELECT}
     FROM physical_therapy_sets
     WHERE id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
};
