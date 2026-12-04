import type { CanonicalDataClient } from '../canonical-data-client';
import { getPhysicalTherapyExerciseById } from '../../data/physical-therapy-exercises';
import {
  createPhysicalTherapySet,
  getNextPhysicalTherapySetNumber,
} from '../../data/physical-therapy-sets';
import type {
  CreatePhysicalTherapySetInput,
  PhysicalTherapySet,
} from '../../model/physical-therapy-set';
import { parseFiniteNumber } from '../../utils/number';
import { parseLogDate } from '../../utils/therapy-exercise-logs';

const parseReps = (value: unknown): number => {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('reps must be a whole number');
  }
  return n;
};

const parseWeight = (value: unknown): number => {
  const weight = parseFiniteNumber(value, 'weight');
  if (weight < 0) throw new Error('weight must be at least 0');
  return weight;
};

/**
 * Creates the next set for an exercise on a date.
 */
export const processCreatePhysicalTherapySet = async (
  client: CanonicalDataClient,
  input: CreatePhysicalTherapySetInput,
): Promise<PhysicalTherapySet> => {
  if (!input.exercise_id?.trim()) throw new Error('exercise_id is required');
  const logDate = parseLogDate(input.log_date);
  const exercise = await getPhysicalTherapyExerciseById(client, input.exercise_id);
  if (!exercise) throw new Error('Physical therapy exercise not found');

  const setNumber = await getNextPhysicalTherapySetNumber(client, input.exercise_id, logDate);
  return createPhysicalTherapySet(client, {
    exercise_id: input.exercise_id,
    log_date: logDate,
    set_number: setNumber,
    reps: parseReps(input.reps),
    weight: parseWeight(input.weight),
  });
};
