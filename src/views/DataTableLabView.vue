<template>
  <div class="page-stack">
    <PageHero eyebrow="Lab" title="DataTable Lab" description="Ein groesseres Tabellenbeispiel fuer Einsteiger: Filter, KPIs, Status und mehrere PrimeVue-Bausteine in einem Screen.">
      <div class="showcase-inline">
        <span class="code-chip"><i class="pi pi-filter" /> filterbare Tabelle</span>
        <span class="code-chip"><i class="pi pi-chart-bar" /> KPIs + DataView</span>
      </div>
    </PageHero>

    <div class="page-grid">
      <ShowcaseSection class="span-4" eyebrow="KPIs" title="Zusammenfassung" description="Kurze Karten fuer Kennzahlen und Filterstatus.">
        <div class="page-stack">
          <StatCard label="Treffer" :value="String(filteredProjects.length)" detail="nach Filterung" />
          <StatCard label="Aktiv" value="3" detail="Projekte in Auslieferung" accent="#29b3a5" />
          <DataView :value="filteredProjects" data-key="id">
            <template #list="slotProps">
              <div class="page-stack">
                <div v-for="item in slotProps.items" :key="item.id" class="glass-panel mini-list-card">
                  <strong>{{ item.name }}</strong>
                  <small>{{ item.city }} · {{ item.owner }}</small>
                </div>
              </div>
            </template>
          </DataView>
        </div>
      </ShowcaseSection>

      <ShowcaseSection class="span-8" eyebrow="Table" title="Filterbare Projektliste" description="Search + Priority-Filter bleiben absichtlich simpel, damit der Code fuer Neulinge schnell lesbar bleibt.">
        <div class="showcase-inline block-space">
          <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="search" placeholder="Projekt suchen" />
          </IconField>
          <SelectButton v-model="priorityFilter" :options="priorityOptions" allow-empty />
        </div>

        <DataTable :value="filteredProjects" paginator :rows="3" striped-rows table-style="min-width: 100%">
          <Column field="name" header="Projekt" />
          <Column field="owner" header="Owner" />
          <Column field="city" header="Stadt" />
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

        <Paginator :rows="3" :total-records="filteredProjects.length" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink" current-page-report-template="{first} - {last} von {totalRecords}" />
      </ShowcaseSection>
    </div>
  </div>
</template>

<script setup lang="ts">
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import DataView from 'primevue/dataview'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Paginator from 'primevue/paginator'
import SelectButton from 'primevue/selectbutton'
import Tag from 'primevue/tag'
import { computed, ref } from 'vue'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
import StatCard from '../components/StatCard.vue'
import { roomProjects } from '../data/mock'

const search = ref('')
const priorityFilter = ref<string | null>(null)
const priorityOptions = ['Hoch', 'Mittel', 'Niedrig']

const filteredProjects = computed(() =>
  roomProjects.filter((project) => {
    const searchMatches = [project.name, project.owner, project.city].join(' ').toLowerCase().includes(search.value.toLowerCase())
    const priorityMatches = !priorityFilter.value || project.priority === priorityFilter.value
    return searchMatches && priorityMatches
  })
)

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
.mini-list-card {
  padding: 0.95rem 1rem;
}

.mini-list-card small {
  display: block;
  margin-top: 0.3rem;
  color: var(--hb-text-muted);
}

.block-space {
  margin-bottom: 1rem;
}
</style>
