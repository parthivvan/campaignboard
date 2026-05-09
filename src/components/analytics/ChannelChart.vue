<script setup>
import { computed } from 'vue'
import Chart from 'primevue/chart'
const props = defineProps({ data: { type: Object, required: true } })
const chartData = computed(() => ({
  labels: Object.keys(props.data),
  datasets: [{ label: 'Campaigns', data: Object.values(props.data), backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'], borderRadius: 6 }]
}))
const chartOptions = { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
</script>

<template>
  <Chart type="bar" :data="chartData" :options="chartOptions" class="h-64" />
</template>
