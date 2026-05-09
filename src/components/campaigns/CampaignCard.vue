<script setup>
import CampaignStatusBadge from './CampaignStatusBadge.vue'

defineProps({
  campaign: { type: Object, required: true }
})
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-slate-800 font-semibold">{{ campaign.name }}</p>
        <p class="text-slate-500 text-sm mt-1">{{ campaign.channel }} · {{ campaign.audience }}</p>
      </div>
      <CampaignStatusBadge :status="campaign.status" />
    </div>
  </div>
</template>
