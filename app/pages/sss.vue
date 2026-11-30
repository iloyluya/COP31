<script setup lang="ts">
import { findPage } from '~/content'
import type { Block } from '~/content/types'

type FaqBlock = Extract<Block, { k: 'faq' }>

const { t } = useI18n()
const { tx, lp } = useSite()

const page = findPage('sss')!
const groups = page.blocks.filter((b): b is FaqBlock => b.k === 'faq')
const topics = [...new Set(groups.map(g => tx(g.h ?? '').split(':')[0]!))]

useHead({ title: () => tx(page.title) })

const topic = ref('')
const term = ref('')
const fold = (v: string) => v.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i')

const visible = computed(() => {
  const q = fold(term.value.trim())
  return groups
    .filter(g => !topic.value || tx(g.h ?? '').startsWith(topic.value))
    .map(g => ({ h: tx(g.h ?? ''), items: g.items.filter(i => !q || fold(`${tx(i.q)} ${tx(i.a)}`).includes(q)) }))
    .filter(g => g.items.length)
})
const count = computed(() => visible.value.reduce((n, g) => n + g.items.length, 0))
</script>

<template>
  <article>
    <PageHero :title="tx(page.title)" :lead="tx(page.lead)" :crumb="tx({ tr: 'Katılım', en: 'Attend' })" :crumb-to="lp('ziyaretci-rehberi')" />
    <div class="wrap body">
      <div class="tools">
        <label for="faq-search">{{ t('faqSearch') }}</label>
        <input id="faq-search" v-model="term" type="search" maxlength="80" autocomplete="off">
        <div class="chips" role="group" :aria-label="t('faqTitle')">
          <button type="button" :aria-pressed="!topic" @click="topic = ''">{{ t('newsFilterAll') }}</button>
          <button v-for="name in topics" :key="name" type="button" :aria-pressed="topic === name" @click="topic = name">{{ name }}</button>
        </div>
        <p class="muted" aria-live="polite">{{ t('faqCount', { n: count }) }}</p>
      </div>
      <section v-for="g in visible" :key="g.h" class="group">
        <h2>{{ g.h }}</h2>
        <details v-for="item in g.items" :key="tx(item.q)">
          <summary>{{ tx(item.q) }}</summary>
          <p>{{ tx(item.a) }}</p>
        </details>
      </section>
      <p v-if="!count" class="muted">{{ t('searchEmpty') }}</p>
      <p class="official"><ExtLink href="https://cop31.tr/tr/sss">{{ t('official') }}</ExtLink></p>
    </div>
  </article>
</template>

<style scoped>
.body { display: flex; flex-direction: column; gap: 28px; padding-block: 28px 72px; max-width: 920px; }
.tools { display: flex; flex-direction: column; gap: 10px; }
label { font-weight: 600; font-size: .9rem; }
input { width: 100%; min-height: 48px; padding: 8px 12px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--surface); }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips button { min-height: 44px; padding: 6px 16px; border-radius: 999px; border: 1.5px solid var(--line); background: var(--surface); font-weight: 600; }
.chips button[aria-pressed="true"] { background: var(--deep); color: var(--on-deep); border-color: var(--deep); }
h2 { font-size: clamp(1.25rem, 2.4vw, 1.55rem); margin-bottom: 8px; }
details { border-bottom: 1px solid var(--line); }
summary { padding: 13px 2px; font-weight: 600; cursor: pointer; }
details p { padding: 0 2px 14px; color: var(--muted); max-width: 72ch; }
.official { font-weight: 620; padding-top: 18px; border-top: 1px solid var(--line); }
</style>
