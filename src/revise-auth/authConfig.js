// src/auth/authConfig.js
export const AUTH_CONFIG = {
  // Max total session time (hard logout): adjust as needed
  MAX_SESSION_AGE_MS: 8 * 60 * 60 * 1000, // 8 hours

  // For access-token expiration: logout exactly at exp (or a few sec earlier)
  LOGOUT_EARLY_MS: 0, // set 5000 to logout 5s before exp if you want
};
