<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { createCell, type Cell } from './types/mosaic'
import MosaicCell from './components/Cell.vue'

const root = ref<Cell>(createCell())

function reset() {
  root.value = createCell()
}

// Press R for a fresh mosaic without reloading the page.
function onKey(e: KeyboardEvent) {
  if (e.key === 'r' || e.key === 'R') reset()
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <main class="mosaic">
    <MosaicCell :cell="root" />
  </main>
</template>

<style scoped>
.mosaic {
  position: fixed;
  inset: 0;
  background: #0a0a0a;
}
</style>
