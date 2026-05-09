<script setup>
import { useCampaigns } from '../composables/useCampaigns'
import { useCampaignStore } from '../stores/campaignStore'
import { storeToRefs } from 'pinia'
import CampaignFilters from '../components/campaigns/CampaignFilters.vue'
import CampaignTable from '../components/campaigns/CampaignTable.vue'
import KpiCard from '../components/analytics/KpiCard.vue'
import LoadingSkeleton from '../components/shared/LoadingSkeleton.vue'
import EmptyState from '../components/shared/EmptyState.vue'

const { loading, error, filteredCampaigns } = useCampaigns()
const store = useCampaignStore()
const { totalActive, avgOpenRate } = storeToRefs(store)
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Campaigns</h1>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <KpiCard label="Active Campaigns" :value="totalActive" icon="pi pi-bolt" color="blue" />
      <KpiCard label="Avg Open Rate" :value="avgOpenRate + '%'" icon="pi pi-envelope-open" color="green" />
      <KpiCard label="Total Campaigns" :value="filteredCampaigns.length" icon="pi pi-list" color="purple" />
    </div>
    <CampaignFilters />
    <LoadingSkeleton v-if="loading" :rows="5" />
    <div v-else-if="error" class="text-red-500 text-center py-10">{{ error }}</div>
    <EmptyState v-else-if="filteredCampaigns.length === 0" message="No campaigns match your filters." />
    <CampaignTable v-else :campaigns="filteredCampaigns" />
  </div>
</template>
