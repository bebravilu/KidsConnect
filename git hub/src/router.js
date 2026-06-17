import { createRouter, createWebHistory } from 'vue-router'
import SportListPage from './pages/SportListPage.vue'
import SportDetailPage from './pages/SportDetailPage.vue'

const routes = [
  { path: '/', name: 'list', component: SportListPage },
  { path: '/sport/:id', name: 'detail', component: SportDetailPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router