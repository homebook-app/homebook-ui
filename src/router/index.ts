import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import DataShowcaseView from '../views/DataShowcaseView.vue'
import DataTableLabView from '../views/DataTableLabView.vue'
import DialogLabView from '../views/DialogLabView.vue'
import FormShowcaseView from '../views/FormShowcaseView.vue'
import HomeView from '../views/HomeView.vue'
import MediaShowcaseView from '../views/MediaShowcaseView.vue'
import NavigationShowcaseView from '../views/NavigationShowcaseView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import OverlayShowcaseView from '../views/OverlayShowcaseView.vue'
import SurfaceShowcaseView from '../views/SurfaceShowcaseView.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Homebook Start', icon: 'pi pi-home' } },
  { path: '/dashboard', name: 'dashboard', component: DashboardView, meta: { title: 'Dashboard', icon: 'pi pi-chart-line' } },
  { path: '/showcase/forms', name: 'forms', component: FormShowcaseView, meta: { title: 'Form Components', icon: 'pi pi-pencil' } },
  { path: '/showcase/data', name: 'data', component: DataShowcaseView, meta: { title: 'Data Components', icon: 'pi pi-table' } },
  { path: '/showcase/overlay', name: 'overlay', component: OverlayShowcaseView, meta: { title: 'Overlay Components', icon: 'pi pi-window-maximize' } },
  { path: '/showcase/navigation', name: 'navigation', component: NavigationShowcaseView, meta: { title: 'Navigation Components', icon: 'pi pi-compass' } },
  { path: '/showcase/media', name: 'media', component: MediaShowcaseView, meta: { title: 'Media Components', icon: 'pi pi-images' } },
  { path: '/showcase/surfaces', name: 'surfaces', component: SurfaceShowcaseView, meta: { title: 'Surface Components', icon: 'pi pi-clone' } },
  { path: '/labs/datatable', name: 'datatable-lab', component: DataTableLabView, meta: { title: 'DataTable Lab', icon: 'pi pi-database' } },
  { path: '/labs/dialogs', name: 'dialog-lab', component: DialogLabView, meta: { title: 'Dialog Lab', icon: 'pi pi-external-link' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: 'Not Found', icon: 'pi pi-question-circle' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
