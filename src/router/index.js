import Login from '@/Pages/Login.vue'
import Main from '@/Pages/Main.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: "/", component: Main},
    {path: "/login", component: Login}
  ],
})

export default router
