<script setup>
import Select from 'primevue/select'

defineProps({
  loading: { type: Boolean, default: false },
  audienceOptions: { type: Array, required: true },
  audience: { type: Object, required: true }
})

defineEmits(['select'])
</script>

<template>
  <div class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-slate-700 mb-1">Target Audience *</label>
      <Select
        :loading="loading"
        :options="audienceOptions"
        optionLabel="name"
        placeholder="Select audience segment"
        class="w-full"
        @update:modelValue="$emit('select', $event)"
      />
    </div>

    <div v-if="audience.estimatedReach > 0" class="bg-blue-50 rounded-lg p-3 text-sm text-blue-700">
      Estimated reach: <strong>{{ audience.estimatedReach.toLocaleString() }}</strong> customers
    </div>
  </div>
</template>
