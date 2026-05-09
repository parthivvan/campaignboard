<script setup>
import { computed } from 'vue'
import { useCampaigns } from '../composables/useCampaigns'
import { useCampaignStore } from '../stores/campaignStore'
import { storeToRefs } from 'pinia'
import KpiCard from '../components/analytics/KpiCard.vue'
import ChannelChart from '../components/analytics/ChannelChart.vue'
import LoadingSkeleton from '../components/shared/LoadingSkeleton.vue'

const { loading } = useCampaigns()
const store = useCampaignStore()
const { totalActive, avgOpenRate, campaignsByChannel, campaigns } = storeToRefs(store)
const totalConversions = computed(() => campaigns.value.reduce((acc, c) => acc + c.conversions, 0))
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Analytics Overview</h1>
    <LoadingSkeleton v-if="loading" :rows="3" />
    <div v-else>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <KpiCard label="Active Campaigns" :value="totalActive" icon="pi pi-bolt" color="blue" />
        <KpiCard label="Avg Open Rate" :value="avgOpenRate + '%'" icon="pi pi-envelope-open" color="green" />
        <KpiCard label="Total Conversions" :value="totalConversions.toLocaleString()" icon="pi pi-check-circle" color="purple" />
        <KpiCard label="Total Campaigns" :value="campaigns.length" icon="pi pi-list" color="orange" />
      </div>
      <div class="bg-white rounded-xl shadow-sm p-6">
        <h2 class="text-lg font-semibold text-slate-700 mb-4">Campaigns by Channel</h2>
        <ChannelChart :data="campaignsByChannel" />
      </div>
    </div>
  </div>
</template>
