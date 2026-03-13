export const projectStats = [
  { label: 'Komponenten', value: '40+', detail: 'breit kuratiert' },
  { label: 'Layouts', value: '6', detail: 'Homebook-Muster' },
  { label: 'Theming', value: '1 Ort', detail: 'zentrale Variablen' }
]

export const roomProjects = [
  { id: 1, name: 'Wohnzimmer Relaunch', owner: 'Lea Winter', city: 'Berlin', budget: 12400, status: 'In Umsetzung', priority: 'Hoch', progress: 72 },
  { id: 2, name: 'Kuechenplanung', owner: 'Noah Kramer', city: 'Hamburg', budget: 18450, status: 'Review', priority: 'Mittel', progress: 53 },
  { id: 3, name: 'Homeoffice Licht', owner: 'Sina Brandt', city: 'Muenchen', budget: 3950, status: 'Idee', priority: 'Niedrig', progress: 18 },
  { id: 4, name: 'Badezimmer Storage', owner: 'Milan Vogt', city: 'Koeln', budget: 6900, status: 'Live', priority: 'Hoch', progress: 92 }
]

export const roomTasks = [
  { title: 'Materialboard finalisieren', assignee: 'Nina', due: '18.03.2026', state: 'Heute' },
  { title: 'Moebelmass pruefen', assignee: 'Tom', due: '19.03.2026', state: 'Morgen' },
  { title: 'Angebote vergleichen', assignee: 'Ali', due: '22.03.2026', state: 'Diese Woche' }
]

export const roomTree = [
  {
    key: '0',
    label: 'Haus 2026',
    data: 'Gesamtprojekt',
    children: [
      {
        key: '0-0',
        label: 'Wohnzimmer',
        data: 'Moebel, Licht, Textilien',
        children: [
          { key: '0-0-0', label: 'Sofa', data: 'Bestellung offen' },
          { key: '0-0-1', label: 'Leuchten', data: '2 Angebote' }
        ]
      },
      {
        key: '0-1',
        label: 'Kueche',
        data: 'Fronten und Geraete',
        children: [
          { key: '0-1-0', label: 'Arbeitsplatte', data: 'Muster eingetroffen' },
          { key: '0-1-1', label: 'Armaturen', data: 'Freigabe ausstehend' }
        ]
      }
    ]
  }
]

export const roomTreeTable = [
  {
    key: '0',
    data: { zone: 'Wohnbereich', owner: 'Lea', value: '12.400 EUR', status: 'Aktiv' },
    children: [
      { key: '0-0', data: { zone: 'Sofa', owner: 'Lea', value: '4.300 EUR', status: 'Bestellt' } },
      { key: '0-1', data: { zone: 'Teppich', owner: 'Tom', value: '1.250 EUR', status: 'Shortlist' } }
    ]
  },
  { key: '1', data: { zone: 'Kueche', owner: 'Noah', value: '18.450 EUR', status: 'Review' } }
]

export const timelineItems = [
  { status: 'Kickoff', date: '10.03.2026', icon: 'pi pi-home', color: '#267cf6', note: 'Projektordner, Moodboard und erste Prioritaeten stehen.' },
  { status: 'Materialwahl', date: '12.03.2026', icon: 'pi pi-palette', color: '#29b3a5', note: 'Texturen, Farben und Holztoene fuer Wohn- und Essbereich.' },
  { status: 'Lieferung', date: '18.03.2026', icon: 'pi pi-send', color: '#ff946c', note: 'Muster und Accessoires werden gesammelt angeliefert.' }
]

export const menuItems = [
  { label: 'Dashboard', icon: 'pi pi-chart-line' },
  { label: 'Projekte', icon: 'pi pi-briefcase' },
  { label: 'Kollektionen', icon: 'pi pi-images' },
  { label: 'Team', icon: 'pi pi-users' }
]

export const nestedMenuItems = [
  { label: 'Raeume', icon: 'pi pi-home', items: [{ label: 'Wohnzimmer', icon: 'pi pi-star' }, { label: 'Kueche', icon: 'pi pi-warehouse' }, { label: 'Schlafzimmer', icon: 'pi pi-moon' }] },
  { label: 'Status', icon: 'pi pi-flag', items: [{ label: 'Review', icon: 'pi pi-search' }, { label: 'Freigabe', icon: 'pi pi-check-circle' }, { label: 'Live', icon: 'pi pi-bolt' }] }
]

export const breadcrumbItems = [{ label: 'Homebook' }, { label: 'Showcase' }, { label: 'PrimeVue' }]

export const dockItems = [
  { label: 'Home', icon: 'pi pi-home' },
  { label: 'Moodboard', icon: 'pi pi-images' },
  { label: 'Chat', icon: 'pi pi-comments' },
  { label: 'Search', icon: 'pi pi-search' },
  { label: 'Settings', icon: 'pi pi-cog' }
]

export const selectCities = ['Berlin', 'Hamburg', 'Muenchen', 'Koeln', 'Leipzig']
export const productSuggestions = ['Boucle Sofa', 'Travertin Tisch', 'Eichenregal', 'Pendelleuchte', 'Leinen Vorhaenge']
export const imageCompare = { before: '/media/room-before.svg', after: '/media/room-after.svg' }
