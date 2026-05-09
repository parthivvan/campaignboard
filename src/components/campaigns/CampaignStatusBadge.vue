<script setup>
import { computed } from 'vue'
const props = defineProps({ status: { type: String, required: true } })
const config = {
  Active: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' },
  Draft: { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' },
  Paused: { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-500' },
  Completed: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500' }
}
const style = computed(() => config[props.status] || config.Draft)
</script>

<template>
  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" :class="[style.bg, style.text]">
    <span class="w-1.5 h-1.5 rounded-full" :class="style.dot" />
    {{ status }}
  </span>
</template>
