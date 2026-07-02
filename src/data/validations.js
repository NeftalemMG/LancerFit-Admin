// Validation queue for staff-supervised challenges. Each submission carries the
// student's identity fields (avatar variant, country flag, faculty) so the
// reviewer sees exactly who they are approving, matching the app's frontend.

export const PENDING_VALIDATIONS = [
  {
    id: "val-01",
    challengeId: "ch-101",
    challengeTitle: "Push-up Gauntlet",
    student: { name: "Daniel Okafor", studentId: "dokafor", avatar: 5, flag: "ng", faculty: "eng" },
    claimed: 45,
    unit: "push-ups",
    submittedAt: "2026-07-01T10:24:00Z",
    location: "TLC Weight Room",
    status: "pending",
  },
  {
    id: "val-02",
    challengeId: "ch-101",
    challengeTitle: "Push-up Gauntlet",
    student: { name: "Maya Tremblay", studentId: "tremblm", avatar: 1, flag: "ca", faculty: "kin" },
    claimed: 52,
    unit: "push-ups",
    submittedAt: "2026-07-01T09:48:00Z",
    location: "TLC Weight Room",
    status: "pending",
  },
  {
    id: "val-03",
    challengeId: "ch-101",
    challengeTitle: "Push-up Gauntlet",
    student: { name: "Hassan Ali", studentId: "alih21", avatar: 3, flag: "pk", faculty: "biz" },
    claimed: 38,
    unit: "push-ups",
    submittedAt: "2026-06-30T16:05:00Z",
    location: "TLC Weight Room",
    status: "pending",
  },
  {
    id: "val-04",
    challengeId: "ch-101",
    challengeTitle: "Push-up Gauntlet",
    student: { name: "Wei Chen", studentId: "chenw4", avatar: 2, flag: "cn", faculty: "cs" },
    claimed: 41,
    unit: "push-ups",
    submittedAt: "2026-06-30T14:12:00Z",
    location: "TLC Weight Room",
    status: "pending",
  },
];

export const VALIDATION_HISTORY = [
  {
    id: "val-h-01",
    challengeTitle: "Deadlift Open",
    student: { name: "Priya Nair", avatar: 4, flag: "in", faculty: "kin" },
    claimed: 140,
    unit: "kg",
    decidedAt: "2026-03-28T13:00:00Z",
    decidedBy: "Mike McMahon",
    status: "approved",
  },
  {
    id: "val-h-02",
    challengeTitle: "Deadlift Open",
    student: { name: "Jordan Lee", avatar: 0, flag: "ca", faculty: "sci" },
    claimed: 200,
    unit: "kg",
    decidedAt: "2026-03-27T15:20:00Z",
    decidedBy: "Sandra Ondracka",
    status: "rejected",
    reason: "No staff witness recorded",
  },
];
