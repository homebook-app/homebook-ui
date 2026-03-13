<template>
  <div class="page-stack">
    <PageHero eyebrow="Lab" title="Dialog Lab" description="Diese Seite konzentriert sich auf modal gefuehrte Ablaufe und eignet sich als Vorlage fuer Freigaben, Boarding oder Schnellbearbeitungen.">
      <div class="showcase-inline">
        <Button icon="pi pi-play" label="Flow starten" @click="currentStep = 0" />
        <Button icon="pi pi-window-maximize" severity="secondary" outlined label="Dialog oeffnen" @click="wizardVisible = true" />
      </div>
    </PageHero>

    <ShowcaseSection eyebrow="Wizard" title="Mehrstufiger Dialog" description="TabView fuer den schnellen Multi-Step-Flow ohne komplexes Routing.">
      <div class="showcase-inline">
        <Button icon="pi pi-check-circle" label="Freigabe fragen" @click="openConfirmDialog" />
        <Button icon="pi pi-file-edit" label="Drawer fuer Quick Edit" severity="secondary" @click="editorVisible = true" />
      </div>

      <Dialog v-model:visible="wizardVisible" modal header="Projekt-Freigabe" :style="{ width: 'min(92vw, 42rem)' }">
        <Tabs :value="String(currentStep)">
          <TabList>
            <Tab value="0">Briefing</Tab>
            <Tab value="1">Budget</Tab>
            <Tab value="2">Freigabe</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="0">
            <p class="section-copy">Kurzer Kontext zum Zielraum, den Materialien und der Prioritaet.</p>
            </TabPanel>
            <TabPanel value="1">
            <p class="section-copy">Budgetrahmen und alternative Pakete lassen sich hier vergleichen.</p>
            </TabPanel>
            <TabPanel value="2">
            <p class="section-copy">Zum Abschluss wird der aktuelle Stand an das Team uebergeben.</p>
            </TabPanel>
          </TabPanels>
        </Tabs>
        <div class="showcase-inline dialog-actions">
          <Button label="Zurueck" severity="secondary" text :disabled="currentStep === 0" @click="currentStep -= 1" />
          <Button :label="currentStep === 2 ? 'Fertig' : 'Weiter'" @click="advanceWizard" />
        </div>
      </Dialog>

      <Drawer v-model:visible="editorVisible" position="right" header="Quick Edit" :style="{ width: 'min(94vw, 28rem)' }">
        <div class="page-stack">
          <FloatLabel variant="on">
            <InputText id="quick-name" v-model="quickName" fluid />
            <label for="quick-name">Projektname</label>
          </FloatLabel>
          <FloatLabel variant="on">
            <Textarea id="quick-note" v-model="quickNote" rows="5" fluid />
            <label for="quick-note">Notiz</label>
          </FloatLabel>
          <Button label="Sichern" @click="saveQuickEdit" />
        </div>
      </Drawer>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Drawer from 'primevue/drawer'
import FloatLabel from 'primevue/floatlabel'
import InputText from 'primevue/inputtext'
import Tab from 'primevue/tab'
import TabPanel from 'primevue/tabpanel'
import TabList from 'primevue/tablist'
import TabPanels from 'primevue/tabpanels'
import Tabs from 'primevue/tabs'
import Textarea from 'primevue/textarea'
import { ref } from 'vue'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'

const wizardVisible = ref(true)
const editorVisible = ref(false)
const currentStep = ref(0)
const quickName = ref('Wohnzimmer Upgrade')
const quickNote = ref('Lieferfenster mit dem Team abstimmen.')
const confirm = useConfirm()
const toast = useToast()

const advanceWizard = () => {
  if (currentStep.value === 2) {
    wizardVisible.value = false
    toast.add({ severity: 'success', summary: 'Freigegeben', detail: 'Der Flow wurde erfolgreich abgeschlossen.', life: 2500 })
    currentStep.value = 0
    return
  }

  currentStep.value += 1
}

const saveQuickEdit = () => {
  editorVisible.value = false
  toast.add({ severity: 'info', summary: 'Aktualisiert', detail: 'Quick Edit wurde uebernommen.', life: 2200 })
}

const openConfirmDialog = () => {
  confirm.require({
    message: 'Soll der aktuelle Dialogstand direkt ans Team gesendet werden?',
    header: 'Freigabe senden',
    acceptLabel: 'Senden',
    rejectLabel: 'Abbrechen',
    accept: () => {
      toast.add({ severity: 'success', summary: 'Gesendet', detail: 'Das Team wurde benachrichtigt.', life: 2200 })
    }
  })
}
</script>

<style scoped>
.dialog-actions {
  justify-content: flex-end;
  margin-top: 1rem;
}
</style>
