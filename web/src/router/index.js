import { createRouter, createWebHistory } from 'vue-router'
import NotFound from '../pages/NotFound.vue'
import Menu from '../pages/Menu.vue'
import Auth from '../pages/admin/Auth.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/menu',
    },
    {
      path: '/menu',
      name: 'menu',
      component: Menu,
    },
    {
      path: '/admin',
      redirect: '/admin/auth',
    },
    {
      path: '/admin/auth',
      name: 'admin_auth',
      component: Auth,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: NotFound,
    },
  ],
})

export default router