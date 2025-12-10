// src/auth/apiClient.js
let accessToken = null;

export function setAccessToken(token) {
  accessToken = token || null;
}

export function getAccessToken() {
  return accessToken;
}

export async function apiFetch(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const res = await fetch(path, { ...options, headers });

  if (res.status === 401) {
    throw new Error("UNAUTHORIZED");
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "Request failed");

  return data;
}
