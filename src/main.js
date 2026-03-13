import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

// PrimeVue - Minimale Konfiguration ohne externe Themes
import PrimeVue from 'primevue/config';
import 'primeicons/primeicons.css';

const app = createApp(App);
app.use(PrimeVue);
app.mount('#app');
