<script setup>
import CampaignStatusBadge from './CampaignStatusBadge.vue'

defineProps({
  campaign: { type: Object, default: null }
})
</script>

<template>
  <div v-if="campaign" class="bg-white rounded-xl shadow-sm p-5 border border-slate-100">
    <div class="flex items-center justify-between gap-3 mb-3">
      <h3 class="text-lg font-semibold text-slate-800">{{ campaign.name }}</h3>
      <CampaignStatusBadge :status="campaign.status" />
    </div>
    <div class="grid grid-cols-2 gap-3 text-sm text-slate-600">
      <p><span class="text-slate-400">Channel:</span> {{ campaign.channel }}</p>
      <p><span class="text-slate-400">Type:</span> {{ campaign.type }}</p>
      <p><span class="text-slate-400">Audience:</span> {{ campaign.audience }}</p>
      <p><span class="text-slate-400">Budget:</span> ₹{{ campaign.budget?.toLocaleString() }}</p>
    </div>
  </div>
</template>
