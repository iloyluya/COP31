<script setup lang="ts">
const { t } = useI18n()
const { tx, lp } = useSite()
const { phase, currentDay, remaining } = useConferenceClock()

const units = computed(() => [
  { key: 'days', value: remaining.value?.days },
  { key: 'hours', value: remaining.value?.hours },
  { key: 'minutes', value: remaining.value?.minutes },
  { key: 'seconds', value: remaining.value?.seconds },
])
const two = (v?: number) => (v === undefined ? '––' : String(v).padStart(2, '0'))
</script>

<template>
  <section class="count" :aria-label="t('countdown')">
    <template v-if="phase === 'during' && currentDay">
      <p class="label"><span class="pulse" aria-hidden="true" />{{ t('today') }} · {{ t('dayN', { n: currentDay.n }) }}</p>
      <h2>{{ tx(currentDay.title) }}</h2>
      <p class="status" :class="{ closed: currentDay.greenClosed }">{{ currentDay.greenClosed ? t('greenClosed') : t('greenOpen') }}</p>
      <NuxtLink class="btn btn-sun" :to="{ path: lp('program-takvimi'), query: { day: currentDay.date } }">{{ t('sessions') }}</NuxtLink>
    </template>
    <p v-else-if="phase === 'after'" class="over">{{ t('over') }}</p>
    <template v-else>
      <p class="label"><span class="pulse" aria-hidden="true" />{{ t('countdown') }}</p>
      <div class="units" role="timer" aria-live="off">
        <div v-for="u in units" :key="u.key" class="unit">
          <span class="cell"><span :key="two(u.value)" class="val">{{ two(u.value) }}</span></span>
          <span class="unit-label">{{ t(u.key) }}</span>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.count { display: inline-flex; flex-direction: column; gap: 10px; align-items: flex-start; max-width: 100%; color: var(--on-deep); }
.label { display: flex; align-items: center; gap: 8px; font-size: .84rem; font-weight: 620; color: var(--on-deep-muted); }
.pulse { width: 9px; height: 9px; border-radius: 50%; background: #ffd166; animation: pulse 1.800s ease-out infinite; }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgb(255 209 102 / .7); } 100% { box-shadow: 0 0 0 11px rgb(255 209 102 / 0); } }
h2 { font-size: 1.5rem; }
.status { font-weight: 620; }
.status.closed { color: #ffd19c; }
.over { font-weight: 600; }
.units { display: flex; gap: 8px; direction: ltr; }
.unit { display: flex; flex-direction: column; align-items: center; gap: 5px; }
.cell { display: flex; align-items: center; justify-content: center; overflow: hidden; width: clamp(62px, 15vw, 78px); height: clamp(60px, 14vw, 74px); border-radius: 14px; background: rgb(255 255 255 / .1); border: 1px solid rgb(255 255 255 / .2); backdrop-filter: blur(8px); }
.val { font-family: var(--font-display); font-size: clamp(1.700rem, 5vw, 2.300rem); font-weight: 750; line-height: 1; font-variant-numeric: tabular-nums; animation: tick .32s cubic-bezier(.2, .8, .2, 1); }
@keyframes tick { from { transform: translateY(55%); opacity: 0; } }
.unit-label { font-size: .74rem; color: var(--on-deep-muted); }
</style>
