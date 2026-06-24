const TOKEN_KEY = 'token';
const SESSION_EXPIRES_AT_KEY = 'session.expiresAt';
const SESSION_ACTIVE_TIMEOUT_KEY = 'session.activeTimeoutSeconds';

function now() {
  return Date.now();
}

export function saveSessionMeta(expiresInSeconds?: number, activeTimeoutSeconds?: number) {
  if (typeof expiresInSeconds === 'number' && expiresInSeconds > 0) {
    localStorage.setItem(SESSION_EXPIRES_AT_KEY, String(now() + expiresInSeconds * 1000));
  } else {
    localStorage.removeItem(SESSION_EXPIRES_AT_KEY);
  }

  if (typeof activeTimeoutSeconds === 'number' && activeTimeoutSeconds > 0) {
    localStorage.setItem(SESSION_ACTIVE_TIMEOUT_KEY, String(activeTimeoutSeconds));
  } else {
    localStorage.removeItem(SESSION_ACTIVE_TIMEOUT_KEY);
  }
}

export function clearSessionMeta() {
  localStorage.removeItem(SESSION_EXPIRES_AT_KEY);
  localStorage.removeItem(SESSION_ACTIVE_TIMEOUT_KEY);
}

export function getSessionActiveTimeoutMs() {
  const value = Number(localStorage.getItem(SESSION_ACTIVE_TIMEOUT_KEY) || '0');
  return Number.isFinite(value) && value > 0 ? value * 1000 : 0;
}

export function isSessionExpired() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    return false;
  }

  const expiresAt = Number(localStorage.getItem(SESSION_EXPIRES_AT_KEY) || '0');
  return Number.isFinite(expiresAt) && expiresAt > 0 ? now() >= expiresAt : false;
}
