<script setup lang="ts">
const { t } = useI18n()
const { lp } = useSite()

useHead({ title: () => t('programTitle') })
</script>

<template>
  <article>
    <PageHero :title="t('programTitle')" :lead="t('programLead')" :crumb="t('tabProgram')" :crumb-to="lp('cop31-konferans-programi')" />
    <div class="wrap body">
      <SessionBrowser zone="green" />
    </div>
  </article>
</template>

<style scoped>
.body { display: flex; flex-direction: column; gap: 18px; padding-block: 28px 72px; }
</style>
