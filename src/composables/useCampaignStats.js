import { ref, watch } from 'vue'
import { useToast } from 'primevue/usetoast'
import { campaignApi } from '../services/api'

export function useCampaignStats(campaignId) {
  const toast = useToast()
  const campaign = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchStats(id) {
    if (!id) return
    loading.value = true
    error.value = null
    try {
      campaign.value = await campaignApi.getById(id)
    } catch {
      error.value = 'Could not load campaign details.'
      toast.add({
        severity: 'error',
        summary: 'Load Failed',
        detail: 'Could not load campaign details.',
        life: 5000
      })
    } finally {
      loading.value = false
    }
  }

  watch(campaignId, (newId) => fetchStats(newId), { immediate: true })
  return { campaign, loading, error }
}
