// src/auth/AuthContext.jsx
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AUTH_CONFIG } from "./authConfig";
import { getJwtExpMs } from "./token";
import { loadSession, saveSession, clearSession } from "./sessionStorage";
import { setAccessToken } from "./apiClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const tokenLogoutTimer = useRef(null);
  const hardLogoutTimer = useRef(null);

  function clearTimers() {
    if (tokenLogoutTimer.current) clearTimeout(tokenLogoutTimer.current);
    if (hardLogoutTimer.current) clearTimeout(hardLogoutTimer.current);
  }

  function scheduleLogout({ accessToken, sessionStartedAt }) {
    clearTimers();

    const now = Date.now();

    // 1) Token expiry logout (based on JWT exp)
    const expMs = accessToken ? getJwtExpMs(accessToken) : null;
    if (expMs) {
      const delay = Math.max(0, expMs - now - AUTH_CONFIG.LOGOUT_EARLY_MS);
      tokenLogoutTimer.current = setTimeout(() => {
        logout();
      }, delay);
    }

    // 2) Hard session timeout (max session age)
    const hardExpiry = (sessionStartedAt || now) + AUTH_CONFIG.MAX_SESSION_AGE_MS;
    const hardDelay = Math.max(0, hardExpiry - now);
    hardLogoutTimer.current = setTimeout(() => {
      logout();
    }, hardDelay);
  }

  // Called after successful login
  function loginSuccess({ user: userFromServer, accessToken }) {
    const sessionStartedAt = Date.now();

    setUser(userFromServer);
    setAccessToken(accessToken);

    saveSession({ user: userFromServer, sessionStartedAt });

    scheduleLogout({ accessToken, sessionStartedAt });
  }

  function logout() {
    clearTimers();
    setUser(null);
    setAccessToken(null);
    clearSession();
  }

  // Hydrate on app start (only user + sessionStartedAt from storage)
  useEffect(() => {
    const stored = loadSession();
    if (stored?.user) {
      setUser(stored.user);

      // IMPORTANT: if you do NOT persist access token, you cannot schedule token-exp logout here.
      // You can still enforce hard session timeout using stored.sessionStartedAt.
      scheduleLogout({ accessToken: null, sessionStartedAt: stored.sessionStartedAt });
    }
    setReady(true);
  }, []);

  return (
    <AuthContext.Provider value={{ ready, user, isAuthenticated: Boolean(user), loginSuccess, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
