import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from '@/pages/LandingPage.vue';
import SignupPage from '@/pages/SignupPage.vue';
import LoginPage from '@/pages/LoginPage.vue';
import DiscoverPage from '@/pages/DiscoverPage.vue';
import DesignDetailPage from '@/pages/DesignDetailPage.vue';
import DesignerProfilePage from '@/pages/DesignerProfilePage.vue';
import DashboardPage from '@/pages/DashboardPage.vue';
import MessagesPage from '@/pages/MessagesPage.vue';
import ForDesignersPage from '@/pages/ForDesignersPage.vue';
import ForCompaniesPage from '@/pages/ForCompaniesPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: LandingPage },
    { path: '/signup', component: SignupPage },
    { path: '/login', component: LoginPage },
    { path: '/discover', component: DiscoverPage },
    { path: '/design/:id', component: DesignDetailPage },
    { path: '/designer/:id', component: DesignerProfilePage },
    { path: '/dashboard', component: DashboardPage },
    { path: '/messages', component: MessagesPage },
    { path: '/messages/:threadId', component: MessagesPage },
    { path: '/for-designers', component: ForDesignersPage },
    { path: '/for-companies', component: ForCompaniesPage }
  ]
});
