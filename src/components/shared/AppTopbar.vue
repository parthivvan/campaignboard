<script setup>
defineEmits(['toggle-sidebar'])
</script>

<template>
  <header class="h-16 bg-white border-b border-slate-200 px-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <button class="p-2 rounded-lg hover:bg-slate-100" @click="$emit('toggle-sidebar')">
        <i class="pi pi-bars text-slate-600" />
      </button>
      <p class="text-sm text-slate-500">Campaign Management</p>
    </div>
  </header>
</template>
