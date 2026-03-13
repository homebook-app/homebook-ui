<template>
  <div class="page-stack">
    <PageHero eyebrow="Start" title="PrimeVue entdecken, Homebook gestalten" description="Die Startseite zeigt den Einstieg fuer Neulinge: klares Routing, zentrale Konfiguration und ein Designsystem, das sich ueber wenige Dateien anpassen laesst.">
      <template #actions>
        <Button asChild>
          <RouterLink to="/showcase/forms">Komponenten ansehen</RouterLink>
        </Button>
        <Button asChild severity="secondary" outlined>
          <RouterLink to="/dashboard">Dashboard oeffnen</RouterLink>
        </Button>
      </template>

      <div class="showcase-columns">
        <StatCard v-for="stat in projectStats" :key="stat.label" :label="stat.label" :value="stat.value" :detail="stat.detail" />
      </div>
    </PageHero>

    <div class="page-grid">
      <ShowcaseSection class="span-8" eyebrow="Navigation" title="Kachel-Einstieg" description="Jede Kachel wird aus derselben Konfiguration gespeist wie die Seitenleiste. Neue Bereiche brauchen daher nur eine View und einen Eintrag in der Navigation.">
        <div class="tile-grid">
          <RouterLink v-for="tile in homeTiles" :key="tile.routeName" :to="tile.path" class="tile-card" :style="{ '--tile-accent': tile.accent }">
            <span class="tile-icon">
              <i :class="tile.icon" />
            </span>
            <strong>{{ tile.label }}</strong>
            <p>{{ tile.summary }}</p>
            <small>{{ tile.path }}</small>
          </RouterLink>
        </div>
      </ShowcaseSection>

      <ShowcaseSection class="span-4" eyebrow="Starter-Tipps" title="Wo passe ich was an?" description="Die wichtigsten Stellschrauben des Projekts sind absichtlich kurz gehalten.">
        <ul class="soft-list">
          <li><span>Farben & Glassmorphism</span><code>src/theme/index.css</code></li>
          <li><span>PrimeVue Preset</span><code>src/theme/preset.ts</code></li>
          <li><span>Sidebar & Tiles</span><code>src/config/navigation.ts</code></li>
          <li><span>Demo-Daten</span><code>src/data/mock.ts</code></li>
        </ul>
      </ShowcaseSection>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import { RouterLink } from 'vue-router'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
import StatCard from '../components/StatCard.vue'
import { homeTiles } from '../config/navigation'
import { projectStats } from '../data/mock'
</script>

<style scoped>
.tile-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.tile-card {
  display: grid;
  gap: 0.55rem;
  padding: 1.25rem;
  border-radius: 28px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.88), rgba(245, 249, 255, 0.72));
  border: 1px solid color-mix(in srgb, var(--tile-accent) 16%, white);
  box-shadow: 0 18px 30px rgba(41, 63, 92, 0.08);
}

.tile-icon {
  width: 2.8rem;
  height: 2.8rem;
  display: grid;
  place-items: center;
  border-radius: 20px;
  background: var(--tile-accent);
  color: #fff;
}

.tile-card strong {
  color: var(--hb-title);
  font-size: 1.05rem;
}

.tile-card p,
.tile-card small {
  margin: 0;
  color: var(--hb-text-muted);
  line-height: 1.5;
}
</style>
