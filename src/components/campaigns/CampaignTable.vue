<script setup>
import { useRouter } from 'vue-router'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import CampaignStatusBadge from './CampaignStatusBadge.vue'
defineProps({ campaigns: { type: Array, required: true } })
const router = useRouter()
const onRowClick = (event) => router.push({ name: 'CampaignDetail', params: { id: event.data.id } })
</script>

<template>
  <DataTable :value="campaigns" stripedRows hoverable @row-click="onRowClick" class="cursor-pointer">
    <Column field="name" header="Campaign Name" sortable />
    <Column field="channel" header="Channel" sortable />
    <Column header="Status">
      <template #body="{ data }"><CampaignStatusBadge :status="data.status" /></template>
    </Column>
    <Column field="audience" header="Audience" />
    <Column field="openRate" header="Open Rate" sortable>
      <template #body="{ data }">{{ data.openRate > 0 ? data.openRate + '%' : '—' }}</template>
    </Column>
    <Column field="conversions" header="Conversions" sortable />
    <Column field="startDate" header="Start Date" sortable />
  </DataTable>
</template>
