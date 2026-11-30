<script setup lang="ts">
import { THEMES } from '~/content/conference'
import { THEME_DETAILS } from '~/content/theme-details'

const { t, locale } = useI18n()
const { tx, lp } = useSite()

const active = ref(THEMES[0]!.slug)
const theme = computed(() => THEMES.find(th => th.slug === active.value) ?? THEMES[0]!)
const focus = computed(() => THEME_DETAILS[active.value]?.focus.slice(0, 4) ?? [])
const list = ref<HTMLElement>()

function onKey(e: KeyboardEvent, i: number) {
  const vertical = window.matchMedia('(min-width: 900px)').matches
  const forward = vertical ? 'ArrowDown' : (locale.value === 'ar' ? 'ArrowLeft' : 'ArrowRight')
  const back = vertical ? 'ArrowUp' : (locale.value === 'ar' ? 'ArrowRight' : 'ArrowLeft')
  let next = -1
  if (e.key === forward) next = (i + 1) % THEMES.length
  else if (e.key === back) next = (i - 1 + THEMES.length) % THEMES.length
  if (next < 0) return
  e.preventDefault()
  active.value = THEMES[next]!.slug
  list.value?.querySelector<HTMLElement>(`[data-slug="${active.value}"]`)?.focus()
}
</script>

<template>
  <div class="explorer" :data-t="theme.slug">
    <div ref="list" class="list" role="tablist" aria-orientation="vertical" :aria-label="t('themesTitle')">
      <button
        v-for="(th, i) in THEMES"
        :id="`theme-tab-${th.slug}`"
        :key="th.slug"
        type="button"
        role="tab"
        class="item"
        :data-t="th.slug"
        :data-slug="th.slug"
        :aria-selected="active === th.slug"
        aria-controls="theme-panel"
        :tabindex="active === th.slug ? 0 : -1"
        @click="active = th.slug"
        @pointerenter="active = th.slug"
        @keydown="onKey($event, i)"
      >
        <span class="ico"><ThemeIcon :slug="th.slug" /></span>
        <span class="name">{{ tx(th.title) }}</span>
      </button>
    </div>

    <div id="theme-panel" class="panel" role="tabpanel" :aria-labelledby="`theme-tab-${theme.slug}`">
      <Transition name="swap" mode="out-in">
        <div :key="theme.slug" class="panel-in">
          <ThemeIcon class="watermark" :slug="theme.slug" />
          <h3>{{ tx(theme.title) }}</h3>
          <p class="lead">{{ tx(theme.text) }}</p>
          <ul class="chips">
            <li v-for="f in focus" :key="tx(f.title)">{{ tx(f.title) }}</li>
          </ul>
          <NuxtLink class="btn btn-light" :to="lp(`cop31-aksiyon-ajandasi/${theme.slug}`)">{{ t('more') }} <span class="arrow-flip" aria-hidden="true">→</span></NuxtLink>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.explorer { display: grid; gap: 14px; }
.list { display: flex; gap: 6px; overflow-x: auto; padding: 4px; scrollbar-width: none; }
.list::-webkit-scrollbar { display: none; }
.item { flex: none; display: flex; align-items: center; gap: 11px; min-height: 52px; padding: 7px 14px 7px 8px; border: 1px solid var(--line); border-radius: 16px; background: var(--surface); text-align: start; font-weight: 600; transition: background-color .2s ease, transform .2s ease, border-color .2s ease; }
[dir="rtl"] .item { padding: 7px 8px 7px 14px; }
.item:hover { border-color: var(--c); }
.item[aria-selected="true"] { background: var(--c); border-color: var(--c); color: #fff; }
.ico { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 11px; background: color-mix(in srgb, var(--c) 14%, transparent); color: var(--c); transition: inherit; }
.ico svg { width: 21px; height: 21px; }
.item[aria-selected="true"] .ico { background: rgb(255 255 255 / .2); color: #fff; }
.name { line-height: 1.2; font-size: .95rem; }
.panel { position: relative; overflow: hidden; display: flex; min-height: 420px; border-radius: 28px; background: var(--c); color: #fff; padding: clamp(26px, 4vw, 52px); transition: background-color .4s ease; box-shadow: 0 24px 60px -30px rgb(6 48 63 / .7); }
.panel-in { position: relative; display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-end; gap: 16px; width: 100%; }
.watermark { position: absolute; inset-inline-end: -40px; top: -40px; width: clamp(190px, 26vw, 320px); height: auto; opacity: .16; animation: spin-in .6s cubic-bezier(.2, .8, .2, 1); }
@keyframes spin-in { from { transform: rotate(-14deg) scale(.82); opacity: 0; } }
h3 { position: relative; font-size: clamp(1.8rem, 3.800vw, 3rem); line-height: 1.08; letter-spacing: -0.015em; max-width: 16ch; }
.lead { position: relative; font-size: 1.08rem; max-width: 46ch; }
.chips { position: relative; list-style: none; display: flex; flex-wrap: wrap; gap: 7px; }
.chips li { padding: 5px 13px; border-radius: 999px; background: rgb(255 255 255 / .17); font-size: .88rem; font-weight: 550; }
.swap-enter-active, .swap-leave-active { transition: opacity .16s ease, transform .16s ease; }
.swap-enter-from { opacity: 0; transform: translateY(12px); }
.swap-leave-to { opacity: 0; }
@media (min-width: 900px) {
  .explorer { grid-template-columns: minmax(280px, 340px) 1fr; }
  .list { flex-direction: column; overflow: visible; padding: 0; }
  .item { flex: 1; }
  .item[aria-selected="true"] { transform: translateX(6px); }
  [dir="rtl"] .item[aria-selected="true"] { transform: translateX(-6px); }
  .panel { min-height: 100%; }
}
</style>
