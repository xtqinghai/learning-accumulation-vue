<template>
  <div class="layout-root">
    <transition name="layout-fade">
      <div
        v-if="showSidebarMask"
        class="layout-mask"
        @click="appStore.closeSidebar()"
      ></div>
    </transition>

    <aside
      class="layout-sidebar"
      :class="{
        'is-collapsed': isCollapsed,
        'is-mobile': appStore.isMobile,
        'is-opened': showSidebar
      }"
    >
      <Sidebar />
    </aside>

    <main class="layout-main">
      <header class="layout-header">
        <Navbar />
      </header>

      <section class="layout-content">
        <div class="layout-page">
          <router-view v-slot="{ Component, route: currentRoute }">
            <component
              :is="Component"
              v-if="Component"
              :key="currentRoute.fullPath"
            />
          </router-view>
        </div>
      </section>
    </main>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import Navbar from './components/Navbar.vue';
import Sidebar from './components/Sidebar.vue';
import { useAppStore } from '@/store/app';

defineOptions({ name: 'MainLayout' });

const MOBILE_BREAKPOINT = 992;

const appStore = useAppStore();
const route = useRoute();

const isCollapsed = computed(() => !appStore.isMobile && appStore.sidebarCollapsed);
const showSidebar = computed(() => (appStore.isMobile ? appStore.sidebarOpened : true));
const showSidebarMask = computed(() => appStore.isMobile && appStore.sidebarOpened);

function syncViewportState() {
  appStore.setMobile(window.innerWidth < MOBILE_BREAKPOINT);
}

watch(
  () => route.fullPath,
  () => {
    if (appStore.isMobile) {
      appStore.closeSidebar();
    }
  }
);

onMounted(() => {
  syncViewportState();
  window.addEventListener('resize', syncViewportState);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', syncViewportState);
});
</script>

<style scoped>
.layout-root {
  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(37, 99, 235, 0.08), transparent 24%),
    radial-gradient(circle at bottom right, rgba(14, 165, 233, 0.08), transparent 22%),
    var(--app-bg);
}

.layout-sidebar {
  position: relative;
  z-index: 20;
  width: var(--sidebar-width);
  flex-shrink: 0;
  contain: layout paint style;
  transform: translateZ(0);
  transition: width 0.14s linear, transform 0.14s linear;
}

.layout-sidebar.is-collapsed {
  width: var(--sidebar-collapsed-width);
}

.layout-sidebar.is-mobile {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(82vw, 288px);
  transform: translateX(-100%);
}

.layout-sidebar.is-mobile.is-opened {
  transform: translateX(0);
}

.layout-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.layout-header {
  position: sticky;
  top: 0;
  z-index: 12;
}

.layout-content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: var(--content-padding);
}

.layout-page {
  width: 100%;
  max-width: var(--content-max-width);
  min-height: 0;
  margin: 0 auto;
}

.layout-mask {
  position: fixed;
  inset: 0;
  z-index: 18;
  background: rgba(15, 23, 42, 0.48);
  backdrop-filter: blur(2px);
}

.layout-fade-enter-active,
.layout-fade-leave-active {
  transition: opacity 0.2s ease;
}

.layout-fade-enter-from,
.layout-fade-leave-to {
  opacity: 0;
}

@media (max-width: 992px) {
  .layout-content {
    padding-top: 14px;
  }
}

@media (max-width: 768px) {
  .layout-content {
    padding-top: 10px;
  }
}
</style>
