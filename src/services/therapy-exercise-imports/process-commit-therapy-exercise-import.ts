import type { CanonicalDataClient } from '../canonical-data-client';
import { commitTherapyExerciseImport } from '../../data/therapy-exercise-imports';
import type { TherapyExercise } from '../../model/therapy-exercise';
import type { TherapyExerciseImportDraftExercise } from '../../model/therapy-exercise-import';
import { parseTrackingKind } from '../../utils/therapy-exercises';

export type CommitTherapyExerciseImportInput = {
  previewId: string;
  exercises: TherapyExerciseImportDraftExercise[];
};

export type CommitTherapyExerciseImportResult = {
  exercises: TherapyExercise[];
};

const validateExercise = (row: TherapyExerciseImportDraftExercise): void => {
  if (!row.name?.trim()) throw new Error('Each exercise must have a name');
  parseTrackingKind(row.tracking_kind);
  if (!Number.isFinite(row.target_count) || row.target_count < 1) {
    throw new Error('target_count must be at least 1');
  }
  if (!Number.isFinite(row.unit_size) || row.unit_size < 1) {
    throw new Error('unit_size must be at least 1');
  }
};

/**
 * Validates the reviewed rows, then commits them in one storage transaction.
 */
export const processCommitTherapyExerciseImport = async (
  client: CanonicalDataClient,
  input: CommitTherapyExerciseImportInput,
): Promise<CommitTherapyExerciseImportResult> => {
  console.log(`🚀 processCommitTherapyExerciseImport: ${input.previewId}`);
  if (!input.previewId?.trim()) throw new Error('previewId is required');
  if (!Array.isArray(input.exercises) || input.exercises.length === 0) {
    throw new Error('exercises is required');
  }

  input.exercises.forEach(validateExercise);

  const exercises = await commitTherapyExerciseImport(client, input.previewId, input.exercises);
  console.log(`✅ processCommitTherapyExerciseImport: ${exercises.length} exercises`);
  return { exercises };
};
