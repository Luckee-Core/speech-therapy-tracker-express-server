import type { TherapyExerciseLog } from '../../model/therapy-exercise-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Increments or creates a therapy exercise log for a given exercise and date.
 */
export const incrementTherapyExerciseLog = async (
  client: CanonicalDataClient,
  exerciseId: string,
  logDate: string,
  delta: number,
): Promise<TherapyExerciseLog> =>
  invokeCanonicalDataOperation<TherapyExerciseLog>(client, 'incrementTherapyExerciseLog', [exerciseId, logDate, delta]);
