<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCampaignStats } from '../composables/useCampaignStats'
import KpiCard from '../components/analytics/KpiCard.vue'
import LoadingSkeleton from '../components/shared/LoadingSkeleton.vue'
import Button from 'primevue/button'

const route = useRoute()
const router = useRouter()
const campaignId = computed(() => route.params.id)
const { campaign, loading, error } = useCampaignStats(campaignId)
const ctr = computed(() => !campaign.value || !campaign.value.impressions ? '0%' : ((campaign.value.clicks / campaign.value.impressions) * 100).toFixed(2) + '%')
</script>

<template>
  <div>
    <Button icon="pi pi-arrow-left" label="Back to Campaigns" text @click="router.push('/')" class="mb-4" />
    <LoadingSkeleton v-if="loading" :rows="4" />
    <div v-else-if="error" class="text-red-500">{{ error }}</div>
    <div v-else-if="campaign">
      <div class="flex items-center gap-3 mb-6">
        <h1 class="text-2xl font-bold text-slate-800">{{ campaign.name }}</h1>
        <span class="text-sm text-slate-500">{{ campaign.channel }} · {{ campaign.type }}</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <KpiCard label="Impressions" :value="campaign.impressions.toLocaleString()" icon="pi pi-eye" color="blue" />
        <KpiCard label="Clicks" :value="campaign.clicks.toLocaleString()" icon="pi pi-cursor" color="purple" />
        <KpiCard label="Conversions" :value="campaign.conversions.toLocaleString()" icon="pi pi-check-circle" color="green" />
        <KpiCard label="CTR" :value="ctr" icon="pi pi-percentage" color="orange" />
      </div>
    </div>
  </div>
</template>
