import type { TherapyExerciseImport } from '../../model/therapy-exercise-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a therapy exercise import row.
 */
export const updateTherapyExerciseImportById = async (
  client: CanonicalDataClient,
  id: string,
  input: { exchange_id?: string | null },
): Promise<TherapyExerciseImport | null> =>
  invokeCanonicalDataOperation<TherapyExerciseImport | null>(client, 'updateTherapyExerciseImportById', [id, input]);
