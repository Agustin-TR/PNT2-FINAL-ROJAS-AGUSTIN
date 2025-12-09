import { createRouter, createWebHistory } from "vue-router"

import Conversor from "./components/Conversor.vue"
import Respuestas from "./components/Respuestas.vue"

const routes = [
    /* ----- definición de la ruta raíz ---- */
     { path: '/', redirect: '/conversor' },
    
    /* ---- definición de las rutas activas ---- */
    { path: '/conversor', component: Conversor },
    { path: '/respuestas', component: Respuestas  },

    /* ------ definición del comportamiento del rutear para rutas no existentes ----- */
    { path: '/:pathmatch(.*)*', redirect: '/conversor' }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router

