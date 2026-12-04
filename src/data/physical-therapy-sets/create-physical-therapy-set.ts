import type { PhysicalTherapySet } from '../../model/physical-therapy-set';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

type CreatePhysicalTherapySetRow = {
  exercise_id: string;
  log_date: string;
  set_number: number;
  reps: number;
  weight: number;
};

/**
 * Creates a physical therapy set record.
 */
export const createPhysicalTherapySet = async (
  client: CanonicalDataClient,
  input: CreatePhysicalTherapySetRow,
): Promise<PhysicalTherapySet> =>
  invokeCanonicalDataOperation<PhysicalTherapySet>(client, 'createPhysicalTherapySet', [input]);
