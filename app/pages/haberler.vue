<script setup lang="ts">
import { NEWS, type NewsKind } from '~/content/pages-media'

const { t } = useI18n()
const { tx, lp, dateLabel } = useSite()

useHead({ title: () => t('newsTitle') })

const kind = ref<NewsKind | ''>('')
const filters = computed<{ key: NewsKind | '', label: string }[]>(() => [
  { key: '', label: t('newsFilterAll') },
  { key: 'news', label: t('newsFilterNews') },
  { key: 'letter', label: t('newsFilterLetter') },
  { key: 'speech', label: t('newsFilterSpeech') },
  { key: 'contest', label: t('newsFilterContest') },
])
const list = computed(() => (kind.value ? NEWS.filter(n => n.kind === kind.value) : NEWS))
const kindLabel = (k: NewsKind) => filters.value.find(f => f.key === k)?.label ?? ''
const newsUrl = (slug: string) => `https://cop31.tr/tr/${slug}`
</script>

<template>
  <article>
    <PageHero :title="tx({ tr: 'Haberler ve Duyurular', en: 'News and Announcements' })" :lead="t('newsLead')" :crumb="tx({ tr: 'Medya', en: 'Media' })" :crumb-to="lp('basin-bultenleri')" />
    <div class="wrap body">
      <div class="filters" role="group" :aria-label="t('newsTitle')">
        <button v-for="f in filters" :key="f.key" type="button" :aria-pressed="kind === f.key" @click="kind = f.key">{{ f.label }}</button>
      </div>
      <ul class="news">
        <li v-for="n in list" :key="n.slug">
          <p class="meta">
            <span class="tag tag-blue">{{ kindLabel(n.kind) }}</span>
            <time v-if="n.date" :datetime="n.date">{{ dateLabel(n.date, { day: 'numeric', month: 'long', year: 'numeric' }) }}</time>
          </p>
          <h2><ExtLink :href="newsUrl(n.slug)">{{ tx(n.title) }}</ExtLink></h2>
          <p v-if="n.summary" class="muted">{{ tx(n.summary) }}</p>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.body { padding-block: 28px 72px; display: flex; flex-direction: column; gap: 18px; }
.filters { display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 8px; }
.filters button { flex: none; min-height: 44px; padding: 6px 16px; border-radius: 999px; border: 1.5px solid var(--line); background: var(--surface); font-weight: 600; }
.filters button[aria-pressed="true"] { background: var(--deep); color: var(--on-deep); border-color: var(--deep); }
.news { list-style: none; border-top: 1px solid var(--line); }
.news li { padding-block: 18px; border-bottom: 1px solid var(--line); display: grid; gap: 6px; }
.meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: .86rem; color: var(--muted); }
h2 { font-size: 1.2rem; line-height: 1.3; letter-spacing: 0; }
h2 a { color: inherit; }
.muted { max-width: 74ch; }
</style>
