// Historical leaderboards per completed challenge, plus recent weekly XP
// leaderboards. Each entry carries the student's identity fields so avatars,
// flags, and faculty crests render on the board exactly as in the app.

export const CHALLENGE_LEADERBOARDS = [
  {
    challengeId: "ch-101",
    challengeTitle: "Push-up Gauntlet",
    season: "Summer 2026",
    endedOn: null,
    live: true,
    entries: [
      { rank: 1, student: { name: "Maya Tremblay", avatar: 1, flag: "ca", faculty: "kin" }, result: "52 push-ups", xpAwarded: 0 },
      { rank: 2, student: { name: "Daniel Okafor", avatar: 5, flag: "ng", faculty: "eng" }, result: "45 push-ups", xpAwarded: 0 },
      { rank: 3, student: { name: "Wei Chen", avatar: 2, flag: "cn", faculty: "cs" }, result: "41 push-ups", xpAwarded: 0 },
      { rank: 4, student: { name: "Hassan Ali", avatar: 3, flag: "pk", faculty: "biz" }, result: "38 push-ups", xpAwarded: 0 },
    ],
  },
  {
    challengeId: "ch-102",
    challengeTitle: "Summer 5K Series",
    season: "Summer 2026",
    endedOn: null,
    live: true,
    entries: [
      { rank: 1, student: { name: "Leah Gordon", avatar: 1, flag: "ca", faculty: "kin" }, result: "9 runs", xpAwarded: 0 },
      { rank: 2, student: { name: "Omar Farouk", avatar: 3, flag: "pk", faculty: "eng" }, result: "8 runs", xpAwarded: 0 },
      { rank: 3, student: { name: "Sofia Ricci", avatar: 1, flag: "fr", faculty: "biz" }, result: "7 runs", xpAwarded: 0 },
      { rank: 4, student: { name: "Ethan Wright", avatar: 1, flag: "ca", faculty: "sci" }, result: "6 runs", xpAwarded: 0 },
      { rank: 5, student: { name: "Grace Kim", avatar: 2, flag: "ca", faculty: "nur" }, result: "6 runs", xpAwarded: 0 },
    ],
  },
  {
    challengeId: "ch-104",
    challengeTitle: "Deadlift Open",
    season: "Spring 2026",
    endedOn: "2026-03-30",
    entries: [
      { rank: 1, student: { name: "Priya Nair", avatar: 4, flag: "in", faculty: "kin" }, result: "140 kg", xpAwarded: 600 },
      { rank: 2, student: { name: "Marcus Chen", avatar: 2, flag: "cn", faculty: "cs" }, result: "132.5 kg", xpAwarded: 350 },
      { rank: 3, student: { name: "Aisha Bello", avatar: 0, flag: "ng", faculty: "nur" }, result: "127.5 kg", xpAwarded: 200 },
      { rank: 4, student: { name: "Tom Vandenberg", avatar: 5, flag: "ca", faculty: "eng" }, result: "120 kg", xpAwarded: 0 },
      { rank: 5, student: { name: "Sofia Ricci", avatar: 1, flag: "fr", faculty: "biz" }, result: "115 kg", xpAwarded: 0 },
    ],
  },
  {
    challengeId: "ch-105",
    challengeTitle: "Spin Week Sprint",
    season: "Winter 2026",
    endedOn: "2026-02-23",
    entries: [
      { rank: 1, student: { name: "Leah Gordon", avatar: 1, flag: "ca", faculty: "kin" }, result: "128 km", xpAwarded: 400 },
      { rank: 2, student: { name: "Omar Farouk", avatar: 3, flag: "pk", faculty: "eng" }, result: "121 km", xpAwarded: 240 },
      { rank: 3, student: { name: "Jess Whitfield", avatar: 0, flag: "ca", faculty: "biz" }, result: "117 km", xpAwarded: 120 },
      { rank: 4, student: { name: "Nina Kovacs", avatar: 4, flag: "fr", faculty: "sci" }, result: "104 km", xpAwarded: 0 },
      { rank: 5, student: { name: "David Osei", avatar: 5, flag: "ng", faculty: "biz" }, result: "98 km", xpAwarded: 0 },
    ],
  },
  {
    challengeId: "ch-106",
    challengeTitle: "New Year Streak",
    season: "Winter 2026",
    endedOn: "2026-01-31",
    entries: [
      { rank: 1, student: { name: "Carlos Mendez", avatar: 5, flag: "br", faculty: "kin" }, result: "27 check-ins", xpAwarded: 500 },
      { rank: 2, student: { name: "Fatima Zahra", avatar: 4, flag: "pk", faculty: "cs" }, result: "26 check-ins", xpAwarded: 300 },
      { rank: 3, student: { name: "Ben Larocque", avatar: 0, flag: "ca", faculty: "biz" }, result: "25 check-ins", xpAwarded: 150 },
      { rank: 4, student: { name: "Grace Kim", avatar: 2, flag: "ca", faculty: "nur" }, result: "24 check-ins", xpAwarded: 0 },
      { rank: 5, student: { name: "Ethan Wright", avatar: 1, flag: "ca", faculty: "sci" }, result: "22 check-ins", xpAwarded: 0 },
    ],
  },
  {
    challengeId: "ch-107",
    challengeTitle: "Fall Yoga Foundations",
    season: "Fall 2025",
    endedOn: "2025-12-01",
    entries: [
      { rank: 1, student: { name: "Hana Suzuki", avatar: 1, flag: "cn", faculty: "sci" }, result: "18 sessions", xpAwarded: 450 },
      { rank: 2, student: { name: "Liam O'Connor", avatar: 0, flag: "ca", faculty: "biz" }, result: "16 sessions", xpAwarded: 275 },
      { rank: 3, student: { name: "Zara Ahmed", avatar: 4, flag: "in", faculty: "nur" }, result: "15 sessions", xpAwarded: 140 },
    ],
  },
];

export const WEEKLY_XP_LEADERBOARD = {
  weekOf: "2026-06-22",
  entries: [
    { rank: 1, student: { name: "Maya Tremblay", avatar: 1, flag: "ca", faculty: "kin" }, xp: 1240 },
    { rank: 2, student: { name: "Daniel Okafor", avatar: 5, flag: "ng", faculty: "eng" }, xp: 1105 },
    { rank: 3, student: { name: "Priya Nair", avatar: 4, flag: "in", faculty: "kin" }, xp: 990 },
    { rank: 4, student: { name: "Marcus Chen", avatar: 2, flag: "cn", faculty: "cs" }, xp: 870 },
    { rank: 5, student: { name: "Leah Gordon", avatar: 1, flag: "ca", faculty: "kin" }, xp: 815 },
    { rank: 6, student: { name: "Hassan Ali", avatar: 3, flag: "pk", faculty: "biz" }, xp: 760 },
    { rank: 7, student: { name: "Fatima Zahra", avatar: 4, flag: "pk", faculty: "cs" }, xp: 705 },
    { rank: 8, student: { name: "Carlos Mendez", avatar: 5, flag: "br", faculty: "kin" }, xp: 650 },
  ],
};
