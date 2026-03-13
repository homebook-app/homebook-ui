<template>
  <div class="page-stack">
    <PageHero eyebrow="Showcase" title="Media, Status & Identity" description="Diese Seite verbindet Bildkomponenten mit kleinen UI-Elementen wie Avatar, Badge, Chip, Tag, Knob und MeterGroup.">
      <div class="showcase-inline">
        <span class="code-chip"><i class="pi pi-images" /> lokale Demo-Assets</span>
        <span class="code-chip"><i class="pi pi-user" /> Identitaet und Status</span>
      </div>
    </PageHero>

    <div class="page-grid">
      <ShowcaseSection class="span-7" eyebrow="Image" title="Image und ImageCompare" description="Lokale SVG-Assets machen den Demo-Stack sofort lauffaehig und austauschbar.">
        <div class="showcase-columns">
          <Image :src="imageCompare.after" alt="Styled room" preview class="media-image" />
          <ImageCompare>
            <template #left>
              <img class="media-thumb" :src="imageCompare.before" alt="Before room" />
            </template>
            <template #right>
              <img class="media-thumb" :src="imageCompare.after" alt="After room" />
            </template>
          </ImageCompare>
        </div>
      </ShowcaseSection>

      <ShowcaseSection class="span-5" eyebrow="Identity" title="Avatar, Badge, Chip und Tag" description="Kleine Status- und Personenbausteine fuer Boards, Teamlisten und Activity-Streams.">
        <div class="showcase-inline">
          <Avatar label="HB" size="xlarge" shape="circle" />
          <Avatar icon="pi pi-user" />
          <Badge value="8" />
          <Chip label="Homebook Stil" icon="pi pi-palette" />
          <Tag value="Kuratiert" severity="success" />
          <Tag value="Live" severity="info" rounded />
        </div>
      </ShowcaseSection>
    </div>

    <ShowcaseSection eyebrow="Indicators" title="Knob und MeterGroup" description="Geeignet fuer Fortschritt, Auslastung oder kuratierte KPI-Darstellungen.">
      <div class="showcase-columns">
        <div class="glass-panel mini-panel">
          <Knob v-model="knobValue" readonly value-template="{value}%" />
          <p class="section-copy">Moodboard-Vervollstaendigung</p>
        </div>
        <div class="glass-panel mini-panel">
          <MeterGroup :value="meters" />
        </div>
      </div>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import Avatar from 'primevue/avatar'
import Badge from 'primevue/badge'
import Chip from 'primevue/chip'
import Image from 'primevue/image'
import ImageCompare from 'primevue/imagecompare'
import Knob from 'primevue/knob'
import MeterGroup from 'primevue/metergroup'
import Tag from 'primevue/tag'
import { ref } from 'vue'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
import { imageCompare } from '../data/mock'

const knobValue = ref(76)
const meters = ref([
  { label: 'Lichtkonzept', value: 78, color: '#267cf6' },
  { label: 'Textilien', value: 62, color: '#29b3a5' },
  { label: 'Stauraum', value: 51, color: '#ff946c' }
])
</script>

<style scoped>
.media-image :deep(img) {
  width: 100%;
  border-radius: 26px;
}

.mini-panel {
  padding: 1.1rem;
  display: grid;
  gap: 1rem;
  justify-items: start;
}
</style>
