export type PhysicalTherapySet = {
  id: string;
  exercise_id: string;
  log_date: string;
  set_number: number;
  reps: number;
  weight: number;
  created_at: string;
  updated_at: string;
};

export type CreatePhysicalTherapySetInput = {
  exercise_id: string;
  log_date: string;
  reps: number;
  weight: number;
};

export type UpdatePhysicalTherapySetInput = {
  reps?: number;
  weight?: number;
};
