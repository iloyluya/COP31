<script setup lang="ts">
import { PAGES } from '~/content'
import type { Block, T } from '~/content/types'

const { t } = useI18n()
const { tx, lp } = useSite()
const route = useRoute()
const open = useState('search-open', () => false)
const dialog = ref<HTMLDialogElement>()
const input = ref<HTMLInputElement>()
const term = ref('')

const fold = (v: string) => v.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i')

function blockWords(b: Block): T[] {
  const words: T[] = 'h' in b && b.h ? [b.h] : []
  if (b.k === 'list' || b.k === 'steps') words.push(...b.items)
  if (b.k === 'cards') words.push(...b.items.flatMap(i => [i.title, i.text ?? '']))
  if (b.k === 'people') words.push(...b.items.map(i => i.name))
  if (b.k === 'names') words.push(...b.items.map(i => i.name))
  if (b.k === 'faq') words.push(...b.items.map(i => i.q))
  return words
}

const index = computed(() => PAGES.map((p) => {
  const title = tx(p.title)
  return { slug: p.slug, title, lead: tx(p.lead), titleKey: fold(title), bodyKey: fold([tx(p.lead), ...p.blocks.flatMap(blockWords).map(tx)].join(' ')) }
}))

const results = computed(() => {
  const q = fold(term.value.trim())
  if (q.length < 2) return []
  return index.value
    .filter(r => r.titleKey.includes(q) || r.bodyKey.includes(q))
    .sort((a, b) => Number(b.titleKey.includes(q)) - Number(a.titleKey.includes(q)))
    .slice(0, 8)
})

watch(open, (v) => {
  if (v) {
    dialog.value?.showModal()
    nextTick(() => input.value?.focus())
  }
  else dialog.value?.close()
})
watch(() => route.fullPath, () => { open.value = false })

function onKey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = true
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <dialog ref="dialog" class="modal" :aria-label="t('searchTitle')" @close="open = false">
    <div class="modal-head">
      <label for="site-search"><strong>{{ t('searchTitle') }}</strong></label>
      <button type="button" class="icon-btn" @click="open = false">{{ t('close') }}</button>
    </div>
    <div class="body">
      <input id="site-search" ref="input" v-model="term" type="search" maxlength="80" autocomplete="off" :placeholder="t('searchHint')">
      <ul v-if="results.length" class="results">
        <li v-for="r in results" :key="r.slug">
          <NuxtLink :to="lp(r.slug)"><strong>{{ r.title }}</strong><span>{{ r.lead }}</span></NuxtLink>
        </li>
      </ul>
      <p v-else-if="term.trim().length >= 2" class="muted empty">{{ t('searchEmpty') }}</p>
      <NuxtLink v-if="term.trim().length >= 2" class="prog" :to="{ path: lp('program-takvimi'), query: { q: term.trim() } }">{{ t('searchProgram') }}: “{{ term.trim() }}”</NuxtLink>
    </div>
  </dialog>
</template>

<style scoped>
.body { padding: 16px 18px 20px; }
input { width: 100%; min-height: 50px; padding: 10px 14px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--bg); }
.results { list-style: none; margin-top: 10px; }
.results a { display: block; padding: 10px; border-radius: 10px; color: inherit; text-decoration: none; }
.results a:hover, .results a:focus-visible { background: var(--blue-soft); }
.results span { display: block; color: var(--muted); font-size: .88rem; }
.empty { margin-top: 14px; }
.prog { display: block; margin-top: 12px; font-weight: 600; }
</style>
