import type {
  PhysicalTherapyExercise,
  UpdatePhysicalTherapyExerciseInput,
} from '../../model/physical-therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a physical therapy exercise by id.
 */
export const updatePhysicalTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdatePhysicalTherapyExerciseInput,
): Promise<PhysicalTherapyExercise | null> =>
  invokeCanonicalDataOperation<PhysicalTherapyExercise | null>(client, 'updatePhysicalTherapyExerciseById', [id, input]);
