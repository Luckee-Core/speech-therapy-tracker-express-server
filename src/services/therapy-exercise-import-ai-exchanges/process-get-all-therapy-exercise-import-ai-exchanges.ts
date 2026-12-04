import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllTherapyExerciseImportAiExchanges } from '../../data/therapy-exercise-import-ai-exchanges';
import type { TherapyExerciseImportAiExchange } from '../../model/therapy-exercise-import-ai-exchange';
/**
 * Loads completed therapy exercise import AI exchanges.
 */
export const processGetAllTherapyExerciseImportAiExchanges = async (
  client: CanonicalDataClient,
): Promise<TherapyExerciseImportAiExchange[]> => {
  return getAllTherapyExerciseImportAiExchanges(client);
};
