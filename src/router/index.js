import { createRouter, createWebHistory } from 'vue-router'

// The forest walk is the homepage. Her earlier one-page portfolio is kept at /classic.
// The old brand bible demo pages (login, typography, colors and so on) are no longer routed;
// their files are still in src/views if they are ever needed again.
const routes = [
  {
    path: '/',
    name: 'Portfolio',
    component: () => import('../views/ForestWalk.vue')
  },
  {
    path: '/classic',
    name: 'Classic',
    component: () => import('../views/BankingLandingPage.vue')
  },
  { path: '/walk', redirect: '/' },
  { path: '/banking-landing', redirect: '/classic' },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Always scroll to top when navigating to a new route
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
