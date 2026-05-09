<script setup>
defineProps({ message: { type: String, default: 'Nothing to show here.' } })
</script>

<template>
  <div class="text-center py-16 text-slate-400">
    <i class="pi pi-inbox text-5xl mb-4 block" />
    <p class="text-lg">{{ message }}</p>
  </div>
</template>
