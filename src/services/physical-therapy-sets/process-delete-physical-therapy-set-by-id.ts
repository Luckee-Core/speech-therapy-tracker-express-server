import type { CanonicalDataClient } from '../canonical-data-client';
import { deletePhysicalTherapySetById } from '../../data/physical-therapy-sets';

/**
 * Deletes a physical therapy set by id.
 */
export const processDeletePhysicalTherapySetById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> => {
  const deleted = await deletePhysicalTherapySetById(client, id);
  if (!deleted) throw new Error('Physical therapy set not found');
};
