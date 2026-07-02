// Single integration point between the UI and data. Every page talks to this
// module, never to the data files directly. When the real backend is hosted,
// set USE_MOCKS to false in src/data/config.js and replace the bodies below
// with fetch calls to API_BASE_URL. Function signatures should not change.
//
// Mock state is held in memory and seeded from src/data/*. A small artificial
// delay keeps loading states honest.

import { APP_CONFIG } from "../data/config";
import { ADMIN_USERS } from "../data/admins";
import { CHALLENGES } from "../data/challenges";
import { QUEST_BANK } from "../data/questBank";
import { ACTIVITY_AREAS, OTHER_LOGGED_ACTIVITIES, EXPLORATION_BONUSES } from "../data/activities";
import { CHALLENGE_IMAGE_FALLBACK } from "../data/challengeImages";
import { PENDING_VALIDATIONS, VALIDATION_HISTORY } from "../data/validations";
import { CHALLENGE_LEADERBOARDS, WEEKLY_XP_LEADERBOARD } from "../data/leaderboards";

const clone = (v) => JSON.parse(JSON.stringify(v));
const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

// In-memory stores, seeded once per session.
const db = {
  admins: clone(ADMIN_USERS),
  challenges: clone(CHALLENGES),
  questBank: clone(QUEST_BANK),
  questOverrides: {}, // dateKey -> array of quest ids selected for that day
  areas: clone(ACTIVITY_AREAS),
  bonuses: clone(EXPLORATION_BONUSES),
  otherActivities: clone(OTHER_LOGGED_ACTIVITIES),
  pendingValidations: clone(PENDING_VALIDATIONS),
  validationHistory: clone(VALIDATION_HISTORY),
  leaderboards: clone(CHALLENGE_LEADERBOARDS),
  weekly: clone(WEEKLY_XP_LEADERBOARD),
  notifications: [],
};

function fail(message) {
  const err = new Error(message);
  err.handled = true;
  return err;
}

// ---------------------------------------------------------------- auth

export async function login(email, password) {
  await delay();
  if (!email || !password) throw fail("Enter both an email and a password.");
  const user = db.admins.find(
    (a) => a.email.toLowerCase() === email.trim().toLowerCase()
  );
  if (!user) throw fail("No admin account exists for that email.");
  if (user.password !== password) throw fail("That password is incorrect.");
  const { password: _pw, ...safe } = user;
  return safe;
}

export async function listAdmins() {
  await delay();
  return db.admins.map(({ password, ...a }) => a);
}

