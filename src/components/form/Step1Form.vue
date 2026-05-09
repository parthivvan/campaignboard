<script setup>
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Textarea from 'primevue/textarea'

defineProps({
  details: { type: Object, required: true },
  channelOptions: { type: Array, required: true },
  typeOptions: { type: Array, required: true }
})
</script>

<template>
  <div class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-slate-700 mb-1">Campaign Name *</label>
      <InputText v-model="details.name" placeholder="e.g. Summer Loyalty Boost" class="w-full" />
    </div>

    <div>
      <label class="block text-sm font-medium text-slate-700 mb-1">Channel *</label>
      <Select v-model="details.channel" :options="channelOptions" placeholder="Select channel" class="w-full" />
    </div>

    <div>
      <label class="block text-sm font-medium text-slate-700 mb-1">Type *</label>
      <Select v-model="details.type" :options="typeOptions" placeholder="Select type" class="w-full" />
    </div>

    <div>
      <label class="block text-sm font-medium text-slate-700 mb-1">Description</label>
      <Textarea v-model="details.description" rows="3" class="w-full" />
    </div>
  </div>
</template>
