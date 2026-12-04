import type {
  TherapyExerciseImportAiRequest,
  UpdateTherapyExerciseImportAiRequestInput,
} from '../../model/therapy-exercise-import-ai-request';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a therapy exercise import AI request.
 */
export const updateTherapyExerciseImportAiRequest = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateTherapyExerciseImportAiRequestInput,
): Promise<TherapyExerciseImportAiRequest> =>
  invokeCanonicalDataOperation<TherapyExerciseImportAiRequest>(client, 'updateTherapyExerciseImportAiRequest', [id, input]);
