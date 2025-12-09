import { createRouter, createWebHistory } from 'vue-router'

import Login from '../pages/Login.vue'
import Store from '../pages/Store.vue'
import Error from '../pages/Error.vue'
import { useUserStore } from '../stores/user';



const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'Login',
            component: Login
        },
        {
            path: '/store',
            name: 'Store',
            component: Store,
            beforeEnter: (_to, _from, next) => {
                const userStore = useUserStore();
                const userData = userStore.$state
                if (userData.isLoggedIn) {
                    next();
                } else {
                    next({ name: 'Login' });
                }
            }
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'Error',
            component: Error,
        },
    ]
})

export default router