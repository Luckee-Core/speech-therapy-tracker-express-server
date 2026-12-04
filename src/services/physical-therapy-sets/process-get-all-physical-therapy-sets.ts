import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllPhysicalTherapySets } from '../../data/physical-therapy-sets';
import type { PhysicalTherapySet } from '../../model/physical-therapy-set';

/**
 * Loads every physical therapy set.
 */
export const processGetAllPhysicalTherapySets = async (
  client: CanonicalDataClient,
): Promise<PhysicalTherapySet[]> => getAllPhysicalTherapySets(client);
