import type { PhysicalTherapySet } from '../../model/physical-therapy-set';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads a physical therapy set by id.
 */
export const getPhysicalTherapySetById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<PhysicalTherapySet | null> =>
  invokeCanonicalDataOperation<PhysicalTherapySet | null>(client, 'getPhysicalTherapySetById', [id]);
