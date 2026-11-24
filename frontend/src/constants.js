export const MEAL_OPTIONS = [
  { value: "breakfast", label: "Breakfast" },
  { value: "lunch", label: "Lunch" },
  { value: "dinner", label: "Dinner" },
  { value: "snack 1", label: "Snack 1" },
  { value: "snack 2", label: "Snack 2" },
  { value: "snack 3", label: "Snack 3" },
];

export const MEAL_LABELS = Object.fromEntries(
  MEAL_OPTIONS.map((m) => [m.value, m.label])
);

export const SPLIT_OPTIONS = [
  { value: "PushWorkout", label: "Push" },
  { value: "PullWorkout", label: "Pull" },
  { value: "LegsWorkout", label: "Legs" },
];

export const STEPS_GOAL = 10000;
export const WATER_GOAL_ML = 4000;