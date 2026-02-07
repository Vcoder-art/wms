// src/auth/AuthContext.jsx
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { AUTH_CONFIG } from "./authConfig";
import { getJwtExpMs } from "./token";
import { loadSession, saveSession, clearSession } from "./sessionStorage";
import { Routing } from "../utils/routing"

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const tokenLogoutTimer = useRef(null);

  function clearTimers() {
    if (tokenLogoutTimer.current) clearTimeout(tokenLogoutTimer.current);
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
  }

  // Called after successful login
  function loginSuccess({ user: userFromServer }) {
    const sessionStartedAt = Date.now();

    setUser(userFromServer);

    saveSession({ user: userFromServer, sessionStartedAt });

    scheduleLogout({ accessToken: userFromServer.token, sessionStartedAt });
    Routing.navigate("/")
  }

  function logout() {
    clearTimers();
    setUser(null);
    clearSession();
  }

  // Hydrate on app start (only user + sessionStartedAt from storage)
  useEffect(() => {
    const stored = loadSession();
    if (stored?.user) {
      setUser(stored.user);

      // IMPORTANT: if you do NOT persist access token, you cannot schedule token-exp logout here.
      // You can still enforce hard session timeout using stored.sessionStartedAt.
      scheduleLogout({ accessToken: stored.user.token, sessionStartedAt: stored.sessionStartedAt });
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
