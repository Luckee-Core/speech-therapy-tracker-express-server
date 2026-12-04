import type { TherapyExerciseLog } from '../../model/therapy-exercise-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

type GetAllOptions = {
  log_date?: string;
};

/**
 * Loads therapy exercise logs, optionally filtered by log_date.
 */
export const getAllTherapyExerciseLogs = async (
  client: CanonicalDataClient,
  options: GetAllOptions = {},
): Promise<TherapyExerciseLog[]> =>
  invokeCanonicalDataOperation<TherapyExerciseLog[]>(client, 'getAllTherapyExerciseLogs', [options]);
