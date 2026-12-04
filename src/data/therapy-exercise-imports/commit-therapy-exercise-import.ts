import type { TherapyExercise } from '../../model/therapy-exercise';
import type { TherapyExerciseImportDraftExercise } from '../../model/therapy-exercise-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Commits a previewed photo import in one storage transaction (storage ADR 014); throws
 * 'already committed or not found' when the draft is gone.
 */
export const commitTherapyExerciseImport = async (
  client: CanonicalDataClient,
  previewId: string,
  exercises: TherapyExerciseImportDraftExercise[],
): Promise<TherapyExercise[]> =>
  invokeCanonicalDataOperation<TherapyExercise[]>(client, 'commitTherapyExerciseImport', [previewId, exercises]);
