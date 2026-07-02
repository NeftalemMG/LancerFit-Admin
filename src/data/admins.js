// Mock admin accounts. Replace with the backend /auth endpoints when live.
// The seeded account below is the one to sign in with during development.

export const ADMIN_USERS = [
  {
    id: "adm-001",
    name: "Sandra Ondracka",
    email: "admin@uwindsor.ca",
    password: "LancerAdmin2026",
    role: "Administrator",
    createdAt: "2026-01-10T09:00:00Z",
  },
  {
    id: "adm-002",
    name: "Mike McMahon",
    email: "mmcmahon@uwindsor.ca",
    password: "TLCStaff2026",
    role: "TLC Staff",
    createdAt: "2026-02-02T14:30:00Z",
  },
];
