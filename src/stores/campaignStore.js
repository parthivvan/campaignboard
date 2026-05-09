import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useToast } from 'primevue/usetoast'
import { campaignApi } from '../services/api'

export const useCampaignStore = defineStore('campaigns', () => {
  const toast = useToast()
  const campaigns = ref([])
  const loading = ref(false)
  const error = ref(null)
  const filters = ref({ status: null, channel: null, search: '' })

  const filteredCampaigns = computed(() =>
    campaigns.value.filter((c) => {
      const matchStatus = !filters.value.status || c.status === filters.value.status
      const matchChannel = !filters.value.channel || c.channel === filters.value.channel
      const search = filters.value.search.toLowerCase()
      const matchSearch = !search || c.name.toLowerCase().includes(search) || c.audience.toLowerCase().includes(search)
      return matchStatus && matchChannel && matchSearch
    })
  )

  const totalActive = computed(() => campaigns.value.filter((c) => c.status === 'Active').length)
  const avgOpenRate = computed(() => {
    const active = campaigns.value.filter((c) => c.openRate > 0)
    if (!active.length) return 0
    return (active.reduce((acc, c) => acc + c.openRate, 0) / active.length).toFixed(1)
  })
  const campaignsByChannel = computed(() => {
    const result = { Email: 0, SMS: 0, Push: 0 }
    campaigns.value.forEach((c) => { if (result[c.channel] !== undefined) result[c.channel]++ })
    return result
  })

  async function fetchCampaigns() {
    loading.value = true
    error.value = null
    try {
      campaigns.value = await campaignApi.getAll()
    } catch {
      error.value = 'Failed to load campaigns.'
      toast.add({
        severity: 'error',
        summary: 'Load Failed',
        detail: 'Could not fetch campaigns from server.',
        life: 5000
      })
    } finally {
      loading.value = false
    }
  }

  async function createCampaign(data) {
    const newCampaign = await campaignApi.create({
      ...data,
      priority: campaigns.value.length + 1,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      openRate: 0
    })
    campaigns.value.push(newCampaign)
  }

  async function updatePriorities(reorderedList) {
    campaigns.value = reorderedList.map((c, index) => ({ ...c, priority: index + 1 }))
    try {
      await Promise.all(campaigns.value.map((c) => campaignApi.update(c.id, { priority: c.priority })))
      toast.add({
        severity: 'success',
        summary: 'Order Saved',
        detail: 'Campaign priorities updated successfully.',
        life: 3000
      })
    } catch {
      toast.add({
        severity: 'error',
        summary: 'Save Failed',
        detail: 'Could not persist priority order. Changes are local only.',
        life: 5000
      })
    }
  }

  const setFilter = (key, value) => { filters.value[key] = value }
  const clearFilters = () => { filters.value = { status: null, channel: null, search: '' } }

  return {
    campaigns, loading, error, filters, filteredCampaigns, totalActive, avgOpenRate, campaignsByChannel,
    fetchCampaigns, createCampaign, updatePriorities, setFilter, clearFilters
  }
})
