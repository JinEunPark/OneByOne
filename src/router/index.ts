import { createRouter, createWebHistory } from 'vue-router';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('@/pages/index.vue') },
    { path: '/discover', component: () => import('@/pages/discover.vue') },
    { path: '/design/:id', component: () => import('@/pages/design/[id].vue') },
    { path: '/designer/:id', component: () => import('@/pages/designer/[id].vue') },
    { path: '/for-companies', component: () => import('@/pages/for-companies.vue') },
    { path: '/for-designers', component: () => import('@/pages/for-designers.vue') },
    { path: '/login', component: () => import('@/pages/login.vue'), meta: { layout: 'plain' } },
    { path: '/signup', component: () => import('@/pages/signup.vue'), meta: { layout: 'plain' } },
    { path: '/dashboard', component: () => import('@/pages/dashboard.vue'), meta: { layout: 'plain' } },
    { path: '/messages', component: () => import('@/pages/messages/index.vue'), meta: { layout: 'plain' } },
    { path: '/messages/:threadId', component: () => import('@/pages/messages/[threadId].vue'), meta: { layout: 'plain' } }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});
