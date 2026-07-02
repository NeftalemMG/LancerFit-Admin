### LancerFit Admin Console

Web dashboard for Toldo Lancer Centre staff. Runs standalone on mock data until the backend is hosted.

#### Setup

```
npm install
npm run dev
```

Opens at http://localhost:5173.

#### Sign in

```
Email:    admin@uwindsor.ca
Password: LancerAdmin2026
```

A second seeded account (TLC Staff role) exists in `src/data/admins.js`.

#### Logo

Drop the official shield PNG into `public/logo.png` and it is used everywhere. Until then a built-in SVG recreation renders.

#### Connecting the real backend

All data flows through `src/api/client.js`. Every page calls this module and never touches mock files directly. To go live: set `USE_MOCKS` to `false` and `API_BASE_URL` in `src/data/config.js`, then replace the function bodies in `client.js` with fetch calls. Signatures stay the same, so no page code changes.

#### File map

| Path | What it does |
| --- | --- |
| `src/data/config.js` | App config: API base URL, login video URL, default podium points, daily quest count |
| `src/data/admins.js` | Seeded admin accounts, including the sign-in above |
| `src/data/challenges.js` | Mock challenge records and the activity type list |
| `src/data/questBank.js` | The 30-quest daily quest bank and quest categories |
| `src/data/activities.js` | TLC activity catalog plus activities students logged as Other |
| `src/data/validations.js` | Pending validation queue and decision history |
| `src/data/leaderboards.js` | Past challenge standings and the weekly XP board |
| `src/api/client.js` | The only integration point between UI and data; swap here for the live backend |
| `src/api/seasons.js` | Derives season labels (Fall 2026 etc) from challenge dates; date helpers |
| `src/components/Logo.jsx` | Shield logo, PNG with SVG fallback |
| `src/components/Icon.jsx` | Custom hand-drawn SVG icon set, no icon libraries |
| `src/components/Toast.jsx` | App-wide error and success messages |
| `src/components/ErrorBoundary.jsx` | Catches page crashes so the shell survives |
| `src/components/ConfirmDialog.jsx` | Confirmation modal, with typed confirmation for destructive deletes |
| `src/components/Sidebar.jsx` | Left vertical navigation |
| `src/pages/Login.jsx` | Single-viewport video hero with the auth card |
| `src/pages/Overview.jsx` | Stats, weekly leaders, recent broadcasts |
| `src/pages/Challenges.jsx` | All challenges grouped by season, with removal |
| `src/pages/CreateChallenge.jsx` | Challenge creation with podium points editor; publishing broadcasts to all users |
| `src/pages/Validations.jsx` | Approve or reject staff-witnessed results before they hit the leaderboard |
| `src/pages/Leaderboards.jsx` | Past podiums and full standings per challenge, plus the weekly board |
| `src/pages/Quests.jsx` | Today's 3-quest rotation, per-slot overrides, bank management |
| `src/pages/Activities.jsx` | TLC catalog with guarded deletion, Other-logged activity promotion |
| `src/pages/Settings.jsx` | Admin account management and platform defaults |

#### Behaviour notes

Seasons are never stored; they are computed from each challenge's start date, so grouping stays correct as dates change. The daily quest selection is deterministic per date, so the same 3 quests show all day without any storage, and admins can override any single day. Every recoverable error surfaces as a small toast; render crashes are contained per page by error boundaries.

#### Added in this revision

Challenges now carry images. On the create page you pick from type-matched suggestions, paste a URL, or upload a file; the image shows on the challenge cards and the live preview. Empty the arrays in `src/data/challengeImages.js` to drop the built-in suggestions. Each season group is headed by a custom SVG crest from `src/components/SeasonBadge.jsx`.

Validation and leaderboard screens render each student's identity (knight avatar, country flag, faculty crest) via `src/components/StudentIdentity.jsx`, backed by `KnightAvatar.jsx` and `Glyphs.jsx` ported from the mobile prototype.

Activities are organised the way Sandra described: facility areas (Pool, Fitness Centre, Group Fitness, Open Rec and Courts, Intramural Leagues) each holding the specific activities students can log. Scoring is uniform at 1 point per minute, so there is no per-activity points field. Areas and activities are added and removed inline; removal is guarded with typed confirmation. Facility exploration bonuses are listed alongside. All of this lives in `src/data/activities.js`.

The browser tab icon is the shield at `public/favicon.svg`. The login hero video is set in `src/data/config.js`; if it fails to load the page falls back to an animated navy gradient.
