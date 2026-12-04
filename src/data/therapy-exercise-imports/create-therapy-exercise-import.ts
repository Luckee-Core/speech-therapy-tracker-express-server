import type { CreateTherapyExerciseImportInput, TherapyExerciseImport } from '../../model/therapy-exercise-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a therapy exercise import preview record.
 */
export const createTherapyExerciseImport = async (
  client: CanonicalDataClient,
  input: CreateTherapyExerciseImportInput,
): Promise<TherapyExerciseImport> =>
  invokeCanonicalDataOperation<TherapyExerciseImport>(client, 'createTherapyExerciseImport', [input]);
