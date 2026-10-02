import type { Pool } from 'pg';
import type { PhysicalTherapySet } from '../../model/physical-therapy-set';
import { PHYSICAL_THERAPY_SET_SELECT } from './select-columns';

/**
 * Loads all physical therapy sets, newest dates first.
 */
export const getAllPhysicalTherapySets = async (pool: Pool): Promise<PhysicalTherapySet[]> => {
  const result = await pool.query<PhysicalTherapySet>(
    `SELECT ${PHYSICAL_THERAPY_SET_SELECT}
     FROM physical_therapy_sets
     ORDER BY log_date DESC, set_number ASC`,
  );
  return result.rows;
};
