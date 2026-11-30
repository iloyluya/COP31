<script setup lang="ts">
import { TARGETS } from '~/content/conference'
import { TARGET_WORDS } from '~/content/ui-content'

const { tx } = useSite()
const value = (v: string) => tx(TARGET_WORDS[v] ?? v)
const FILL: Record<string, number> = { '%35': 35, '½': 50, '%25': 25, '%15': 15 }
const fill = (v: string) => FILL[v] ?? 100
</script>

<template>
  <ul class="targets">
    <li v-for="(item, i) in TARGETS" :key="item.value" v-reveal="i" class="tile">
      <div class="ring">
        <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle class="track" cx="60" cy="60" r="52" pathLength="100" />
          <circle class="meter" cx="60" cy="60" r="52" pathLength="100" :stroke-dasharray="`${fill(item.value)} 100`" />
        </svg>
        <span v-count class="val" :class="{ word: !FILL[item.value] }">{{ value(item.value) }}</span>
      </div>
      <h3>{{ tx(item.title) }}</h3>
      <p>{{ tx(item.text) }}</p>
    </li>
  </ul>
</template>

<style scoped>
.targets { list-style: none; display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr)); }
.ring { position: relative; width: 112px; height: 112px; margin-bottom: 16px; }
svg { width: 100%; height: 100%; transform: rotate(-90deg); fill: none; stroke-width: 10; }
[dir="rtl"] svg { transform: rotate(-90deg) scaleY(-1); }
.track { stroke: color-mix(in srgb, var(--green) 14%, transparent); }
.meter { stroke: var(--green); stroke-linecap: round; }
.rv-in .meter { animation: draw 1.300s cubic-bezier(.2, .8, .2, 1) both; animation-delay: var(--rv-delay, 0s); }
@keyframes draw { from { stroke-dasharray: 0 100; } }
.val { position: absolute; inset: 0; display: grid; place-items: center; font-family: var(--font-display); font-size: 1.800rem; font-weight: 800; color: var(--green); }
.val.word { font-size: 1.05rem; }
p { color: var(--muted); font-size: .93rem; margin-top: 6px; }
</style>
