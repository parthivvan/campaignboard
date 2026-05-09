<script setup>
import { RouterLink, useRoute } from 'vue-router'
defineProps({ open: Boolean })
const route = useRoute()
const navItems = [
  { name: 'Dashboard', to: '/', icon: 'pi pi-home' },
  { name: 'Prioritizer', to: '/prioritizer', icon: 'pi pi-sort-alt' },
  { name: 'Analytics', to: '/analytics', icon: 'pi pi-chart-bar' },
  { name: 'New Campaign', to: '/create', icon: 'pi pi-plus-circle' }
]
</script>

<template>
  <aside class="fixed left-0 top-0 h-full bg-slate-900 text-white transition-all duration-300 z-40" :class="open ? 'w-64' : 'w-16'">
    <div class="flex items-center h-16 px-4 border-b border-slate-700">
      <span class="text-blue-400 text-2xl font-bold">CB</span>
      <span v-show="open" class="ml-3 font-semibold text-lg">CampaignBoard</span>
    </div>
    <nav class="mt-4">
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="flex items-center px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        :class="{ 'bg-slate-800 text-white border-r-2 border-blue-400': route.path === item.to }"
      >
        <i :class="item.icon" class="text-lg w-6" />
        <span v-show="open" class="ml-3 text-sm font-medium">{{ item.name }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
