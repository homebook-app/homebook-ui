<template>
  <div class="homebook-app">
    <div class="app-shell glass-panel">
      <AppHeader @toggle-sidebar="sidebarVisible = true" />
      <div class="app-body">
        <AppSidebar class="desktop-sidebar" />
        <main class="app-content">
          <RouterView />
        </main>
      </div>
      <AppFooter />
    </div>
    <Drawer v-model:visible="sidebarVisible" position="left" class="mobile-sidebar">
      <template #header>
        <div class="drawer-brand">
          <span class="eyebrow">Navigation</span>
          <strong>Homebook UI</strong>
        </div>
      </template>
      <AppSidebar mobile @navigate="sidebarVisible = false" />
    </Drawer>
  </div>
</template>

<script setup lang="ts">
import Drawer from 'primevue/drawer'
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import AppFooter from './AppFooter.vue'
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'

const sidebarVisible = ref(false)
</script>

<style scoped>
.app-shell {
  min-height: calc(100vh - 2.5rem);
  display: grid;
  grid-template-rows: auto 1fr auto;
  padding: 1rem;
  background: var(--hb-shell-bg);
  border: 1px solid var(--hb-shell-border);
  border-radius: var(--hb-radius-shell);
  box-shadow: var(--hb-shell-shadow);
}

.app-body {
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, var(--hb-sidebar-width)) minmax(0, 1fr);
  gap: 1rem;
  padding-top: 0.5rem;
}

.app-content {
  min-width: 0;
  min-height: 0;
  padding: 0.4rem 0 0;
}

.mobile-sidebar {
  width: min(92vw, 22rem);
}

.drawer-brand {
  display: grid;
  gap: 0.25rem;
}

@media (max-width: 1080px) {
  .app-shell {
    min-height: calc(100vh - 1.5rem);
    padding: 0.75rem;
  }

  .app-body {
    grid-template-columns: 1fr;
  }

  .desktop-sidebar {
    display: none;
  }
}
</style>
