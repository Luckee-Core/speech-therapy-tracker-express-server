import type {
  CreateTherapyExerciseImportAiExchangeInput,
  TherapyExerciseImportAiExchange,
} from '../../model/therapy-exercise-import-ai-exchange';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Inserts a pending therapy exercise import AI exchange.
 */
export const createTherapyExerciseImportAiExchange = async (
  client: CanonicalDataClient,
  input: CreateTherapyExerciseImportAiExchangeInput,
): Promise<TherapyExerciseImportAiExchange> =>
  invokeCanonicalDataOperation<TherapyExerciseImportAiExchange>(client, 'createTherapyExerciseImportAiExchange', [input]);
