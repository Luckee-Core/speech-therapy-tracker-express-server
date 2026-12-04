import type {
  TherapyExerciseImportAiExchange,
  UpdateTherapyExerciseImportAiExchangeInput,
} from '../../model/therapy-exercise-import-ai-exchange';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a therapy exercise import AI exchange.
 */
export const updateTherapyExerciseImportAiExchange = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateTherapyExerciseImportAiExchangeInput,
): Promise<TherapyExerciseImportAiExchange> =>
  invokeCanonicalDataOperation<TherapyExerciseImportAiExchange>(client, 'updateTherapyExerciseImportAiExchange', [id, input]);
