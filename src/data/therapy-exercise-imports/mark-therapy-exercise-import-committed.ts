import type { TherapyExerciseImport } from '../../model/therapy-exercise-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Marks a therapy exercise import as committed.
 */
export const markTherapyExerciseImportCommitted = async (
  client: CanonicalDataClient,
  id: string,
): Promise<TherapyExerciseImport | null> =>
  invokeCanonicalDataOperation<TherapyExerciseImport | null>(client, 'markTherapyExerciseImportCommitted', [id]);
