import type { Pool } from 'pg';
import { getAllPhysicalTherapySets } from '../../data/physical-therapy-sets';
import type { PhysicalTherapySet } from '../../model/physical-therapy-set';

/**
 * Loads every physical therapy set.
 */
export const processGetAllPhysicalTherapySets = async (
  pool: Pool,
): Promise<PhysicalTherapySet[]> => getAllPhysicalTherapySets(pool);
