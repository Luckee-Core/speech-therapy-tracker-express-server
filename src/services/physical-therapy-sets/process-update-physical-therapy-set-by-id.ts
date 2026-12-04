import type { CanonicalDataClient } from '../canonical-data-client';
import {
  getPhysicalTherapySetById,
  updatePhysicalTherapySetById,
} from '../../data/physical-therapy-sets';
import type {
  PhysicalTherapySet,
  UpdatePhysicalTherapySetInput,
} from '../../model/physical-therapy-set';
import { parseFiniteNumber } from '../../utils/number';

const parseReps = (value: unknown): number => {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('reps must be a whole number');
  }
  return n;
};

/**
 * Updates reps and weight on a physical therapy set.
 */
export const processUpdatePhysicalTherapySetById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdatePhysicalTherapySetInput,
): Promise<PhysicalTherapySet> => {
  const existing = await getPhysicalTherapySetById(client, id);
  if (!existing) throw new Error('Physical therapy set not found');

  const patch: UpdatePhysicalTherapySetInput = {};
  if (input.reps !== undefined) patch.reps = parseReps(input.reps);
  if (input.weight !== undefined) {
    const weight = parseFiniteNumber(input.weight, 'weight');
    if (weight < 0) throw new Error('weight must be at least 0');
    patch.weight = weight;
  }

  const updated = await updatePhysicalTherapySetById(client, id, patch);
  if (!updated) throw new Error('Physical therapy set not found');
  return updated;
};
