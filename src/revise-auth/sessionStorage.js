// src/auth/sessionStorage.js
const KEY = "wms_auth_session";

export function saveSession({ user, sessionStartedAt }) {
  localStorage.setItem(KEY, JSON.stringify({ user, sessionStartedAt }));
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(KEY);
}
