import type { CanonicalDataClient } from '../canonical-data-client';
import {
  getPhysicalTherapyExerciseById,
  updatePhysicalTherapyExerciseById,
} from '../../data/physical-therapy-exercises';
import type {
  PhysicalTherapyExercise,
  UpdatePhysicalTherapyExerciseInput,
} from '../../model/physical-therapy-exercise';

const optionalText = (value: string | null | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

/**
 * Updates a physical therapy exercise by id.
 */
export const processUpdatePhysicalTherapyExerciseById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdatePhysicalTherapyExerciseInput,
): Promise<PhysicalTherapyExercise> => {
  const existing = await getPhysicalTherapyExerciseById(client, id);
  if (!existing) throw new Error('Physical therapy exercise not found');

  const patch: UpdatePhysicalTherapyExerciseInput = { ...input };
  if (patch.name !== undefined) {
    if (!patch.name.trim()) throw new Error('name cannot be empty');
    patch.name = patch.name.trim();
  }
  if (patch.notes !== undefined) patch.notes = optionalText(patch.notes);
  if (patch.sort_order !== undefined && (!Number.isFinite(patch.sort_order) || patch.sort_order < 0)) {
    throw new Error('sort_order must be at least 0');
  }

  const updated = await updatePhysicalTherapyExerciseById(client, id, patch);
  if (!updated) throw new Error('Physical therapy exercise not found');
  return updated;
};
