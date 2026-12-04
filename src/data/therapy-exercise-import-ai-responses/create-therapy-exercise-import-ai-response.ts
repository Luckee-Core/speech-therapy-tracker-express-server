import type {
  CreateTherapyExerciseImportAiResponseInput,
  TherapyExerciseImportAiResponse,
} from '../../model/therapy-exercise-import-ai-response';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Inserts a therapy exercise import AI response.
 */
export const createTherapyExerciseImportAiResponse = async (
  client: CanonicalDataClient,
  input: CreateTherapyExerciseImportAiResponseInput,
): Promise<TherapyExerciseImportAiResponse> =>
  invokeCanonicalDataOperation<TherapyExerciseImportAiResponse>(client, 'createTherapyExerciseImportAiResponse', [input]);
