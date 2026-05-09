import { useDebounceFn } from '@vueuse/core'
import { useCampaignStore } from '../stores/campaignStore'

export function useFilters() {
  const store = useCampaignStore()
  const setStatus = (value) => store.setFilter('status', value)
  const setChannel = (value) => store.setFilter('channel', value)
  const clearAll = () => store.clearFilters()
  const setSearch = useDebounceFn((value) => store.setFilter('search', value), 300)
  return { setStatus, setChannel, setSearch, clearAll }
}
