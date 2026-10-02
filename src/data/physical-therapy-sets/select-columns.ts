export const PHYSICAL_THERAPY_SET_SELECT = `
  id,
  exercise_id,
  log_date::text AS log_date,
  set_number,
  reps,
  weight::float8 AS weight,
  created_at,
  updated_at
`;
