<template>
  <div class="page-stack">
    <PageHero eyebrow="Showcase" title="Navigation & Menus" description="PrimeVue bietet viele Navigationsbausteine. Die Seite kombiniert Menubar, Menu, PanelMenu, Breadcrumb, Steps, TabMenu und Dock in einem Homebook-Flow.">
      <div class="showcase-inline">
        <span class="code-chip"><i class="pi pi-compass" /> Menus + Breadcrumbs</span>
        <span class="code-chip"><i class="pi pi-mobile" /> mobile-freundliche Muster</span>
      </div>
    </PageHero>

    <ShowcaseSection eyebrow="Primary Nav" title="Menubar, Breadcrumb und TabMenu" description="Geeignet fuer Header-Navigation, Kontextwechsel und Sekundar-Tabs.">
      <div class="page-stack">
        <Menubar :model="menuItems" />
        <Breadcrumb :model="breadcrumbItems" />
        <TabMenu :model="menuItems" />
      </div>
    </ShowcaseSection>

    <ShowcaseSection eyebrow="Side Nav" title="Menu, TieredMenu und PanelMenu" description="Komponenten fuer Seitenleisten, Aktionslisten und tiefer gestaffelte Bereiche.">
      <div class="showcase-columns">
        <Menu :model="menuItems" />
        <TieredMenu :model="nestedMenuItems" />
        <PanelMenu :model="nestedMenuItems" />
      </div>
    </ShowcaseSection>

    <ShowcaseSection eyebrow="Flows" title="Steps und Dock" description="Dock passt gut zum iOS-inspirierten Look, Steps fuer lineare Prozesse wie Freigaben oder Bestellungen.">
      <div class="showcase-columns">
        <Steps :model="steps" :readonly="false" />
        <Dock :model="dockItems" position="bottom" />
      </div>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import Breadcrumb from 'primevue/breadcrumb'
import Dock from 'primevue/dock'
import Menu from 'primevue/menu'
import Menubar from 'primevue/menubar'
import PanelMenu from 'primevue/panelmenu'
import Steps from 'primevue/steps'
import TabMenu from 'primevue/tabmenu'
import TieredMenu from 'primevue/tieredmenu'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
import { breadcrumbItems, dockItems, menuItems, nestedMenuItems } from '../data/mock'

const steps = [{ label: 'Briefing' }, { label: 'Auswahl' }, { label: 'Freigabe' }, { label: 'Bestellung' }]
</script>
