<script setup lang="ts">
import type { A11yPrefs } from '~/composables/useA11y'

const { t } = useI18n()
const { prefs, open, save, reset } = useA11y()
const dialog = ref<HTMLDialogElement>()

watch(open, (v) => {
  if (v) dialog.value?.showModal()
  else dialog.value?.close()
})

type Scale = 'fontScale' | 'lineScale' | 'letter'
const scales: { key: Scale, label: string, min: number, max: number }[] = [
  { key: 'fontScale', label: 'a11yFont', min: -1, max: 5 },
  { key: 'lineScale', label: 'a11yLine', min: 0, max: 5 },
  { key: 'letter', label: 'a11yLetter', min: 0, max: 5 },
]

function step(key: Scale, by: number, min: number, max: number) {
  prefs.value[key] = Math.min(max, Math.max(min, prefs.value[key] + by))
  save()
}

/** Aynı gruptaki seçenekler birbirini dışlar; ikinci dokunuş kapatır. */
function choose<K extends 'font' | 'filter' | 'theme'>(key: K, value: A11yPrefs[K]) {
  prefs.value[key] = (prefs.value[key] === value ? '' : value) as A11yPrefs[K]
  save()
}

type Flag = 'contrast' | 'hlHeadings' | 'hlLinks' | 'still' | 'hideImages' | 'eco' | 'bigCursor' | 'focus'
function flip(key: Flag) {
  prefs.value[key] = !prefs.value[key]
  save()
}
</script>

<template>
  <dialog ref="dialog" class="modal panel" :aria-label="t('a11y')" @close="open = false">
    <div class="modal-head">
      <strong>{{ t('a11y') }}</strong>
      <button type="button" class="icon-btn" @click="open = false">{{ t('close') }}</button>
    </div>
    <div class="body">
      <section>
        <h2>{{ t('a11yText') }}</h2>
        <div v-for="s in scales" :key="s.key" class="scale">
          <span>{{ t(s.label) }}</span>
          <div class="stepper">
            <button type="button" :aria-label="`${t(s.label)} ${t('decrease')}`" @click="step(s.key, -1, s.min, s.max)">−</button>
            <output aria-live="polite">{{ prefs[s.key] }}</output>
            <button type="button" :aria-label="`${t(s.label)} ${t('increase')}`" @click="step(s.key, 1, s.min, s.max)">+</button>
          </div>
        </div>
      </section>
      <section>
        <h2>{{ t('a11yRead') }}</h2>
        <div class="opts">
          <button type="button" :aria-pressed="prefs.font === 'readable'" @click="choose('font', 'readable')">{{ t('a11yReadable') }}</button>
          <button type="button" :aria-pressed="prefs.font === 'dyslexic'" @click="choose('font', 'dyslexic')">{{ t('a11yDyslexic') }}</button>
          <button type="button" :aria-pressed="prefs.hlHeadings" @click="flip('hlHeadings')">{{ t('a11yHeadings') }}</button>
          <button type="button" :aria-pressed="prefs.hlLinks" @click="flip('hlLinks')">{{ t('a11yLinks') }}</button>
        </div>
      </section>
      <section>
        <h2>{{ t('a11yVisual') }}</h2>
        <div class="opts">
          <button type="button" :aria-pressed="prefs.theme === 'dark'" @click="choose('theme', 'dark')">{{ t('a11yDark') }}</button>
          <button type="button" :aria-pressed="prefs.contrast" @click="flip('contrast')">{{ t('a11yHigh') }}</button>
          <button type="button" :aria-pressed="prefs.filter === 'invert'" @click="choose('filter', 'invert')">{{ t('a11yInvert') }}</button>
          <button type="button" :aria-pressed="prefs.filter === 'gray'" @click="choose('filter', 'gray')">{{ t('a11yGray') }}</button>
        </div>
      </section>
      <section>
        <h2>{{ t('a11yMotion') }}</h2>
        <div class="opts">
          <button type="button" :aria-pressed="prefs.still" @click="flip('still')">{{ t('a11yStill') }}</button>
          <button type="button" :aria-pressed="prefs.hideImages" @click="flip('hideImages')">{{ t('a11yHide') }}</button>
          <button type="button" :aria-pressed="prefs.eco" @click="flip('eco')">{{ t('a11yEco') }}</button>
        </div>
        <p class="muted hint">{{ t('a11yEcoHint') }}</p>
      </section>
      <section>
        <h2>{{ t('a11yExtra') }}</h2>
        <div class="opts">
          <button type="button" :aria-pressed="prefs.bigCursor" @click="flip('bigCursor')">{{ t('a11yCursor') }}</button>
          <button type="button" :aria-pressed="prefs.focus" @click="flip('focus')">{{ t('a11yFocus') }}</button>
        </div>
      </section>
      <div class="foot">
        <button type="button" class="btn btn-line" @click="reset">{{ t('a11yReset') }}</button>
        <span class="muted">{{ t('a11yShortcut') }}</span>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.body { padding: 6px 18px 22px; }
section { padding-block: 14px; border-bottom: 1px solid var(--line); }
h2 { font-family: var(--font-body); font-size: .92rem; font-weight: 680; margin-bottom: 10px; letter-spacing: 0; }
.scale { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-block: 4px; }
.stepper { display: flex; align-items: center; gap: 6px; }
.stepper button { width: 44px; height: 44px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--bg); font-size: 1.2rem; }
output { min-width: 26px; text-align: center; font-variant-numeric: tabular-nums; }
.opts { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 170px), 1fr)); gap: 8px; }
.opts button { min-height: 46px; padding: 8px 12px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--bg); text-align: start; font-weight: 550; }
.opts button[aria-pressed="true"] { background: var(--blue-soft); border-color: var(--blue); }
.opts button[aria-pressed="true"]::after { content: " ✓"; }
.hint { font-size: .85rem; margin-top: 8px; }
.foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding-top: 16px; font-size: .88rem; }
</style>
