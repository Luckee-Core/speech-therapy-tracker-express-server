import type { TherapyExerciseLog } from '../../model/therapy-exercise-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Marks or unmarks a therapy exercise as skipped for a given date.
 */
export const setTherapyExerciseLogSkipped = async (
  client: CanonicalDataClient,
  exerciseId: string,
  logDate: string,
  skipped: boolean,
): Promise<TherapyExerciseLog> =>
  invokeCanonicalDataOperation<TherapyExerciseLog>(client, 'setTherapyExerciseLogSkipped', [exerciseId, logDate, skipped]);
