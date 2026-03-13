<template>
  <footer class="footer glass-panel">
    <div>
      <strong>Homebook UI Starter</strong>
      <p>PrimeVue-Komponenten im eigenen Farbsystem, mit zentralen Konfigurationspunkten fuer Einsteiger.</p>
    </div>
    <div class="footer-links">
      <span class="code-chip">Theme: <code>src/theme</code></span>
      <span class="code-chip">Navigation: <code>src/config/navigation.ts</code></span>
      <span class="code-chip">Mocks: <code>src/data/mock.ts</code></span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 1rem;
  padding: 1rem 1.25rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
}

.footer p {
  margin: 0.35rem 0 0;
  color: var(--hb-text-muted);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
