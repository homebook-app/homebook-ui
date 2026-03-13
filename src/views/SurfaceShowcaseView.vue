<template>
  <div class="page-stack">
    <PageHero eyebrow="Showcase" title="Surfaces, Panels & Layout" description="Card, Panel, Accordion, Fieldset, ScrollPanel und Splitter decken viele klassische UI-Strukturen fuer Dashboards und CMS-Flows ab.">
      <div class="showcase-inline">
        <span class="code-chip"><i class="pi pi-clone" /> Oberflaechen und Inhalte</span>
        <span class="code-chip"><i class="pi pi-layout" /> responsive Zweispalter</span>
      </div>
    </PageHero>

    <div class="page-grid">
      <ShowcaseSection class="span-6" eyebrow="Cards" title="Card und Panel" description="Fuer kleinere Inhalte, Statusblenden oder kompakte Summaries.">
        <div class="showcase-columns">
          <Card>
            <template #title>Design-Mood</template>
            <template #content>
              <p class="section-copy">Softes Licht, warme Naturtoene und funktionale Zonen fuer den Alltag.</p>
            </template>
          </Card>
          <Panel header="Raumstatus">
            <p class="section-copy">Alle Oberflaechen orientieren sich am Homebook-Farbsystem und den gemeinsamen Radius-Werten.</p>
          </Panel>
        </div>
      </ShowcaseSection>

      <ShowcaseSection class="span-6" eyebrow="Expandable" title="Accordion und Fieldset" description="Ideal fuer strukturierte Sektionen und zusaetzliche Details.">
        <Accordion value="0">
          <AccordionPanel value="0">
            <AccordionHeader>Materialien</AccordionHeader>
            <AccordionContent>Travertin, Eiche, Leinen und matter Stahl fuer ein ruhiges Gesamtbild.</AccordionContent>
          </AccordionPanel>
          <AccordionPanel value="1">
            <AccordionHeader>Lieferung</AccordionHeader>
            <AccordionContent>Gestaffelte Lieferung fuer Muster, Moebel und Accessoires.</AccordionContent>
          </AccordionPanel>
        </Accordion>

        <Fieldset legend="Notizen">
          <p class="section-copy">Fieldset eignet sich fuer strukturierte Formulargruppen oder Seitennotizen.</p>
        </Fieldset>
      </ShowcaseSection>
    </div>

    <ShowcaseSection eyebrow="Layout" title="ScrollPanel und Splitter" description="Nutzbar fuer Editor-Flaechen, Vergleiche oder Informationsseiten mit zwei Bereichen.">
      <div class="showcase-columns">
        <ScrollPanel style="width: 100%; height: 230px">
          <div class="scroll-copy">
            <p v-for="line in 8" :key="line">Homebook kombiniert PrimeVue-Komponenten mit einem zentralen Farbsystem, grossen Radien und transparenten Ebenen.</p>
          </div>
        </ScrollPanel>
        <Splitter style="height: 230px">
          <SplitterPanel>
            <div class="split-panel">Moodboard</div>
          </SplitterPanel>
          <SplitterPanel>
            <div class="split-panel split-panel-accent">Checkliste</div>
          </SplitterPanel>
        </Splitter>
      </div>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import Accordion from 'primevue/accordion'
import AccordionContent from 'primevue/accordioncontent'
import AccordionHeader from 'primevue/accordionheader'
import AccordionPanel from 'primevue/accordionpanel'
import Card from 'primevue/card'
import Fieldset from 'primevue/fieldset'
import Panel from 'primevue/panel'
import ScrollPanel from 'primevue/scrollpanel'
import Splitter from 'primevue/splitter'
import SplitterPanel from 'primevue/splitterpanel'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
</script>

<style scoped>
.scroll-copy {
  display: grid;
  gap: 0.9rem;
  padding: 0.4rem 1rem 1rem 0.2rem;
}

.scroll-copy p {
  margin: 0;
  color: var(--hb-text-muted);
}

.split-panel {
  min-height: 100%;
  display: grid;
  place-items: center;
  color: var(--hb-title);
  background: rgba(255, 255, 255, 0.76);
}

.split-panel-accent {
  background: rgba(239, 247, 255, 0.96);
}
</style>