export async function createAdmin({ name, email, role, password }) {
  await delay();
  if (!name?.trim()) throw fail("Admin name is required.");
  if (!/^[^@\s]+@uwindsor\.ca$/i.test(email || ""))
    throw fail("Admin email must be a uwindsor.ca address.");
  if (db.admins.some((a) => a.email.toLowerCase() === email.toLowerCase()))
    throw fail("An admin with that email already exists.");
  if ((password || "").length < 8)
    throw fail("Password must be at least 8 characters.");
  const admin = {
    id: `adm-${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    role: role || "TLC Staff",
    password,
    createdAt: new Date().toISOString(),
  };
  db.admins.push(admin);
  const { password: _pw, ...safe } = admin;
  return safe;
}

export async function removeAdmin(id, currentAdminId) {
  await delay();
  if (id === currentAdminId)
    throw fail("You cannot remove the account you are signed in with.");
  const idx = db.admins.findIndex((a) => a.id === id);
  if (idx === -1) throw fail("That admin account no longer exists.");
  db.admins.splice(idx, 1);
  return true;
}

// ---------------------------------------------------------------- challenges

export async function listChallenges() {
  await delay();
  return clone(db.challenges);
}

export async function createChallenge(input) {
  await delay();
  const required = ["title", "type", "goal", "unit", "startDate", "endDate"];
  for (const key of required) {
    if (!input[key] || String(input[key]).trim() === "")
      throw fail(`Challenge ${key === "startDate" ? "start date" : key === "endDate" ? "end date" : key} is required.`);
  }
  if (new Date(input.endDate) < new Date(input.startDate))
    throw fail("End date cannot be before the start date.");
  const podium = input.podium || clone(APP_CONFIG.DEFAULT_PODIUM_POINTS);
  for (const place of ["first", "second", "third"]) {
    const v = Number(podium[place]);
    if (!Number.isFinite(v) || v < 0)
      throw fail(`Podium points for ${place} place must be zero or more.`);
  }
  const challenge = {
    id: `ch-${Date.now()}`,
    title: input.title.trim(),
    type: input.type,
    goal: Number(input.goal),
    unit: input.unit.trim(),
    description: (input.description || "").trim(),
    startDate: input.startDate,
    endDate: input.endDate,
    xpReward: Number(input.xpReward) || Number(podium.first),
    podium: {
      first: Number(podium.first),
      second: Number(podium.second),
      third: Number(podium.third),
    },
    requiresValidation: !!input.requiresValidation,
    imageUrl: input.imageUrl || CHALLENGE_IMAGE_FALLBACK,
    status: "active",
    participants: 0,
    createdBy: input.createdBy || "Administrator",
  };
  db.challenges.unshift(challenge);

  // Backend hook: POST /notifications/broadcast fires here so every app user
  // is told a new challenge is live.
  const notification = {
    id: `ntf-${Date.now()}`,
    type: "challenge_created",
    message: `New challenge live: ${challenge.title}`,
    sentTo: "all users",
    sentAt: new Date().toISOString(),
  };
  db.notifications.unshift(notification);

  return { challenge, notification };
}

export async function deleteChallenge(id) {
  await delay();
  const idx = db.challenges.findIndex((c) => c.id === id);
  if (idx === -1) throw fail("That challenge no longer exists.");
  db.challenges.splice(idx, 1);
  return true;
}

export async function listNotifications() {
  await delay(120);
  return clone(db.notifications);
}

// ---------------------------------------------------------------- validations

export async function listPendingValidations() {
  await delay();
  return clone(db.pendingValidations);
}

export async function listValidationHistory() {
  await delay();
  return clone(db.validationHistory);
}

export async function decideValidation(id, decision, decidedBy, reason = "") {
  await delay();
  const idx = db.pendingValidations.findIndex((v) => v.id === id);
  if (idx === -1) throw fail("That submission was already handled.");
  if (decision === "rejected" && !reason.trim())
    throw fail("A short reason is required when rejecting a submission.");
  const [item] = db.pendingValidations.splice(idx, 1);
  db.validationHistory.unshift({
    id: `val-h-${Date.now()}`,
    challengeTitle: item.challengeTitle,
    student: item.student,
    claimed: item.claimed,
    unit: item.unit,
    decidedAt: new Date().toISOString(),
    decidedBy,
    status: decision,
    ...(decision === "rejected" ? { reason: reason.trim() } : {}),
  });
  return true;
}

// ---------------------------------------------------------------- quests

export async function listQuestBank() {
  await delay();
  return clone(db.questBank);
}

export async function addQuest({ title, xp, category }) {
  await delay();
  if (!title?.trim()) throw fail("Quest title is required.");
  const points = Number(xp);
  if (!Number.isFinite(points) || points <= 0)
    throw fail("Quest XP must be a positive number.");
  const quest = {
    id: `q-${Date.now()}`,
    title: title.trim(),
    xp: points,
    category: category || "Lifestyle",
  };
  db.questBank.push(quest);
  return quest;
}

export async function removeQuest(id) {
  await delay();
  const idx = db.questBank.findIndex((q) => q.id === id);
  if (idx === -1) throw fail("That quest no longer exists.");
  if (db.questBank.length <= APP_CONFIG.DAILY_QUEST_COUNT)
    throw fail(
      `The bank needs at least ${APP_CONFIG.DAILY_QUEST_COUNT} quests for the daily rotation.`
    );
  db.questBank.splice(idx, 1);
  return true;
}

// Deterministic daily selection: same 3 quests all day without storage,
// unless the admin has overridden that date.
export async function getDailyQuests(dateKey) {
  await delay();
  const override = db.questOverrides[dateKey];
  if (override) {
    return override
      .map((id) => db.questBank.find((q) => q.id === id))
      .filter(Boolean);
  }
  const bank = db.questBank;
  if (bank.length === 0) return [];
  let seed = 0;
  for (const ch of dateKey) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const picked = [];
  const pool = [...bank];
  const count = Math.min(APP_CONFIG.DAILY_QUEST_COUNT, pool.length);
  for (let i = 0; i < count; i++) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const idx = seed % pool.length;
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

export async function setDailyQuests(dateKey, questIds) {
  await delay();
  if (!Array.isArray(questIds) || questIds.length === 0)
    throw fail("Select at least one quest for the day.");
  if (questIds.length > 5)
    throw fail("A day can carry at most 5 quests.");
  db.questOverrides[dateKey] = [...questIds];
  return getDailyQuests(dateKey);
}

export async function clearDailyOverride(dateKey) {
  await delay();
  delete db.questOverrides[dateKey];
  return getDailyQuests(dateKey);
}

// ---------------------------------------------------------------- activities

export async function listActivityAreas() {
  await delay();
  return clone(db.areas);
}

export async function listExplorationBonuses() {
  await delay(120);
  return clone(db.bonuses);
}

export async function listOtherActivities() {
  await delay();
  return clone(db.otherActivities);
}

export async function addArea(name) {
  await delay();
  if (!name?.trim()) throw fail("Area name is required.");
  if (db.areas.some((a) => a.name.toLowerCase() === name.trim().toLowerCase()))
    throw fail("An area with that name already exists.");
  const area = { id: `area-${Date.now()}`, name: name.trim(), activities: [] };
  db.areas.push(area);
  return clone(area);
}

export async function removeArea(areaId) {
  await delay();
  const idx = db.areas.findIndex((a) => a.id === areaId);
  if (idx === -1) throw fail("That area no longer exists.");
  db.areas.splice(idx, 1);
  return true;
}

export async function addActivityToArea(areaId, name) {
  await delay();
  if (!name?.trim()) throw fail("Activity name is required.");
  const area = db.areas.find((a) => a.id === areaId);
  if (!area) throw fail("That area no longer exists.");
  if (area.activities.some((x) => x.name.toLowerCase() === name.trim().toLowerCase()))
    throw fail("That activity already exists in this area.");
  const activity = { id: `act-${Date.now()}`, name: name.trim() };
  area.activities.push(activity);
  return clone(activity);
}

export async function removeActivity(areaId, activityId) {
  await delay();
  const area = db.areas.find((a) => a.id === areaId);
  if (!area) throw fail("That area no longer exists.");
  const idx = area.activities.findIndex((x) => x.id === activityId);
  if (idx === -1) throw fail("That activity no longer exists.");
  area.activities.splice(idx, 1);
  return true;
}

export async function promoteOtherActivity(id, areaId) {
  await delay();
  const other = db.otherActivities.find((o) => o.id === id);
  if (!other) throw fail("That entry no longer exists.");
  if (!areaId) throw fail("Choose an area to promote this activity into.");
  await addActivityToArea(areaId, other.name);
  const idx = db.otherActivities.findIndex((o) => o.id === id);
  if (idx !== -1) db.otherActivities.splice(idx, 1);
  return true;
}

// ---------------------------------------------------------------- leaderboards

export async function listChallengeLeaderboards() {
  await delay();
  return clone(db.leaderboards);
}

export async function getChallenge(id) {
  await delay();
  const challenge = db.challenges.find((c) => c.id === id);
  if (!challenge) throw fail("That challenge no longer exists.");
  return clone(challenge);
}

// Returns the standings for one challenge. Completed challenges have a stored
// board; active ones return a live-standings shape the UI can label as such.
export async function getChallengeLeaderboard(id) {
  await delay();
  const board = db.leaderboards.find((b) => b.challengeId === id);
  return board ? clone(board) : null;
}

export async function getWeeklyLeaderboard() {
  await delay();
  return clone(db.weekly);
}
