import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a therapy exercise by id.
 */
export const deleteTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<boolean> =>
  invokeCanonicalDataOperation<boolean>(client, 'deleteTherapyExerciseById', [id]);
