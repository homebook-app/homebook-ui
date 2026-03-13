<script setup>
const emit = defineEmits(['navigate']);

const tiles = [
  { id: 'buttons', title: 'Buttons', icon: 'pi pi-check-square', color: '#4a6fa5' },
  { id: 'typography', title: 'Typography', icon: 'pi pi-text', color: '#166088' },
  { id: 'layout', title: 'Layout', icon: 'pi pi-th-large', color: '#4fc3f7' },
  { id: 'forms', title: 'Form Components', icon: 'pi pi-book', color: '#6b8cae' },
  { id: 'data', title: 'Data Display', icon: 'pi pi-table', color: '#4a6fa5' },
  { id: 'panels', title: 'Panels', icon: 'pi pi-window-maximize', color: '#166088' },
  { id: 'overlays', title: 'Overlays', icon: 'pi pi-clone', color: '#4fc3f7' },
  { id: 'menu', title: 'Menu', icon: 'pi pi-bars', color: '#6b8cae' },
  { id: 'messages', title: 'Messages', icon: 'pi pi-comment', color: '#4a6fa5' },
  { id: 'media', title: 'Media', icon: 'pi pi-image', color: '#166088' },
  { id: 'misc', title: 'Misc', icon: 'pi pi-ellipsis-h', color: '#4fc3f7' }
];
</script>

<template>
  <div class="home-view">
    <h2>PrimeVue Komponenten</h2>
    <p>Wähle eine Kategorie aus, um die Demo zu sehen:</p>

    <div class="tiles-grid">
      <div
        v-for="tile in tiles"
        :key="tile.id"
        class="tile"
        :style="{ backgroundColor: tile.color }"
        @click="emit('navigate', tile.id)"
      >
        <i :class="tile.icon" class="tile-icon"></i>
        <span class="tile-title">{{ tile.title }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  padding: 1rem;
}

.tiles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  border-radius: 15px;
  color: white;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.tile:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.tile-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.tile-title {
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
}
</style>