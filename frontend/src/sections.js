
export const SECTIONS = [
  // Daily summary
  { slug: "measurements", title: "Measurements", group: "Daily summary", icon: "straighten" },
  { slug: "weight-history", title: "Weight history", group: "Daily summary", icon: "monitor_weight" },
  { slug: "calories", title: "Calories", group: "Daily summary", icon: "rice_bowl" },
  { slug: "self-notes", title: "Self notes", group: "Daily summary", icon: "edit_note" },
  // Food Log
  { slug: "supplements", title: "Supplements", group: "Food Log", icon: "pill" },
  { slug: "food", title: "Food", group: "Food Log", icon: "restaurant" },
  // Workout Log
  { slug: "workouts", title: "Workouts", group: "Workout Log", icon: "fitness_center" },
  { slug: "cardio", title: "Cardio", group: "Workout Log", icon: "directions_run" },
  // Recovery Log
  { slug: "sleep", title: "Sleep", group: "Recovery Log", icon: "bedtime" },
  { slug: "massage", title: "Massage", group: "Recovery Log", icon: "spa" },
  { slug: "mobility", title: "Mobility", group: "Recovery Log", icon: "self_improvement" },
  { slug: "medical-recovery", title: "Medical recovery", group: "Recovery Log", icon: "medical_services" },
  { slug: "injuries", title: "Injuries", group: "Recovery Log", icon: "healing" },
];

// Adresa paginii unei sectiuni
export function sectionPath(slug) {
  return `/log/${slug}`;
}

export function findSection(slug) {
  return SECTIONS.find((s) => s.slug === slug);
}