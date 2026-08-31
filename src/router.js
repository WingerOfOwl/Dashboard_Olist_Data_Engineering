import { createRouter, createWebHistory } from 'vue-router'
import Overview from './views/Overview.vue'
import Sales from './views/Sales.vue'
import Customers from './views/Customers.vue'
import Sellers from './views/Sellers.vue'
import Products from './views/Products.vue'

const routes = [
  { path: '/', name: 'overview', component: Overview, meta: { title: 'Overview' } },
  { path: '/sales', name: 'sales', component: Sales, meta: { title: 'Sales' } },
  { path: '/customers', name: 'customers', component: Customers, meta: { title: 'Customers' } },
  { path: '/sellers', name: 'sellers', component: Sellers, meta: { title: 'Sellers' } },
  { path: '/products', name: 'products', component: Products, meta: { title: 'Products' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.afterEach((to) => {
  document.title = `Olist Dashboard — ${to.meta.title || ''}`
})

export default router
