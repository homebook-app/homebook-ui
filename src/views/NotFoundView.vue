<template>
  <div class="page-stack">
    <PageHero eyebrow="Error" title="Seite nicht gefunden" description="Die Route existiert nicht. Ueber die Startseite oder die Sidebar kommst du zurueck in den Showcase.">
      <template #actions>
        <Button asChild>
          <RouterLink to="/">Zur Startseite</RouterLink>
        </Button>
      </template>
    </PageHero>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import { RouterLink } from 'vue-router'
import PageHero from '../components/PageHero.vue'
</script>
