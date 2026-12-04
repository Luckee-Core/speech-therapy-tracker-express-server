import type { PhysicalTherapyExercise } from '../../model/physical-therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all physical therapy exercises ordered for the catalog.
 */
export const getAllPhysicalTherapyExercises = async (
  client: CanonicalDataClient,
): Promise<PhysicalTherapyExercise[]> =>
  invokeCanonicalDataOperation<PhysicalTherapyExercise[]>(client, 'getAllPhysicalTherapyExercises', []);
