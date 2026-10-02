import type { Pool } from 'pg';
import { getAllPhysicalTherapyExercises } from '../../data/physical-therapy-exercises';
import type { PhysicalTherapyExercise } from '../../model/physical-therapy-exercise';

/**
 * Loads every physical therapy exercise.
 */
export const processGetAllPhysicalTherapyExercises = async (
  pool: Pool,
): Promise<PhysicalTherapyExercise[]> => getAllPhysicalTherapyExercises(pool);
