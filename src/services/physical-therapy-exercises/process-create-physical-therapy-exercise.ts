import type { CanonicalDataClient } from '../canonical-data-client';
import { createPhysicalTherapyExercise } from '../../data/physical-therapy-exercises';
import type {
  CreatePhysicalTherapyExerciseInput,
  PhysicalTherapyExercise,
} from '../../model/physical-therapy-exercise';

const optionalText = (value: string | null | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

/**
 * Creates a physical therapy exercise after validating input.
 */
export const processCreatePhysicalTherapyExercise = async (
  client: CanonicalDataClient,
  input: CreatePhysicalTherapyExerciseInput,
): Promise<PhysicalTherapyExercise> => {
  if (!input.name?.trim()) throw new Error('name is required');

  return createPhysicalTherapyExercise(client, {
    name: input.name.trim(),
    notes: optionalText(input.notes),
    is_active: input.is_active ?? true,
    sort_order: input.sort_order ?? 0,
  });
};
