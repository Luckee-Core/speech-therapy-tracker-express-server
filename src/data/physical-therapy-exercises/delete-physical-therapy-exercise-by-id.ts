import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a physical therapy exercise by id.
 */
export const deletePhysicalTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<boolean> =>
  invokeCanonicalDataOperation<boolean>(client, 'deletePhysicalTherapyExerciseById', [id]);
