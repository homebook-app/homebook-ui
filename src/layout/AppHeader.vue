<template>
  <header class="header glass-panel">
    <div class="header-brand">
      <Button class="menu-toggle" severity="secondary" rounded text icon="pi pi-bars" @click="$emit('toggleSidebar')" />
      <div>
        <p class="eyebrow">PrimeVue Starter</p>
        <h1>Homebook UI</h1>
      </div>
    </div>

    <div class="header-center">
      <IconField>
        <InputIcon class="pi pi-search" />
        <InputText placeholder="Komponente oder Seite suchen" />
      </IconField>
    </div>

    <div class="header-actions">
      <Chip label="Vite + Vue 3 + TS" icon="pi pi-bolt" />
      <Chip label="PrimeVue 4.5.4" icon="pi pi-prime" />
      <Avatar label="HB" shape="circle" />
    </div>
  </header>
</template>

<script setup lang="ts">
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Chip from 'primevue/chip'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'

defineEmits<{
  toggleSidebar: []
}>()
</script>

<style scoped>
.header {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem 1.15rem;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.header-brand h1 {
  margin: 0.2rem 0 0;
  font-family: var(--hb-font-display);
  font-size: 1.35rem;
  color: var(--hb-title);
}

.menu-toggle {
  display: none;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

@media (max-width: 1080px) {
  .header {
    grid-template-columns: 1fr;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .header-center,
  .header-actions {
    width: 100%;
  }

  .header-actions {
    flex-wrap: wrap;
  }
}
</style>
