<script setup lang="ts">
import type { Cell } from '../types/mosaic'
import { splitCell } from '../types/mosaic'

const props = defineProps<{ cell: Cell }>()

function onClick(e: MouseEvent) {
  const { width, height } = (e.currentTarget as HTMLElement).getBoundingClientRect()
  splitCell(props.cell, width, height)
}
</script>

<template>
  <div
    v-if="!cell.children"
    class="leaf"
    :style="{ backgroundColor: cell.color }"
    @click="onClick"
  ></div>
  <div v-else class="branch" :style="{ flexDirection: cell.dir }">
    <div class="pane" :style="{ flexGrow: cell.ratio }">
      <Cell :cell="cell.children[0]" />
    </div>
    <div class="pane" :style="{ flexGrow: 1 - cell.ratio }">
      <Cell :cell="cell.children[1]" />
    </div>
  </div>
</template>

<style scoped>
.branch {
  display: flex;
  width: 100%;
  height: 100%;
  gap: 2px;
}

.pane {
  flex-basis: 0;
  flex-shrink: 1;
  overflow: hidden;
  min-width: 0;
  min-height: 0;
}

.leaf {
  width: 100%;
  height: 100%;
  cursor: pointer;
  animation: appear 0.25s ease;
  transition: filter 0.15s ease;
}

.leaf:hover {
  filter: brightness(1.08);
}

.leaf:active {
  filter: brightness(0.94);
}

@keyframes appear {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
