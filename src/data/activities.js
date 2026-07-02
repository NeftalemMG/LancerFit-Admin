// TLC activity catalog, structured the way Sandra described: a small set of
// facility areas, each holding the specific activities a student can log under
// it. Scoring is uniform: 1 minute of any activity is 1 point. The admin side
// does not track which sub-activity a student logs; the catalog exists so the
// app can advertise what the facility offers.
//
// Removing an area or an activity changes what students can log, so deletion is
// guarded with typed confirmation in the UI.

export const ACTIVITY_AREAS = [
  {
    id: "area-pool",
    name: "Pool",
    activities: [
      { id: "sw-01", name: "Fit Lanes" },
      { id: "sw-02", name: "Shallow Aquafit" },
      { id: "sw-03", name: "Deep Water Aquafit" },
      { id: "sw-04", name: "Leisure Swim" },
      { id: "sw-05", name: "Recreational Swim" },
      { id: "sw-06", name: "Swim Lessons" },
    ],
  },
  {
    id: "area-fitness",
    name: "Fitness Centre",
    activities: [
      { id: "fc-01", name: "Cardio (treadmill, elliptical, stepmill, bikes)" },
      { id: "fc-02", name: "Strength" },
      { id: "fc-03", name: "Flexibility and Stretching" },
      { id: "fc-04", name: "Boxing" },
    ],
  },
  {
    id: "area-group",
    name: "Group Fitness and Instructional Classes",
    activities: [
      { id: "gf-01", name: "Spin" },
      { id: "gf-02", name: "Lancer Lift" },
      { id: "gf-03", name: "Bootcamp" },
      { id: "gf-04", name: "Kickboxing" },
      { id: "gf-05", name: "HYROX" },
      { id: "gf-06", name: "Yoga" },
      { id: "gf-07", name: "Zumba" },
      { id: "gf-08", name: "Karate" },
    ],
  },
  {
    id: "area-court",
    name: "Open Rec and Courts",
    activities: [
      { id: "cr-01", name: "Pickleball" },
      { id: "cr-02", name: "Badminton" },
      { id: "cr-03", name: "Table Tennis" },
      { id: "cr-04", name: "Volleyball" },
      { id: "cr-05", name: "Basketball" },
      { id: "cr-06", name: "Walking Track" },
    ],
  },
  {
    id: "area-intramural",
    name: "Intramural Leagues",
    activities: [
      { id: "im-01", name: "Basketball" },
      { id: "im-02", name: "Volleyball" },
      { id: "im-03", name: "Soccer" },
      { id: "im-04", name: "Futsal" },
      { id: "im-05", name: "Flag Football" },
    ],
  },
];

// Facility exploration and streak bonuses, awarded on top of minute points to
// encourage students to use more of the building.
export const EXPLORATION_BONUSES = [
  { id: "ex-01", label: "Visit 2 activity areas in one day", points: 25 },
  { id: "ex-02", label: "Visit 3 activity areas in one day", points: 50 },
  { id: "ex-03", label: "Visit all 4 activity areas in one day", points: 100 },
  { id: "ex-04", label: "Attend on 3 consecutive days", points: 50 },
  { id: "ex-05", label: "Attend on 7 consecutive days", points: 150 },
  { id: "ex-06", label: "Complete a monthly fitness challenge", points: 250 },
  { id: "ex-07", label: "Bring a friend", points: 50 },
];

// Activities students logged under "Other" because they are not in the catalog.
// Surfaced so popular ones can be promoted into an area.
export const OTHER_LOGGED_ACTIVITIES = [
  { id: "oth-01", name: "Rock Climbing (off campus)", timesLogged: 46, lastLogged: "2026-06-29" },
  { id: "oth-02", name: "Boxing (off campus)", timesLogged: 21, lastLogged: "2026-06-27" },
  { id: "oth-03", name: "Hiking - Ojibway Park", timesLogged: 18, lastLogged: "2026-06-28" },
  { id: "oth-04", name: "Dance Practice", timesLogged: 12, lastLogged: "2026-06-25" },
  { id: "oth-05", name: "Skateboarding", timesLogged: 7, lastLogged: "2026-06-22" },
];

// Uniform scoring rule, shown in the UI and Settings.
export const POINTS_PER_MINUTE = 1;
