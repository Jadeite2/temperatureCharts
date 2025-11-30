<template>
  <div>
    <div :id="innerPageId" style="width: 980px;background: #fff" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, defineEmits, withDefaults, defineProps, toRefs } from 'vue'
import { init } from './temperature-chart/line'

type FromData = any

const props = withDefaults(
  defineProps<{
    fromData?: FromData
    individualRestriction?: boolean
    innerPageId?: string
  }>(),
  {
    fromData: () => ({}),
    individualRestriction: false,
    innerPageId: 'my_dataviz'
  }
)

const emit = defineEmits<{ (e: 'done'): void }>()

const { innerPageId } = toRefs(props)

watch(
  () => props.fromData,
  (newVal) => {
    if (newVal && (newVal as any)?.sheetDetailList) {
      init(newVal, props.individualRestriction, props.innerPageId)
    }
  }
)

onMounted(() => {
  if ((props.fromData as any)?.sheetDetailList) {
    init(props.fromData, props.individualRestriction, props.innerPageId)
  }
  setTimeout(() => {
    emit('done')
  })
})
</script>

<style scoped>
/* intentionally left blank */
</style>
