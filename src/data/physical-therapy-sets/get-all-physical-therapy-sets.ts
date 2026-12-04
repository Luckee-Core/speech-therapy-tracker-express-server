import type { PhysicalTherapySet } from '../../model/physical-therapy-set';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all physical therapy sets, newest dates first.
 */
export const getAllPhysicalTherapySets = async (
  client: CanonicalDataClient,
): Promise<PhysicalTherapySet[]> =>
  invokeCanonicalDataOperation<PhysicalTherapySet[]>(client, 'getAllPhysicalTherapySets', []);
