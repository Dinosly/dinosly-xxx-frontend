import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useUserStore } from '@/stores/user'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      redirect: '/home',
      children: [
        {
          path: 'home',
          name: 'Home',
          component: () => import('@/views/home/index.vue'),
        },
        {
          path: 'xxx',
          name: 'XXX',
          component: () => import('@/views/pages/BasicPage.vue'),
          meta: { title: 'xxx管理' },
        },
      ],
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/login/index.vue'),
    },
    {
      path: '/iam/callback',
      name: 'IamCallback',
      component: () => import('@/views/iam-callback/index.vue'),
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()

  if (to.query.code && !userStore.token && to.path !== '/iam/callback') {
    next({
      path: '/iam/callback',
      query: {
        code: to.query.code,
        redirect: to.fullPath.replace(/([?&])code=[^&]*&?/, '$1').replace(/[?&]$/, ''),
      },
      replace: true,
    })
    return
  }

  if (to.meta.requiresAuth && !userStore.token) {
    next({
      path: '/login',
      query: {
        redirect: to.fullPath,
      },
    })
  } else {
    next()
  }
})

export default router
