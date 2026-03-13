<template>
  <section class="showcase-card glass-panel">
    <div class="showcase-header">
      <div>
        <p class="eyebrow">{{ eyebrow }}</p>
        <h3 class="section-title">{{ title }}</h3>
        <p class="section-copy">{{ description }}</p>
      </div>
      <slot name="aside" />
    </div>
    <div class="showcase-body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  description: string
}>()
</script>

<style scoped>
.showcase-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: start;
}

.showcase-body {
  margin-top: 1.25rem;
}

@media (max-width: 800px) {
  .showcase-header {
    flex-direction: column;
  }
}
</style>
