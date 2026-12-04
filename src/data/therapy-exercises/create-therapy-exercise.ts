import type { CreateTherapyExerciseInput, TherapyExercise } from '../../model/therapy-exercise';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a therapy exercise record.
 */
export const createTherapyExercise = async (
  client: CanonicalDataClient,
  input: CreateTherapyExerciseInput,
): Promise<TherapyExercise> =>
  invokeCanonicalDataOperation<TherapyExercise>(client, 'createTherapyExercise', [input]);
