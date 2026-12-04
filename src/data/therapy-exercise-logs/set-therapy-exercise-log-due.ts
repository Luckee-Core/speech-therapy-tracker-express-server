import type { TherapyExerciseLog } from '../../model/therapy-exercise-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Marks or unmarks a therapy exercise as due for a given date (session-only today list).
 */
export const setTherapyExerciseLogDue = async (
  client: CanonicalDataClient,
  exerciseId: string,
  logDate: string,
  due: boolean,
): Promise<TherapyExerciseLog> =>
  invokeCanonicalDataOperation<TherapyExerciseLog>(client, 'setTherapyExerciseLogDue', [exerciseId, logDate, due]);
