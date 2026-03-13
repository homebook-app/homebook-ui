<template>
  <div class="page-stack">
    <PageHero eyebrow="Overview" title="Homebook Dashboard" description="Ein kompakter Überblick ueber KPI-Karten, Aufgaben und Projektstatus. Diese Seite dient zugleich als Beispiel fuer echte App-Inhalte statt nur isolierter UI-Elemente.">
      <template #actions>
        <Button icon="pi pi-plus" label="Neues Projekt" />
        <Button severity="secondary" outlined icon="pi pi-sliders-h" label="Filter" />
      </template>

      <div class="showcase-columns">
        <StatCard label="Offene Projekte" value="12" detail="4 mit hoher Prioritaet" />
        <StatCard label="Durchschnitt" value="59%" detail="mittlerer Fortschritt" accent="#29b3a5" />
        <StatCard label="Budget aktiv" value="41k" detail="EUR in Planung" accent="#ff946c" />
      </div>
    </PageHero>

    <div class="page-grid">
      <ShowcaseSection class="span-8" eyebrow="Activity" title="Projektstatus" description="DataTable, ProgressBar und Tags in einer alltagsnahen Kombination.">
        <DataTable :value="roomProjects" table-style="min-width: 100%" paginator :rows="4">
          <Column field="name" header="Projekt" />
          <Column field="owner" header="Owner" />
          <Column field="city" header="Ort" />
          <Column header="Status">
            <template #body="{ data }">
              <Tag :value="data.status" :severity="statusSeverity(data.status)" />
            </template>
          </Column>
          <Column header="Fortschritt">
            <template #body="{ data }">
              <ProgressBar :value="data.progress" style="height: 0.65rem" />
            </template>
          </Column>
        </DataTable>
      </ShowcaseSection>

      <ShowcaseSection class="span-4" eyebrow="Today" title="Naechste Schritte" description="Leichte Listenansicht fuer kleinere Aufgabenstapel.">
        <ul class="soft-list">
          <li v-for="task in roomTasks" :key="task.title">
            <span>
              <strong>{{ task.title }}</strong>
              <small>{{ task.assignee }} · {{ task.due }}</small>
            </span>
            <Tag :value="task.state" severity="contrast" />
          </li>
        </ul>
      </ShowcaseSection>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import ProgressBar from 'primevue/progressbar'
import Tag from 'primevue/tag'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
import StatCard from '../components/StatCard.vue'
import { roomProjects, roomTasks } from '../data/mock'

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
.soft-list strong,
.soft-list small {
  display: block;
}

.soft-list small {
  margin-top: 0.3rem;
  color: var(--hb-text-muted);
}
</style>
