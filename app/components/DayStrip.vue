<script setup lang="ts">
import { DAYS } from '~/content/conference'

withDefaults(defineProps<{ zone?: 'blue' | 'green', full?: boolean }>(), { zone: 'blue', full: false })

const { t } = useI18n()
const { tx, lp, dateLabel } = useSite()
const { today } = useConferenceClock()
</script>

<template>
  <ol class="strip" tabindex="0" :aria-label="t('daysTitle')">
    <li v-for="d in DAYS" :key="d.date" class="day" :class="{ now: today === d.date, closed: d.greenClosed }">
      <NuxtLink :to="{ path: lp('program-takvimi'), query: { day: d.date } }" class="day-in">
        <span class="num" aria-hidden="true" :data-n="d.n" />
        <span class="date">{{ dateLabel(d.date, { day: 'numeric', month: 'short', weekday: 'short' }) }}</span>
        <span v-if="today === d.date" class="tag">{{ t('today') }}</span>
        <strong class="title">{{ tx(zone === 'green' && d.green ? d.green.title : d.title) }}</strong>
        <span class="topics">{{ (zone === 'green' && d.green ? d.green.topics : d.topics).map(tx).slice(0, full ? undefined : 3).join(' · ') }}</span>
        <span v-if="d.leaders" class="tag tag-blue">{{ t('leaders') }}</span>
        <span v-if="d.greenClosed" class="tag tag-closed">{{ t('greenClosed') }}</span>
      </NuxtLink>
    </li>
  </ol>
</template>

<style scoped>
.strip { list-style: none; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(232px, 1fr); gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; padding: 4px 4px 14px; margin-inline: -4px; }
.day { scroll-snap-align: start; }
.day-in { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; height: 100%; min-height: 238px; padding: 16px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); color: inherit; text-decoration: none; overflow: hidden; transition: border-color .15s ease, transform .15s ease; }
a.day-in:hover { border-color: var(--blue); transform: translateY(-2px); }
.num::before { content: attr(data-n); position: absolute; inset-inline-end: 10px; top: -8px; font-family: var(--font-display); font-size: 4.6rem; font-weight: 800; line-height: 1; color: color-mix(in srgb, var(--blue) 14%, transparent); }
.date { font-size: .8rem; font-weight: 620; color: var(--muted); text-transform: capitalize; }
.title { font-family: var(--font-display); font-size: 1.1rem; line-height: 1.2; margin-top: 12px; }
.topics { font-size: .84rem; color: var(--muted); }
.tag { margin-top: auto; }
.tag + .tag { margin-top: 0; }
.tag-closed { background: var(--sun-soft); color: var(--sun); }
.now .day-in { border: 2px solid var(--sun); }
</style>
