import { clearSessionMeta } from './session';

const TOKEN_KEY = 'token';
const WARM_FLOW_PREFIX = 'Warm-';
const WARM_FLOW_TOKEN_NAME_KEY = `${WARM_FLOW_PREFIX}TokenName`;
const WARM_FLOW_FRAMEWORK_KEY = `${WARM_FLOW_PREFIX}Framework`;
const WARM_FLOW_AUTHORIZATION_KEY = `${WARM_FLOW_PREFIX}Authorization`;

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function toBearerToken(token?: string) {
  const value = (token || '').trim();
  if (!value) {
    return '';
  }
  return value.startsWith('Bearer ') ? value : `Bearer ${value}`;
}

export function syncWarmFlowToken(token = getToken()) {
  const bearerToken = toBearerToken(token);
  if (!bearerToken) {
    clearWarmFlowToken();
    return '';
  }

  localStorage.setItem(WARM_FLOW_TOKEN_NAME_KEY, 'Authorization');
  localStorage.setItem(WARM_FLOW_FRAMEWORK_KEY, 'SPRING_BOOT');
  localStorage.setItem(WARM_FLOW_AUTHORIZATION_KEY, bearerToken);
  return bearerToken;
}

export function clearWarmFlowToken() {
  localStorage.removeItem(WARM_FLOW_TOKEN_NAME_KEY);
  localStorage.removeItem(WARM_FLOW_FRAMEWORK_KEY);
  localStorage.removeItem(WARM_FLOW_AUTHORIZATION_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
  syncWarmFlowToken(token);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  clearWarmFlowToken();
  clearSessionMeta();
}
