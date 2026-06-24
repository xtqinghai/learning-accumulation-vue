import { ElMessage } from 'element-plus';
import router from '@/router';
import { useUserStore } from '@/store/user';
import { getSessionActiveTimeoutMs } from '@/utils/session';

const ACTIVITY_EVENTS = ['click', 'keydown', 'mousemove', 'mousedown', 'scroll', 'touchstart'];

let timer: number | null = null;
let initialized = false;
let handlingExpired = false;

function clearIdleTimer() {
  if (timer !== null) {
    window.clearTimeout(timer);
    timer = null;
  }
}

function handleIdleExpired() {
  if (handlingExpired) {
    return;
  }

  handlingExpired = true;
  const userStore = useUserStore();
  const redirect = router.currentRoute.value.fullPath;

  userStore.logout(false);
  ElMessage.warning('登录状态已过期，请重新登录');
  void router.replace({
    path: '/login',
    query: redirect && redirect !== '/login' ? { redirect } : undefined
  });

  window.setTimeout(() => {
    handlingExpired = false;
  }, 300);
}

export function resetIdleSessionTimer() {
  clearIdleTimer();

  const timeoutMs = getSessionActiveTimeoutMs();
  if (!timeoutMs) {
    return;
  }

  timer = window.setTimeout(() => {
    handleIdleExpired();
  }, timeoutMs);
}

export function startIdleSessionWatcher() {
  if (initialized) {
    resetIdleSessionTimer();
    return;
  }

  initialized = true;
  ACTIVITY_EVENTS.forEach((eventName) => {
    window.addEventListener(eventName, resetIdleSessionTimer, { passive: true });
  });
  resetIdleSessionTimer();
}
