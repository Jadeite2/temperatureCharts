<template>
  <Graphics :fromData="resInfo" />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import Graphics from './components/temperature-plus/components/graphics.vue'
import mockSheet from './mock/temperature-sheet'
const resInfo = ref(mockSheet)
</script>
<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
