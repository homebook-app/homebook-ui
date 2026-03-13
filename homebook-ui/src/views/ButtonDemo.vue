<script setup>
import Button from 'primevue/button';
</script>

<template>
  <div class="demo-view">
    <h2>Buttons</h2>
    <p>Verschiedene Button-Stile und -Varianten:</p>

    <div class="demo-section">
      <h3>Standard Buttons</h3>
      <div class="button-group">
        <Button label="Primary" severity="primary" />
        <Button label="Secondary" severity="secondary" />
        <Button label="Success" severity="success" />
        <Button label="Info" severity="info" />
        <Button label="Warning" severity="warning" />
        <Button label="Help" severity="help" />
        <Button label="Danger" severity="danger" />
      </div>
    </div>

    <div class="demo-section">
      <h3>Outlined Buttons</h3>
      <div class="button-group">
        <Button label="Primary" severity="primary" outlined />
        <Button label="Secondary" severity="secondary" outlined />
        <Button label="Success" severity="success" outlined />
      </div>
    </div>

    <div class="demo-section">
      <h3>Rounded Buttons</h3>
      <div class="button-group">
        <Button label="Rounded" rounded />
        <Button icon="pi pi-check" rounded />
        <Button label="Outline" outlined rounded />
      </div>
    </div>

    <div class="demo-section">
      <h3>Icon Buttons</h3>
      <div class="button-group">
        <Button icon="pi pi-check" />
        <Button icon="pi pi-bookmark" severity="warning" />
        <Button icon="pi pi-search" severity="success" />
        <Button icon="pi pi-user" severity="help" />
        <Button icon="pi pi-trash" severity="danger" />
      </div>
    </div>

    <div class="demo-section">
      <h3>Button Sizes</h3>
      <div class="button-group">
        <Button label="Small" size="small" />
        <Button label="Normal" />
        <Button label="Large" size="large" />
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

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

.button-group .p-button {
  margin-bottom: 0.5rem;
}
</style>