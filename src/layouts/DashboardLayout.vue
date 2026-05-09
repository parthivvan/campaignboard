<script setup>
import { storeToRefs } from 'pinia'
import { useUiStore } from '../stores/uiStore'
import AppSidebar from '../components/shared/AppSidebar.vue'
import AppTopbar from '../components/shared/AppTopbar.vue'
import Toast from 'primevue/toast'

const uiStore = useUiStore()
const { sidebarOpen } = storeToRefs(uiStore)
</script>

<template>
  <div class="flex h-screen bg-gray-50 overflow-hidden">
    <Toast position="top-right" />
    <AppSidebar :open="sidebarOpen" />
    <div class="flex flex-col flex-1 transition-all duration-300" :class="sidebarOpen ? 'ml-64' : 'ml-16'">
      <AppTopbar @toggle-sidebar="uiStore.toggleSidebar" />
      <main class="flex-1 overflow-y-auto p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
