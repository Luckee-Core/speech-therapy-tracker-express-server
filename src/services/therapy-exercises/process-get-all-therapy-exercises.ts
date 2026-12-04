import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllTherapyExercises } from '../../data/therapy-exercises';
import type { TherapyExercise } from '../../model/therapy-exercise';
/**
 * Loads all therapy exercises.
 */
export const processGetAllTherapyExercises = async (client: CanonicalDataClient): Promise<TherapyExercise[]> => {
  return getAllTherapyExercises(client);
};
