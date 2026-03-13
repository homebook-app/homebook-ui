export type NavigationItem = {
  label: string
  routeName: string
  path: string
  icon: string
  summary: string
  accent: string
  section: 'overview' | 'showcase' | 'labs'
}

export const navigationItems: NavigationItem[] = [
  { label: 'Start', routeName: 'home', path: '/', icon: 'pi pi-home', summary: 'Kachel-Einstieg in alle Showcase-Bereiche.', accent: '#267cf6', section: 'overview' },
  { label: 'Dashboard', routeName: 'dashboard', path: '/dashboard', icon: 'pi pi-chart-line', summary: 'Ein verdichteter Blick auf Karten, Statistiken und Aktivitaeten.', accent: '#29b3a5', section: 'overview' },
  { label: 'Forms', routeName: 'forms', path: '/showcase/forms', icon: 'pi pi-pencil', summary: 'Inputs, Auswahlfelder, Slider und Bewertungskomponenten.', accent: '#267cf6', section: 'showcase' },
  { label: 'Data', routeName: 'data', path: '/showcase/data', icon: 'pi pi-table', summary: 'DataTable, Tree, TreeTable, Timeline und Paginator.', accent: '#7c6cf2', section: 'showcase' },
  { label: 'Overlay', routeName: 'overlay', path: '/showcase/overlay', icon: 'pi pi-window-maximize', summary: 'Dialoge, Drawer, Confirmations, Toasts und Skeletons.', accent: '#ff946c', section: 'showcase' },
  { label: 'Navigation', routeName: 'navigation', path: '/showcase/navigation', icon: 'pi pi-compass', summary: 'Menu, Menubar, PanelMenu, Breadcrumb, Steps und Dock.', accent: '#1f92d4', section: 'showcase' },
  { label: 'Media', routeName: 'media', path: '/showcase/media', icon: 'pi pi-images', summary: 'Image, ImageCompare, Avatar, Badge, Chip und MeterGroup.', accent: '#f16684', section: 'showcase' },
  { label: 'Surfaces', routeName: 'surfaces', path: '/showcase/surfaces', icon: 'pi pi-clone', summary: 'Card, Panel, Accordion, Fieldset, ScrollPanel und Splitter.', accent: '#6a87f4', section: 'showcase' },
  { label: 'DataTable Lab', routeName: 'datatable-lab', path: '/labs/datatable', icon: 'pi pi-database', summary: 'Ein groesseres Tabellenbeispiel fuer Filter, Status und KPIs.', accent: '#3a9f74', section: 'labs' },
  { label: 'Dialog Lab', routeName: 'dialog-lab', path: '/labs/dialogs', icon: 'pi pi-external-link', summary: 'Interaktive Overlay-Szenarien mit Drawer, Dialog und Confirm.', accent: '#ee7f5f', section: 'labs' }
]

export const sidebarGroups = [
  { label: 'Overview', items: navigationItems.filter((item) => item.section === 'overview') },
  { label: 'Showcase', items: navigationItems.filter((item) => item.section === 'showcase') },
  { label: 'Labs', items: navigationItems.filter((item) => item.section === 'labs') }
]

export const homeTiles = navigationItems.filter((item) => item.routeName !== 'home')
