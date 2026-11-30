<script setup lang="ts">
const { t } = useI18n()
const { lp } = useSite()
useHead({ title: () => t('countdownTitle') })
</script>

<template>
  <article>
    <PageHero :title="t('countdownTitle')" :lead="t('countdownLead')" :crumb="t('tabProgram')" :crumb-to="lp('cop31-konferans-programi')">
      <CountdownCard class="count" />
    </PageHero>
    <div class="wrap body">
      <h2>{{ t('daysTitle') }}</h2>
      <DayStrip />
    </div>
  </article>
</template>

<style scoped>
.count { margin-top: 26px; max-width: 560px; }
.body { display: flex; flex-direction: column; gap: 18px; padding-block: 36px 72px; }
</style>
