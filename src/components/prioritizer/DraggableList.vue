<script setup>
import { VueDraggable } from 'vue-draggable-plus'

defineProps({
  items: { type: Array, required: true }
})

defineEmits(['update:items'])
</script>

<template>
  <VueDraggable
    :modelValue="items"
    @update:modelValue="$emit('update:items', $event)"
    :animation="200"
    handle=".drag-handle"
    class="space-y-2"
  >
    <div
      v-for="(campaign, index) in items"
      :key="campaign.id"
      class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100"
    >
      <i class="pi pi-bars drag-handle cursor-grab text-slate-400 text-lg" />
      <span class="text-slate-400 text-sm font-mono w-6">{{ index + 1 }}</span>
      <div class="flex-1">
        <p class="font-medium text-slate-800">{{ campaign.name }}</p>
        <p class="text-xs text-slate-400">{{ campaign.channel }} · {{ campaign.audience }}</p>
      </div>
      <span class="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
        {{ campaign.status }}
      </span>
    </div>
  </VueDraggable>
</template>
