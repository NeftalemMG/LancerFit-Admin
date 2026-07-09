// src/api/client.js
import { APP_CONFIG } from "../data/config";
import { apiRequest, saveTokens, clearTokens } from "./http";
import * as mock from "./mockClient";

const useMocks = () => APP_CONFIG.USE_MOCKS;

// ---- auth ----
export async function login(email, password) {
  if (useMocks()) return mock.login(email, password);
  const data = await apiRequest("/admin/login", { method: "POST", body: { email, password }, auth: false });
  saveTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data.admin;
}
export function logout() { clearTokens(); }
export async function listAdmins() {
  if (useMocks()) return mock.listAdmins();
  const data = await apiRequest("/admin"); return data.admins;
}
export async function createAdmin(input) {
  if (useMocks()) return mock.createAdmin(input);
  const data = await apiRequest("/admin", { method: "POST", body: input }); return data.admin;
}
export async function removeAdmin(id, currentAdminId) {
  if (useMocks()) return mock.removeAdmin(id, currentAdminId);
  await apiRequest(`/admin/${id}`, { method: "DELETE" }); return true;
}

// ---- challenges ----
export async function listChallenges() {
  if (useMocks()) return mock.listChallenges();
  const data = await apiRequest("/challenge/all"); return data.challenges;
}
export async function getChallenge(id) {
  if (useMocks()) return mock.getChallenge(id);
  const data = await apiRequest("/challenge/all");
  const found = data.challenges.find((c) => String(c.id) === String(id));
  if (!found) throw new Error("That challenge no longer exists.");
  return found;
}
export async function createChallenge(input) {
  if (useMocks()) return mock.createChallenge(input);
  const data = await apiRequest("/challenge/add", { method: "POST", body: input });
  return { challenge: data.challenge, notification: null };
}
export async function deleteChallenge(id) {
  if (useMocks()) return mock.deleteChallenge(id);
  await apiRequest(`/challenge/${id}`, { method: "DELETE" }); return true;
}
export async function listNotifications() {
  if (useMocks()) return mock.listNotifications();
  return [];
}

// ---- validations ----
export async function listPendingValidations() {
  if (useMocks()) return mock.listPendingValidations();
  const data = await apiRequest("/participants/pending");
  return data.pending.map((p) => ({
    id: p.participantId, challengeId: p.challenge.id, challengeTitle: p.challenge.title,
    student: { name: p.student.name, studentId: p.student.email?.split("@")[0], faculty: p.student.faculty },
    claimed: p.claimed, unit: p.challenge.unit, submittedAt: p.submittedAt, status: "pending",
  }));
}
export async function listValidationHistory() {
  if (useMocks()) return mock.listValidationHistory();
  return [];
}
export async function decideValidation(id, decision, decidedBy, reason = "") {
  if (useMocks()) return mock.decideValidation(id, decision, decidedBy, reason);
  const path = decision === "approved" ? `/participants/${id}/approve` : `/participants/${id}/reject`;
  await apiRequest(path, { method: "PATCH", body: { reason } }); return true;
}

// ---- quests ----
export async function listQuestBank() {
  if (useMocks()) return mock.listQuestBank();
  const data = await apiRequest("/quest"); return data.quests;
}
export async function addQuest(input) {
  if (useMocks()) return mock.addQuest(input);
  const data = await apiRequest("/quest", { method: "POST", body: input }); return data.quest;
}
export async function removeQuest(id) {
  if (useMocks()) return mock.removeQuest(id);
  await apiRequest(`/quest/${id}`, { method: "DELETE" }); return true;
}
export async function getDailyQuests(dateKey) {
  if (useMocks()) return mock.getDailyQuests(dateKey);
  const data = await apiRequest(`/quest/daily?date=${encodeURIComponent(dateKey)}`); return data.quests;
}
export async function setDailyQuests(dateKey, questIds) {
  if (useMocks()) return mock.setDailyQuests(dateKey, questIds);
  await apiRequest("/quest/daily", { method: "PUT", body: { date: dateKey, questIds } });
  return getDailyQuests(dateKey);
}
export async function clearDailyOverride(dateKey) {
  if (useMocks()) return mock.clearDailyOverride(dateKey);
  await apiRequest(`/quest/daily/${encodeURIComponent(dateKey)}`, { method: "DELETE" });
  return getDailyQuests(dateKey);
}

// ---- activities ----
export async function listActivityAreas() {
  if (useMocks()) return mock.listActivityAreas();
  const data = await apiRequest("/area"); return data.areas;
}
export async function listExplorationBonuses() {
  if (useMocks()) return mock.listExplorationBonuses();
  return [];
}
export async function listOtherActivities() {
  if (useMocks()) return mock.listOtherActivities();
  return [];
}
export async function addArea(name) {
  if (useMocks()) return mock.addArea(name);
  const data = await apiRequest("/area", { method: "POST", body: { name } }); return data.area;
}
export async function removeArea(areaId) {
  if (useMocks()) return mock.removeArea(areaId);
  await apiRequest(`/area/${areaId}`, { method: "DELETE" }); return true;
}
export async function addActivityToArea(areaId, name) {
  if (useMocks()) return mock.addActivityToArea(areaId, name);
  const data = await apiRequest(`/area/${areaId}/activity`, { method: "POST", body: { name } });
  return data.activity;
}
export async function removeActivity(areaId, activityId) {
  if (useMocks()) return mock.removeActivity(areaId, activityId);
  await apiRequest(`/area/${areaId}/activity/${activityId}`, { method: "DELETE" }); return true;
}
export async function promoteOtherActivity(id, areaId) {
  if (useMocks()) return mock.promoteOtherActivity(id, areaId);
  return true;
}

// ---- leaderboards ----
export async function listChallengeLeaderboards() {
  if (useMocks()) return mock.listChallengeLeaderboards();
  const challenges = await listChallenges();
  const boards = await Promise.all(challenges.map(async (c) => {
    const data = await apiRequest(`/challenge/${c.id}/leaderboard`);
    return { challengeId: c.id, challengeTitle: c.title, entries: data.leaderboard };
  }));
  return boards;
}
export async function getChallengeLeaderboard(id) {
  if (useMocks()) return mock.getChallengeLeaderboard(id);
  const data = await apiRequest(`/challenge/${id}/leaderboard`);
  return { challengeId: id, entries: data.leaderboard };
}
export async function getWeeklyLeaderboard() {
  if (useMocks()) return mock.getWeeklyLeaderboard();
  const data = await apiRequest("/user/all");
  return (data.data || [])
    .map((u) => ({ name: `${u.firstName} ${u.lastName}`, xp: u.totalXp }))
    .sort((a, b) => b.xp - a.xp).slice(0, 20);
}