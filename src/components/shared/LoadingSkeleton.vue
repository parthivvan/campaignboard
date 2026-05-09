<script setup>
import Skeleton from 'primevue/skeleton'
defineProps({ rows: { type: Number, default: 3 } })
</script>

<template>
  <div class="space-y-3">
    <Skeleton v-for="i in rows" :key="i" height="3rem" class="rounded-xl" />
  </div>
</template>
