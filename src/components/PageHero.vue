<template>
  <section class="hero-card glass-panel">
    <div class="hero-top">
      <div>
        <p class="eyebrow">{{ eyebrow }}</p>
        <h2 class="hero-title">{{ title }}</h2>
        <p class="section-copy">{{ description }}</p>
      </div>
      <div class="hero-actions">
        <slot name="actions" />
      </div>
    </div>
    <div class="hero-meta">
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
.hero-top {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: start;
}

.hero-title {
  margin: 0.35rem 0 0;
  font-family: var(--hb-font-display);
  font-size: clamp(1.7rem, 3vw, 2.8rem);
  color: var(--hb-title);
}

.hero-meta {
  display: grid;
  gap: 1rem;
  margin-top: 1.25rem;
}

.hero-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}

@media (max-width: 800px) {
  .hero-top {
    flex-direction: column;
  }

  .hero-actions {
    justify-content: flex-start;
  }
}
</style>
