<template>
  <div class="page-stack">
    <PageHero eyebrow="Showcase" title="Overlay & Feedback" description="Dialoge, Drawer, Confirm-Komponenten, Skeletons und Toasts sind fuer Dashboards und Admin-Flaechen zentral. Diese Seite zeigt das Zusammenspiel in einem Stil.">
      <template #actions>
        <Button asChild icon="pi pi-arrow-right">
          <RouterLink to="/labs/dialogs">Dialog Lab</RouterLink>
        </Button>
      </template>
      <div class="showcase-inline">
        <span class="code-chip"><i class="pi pi-window-maximize" /> modale Ablaufe</span>
        <span class="code-chip"><i class="pi pi-bell" /> Toast + Confirm Services</span>
      </div>
    </PageHero>

    <ShowcaseSection eyebrow="Actions" title="Dialog, Drawer, ConfirmPopup und Toast" description="Die Buttons triggern echte PrimeVue-Services und eignen sich gut als Vorlage fuer eigene Flows.">
      <div class="showcase-inline">
        <Button icon="pi pi-comment" label="Dialog oeffnen" @click="dialogVisible = true" />
        <Button icon="pi pi-sliders-h" label="Drawer zeigen" severity="secondary" @click="drawerVisible = true" />
        <Button icon="pi pi-trash" label="Archivieren" severity="danger" outlined @click="openConfirm($event)" />
        <Button icon="pi pi-check-circle" label="Toast" severity="success" outlined @click="notify" />
      </div>

      <ConfirmPopup />

      <Dialog v-model:visible="dialogVisible" modal header="Projektabstimmung" :style="{ width: 'min(90vw, 34rem)' }">
        <p class="section-copy">Nutze Dialoge fuer konzentrierte Entscheidungen wie Freigaben, Planvarianten oder Teamzuweisungen.</p>
        <div class="showcase-inline dialog-actions">
          <Button label="Abbrechen" severity="secondary" text @click="dialogVisible = false" />
          <Button label="Freigeben" @click="approveDialog" />
        </div>
      </Dialog>

      <Drawer v-model:visible="drawerVisible" header="Projektleiste" position="right" :style="{ width: 'min(94vw, 26rem)' }">
        <div class="page-stack">
          <Message severity="info">Drawer eignen sich fuer Schnellzugriffe, Filter oder sekundaere Formulare.</Message>
          <Skeleton width="100%" height="4rem" />
          <Skeleton width="100%" height="8rem" />
          <Skeleton width="100%" height="10rem" />
        </div>
      </Drawer>
    </ShowcaseSection>

    <ShowcaseSection eyebrow="Loading" title="ProgressSpinner, Message und Skeleton" description="Typische Feedback-Komponenten fuer Ladezustaende, Hinweise und Zwischenschritte.">
      <div class="showcase-columns">
        <div class="glass-panel mini-panel">
          <ProgressSpinner stroke-width="6" />
          <Message severity="success">Synchronisierung abgeschlossen.</Message>
          <Message severity="warn" variant="outlined">Zwei Materialien warten noch auf Review.</Message>
        </div>
        <div class="glass-panel mini-panel">
          <Skeleton width="100%" height="2rem" />
          <Skeleton width="100%" height="2rem" />
          <Skeleton width="100%" height="8rem" />
        </div>
      </div>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import ConfirmPopup from 'primevue/confirmpopup'
import Dialog from 'primevue/dialog'
import Drawer from 'primevue/drawer'
import Message from 'primevue/message'
import ProgressSpinner from 'primevue/progressspinner'
import Skeleton from 'primevue/skeleton'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'

const dialogVisible = ref(false)
const drawerVisible = ref(false)
const confirm = useConfirm()
const toast = useToast()

const notify = () => {
  toast.add({ severity: 'success', summary: 'Gespeichert', detail: 'Der aktuelle Entwurf wurde als Homebook-Muster gesichert.', life: 2500 })
}

const approveDialog = () => {
  dialogVisible.value = false
  notify()
}

const openConfirm = (event: MouseEvent) => {
  confirm.require({
    target: event.currentTarget as HTMLElement,
    message: 'Soll dieses Projekt wirklich ins Archiv verschoben werden?',
    acceptLabel: 'Ja, archivieren',
    rejectLabel: 'Abbrechen',
    accept: () => {
      toast.add({ severity: 'info', summary: 'Archiviert', detail: 'Projekt wurde in den inaktiven Bereich verschoben.', life: 2500 })
    }
  })
}
</script>

<style scoped>
.dialog-actions {
  justify-content: flex-end;
  margin-top: 1rem;
}

.mini-panel {
  padding: 1.1rem;
  display: grid;
  gap: 1rem;
  justify-items: start;
}
</style>
