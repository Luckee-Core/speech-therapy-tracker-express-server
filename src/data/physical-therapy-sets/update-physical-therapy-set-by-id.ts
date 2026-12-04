import type {
  PhysicalTherapySet,
  UpdatePhysicalTherapySetInput,
} from '../../model/physical-therapy-set';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates reps and weight on a physical therapy set.
 */
export const updatePhysicalTherapySetById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdatePhysicalTherapySetInput,
): Promise<PhysicalTherapySet | null> =>
  invokeCanonicalDataOperation<PhysicalTherapySet | null>(client, 'updatePhysicalTherapySetById', [id, input]);
