<script setup>
import { ref } from 'vue';
import HomeView from './views/HomeView.vue';
import ButtonDemo from './views/ButtonDemo.vue';
import TypographyDemo from './views/TypographyDemo.vue';
import LayoutDemo from './views/LayoutDemo.vue';
import SettingsView from './views/SettingsView.vue';

const currentView = ref('home');

const navigateTo = (view) => {
  currentView.value = view;
};
</script>

<template>
  <div class="app-container">
    <!-- Hintergrundbild -->
    <div class="background-image"></div>

    <!-- Hauptlayout (iOS-inspiriert) -->
    <div class="app-layout">
      <!-- Header -->
      <header class="app-header">
        <h1>Homebook UI</h1>
        <div class="header-actions">
          <Button icon="pi pi-cog" @click="navigateTo('settings')" />
        </div>
      </header>

      <!-- Seitenleiste & Inhalt -->
      <div class="app-content">
        <!-- Seitenleiste -->
        <aside class="app-sidebar">
          <nav>
            <ul>
              <li><a @click="navigateTo('home')">Startseite</a></li>
              <li><a @click="navigateTo('buttons')">Buttons</a></li>
              <li><a @click="navigateTo('typography')">Typography</a></li>
              <li><a @click="navigateTo('layout')">Layout</a></li>
            </ul>
          </nav>
        </aside>

        <!-- Hauptinhalt -->
        <main class="app-main">
          <HomeView v-if="currentView === 'home'" @navigate="navigateTo" />
          <ButtonDemo v-if="currentView === 'buttons'" />
          <TypographyDemo v-if="currentView === 'typography'" />
          <LayoutDemo v-if="currentView === 'layout'" />
          <SettingsView v-if="currentView === 'settings'" />
        </main>
      </div>

      <!-- Footer -->
      <footer class="app-footer">
        <p>© 2023 Homebook UI</p>
      </footer>
    </div>
  </div>
</template>

<style>
/* Eigenes Farbschema (Homebook-Stil) - Unabhängig von PrimeVue Themes */
:root {
  --primary-color: #4a6fa5;
  --primary-light: #6b8cae;
  --secondary-color: #166088;
  --accent-color: #4fc3f7;
  --background-color: rgba(255, 255, 255, 0.9);
  --surface-color: rgba(255, 255, 255, 0.8);
  --text-color: #333;
  --border-radius: 20px;
  --primary-button-bg: #4a6fa5;
  --primary-button-text: white;
}

/* PrimeVue Komponenten-Stile überschreiben */
.p-button {
  background: var(--primary-button-bg) !important;
  color: var(--primary-button-text) !important;
  border: none !important;
  border-radius: 12px !important;
  padding: 0.5rem 1rem !important;
  transition: all 0.2s !important;
}

.p-button:hover {
  background: var(--primary-light) !important;
}

.p-button.p-button-outlined {
  background: transparent !important;
  color: var(--primary-color) !important;
  border: 1px solid var(--primary-color) !important;
}

.app-container {
  position: relative;
  min-height: 100vh;
  padding: 20px;
}

.background-image {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80');
  background-size: cover;
  background-position: center;
  z-index: -1;
}

.app-layout {
  max-width: 1200px;
  margin: 0 auto;
  background-color: var(--background-color);
  border-radius: var(--border-radius);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 40px);
}

.app-header {
  background-color: var(--surface-color);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.app-content {
  display: flex;
  flex: 1;
}

.app-sidebar {
  width: 250px;
  background-color: var(--surface-color);
  padding: 1rem;
  border-right: 1px solid rgba(0, 0, 0, 0.1);
}

.app-main {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}

.app-footer {
  background-color: var(--surface-color);
  padding: 1rem;
  text-align: center;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

/* PrimeVue Anpassungen */
.p-button {
  border-radius: 12px;
}
</style>