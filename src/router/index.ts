import { createRouter, createWebHistory } from 'vue-router';
import PageOne from '@/views/PageOne.vue';
import PageTwo from '@/views/PageTwo.vue';

const routes = [
  { path: '/', component: PageOne },
  { path: '/page2', component: PageTwo },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
