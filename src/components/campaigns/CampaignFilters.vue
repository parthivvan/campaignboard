<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useCampaignStore } from '../../stores/campaignStore'
import { useFilters } from '../../composables/useFilters'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Button from 'primevue/button'

const store = useCampaignStore()
const { filters } = storeToRefs(store)
const { setStatus, setChannel, setSearch, clearAll } = useFilters()
const searchInput = ref(filters.value.search)

const statusOptions = [
  { label: 'All Statuses', value: null },
  { label: 'Active', value: 'Active' },
  { label: 'Draft', value: 'Draft' },
  { label: 'Paused', value: 'Paused' },
  { label: 'Completed', value: 'Completed' }
]
const channelOptions = [
  { label: 'All Channels', value: null },
  { label: 'Email', value: 'Email' },
  { label: 'SMS', value: 'SMS' },
  { label: 'Push', value: 'Push' }
]
function onSearch(e) { searchInput.value = e.target.value; setSearch(e.target.value) }
function onClear() { clearAll(); searchInput.value = '' }
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center mb-6 bg-white p-4 rounded-xl shadow-sm">
    <div class="flex-1 min-w-[200px]">
      <InputText :value="searchInput" @input="onSearch" placeholder="Search campaigns..." class="w-full" />
    </div>
    <Select :modelValue="filters.status" @update:modelValue="setStatus" :options="statusOptions" optionLabel="label" optionValue="value" class="w-40" />
    <Select :modelValue="filters.channel" @update:modelValue="setChannel" :options="channelOptions" optionLabel="label" optionValue="value" class="w-40" />
    <Button label="Clear" icon="pi pi-times" severity="secondary" text @click="onClear" />
  </div>
</template>
