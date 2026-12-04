import type {
  CreateTherapyExerciseImportAiRequestInput,
  TherapyExerciseImportAiRequest,
} from '../../model/therapy-exercise-import-ai-request';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Inserts a pending therapy exercise import AI request.
 */
export const createTherapyExerciseImportAiRequest = async (
  client: CanonicalDataClient,
  input: CreateTherapyExerciseImportAiRequestInput,
): Promise<TherapyExerciseImportAiRequest> =>
  invokeCanonicalDataOperation<TherapyExerciseImportAiRequest>(client, 'createTherapyExerciseImportAiRequest', [input]);
