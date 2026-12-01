/**
 * router/index.ts
 *
 * Manual routes for ./src/pages/*.vue
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
// @ts-ignore Vue SFC declarations are not available in the current TypeScript configuration.
import Index from '@/pages/index.vue'
// @ts-ignore Vue SFC declarations are not available in the current TypeScript configuration.
import Home from '@/pages/home.vue'
// @ts-ignore Vue SFC declarations are not available in the current TypeScript configuration.
import About from '@/pages/about.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Index,
    },
    {
      path: '/home',
      component: Home,
    },
    {
      path: '/about',
      component: About,
    },
  ],
})

export default router
