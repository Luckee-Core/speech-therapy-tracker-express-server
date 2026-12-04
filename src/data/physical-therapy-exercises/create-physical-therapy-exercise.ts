import type {
  CreatePhysicalTherapyExerciseInput,
  PhysicalTherapyExercise,
} from '../../model/physical-therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a physical therapy exercise record.
 */
export const createPhysicalTherapyExercise = async (
  client: CanonicalDataClient,
  input: CreatePhysicalTherapyExerciseInput,
): Promise<PhysicalTherapyExercise> =>
  invokeCanonicalDataOperation<PhysicalTherapyExercise>(client, 'createPhysicalTherapyExercise', [input]);
