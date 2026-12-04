import type { TherapyExerciseImportAiExchange } from '../../model/therapy-exercise-import-ai-exchange';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads completed therapy exercise import AI exchanges with token usage.
 */
export const getAllTherapyExerciseImportAiExchanges = async (
  client: CanonicalDataClient,
): Promise<TherapyExerciseImportAiExchange[]> =>
  invokeCanonicalDataOperation<TherapyExerciseImportAiExchange[]>(client, 'getAllTherapyExerciseImportAiExchanges', []);
