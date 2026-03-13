<template>
  <aside :class="['sidebar', 'glass-panel', { mobile }]">
    <div class="sidebar-intro">
      <span class="eyebrow">System</span>
      <h2>Routes & Demos</h2>
      <p>Navigation und Startkacheln kommen aus einer zentralen Datei und lassen sich schnell anpassen.</p>
    </div>

    <section v-for="group in sidebarGroups" :key="group.label" class="sidebar-group">
      <span class="sidebar-label">{{ group.label }}</span>
      <RouterLink v-for="item in group.items" :key="item.routeName" :to="item.path" class="sidebar-link" @click="emit('navigate')">
        <span class="sidebar-link-icon" :style="{ background: item.accent }">
          <i :class="item.icon" />
        </span>
        <span>
          <strong>{{ item.label }}</strong>
          <small>{{ item.summary }}</small>
        </span>
      </RouterLink>
    </section>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { sidebarGroups } from '../config/navigation'

defineProps<{
  mobile?: boolean
}>()

const emit = defineEmits<{
  navigate: []
}>()
</script>

<style scoped>
.sidebar {
  padding: 1.2rem;
  display: grid;
  gap: 1rem;
  align-content: start;
}

.sidebar.mobile {
  background: transparent;
  border: 0;
  box-shadow: none;
  padding: 0;
}

.sidebar-intro h2 {
  margin: 0.35rem 0 0.4rem;
  font-family: var(--hb-font-display);
  color: var(--hb-title);
}

.sidebar-intro p {
  margin: 0;
  color: var(--hb-text-muted);
  line-height: 1.55;
}

.sidebar-group {
  display: grid;
  gap: 0.55rem;
}

.sidebar-label {
  color: var(--hb-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.74rem;
  font-weight: 700;
  padding-inline: 0.4rem;
}

.sidebar-link {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.8rem;
  align-items: start;
  padding: 0.8rem;
  border-radius: 22px;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.sidebar-link.router-link-active {
  background: rgba(255, 255, 255, 0.72);
}

.sidebar-link:hover {
  background: rgba(255, 255, 255, 0.55);
  transform: translateY(-1px);
}

.sidebar-link strong,
.sidebar-link small {
  display: block;
}

.sidebar-link strong {
  color: var(--hb-title);
}

.sidebar-link small {
  margin-top: 0.2rem;
  color: var(--hb-text-muted);
  line-height: 1.4;
}

.sidebar-link-icon {
  width: 2rem;
  height: 2rem;
  display: inline-grid;
  place-items: center;
  border-radius: 16px;
  color: white;
  box-shadow: 0 10px 24px rgba(18, 34, 54, 0.18);
}
</style>
