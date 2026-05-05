import { createWebHashHistory, createRouter } from 'vue-router';

import Dashboard from '../pages/Dashboard.vue';
import Chartboard from '@/pages/Chartboard.vue';
import Settingboard from '@/pages/Settingboard.vue';

const routes = [
  { path: '/', component: Dashboard },
  { path: '/chart', component: Chartboard },
  { path: '/setting', component: Settingboard }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;