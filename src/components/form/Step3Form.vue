<script setup>
import DatePicker from 'primevue/datepicker'
import InputNumber from 'primevue/inputnumber'

defineProps({
  schedule: { type: Object, required: true }
})
</script>

<template>
  <div class="space-y-4">
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">Start Date *</label>
        <DatePicker v-model="schedule.startDate" dateFormat="yy-mm-dd" class="w-full" />
      </div>
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1">End Date *</label>
        <DatePicker v-model="schedule.endDate" dateFormat="yy-mm-dd" :minDate="schedule.startDate" class="w-full" />
      </div>
    </div>

    <div>
      <label class="block text-sm font-medium text-slate-700 mb-1">Budget (₹) *</label>
      <InputNumber v-model="schedule.budget" :min="0" prefix="₹" :useGrouping="true" class="w-full" />
    </div>
  </div>
</template>
