import type { PhysicalTherapyExercise } from '../../model/physical-therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads a physical therapy exercise by id.
 */
export const getPhysicalTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<PhysicalTherapyExercise | null> =>
  invokeCanonicalDataOperation<PhysicalTherapyExercise | null>(client, 'getPhysicalTherapyExerciseById', [id]);
