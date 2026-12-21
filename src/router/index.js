import Login from '@/Pages/Login.vue'
import Main from '@/Pages/Main.vue'
import Reg from '@/Pages/Reg.vue'
import Shop from '@/Pages/Shop.vue'
import Success from '@/Pages/Success.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: "/", component: Main},
    {path: "/login", component: Login},
    {path: "/reg", component: Reg},
    {path: "/shop", component: Shop},
    {path: "/success", component: Success}
  ],
})

export default router
