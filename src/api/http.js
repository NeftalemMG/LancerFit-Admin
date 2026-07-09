// src/api/http.js
import { APP_CONFIG } from "../data/config";

const TOKEN_KEY = "lancerfit-admin-tokens";

export function saveTokens({ accessToken, refreshToken }) {
  const current = loadTokens() || {};
  const next = {
    accessToken: accessToken ?? current.accessToken,
    refreshToken: refreshToken ?? current.refreshToken,
  };
  sessionStorage.setItem(TOKEN_KEY, JSON.stringify(next));
}

export function loadTokens() {
  try {
    const raw = sessionStorage.getItem(TOKEN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function clearTokens() { sessionStorage.removeItem(TOKEN_KEY); }

function apiError(message) {
  const err = new Error(message || "Request failed");
  err.handled = true;
  return err;
}

async function parse(res) {
  const raw = await res.text();
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return { message: raw }; }
}

async function refreshAccessToken() {
  const tokens = loadTokens();
  if (!tokens?.refreshToken) return false;
  const res = await fetch(`${APP_CONFIG.API_BASE_URL}/auth/refresh`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: tokens.refreshToken }),
  });
  if (!res.ok) return false;
  const data = await parse(res);
  if (!data?.accessToken) return false;
  saveTokens({ accessToken: data.accessToken });
  return true;
}

export async function apiRequest(path, { method = "GET", body, auth = true, _retried = false } = {}) {
  const tokens = loadTokens();
  const headers = { "Content-Type": "application/json" };
  if (auth && tokens?.accessToken) headers.Authorization = `Bearer ${tokens.accessToken}`;
  const res = await fetch(`${APP_CONFIG.API_BASE_URL}${path}`, {
    method, headers, body: body != null ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401 && auth && !_retried) {
    const ok = await refreshAccessToken();
    if (ok) return apiRequest(path, { method, body, auth, _retried: true });
  }
  const data = await parse(res);
  if (!res.ok) throw apiError(data?.message);
  return data;
}