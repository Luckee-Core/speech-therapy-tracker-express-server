import type { TherapyExercise } from '../../model/therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all therapy exercises ordered by sort_order then name.
 */
export const getAllTherapyExercises = async (
  client: CanonicalDataClient,
): Promise<TherapyExercise[]> =>
  invokeCanonicalDataOperation<TherapyExercise[]>(client, 'getAllTherapyExercises', []);
