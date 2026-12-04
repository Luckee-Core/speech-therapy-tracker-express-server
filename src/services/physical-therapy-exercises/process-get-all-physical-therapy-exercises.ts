import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllPhysicalTherapyExercises } from '../../data/physical-therapy-exercises';
import type { PhysicalTherapyExercise } from '../../model/physical-therapy-exercise';

/**
 * Loads every physical therapy exercise.
 */
export const processGetAllPhysicalTherapyExercises = async (
  client: CanonicalDataClient,
): Promise<PhysicalTherapyExercise[]> => getAllPhysicalTherapyExercises(client);
