import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '../views/HomeView.vue';
import RequestsView from '../views/RequestsView.vue';
import NewRequestView from '../views/NewRequestView.vue';
import WorkPlanView from '../views/WorkPlanView.vue';

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/requests',
        name: 'requests',
        component: RequestsView
    },
    {
        path: '/requests/new',
        name: 'new-request',
        component: NewRequestView
    },
    {
        path: '/work-plan',
        name: 'work-plan',
        component: WorkPlanView
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
