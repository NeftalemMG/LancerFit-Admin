// src/api/realtime.js
import { io } from "socket.io-client";
import { useEffect } from "react";
import { APP_CONFIG } from "../data/config";
import { loadTokens } from "./http";

let socket = null;
function socketOrigin() { return APP_CONFIG.API_BASE_URL.replace(/\/api\/?$/, ""); }

export function connectRealtime() {
  if (APP_CONFIG.USE_MOCKS) return null;
  const tokens = loadTokens();
  if (!tokens?.accessToken) return null;
  if (socket) socket.disconnect();
  socket = io(socketOrigin(), { auth: { token: tokens.accessToken }, transports: ["websocket"] });
  return socket;
}

export function disconnectRealtime() {
  if (socket) { socket.disconnect(); socket = null; }
}

export function useRealtime(event, handler) {
  useEffect(() => {
    if (!socket || APP_CONFIG.USE_MOCKS) return undefined;
    socket.on(event, handler);
    return () => socket.off(event, handler);
  }, [event, handler]);
}