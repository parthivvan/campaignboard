<script setup>
defineProps({
  label: String,
  value: [String, Number],
  icon: String,
  color: { type: String, default: 'blue' }
})
const colorMap = {
  blue: { bg: 'bg-blue-50', icon: 'text-blue-600', value: 'text-blue-700' },
  green: { bg: 'bg-green-50', icon: 'text-green-600', value: 'text-green-700' },
  purple: { bg: 'bg-purple-50', icon: 'text-purple-600', value: 'text-purple-700' },
  orange: { bg: 'bg-orange-50', icon: 'text-orange-600', value: 'text-orange-700' }
}
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
    <div class="p-3 rounded-lg" :class="colorMap[color].bg">
      <i :class="[icon, colorMap[color].icon, 'text-xl']" />
    </div>
    <div>
      <p class="text-xs text-slate-500 uppercase tracking-wide">{{ label }}</p>
      <p class="text-2xl font-bold" :class="colorMap[color].value">{{ value }}</p>
    </div>
  </div>
</template>
