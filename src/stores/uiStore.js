import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const sidebarOpen = ref(true)
  const selectedCampaignId = ref(null)
  const detailPanelOpen = ref(false)

  const toggleSidebar = () => { sidebarOpen.value = !sidebarOpen.value }
  const openDetailPanel = (id) => { selectedCampaignId.value = id; detailPanelOpen.value = true }
  const closeDetailPanel = () => { detailPanelOpen.value = false; selectedCampaignId.value = null }

  return { sidebarOpen, selectedCampaignId, detailPanelOpen, toggleSidebar, openDetailPanel, closeDetailPanel }
})
