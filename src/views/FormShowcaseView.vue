<template>
  <div class="page-stack">
    <PageHero eyebrow="Showcase" title="Forms & Eingaben" description="Die Seite kombiniert typische PrimeVue-Form-Komponenten in einer realistischen Homebook-Konfiguration fuer Projekt- und Raumdaten.">
      <template #actions>
        <Button icon="pi pi-save" label="Entwurf speichern" />
        <Button severity="secondary" outlined icon="pi pi-refresh" label="Reset" />
      </template>
      <div class="showcase-inline">
        <span class="code-chip"><i class="pi pi-sliders-h" /> zentrale Form-Patterns</span>
        <span class="code-chip"><i class="pi pi-palette" /> thematisierte Filled Inputs</span>
      </div>
    </PageHero>

    <ShowcaseSection eyebrow="Profile" title="Projektformular" description="InputText, Textarea, Password, InputNumber, DatePicker, Select, MultiSelect, AutoComplete, Checkbox und RadioButton in einer grossen Eingabeflaeche.">
      <div class="form-grid">
        <FloatLabel variant="on">
          <InputText id="project-name" v-model="projectName" fluid />
          <label for="project-name">Projektname</label>
        </FloatLabel>
        <FloatLabel variant="on">
          <InputText id="owner" v-model="owner" fluid />
          <label for="owner">Owner</label>
        </FloatLabel>
        <FloatLabel variant="on">
          <Textarea id="brief" v-model="brief" rows="5" fluid />
          <label for="brief">Briefing</label>
        </FloatLabel>
        <FloatLabel variant="on">
          <Password id="passcode" v-model="passcode" toggle-mask fluid :feedback="false" />
          <label for="passcode">Freigabe-Code</label>
        </FloatLabel>
        <FloatLabel variant="on">
          <InputNumber id="budget" v-model="budget" mode="currency" currency="EUR" locale="de-DE" fluid />
          <label for="budget">Budget</label>
        </FloatLabel>
        <FloatLabel variant="on">
          <DatePicker id="kickoff" v-model="kickoff" show-icon fluid />
          <label for="kickoff">Kickoff</label>
        </FloatLabel>
        <FloatLabel variant="on">
          <Select id="city" v-model="city" :options="selectCities" fluid />
          <label for="city">Stadt</label>
        </FloatLabel>
        <FloatLabel variant="on">
          <MultiSelect id="rooms" v-model="selectedRooms" :options="rooms" display="chip" fluid />
          <label for="rooms">Raeume</label>
        </FloatLabel>
        <AutoComplete v-model="product" dropdown fluid :suggestions="filteredProducts" @complete="searchProducts" placeholder="Produktvorschlaege" />
        <ColorPicker v-model="accentColor" />
      </div>

      <div class="showcase-columns block-space">
        <div class="glass-panel mini-panel">
          <div class="showcase-inline">
            <Checkbox v-model="followTemplate" input-id="template" binary />
            <label for="template">Homebook-Vorlage verwenden</label>
          </div>
          <div class="showcase-inline">
            <RadioButton v-model="priority" input-id="high" name="priority" value="hoch" />
            <label for="high">Prioritaet hoch</label>
            <RadioButton v-model="priority" input-id="medium" name="priority" value="mittel" />
            <label for="medium">mittel</label>
            <RadioButton v-model="priority" input-id="low" name="priority" value="niedrig" />
            <label for="low">niedrig</label>
          </div>
        </div>

        <div class="glass-panel mini-panel">
          <div class="showcase-inline">
            <span>Verfuegbarkeit</span>
            <ToggleSwitch v-model="isPublished" />
            <Tag :value="isPublished ? 'Live' : 'Entwurf'" :severity="isPublished ? 'success' : 'contrast'" />
          </div>
          <div class="showcase-inline">
            <span>Bewertung</span>
            <Rating v-model="rating" />
          </div>
        </div>
      </div>
    </ShowcaseSection>

    <ShowcaseSection eyebrow="Selectors" title="Slider, SelectButton, OTP und Date-Felder" description="Weitere PrimeVue-Eingabekomponenten fuer schnelle Konfigurationsseiten und Settings.">
      <div class="showcase-columns">
        <div class="glass-panel mini-panel">
          <span class="eyebrow">Mood</span>
          <SelectButton v-model="mood" :options="moods" aria-labelledby="mood" />
          <Divider />
          <span class="eyebrow">Temperatur</span>
          <Slider v-model="temperature" />
          <p class="section-copy">Aktueller Wert: {{ temperature }}%</p>
        </div>

        <div class="glass-panel mini-panel">
          <span class="eyebrow">Freigabe</span>
          <InputOtp v-model="otp" integer-only />
          <Divider />
          <InputGroup>
            <InputGroupAddon>
              <i class="pi pi-link" />
            </InputGroupAddon>
            <InputText v-model="shareUrl" placeholder="Projektlink" />
            <Button label="Kopieren" severity="secondary" />
          </InputGroup>
        </div>
      </div>
    </ShowcaseSection>
  </div>
</template>

<script setup lang="ts">
import AutoComplete from 'primevue/autocomplete'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import ColorPicker from 'primevue/colorpicker'
import DatePicker from 'primevue/datepicker'
import Divider from 'primevue/divider'
import FloatLabel from 'primevue/floatlabel'
import InputGroup from 'primevue/inputgroup'
import InputGroupAddon from 'primevue/inputgroupaddon'
import InputNumber from 'primevue/inputnumber'
import InputOtp from 'primevue/inputotp'
import InputText from 'primevue/inputtext'
import MultiSelect from 'primevue/multiselect'
import Password from 'primevue/password'
import RadioButton from 'primevue/radiobutton'
import Rating from 'primevue/rating'
import Select from 'primevue/select'
import SelectButton from 'primevue/selectbutton'
import Slider from 'primevue/slider'
import Tag from 'primevue/tag'
import Textarea from 'primevue/textarea'
import ToggleSwitch from 'primevue/toggleswitch'
import { ref } from 'vue'
import PageHero from '../components/PageHero.vue'
import ShowcaseSection from '../components/ShowcaseSection.vue'
import { productSuggestions, selectCities } from '../data/mock'

const projectName = ref('Wohnzimmer Upgrade')
const owner = ref('Lea Winter')
const brief = ref('Ein luftiges Wohnzimmer mit weichen Stoffen, smarter Beleuchtung und viel Stauraum.')
const passcode = ref('homebook')
const budget = ref(12400)
const kickoff = ref(new Date())
const city = ref(selectCities[0])
const rooms = ['Wohnzimmer', 'Essbereich', 'Kueche', 'Homeoffice']
const selectedRooms = ref(['Wohnzimmer', 'Essbereich'])
const product = ref('')
const filteredProducts = ref<string[]>([])
const accentColor = ref('267cf6')
const followTemplate = ref(true)
const priority = ref('hoch')
const isPublished = ref(true)
const rating = ref(4)
const mood = ref('Scandi')
const moods = ['Scandi', 'Warm Minimal', 'Soft Luxury']
const temperature = ref(64)
const otp = ref('2486')
const shareUrl = ref('https://homebook.app/project/lounge-refresh')

const searchProducts = (event: { query: string }) => {
  const query = event.query.trim().toLowerCase()
  filteredProducts.value = productSuggestions.filter((item) => item.toLowerCase().includes(query))
}
</script>

<style scoped>
.form-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.block-space {
  margin-top: 1rem;
}

.mini-panel {
  padding: 1.1rem;
  display: grid;
  gap: 1rem;
}
</style>
