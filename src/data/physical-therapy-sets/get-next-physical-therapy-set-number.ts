import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Returns the next set number for an exercise on a date.
 */
export const getNextPhysicalTherapySetNumber = async (
  client: CanonicalDataClient,
  exerciseId: string,
  logDate: string,
): Promise<number> =>
  invokeCanonicalDataOperation<number>(client, 'getNextPhysicalTherapySetNumber', [exerciseId, logDate]);
