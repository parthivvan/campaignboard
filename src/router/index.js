import { createRouter, createWebHistory } from 'vue-router'
import { useFormStore } from '../stores/formStore'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/DashboardLayout.vue'),
      children: [
        { path: '', name: 'Dashboard', component: () => import('../views/DashboardView.vue') },
        { path: 'campaign/:id', name: 'CampaignDetail', component: () => import('../views/CampaignDetailView.vue') },
        { path: 'prioritizer', name: 'Prioritizer', component: () => import('../views/PrioritizerView.vue') },
        { path: 'analytics', name: 'Analytics', component: () => import('../views/AnalyticsView.vue') },
        {
          path: 'create',
          component: () => import('../views/create/CreateLayout.vue'),
          children: [
            { path: '', redirect: { name: 'CreateStep1' } },
            { path: 'details', name: 'CreateStep1', component: () => import('../views/create/Step1Details.vue') },
            { path: 'audience', name: 'CreateStep2', component: () => import('../views/create/Step2Audience.vue') },
            { path: 'schedule', name: 'CreateStep3', component: () => import('../views/create/Step3Schedule.vue') }
          ]
        }
      ]
    }
  ]
})

router.beforeEach((to) => {
  const stepRoutes = ['CreateStep1', 'CreateStep2', 'CreateStep3']
  if (!stepRoutes.includes(to.name)) return true
  if (to.name === 'CreateStep1') return true

  const formStore = useFormStore()

  if (to.name === 'CreateStep2' && !formStore.completedSteps.step1) {
    return { name: 'CreateStep1' }
  }

  if (to.name === 'CreateStep3' && (!formStore.completedSteps.step1 || !formStore.completedSteps.step2)) {
    return { name: 'CreateStep1' }
  }

  return true
})

export default router
