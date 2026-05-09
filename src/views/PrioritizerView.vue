<script setup>
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useCampaignStore } from '../stores/campaignStore'
import Button from 'primevue/button'
import DraggableList from '../components/prioritizer/DraggableList.vue'

const store = useCampaignStore()
const { campaigns } = storeToRefs(store)
const localList = ref([])
const saving = ref(false)

onMounted(async () => {
  if (!campaigns.value.length) await store.fetchCampaigns()
  localList.value = [...campaigns.value].sort((a, b) => a.priority - b.priority)
})

async function savePriorities() {
  saving.value = true
  try {
    await store.updatePriorities(localList.value)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-slate-800">Campaign Prioritizer</h1>
      <Button label="Save Order" icon="pi pi-save" :loading="saving" @click="savePriorities" />
    </div>
    <DraggableList :items="localList" @update:items="localList = $event" />
  </div>
</template>
