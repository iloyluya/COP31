<script setup lang="ts">
defineProps<{ href: string }>()
const { t } = useI18n()
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer"><slot /><span class="sr"> ({{ t('externalNew') }})</span><span aria-hidden="true"> ↗</span></a>
</template>

<style scoped>
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
</style>
