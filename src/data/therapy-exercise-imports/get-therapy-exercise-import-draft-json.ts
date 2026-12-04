import type { TherapyExerciseImportDraft } from '../../model/therapy-exercise-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads the draft JSON for a therapy exercise import.
 */
export const getTherapyExerciseImportDraftJson = async (
  client: CanonicalDataClient,
  id: string,
): Promise<TherapyExerciseImportDraft | null> =>
  invokeCanonicalDataOperation<TherapyExerciseImportDraft | null>(client, 'getTherapyExerciseImportDraftJson', [id]);
