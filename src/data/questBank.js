// Daily quest bank. Three quests are drawn from this list each day and shown
// to students. Admins can add to the bank, remove from it, or override the
// selection for a specific day. Seeded with 30 quests so the rotation works
// out of the box with zero daily upkeep.

export const QUEST_BANK = [
  { id: "q-01", title: "Walk 8,000 steps", xp: 40, category: "Cardio" },
  { id: "q-02", title: "Complete a 20 minute run", xp: 50, category: "Cardio" },
  { id: "q-03", title: "Hold a 60 second plank", xp: 30, category: "Core" },
  { id: "q-04", title: "Do 30 push-ups across the day", xp: 35, category: "Strength" },
  { id: "q-05", title: "Do 50 bodyweight squats", xp: 35, category: "Strength" },
  { id: "q-06", title: "Stretch for 10 minutes", xp: 25, category: "Mobility" },
  { id: "q-07", title: "Swim 10 laps at the TLC pool", xp: 60, category: "Swimming" },
  { id: "q-08", title: "Cycle for 15 minutes", xp: 40, category: "Cardio" },
  { id: "q-09", title: "Take the stairs all day, no elevators", xp: 30, category: "Lifestyle" },
  { id: "q-10", title: "Attend any TLC group class", xp: 70, category: "Classes" },
  { id: "q-11", title: "Do 3 sets of lunges, 12 each leg", xp: 35, category: "Strength" },
  { id: "q-12", title: "Row 1,000 metres", xp: 45, category: "Cardio" },
  { id: "q-13", title: "Complete 40 mountain climbers", xp: 30, category: "Core" },
  { id: "q-14", title: "Foam roll for 8 minutes", xp: 25, category: "Recovery" },
  { id: "q-15", title: "Do 20 burpees", xp: 45, category: "Conditioning" },
  { id: "q-16", title: "Walk or bike to campus", xp: 35, category: "Lifestyle" },
  { id: "q-17", title: "Hold a wall sit for 90 seconds total", xp: 30, category: "Strength" },
  { id: "q-18", title: "Do 15 pull-ups or assisted pull-ups", xp: 50, category: "Strength" },
  { id: "q-19", title: "Jump rope for 5 minutes", xp: 40, category: "Cardio" },
  { id: "q-20", title: "Complete a 30 minute gym session", xp: 60, category: "Gym" },
  { id: "q-21", title: "Do 60 crunches across the day", xp: 30, category: "Core" },
  { id: "q-22", title: "Try one machine you have never used", xp: 40, category: "Gym" },
  { id: "q-23", title: "Run 400 metres at sprint pace, twice", xp: 45, category: "Cardio" },
  { id: "q-24", title: "Do a 15 minute yoga flow", xp: 35, category: "Yoga" },
  { id: "q-25", title: "Drink 2 litres of water", xp: 20, category: "Lifestyle" },
  { id: "q-26", title: "Do 3 sets of 10 dips", xp: 40, category: "Strength" },
  { id: "q-27", title: "Complete 100 skips on the agility ladder", xp: 35, category: "Conditioning" },
  { id: "q-28", title: "Stretch hamstrings and hips for 10 minutes", xp: 25, category: "Mobility" },
  { id: "q-29", title: "Do 25 kettlebell swings", xp: 40, category: "Strength" },
  { id: "q-30", title: "Log any activity before 9 AM", xp: 45, category: "Lifestyle" },
];

export const QUEST_CATEGORIES = [
  "Cardio",
  "Strength",
  "Core",
  "Mobility",
  "Recovery",
  "Conditioning",
  "Swimming",
  "Yoga",
  "Gym",
  "Classes",
  "Lifestyle",
];
