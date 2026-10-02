import type { Pool } from 'pg';
import { deletePhysicalTherapySetById } from '../../data/physical-therapy-sets';

/**
 * Deletes a physical therapy set by id.
 */
export const processDeletePhysicalTherapySetById = async (
  pool: Pool,
  id: string,
): Promise<void> => {
  const deleted = await deletePhysicalTherapySetById(pool, id);
  if (!deleted) throw new Error('Physical therapy set not found');
};
