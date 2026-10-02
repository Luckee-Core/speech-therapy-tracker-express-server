export type PhysicalTherapyExercise = {
  id: string;
  name: string;
  notes: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type CreatePhysicalTherapyExerciseInput = {
  name: string;
  notes?: string | null;
  is_active?: boolean;
  sort_order?: number;
};

export type UpdatePhysicalTherapyExerciseInput = Partial<CreatePhysicalTherapyExerciseInput>;
