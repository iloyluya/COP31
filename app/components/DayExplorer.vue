<script setup lang="ts">
import { DAYS } from '~/content/conference'

const { t, locale } = useI18n()
const { tx, lp, dateLabel } = useSite()
const { today } = useConferenceClock()

const selected = ref(DAYS[0]!.date)
const day = computed(() => DAYS.find(d => d.date === selected.value) ?? DAYS[0]!)
const tabs = ref<HTMLElement>()

watch(today, (v) => {
  if (v && DAYS.some(d => d.date === v)) selected.value = v
})

function pick(date: string, focus = false) {
  selected.value = date
  const btn = tabs.value?.querySelector<HTMLElement>(`[data-day="${date}"]`)
  btn?.scrollIntoView({ inline: 'center', block: 'nearest' })
  if (focus) btn?.focus()
}

function onKey(e: KeyboardEvent, i: number) {
  const forward = locale.value === 'ar' ? 'ArrowLeft' : 'ArrowRight'
  const back = locale.value === 'ar' ? 'ArrowRight' : 'ArrowLeft'
  let next = -1
  if (e.key === forward) next = (i + 1) % DAYS.length
  else if (e.key === back) next = (i - 1 + DAYS.length) % DAYS.length
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = DAYS.length - 1
  if (next < 0) return
  e.preventDefault()
  pick(DAYS[next]!.date, true)
}
</script>

<template>
  <div class="explorer" :class="`tone-${(day.n - 1) % 4}`">
    <div ref="tabs" class="tabs" role="tablist" :aria-label="t('daysTitle')">
      <button
        v-for="(d, i) in DAYS"
        :id="`day-tab-${d.n}`"
        :key="d.date"
        type="button"
        role="tab"
        class="tab"
        :class="{ now: today === d.date }"
        :data-day="d.date"
        :aria-selected="selected === d.date"
        aria-controls="day-panel"
        :tabindex="selected === d.date ? 0 : -1"
        @click="pick(d.date)"
        @keydown="onKey($event, i)"
      >
        <small>{{ dateLabel(d.date, { weekday: 'short' }) }}</small>
        <strong>{{ dateLabel(d.date, { day: 'numeric' }) }}</strong>
        <i v-if="d.leaders" class="dot" aria-hidden="true" />
      </button>
    </div>

    <div id="day-panel" class="panel" role="tabpanel" :aria-labelledby="`day-tab-${day.n}`">
      <Transition name="swap" mode="out-in">
        <div :key="day.date" class="panel-in">
          <span class="big" aria-hidden="true">{{ String(day.n).padStart(2, '0') }}</span>
          <div class="body">
            <p class="when">{{ t('dayN', { n: day.n }) }} · {{ dateLabel(day.date, { day: 'numeric', month: 'long', weekday: 'long' }) }}</p>
            <h3>{{ tx(day.title) }}</h3>
            <ul class="chips">
              <li v-for="topic in day.topics" :key="tx(topic)">{{ tx(topic) }}</li>
            </ul>
            <p v-if="day.leaders || day.greenClosed" class="flags">
              <span v-if="day.leaders">{{ t('leaders') }}</span>
              <span v-if="day.greenClosed">{{ t('greenClosed') }}</span>
            </p>
            <NuxtLink class="btn btn-light" :to="{ path: lp('program-takvimi'), query: { day: day.date } }">{{ t('sessions') }} <span class="arrow-flip" aria-hidden="true">→</span></NuxtLink>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.explorer { --tone: #0b4f86; border-radius: 28px; overflow: hidden; color: #fff; background: var(--tone); transition: background-color .5s ease; box-shadow: 0 24px 60px -30px rgb(6 48 63 / .7); }
.tone-1 { --tone: #0a6e77; }
.tone-2 { --tone: #a8421d; }
.tone-3 { --tone: #17694a; }
:root[data-contrast="high"] .explorer { --tone: #000; }
.tabs { display: flex; gap: 4px; overflow-x: auto; padding: 14px; background: rgb(0 0 0 / .2); scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tab { position: relative; flex: 1 0 58px; display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 9px 4px; min-height: 62px; border: 0; border-radius: 14px; background: transparent; color: #fff; transition: background-color .2s ease, color .2s ease, transform .2s ease; }
.tab small { font-size: .7rem; text-transform: capitalize; }
.tab strong { font-family: var(--font-display); font-size: 1.3rem; line-height: 1.1; }
.tab:hover { background: rgb(255 255 255 / .16); }
.tab[aria-selected="true"] { background: #fff; color: #10242c; transform: translateY(-2px); }
.tab:focus-visible { outline-color: #ffd166; }
.tab.now::after { content: ""; position: absolute; inset-inline: 30%; bottom: 5px; height: 3px; border-radius: 3px; background: #ffd166; }
.dot { position: absolute; top: 7px; inset-inline-end: 9px; width: 7px; height: 7px; border-radius: 50%; background: #ffd166; }
.panel { display: flex; align-items: center; min-height: 340px; padding: clamp(24px, 4vw, 48px); }
.panel > * { width: 100%; }
.panel-in { display: grid; gap: 10px 40px; align-items: center; }
.big { font-family: var(--font-display); font-weight: 800; font-size: clamp(5rem, 15vw, 11rem); line-height: .9; color: rgb(255 255 255 / .28); }
.body { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; min-width: 0; }
.when { font-size: .92rem; font-weight: 600; text-transform: capitalize; }
h3 { font-size: clamp(1.6rem, 3.6vw, 2.600rem); line-height: 1.12; letter-spacing: -0.015em; }
.chips { list-style: none; display: flex; flex-wrap: wrap; gap: 7px; }
.chips li { padding: 5px 13px; border-radius: 999px; background: rgb(255 255 255 / .16); font-size: .88rem; font-weight: 550; }
.flags { display: flex; flex-wrap: wrap; gap: 7px; }
.flags span { padding: 3px 12px; border-radius: 999px; background: #ffd166; color: #10242c; font-size: .8rem; font-weight: 680; }
.swap-enter-active, .swap-leave-active { transition: opacity .2s ease, transform .2s ease; }
.swap-enter-from { opacity: 0; transform: translateY(14px); }
.swap-leave-to { opacity: 0; transform: translateY(-10px); }
@media (min-width: 800px) { .panel-in { grid-template-columns: auto 1fr; } }
</style>
