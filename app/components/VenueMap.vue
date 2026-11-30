<script setup lang="ts">
import { VENUE_LEGEND } from '~/content/ui-content'

const { t } = useI18n()
const { tx } = useSite()
const legend = computed(() => VENUE_LEGEND.map(l => ({ ...l, label: tx(l.label) })))
</script>

<template>
  <div class="venue">
    <svg viewBox="0 0 640 360" role="img" :aria-label="legend.map(l => `${l.k}: ${l.label}`).join('. ')">
      <rect class="ground" width="640" height="360" rx="16" />
      <path class="zone-blue" d="M40 40h290a14 14 0 0 1 14 14v150a14 14 0 0 1-14 14H54a14 14 0 0 1-14-14z" />
      <path class="zone-green" d="M366 54a14 14 0 0 1 14-14h206a14 14 0 0 1 14 14v252a14 14 0 0 1-14 14H380a14 14 0 0 1-14-14z" />
      <rect class="park" x="40" y="240" width="140" height="80" rx="12" />
      <rect class="park" x="204" y="240" width="140" height="80" rx="12" />
      <text class="zone-label" x="190" y="130" text-anchor="middle">{{ t('blueZone') }}</text>
      <text class="zone-label" x="483" y="180" text-anchor="middle">{{ t('greenZone') }}</text>
      <g class="pin-blue"><circle cx="190" cy="218" r="16" /><text x="190" y="224" text-anchor="middle">A</text></g>
      <g class="pin-green"><circle cx="366" cy="150" r="16" /><text x="366" y="156" text-anchor="middle">B</text></g>
      <g class="pin-green"><circle cx="483" cy="320" r="16" /><text x="483" y="326" text-anchor="middle">B</text></g>
      <g class="pin-plain"><circle cx="110" cy="280" r="16" /><text x="110" y="286" text-anchor="middle">C</text></g>
      <g class="pin-plain"><circle cx="274" cy="280" r="16" /><text x="274" y="286" text-anchor="middle">D</text></g>
    </svg>
    <ul class="legend">
      <li v-for="l in legend" :key="l.k"><span class="key" :class="l.cls">{{ l.k }}</span>{{ l.label }}</li>
    </ul>
  </div>
</template>

<style scoped>
.venue { display: grid; gap: 18px; }
svg { width: 100%; height: auto; display: block; }
.ground { fill: var(--surface); stroke: var(--line); }
.zone-blue { fill: var(--blue-soft); stroke: var(--blue); }
.zone-green { fill: var(--green-soft); stroke: var(--green); }
.park { fill: var(--bg); stroke: var(--line); }
.zone-label { font-family: var(--font-display); font-weight: 700; font-size: 24px; fill: var(--ink); }
g text { font-weight: 700; font-size: 16px; fill: var(--surface); }
.pin-blue circle { fill: var(--blue); }
.pin-green circle { fill: var(--green); }
.pin-plain circle { fill: var(--muted); }
.legend { list-style: none; display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); }
.legend li { display: flex; align-items: center; gap: 10px; }
.key { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 28px; height: 28px; border-radius: 50%; color: var(--surface); font-weight: 700; font-size: .86rem; }
.key.blue { background: var(--blue); }
.key.green { background: var(--green); }
.key.plain { background: var(--muted); }
</style>
