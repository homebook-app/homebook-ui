<template>
  <article class="stats-card glass-panel" :style="{ '--accent': accent }">
    <span class="eyebrow">{{ label }}</span>
    <strong>{{ value }}</strong>
    <p>{{ detail }}</p>
  </article>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    value: string
    detail: string
    accent?: string
  }>(),
  {
    accent: '#267cf6'
  }
)
</script>

<style scoped>
.stats-card {
  display: grid;
  gap: 0.4rem;
  padding: 1.25rem;
  border: 1px solid color-mix(in srgb, var(--accent) 18%, white);
}

.stats-card strong {
  font-size: 2rem;
  line-height: 1;
  color: var(--hb-title);
}

.stats-card p {
  margin: 0;
  color: var(--hb-text-muted);
}
</style>
