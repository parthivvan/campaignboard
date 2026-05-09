<script setup>
defineProps({ currentStep: { type: Number, required: true } })
const steps = [{ number: 1, label: 'Details' }, { number: 2, label: 'Audience' }, { number: 3, label: 'Schedule' }]
</script>

<template>
  <div class="flex items-center">
    <template v-for="(step, i) in steps" :key="step.number">
      <div class="flex flex-col items-center">
        <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors"
          :class="step.number <= currentStep ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-300 text-slate-400'">
          <i v-if="step.number < currentStep" class="pi pi-check text-xs" />
          <span v-else>{{ step.number }}</span>
        </div>
        <span class="text-xs mt-1 text-slate-500">{{ step.label }}</span>
      </div>
      <div v-if="i < steps.length - 1" class="flex-1 h-0.5 mx-2 mb-4" :class="step.number < currentStep ? 'bg-blue-600' : 'bg-slate-200'" />
    </template>
  </div>
</template>
