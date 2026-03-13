<template>
  <div class="page-stack">
    <PageHero eyebrow="Showcase" title="Data & Collections" description="PrimeVue-Datenkomponenten mit realistisch wirkenden Projektdaten: von der kompakten Listenansicht bis zur hierarchischen TreeTable.">
      <template #actions>
        <Button asChild icon="pi pi-arrow-right">
          <RouterLink to="/labs/datatable">Zur DataTable Lab</RouterLink>
        </Button>
      </template>
      <div class="showcase-inline">
        <span class="code-chip"><i class="pi pi-database" /> DataTable + TreeTable</span>
        <span class="code-chip"><i class="pi pi-sitemap" /> hierarchische Mocks</span>
      </div>
    </PageHero>

    <div class="page-grid">
      <ShowcaseSection class="span-8" eyebrow="Tabular" title="DataTable mit Status und Budget" description="Das Beispiel zeigt Sortierung, Paginator, Currency-Formatierung und Status-Tags.">
        <DataTable :value="roomProjects" paginator :rows="4" striped-rows table-style="min-width: 100%">
          <Column field="name" header="Projekt" sortable />
          <Column field="city" header="Ort" sortable />
          <Column header="Budget">
            <template #body="{ data }">
              {{ formatCurrency(data.budget) }}
            </template>
          </Column>
          <Column header="Prioritaet">
            <template #body="{ data }">
              <Tag :value="data.priority" :severity="prioritySeverity(data.priority)" />
            </template>
          </Column>
          <Column header="Status">
            <template #body="{ data }">
              <Tag :value="data.status" :severity="statusSeverity(data.status)" />
            </template>
          </Column>
        </DataTable>
      </ShowcaseSection>

      <ShowcaseSection class="span-4" eyebrow="Timeline" title="Projektmeilensteine" description="Timeline eignet sich gut fuer Fortschritts- und Lieferkommunikation.">
        <Timeline :value="timelineItems" align="left" class="customized-timeline">
          <template #marker="{ item }">
            <span class="timeline-marker" :style="{ backgroundColor: item.color }">
              <i :class="item.icon" />
            </span>
          </template>
          <template #content="{ item }">
            <strong>{{ item.status }}</strong>
            <p class="timeline-date">{{ item.date }}</p>
            <p class="timeline-copy">{{ item.note }}</p>
          </template>
        </Timeline>
      </ShowcaseSection>
    </div>

    <ShowcaseSection eyebrow="Hierarchy" title="Tree und TreeTable" description="Zwei typische PrimeVue-Strukturen fuer Raeume, Pakete und Statusketten.">
      <div class="showcase-columns">
        <Tree :value="roomTree" />
        <TreeTable :value="roomTreeTable" table-style="min-width: 100%">
          <Column field="zone" header="Zone" expander />
          <Column field="owner" header="Owner" />
          <Column field="value" header="Wert" />
          <Column field="status" header="Status" />
        </TreeTable>
      </div>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import Tag from 'primevue/tag'
import Timeline from 'primevue/timeline'
import Tree from 'primevue/tree'
import TreeTable from 'primevue/treetable'
import { RouterLink } from 'vue-router'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
import { roomProjects, roomTree, roomTreeTable, timelineItems } from '../data/mock'

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(value)

const prioritySeverity = (priority: string) => {
  switch (priority) {
    case 'Hoch':
      return 'danger'
    case 'Mittel':
      return 'warn'
    default:
      return 'success'
  }
}

const statusSeverity = (status: string) => {
  switch (status) {
    case 'Live':
      return 'success'
    case 'In Umsetzung':
      return 'info'
    case 'Review':
      return 'warn'
    default:
      return 'contrast'
  }
}
</script>

<style scoped>
.timeline-marker {
  width: 2rem;
  height: 2rem;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  color: #fff;
}

.timeline-date,
.timeline-copy {
  margin: 0.25rem 0 0;
  color: var(--hb-text-muted);
}
</style>
