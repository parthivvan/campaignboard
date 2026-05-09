import { onMounted } from 'vue'
import { useCampaignStore } from '../stores/campaignStore'
import { storeToRefs } from 'pinia'

export function useCampaigns() {
  const store = useCampaignStore()
  const { campaigns, loading, error, filteredCampaigns } = storeToRefs(store)

  onMounted(() => {
    if (campaigns.value.length === 0) store.fetchCampaigns()
  })

  return { campaigns, loading, error, filteredCampaigns, fetchCampaigns: store.fetchCampaigns }
}
