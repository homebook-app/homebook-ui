<script setup>
import { ref } from 'vue';
import ColorPicker from 'primevue/colorpicker';
import InputNumber from 'primevue/inputnumber';
import Button from 'primevue/button';

const primaryColor = ref('#4a6fa5');
const secondaryColor = ref('#166088');
const accentColor = ref('#4fc3f7');
const borderRadius = ref(20);
const backgroundOpacity = ref(90);

const saveSettings = () => {
  // Hier würden die Einstellungen gespeichert werden
  document.documentElement.style.setProperty('--primary-color', primaryColor.value);
  document.documentElement.style.setProperty('--secondary-color', secondaryColor.value);
  document.documentElement.style.setProperty('--accent-color', accentColor.value);
  document.documentElement.style.setProperty('--border-radius', borderRadius.value + 'px');
  document.documentElement.style.setProperty('--background-color', `rgba(255, 255, 255, ${backgroundOpacity.value / 100})`);
  document.documentElement.style.setProperty('--surface-color', `rgba(255, 255, 255, ${backgroundOpacity.value / 100 - 0.1})`);
};

const resetSettings = () => {
  primaryColor.value = '#4a6fa5';
  secondaryColor.value = '#166088';
  accentColor.value = '#4fc3f7';
  borderRadius.value = 20;
  backgroundOpacity.value = 90;
  saveSettings();
};
</script>

<template>
  <div class="settings-view">
    <h2>Design-Einstellungen</h2>
    <p>Passe das Aussehen der Anwendung an:</p>

    <div class="settings-section">
      <h3>Farben</h3>
      <div class="setting-item">
        <label>Primärfarbe</label>
        <ColorPicker v-model="primaryColor" />
      </div>

      <div class="setting-item">
        <label>Sekundärfarbe</label>
        <ColorPicker v-model="secondaryColor" />
      </div>

      <div class="setting-item">
        <label>Akzentfarbe</label>
        <ColorPicker v-model="accentColor" />
      </div>
    </div>

    <div class="settings-section">
      <h3>Layout</h3>
      <div class="setting-item">
        <label>Eckenradius (px)</label>
        <InputNumber v-model="borderRadius" :min="0" :max="50" />
      </div>

      <div class="setting-item">
        <label>Hintergrund-Transparenz (%)</label>
        <InputNumber v-model="backgroundOpacity" :min="10" :max="100" />
      </div>
    </div>

    <div class="settings-actions">
      <Button label="Zurücksetzen" severity="secondary" @click="resetSettings" />
      <Button label="Speichern" @click="saveSettings" />
    </div>
  </div>
</template>

<style scoped>
.settings-view {
  padding: 1rem;
  max-width: 600px;
}

.settings-section {
  margin-bottom: 2rem;
}

.setting-item {
  margin-bottom: 1.5rem;
}

.setting-item label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.settings-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}
</style>