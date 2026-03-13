<script setup>
import Panel from 'primevue/panel';
import Divider from 'primevue/divider';
</script>

<template>
  <div class="demo-view">
    <h2>Layout Komponenten</h2>
    <p>Verschiedene Layout-Optionen und Container:</p>

    <div class="demo-section">
      <h3>Panel</h3>
      <Panel header="Panel Header">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      </Panel>
    </div>

    <div class="demo-section">
      <h3>Grid System</h3>
      <div class="grid">
        <div class="col-12 md:col-6 lg:col-4">
          <div class="grid-box">Column 1</div>
        </div>
        <div class="col-12 md:col-6 lg:col-4">
          <div class="grid-box">Column 2</div>
        </div>
        <div class="col-12 md:col-6 lg:col-4">
          <div class="grid-box">Column 3</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>Flexbox</h3>
      <div class="flex-container">
        <div class="flex-item">Item 1</div>
        <div class="flex-item">Item 2</div>
        <div class="flex-item">Item 3</div>
      </div>
    </div>

    <div class="demo-section">
      <h3>Divider</h3>
      <p>Content before divider</p>
      <Divider />
      <p>Content after divider</p>
    </div>

    <div class="demo-section">
      <h3>Spacing Utilities</h3>
      <div class="spacing-demo">
        <div class="box mb-2">Margin Bottom</div>
        <div class="box mt-4">Margin Top</div>
        <div class="box p-3">Padding</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.demo-view {
  padding: 1rem;
}

.demo-section {
  margin-bottom: 2rem;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.col-12 {
  flex: 0 0 100%;
}

.md\:col-6 {
  flex: 0 0 calc(50% - 1rem);
}

.lg\:col-4 {
  flex: 0 0 calc(33.333% - 1rem);
}

.grid-box {
  background: var(--surface-color);
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.flex-container {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.flex-item {
  flex: 1;
  min-width: 200px;
  background: var(--surface-color);
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.box {
  background: var(--surface-color);
  padding: 1rem;
  border-radius: 8px;
  margin: 0.5rem 0;
}

.mb-2 {
  margin-bottom: 0.5rem;
}

.mt-4 {
  margin-top: 1rem;
}

.p-3 {
  padding: 0.75rem;
}
</style>