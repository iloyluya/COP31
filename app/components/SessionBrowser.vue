<script setup lang="ts">
import { DAYS } from '~/content/conference'

interface Session {
  id: number
  title: string
  organizer: string | null
  date: string
  start: string
  end: string
  place: string | null
  themes: string[]
}
interface SessionsResponse {
  total: number
  counts: Record<string, number>
  hubs: string[]
  items: Session[]
  hasMore: boolean
}

const props = defineProps<{ zone: 'green' | 'blue' }>()

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const { dateLabel, tx } = useSite()

const str = (v: unknown) => (typeof v === 'string' ? v : '')
const day = computed(() => str(route.query.day))
const hub = computed(() => str(route.query.hub))
const q = computed(() => str(route.query.q))
const page = ref(1)
const term = ref(q.value)
const zone = computed(() => props.zone)

const { data, status, error } = await useFetch<SessionsResponse>('/api/sessions', {
  query: { zone, day, hub, q, page },
  dedupe: 'cancel',
})

function setQuery(patch: Record<string, string>) {
  page.value = 1
  const next: Record<string, string> = { day: day.value, hub: hub.value, q: q.value, ...patch }
  for (const key of Object.keys(next)) if (!next[key]) delete next[key]
  router.replace({ query: next })
}

let debounce: ReturnType<typeof setTimeout> | undefined
watch(term, (value) => {
  clearTimeout(debounce)
  debounce = setTimeout(() => setQuery({ q: value.trim() }), 250)
})
onBeforeUnmount(() => clearTimeout(debounce))

const selectedDay = computed(() => DAYS.find(d => d.date === day.value))
const hasFilters = computed(() => !!(day.value || hub.value || q.value))
function clearFilters() {
  term.value = ''
  page.value = 1
  router.replace({ query: {} })
}
</script>

<template>
  <div class="browser">
    <div class="days" role="group" :aria-label="t('tabProgram')">
      <button type="button" class="day" :aria-pressed="!day" @click="setQuery({ day: '' })">{{ t('programAllDays') }}</button>
      <button v-for="d in DAYS" :key="d.date" type="button" class="day" :aria-pressed="day === d.date" @click="setQuery({ day: d.date })">
        <span class="day-date">{{ dateLabel(d.date, { day: 'numeric', month: 'short' }) }}</span>
        <small>{{ data?.counts[d.date] ?? 0 }}</small>
      </button>
    </div>

    <div class="filters">
      <label>
        <span>{{ t('programSearch') }}</span>
        <input v-model="term" type="search" maxlength="80" autocomplete="off">
      </label>
      <label>
        <span>{{ t('programHub') }}</span>
        <select :value="hub" @change="setQuery({ hub: ($event.target as HTMLSelectElement).value })">
          <option value="">{{ t('programAllHubs') }}</option>
          <option v-for="h in data?.hubs ?? []" :key="h" :value="h">{{ tx(h) }}</option>
        </select>
      </label>
    </div>

    <div v-if="zone === 'green' && selectedDay?.greenClosed" class="note note-warn"><p>{{ t('programClosed') }}</p></div>
    <div v-if="error" class="note note-warn" role="alert"><p>{{ t('programError') }}</p></div>

    <div class="summary" aria-live="polite">
      <strong>{{ t('programCount', { n: data?.total ?? 0 }) }}</strong>
      <button v-if="hasFilters" type="button" class="clear" @click="clearFilters">{{ t('programClear') }}</button>
    </div>

    <ul v-if="data?.items.length" class="sessions">
      <li v-for="s in data.items" :key="s.id" class="session">
        <div class="when">
          <span>{{ dateLabel(s.date, { day: 'numeric', month: 'short', weekday: 'short' }) }}</span>
          <strong>{{ s.start }}<template v-if="s.end">–{{ s.end }}</template></strong>
        </div>
        <div class="what">
          <h2>{{ s.title }}</h2>
          <p v-if="s.place" class="place">{{ s.place }}</p>
          <p v-if="s.organizer" class="muted">{{ s.organizer }}</p>
          <p v-if="s.themes.length" class="themes"><span v-for="th in s.themes" :key="th" class="tag tag-green">{{ tx(th) }}</span></p>
        </div>
      </li>
    </ul>
    <p v-else-if="status !== 'pending'" class="muted empty">{{ t('programEmpty') }}</p>

    <button v-if="data?.hasMore" type="button" class="btn btn-line more" @click="page++">{{ t('programMore') }}</button>
  </div>
</template>

<style scoped>
.browser { display: flex; flex-direction: column; gap: 18px; min-width: 0; }
.days { display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 8px; }
.day { flex: none; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 58px; min-width: 70px; padding: 6px 12px; border-radius: 12px; border: 1.5px solid var(--line); background: var(--surface); font-weight: 620; line-height: 1.2; }
.day small { color: var(--muted); font-weight: 500; }
.day[aria-pressed="true"] { background: var(--deep); color: var(--on-deep); border-color: var(--deep); }
.day[aria-pressed="true"] small { color: var(--on-deep-muted); }
.filters { display: grid; gap: 12px; }
label span { display: block; font-size: .86rem; font-weight: 600; margin-bottom: 4px; }
input, select { width: 100%; min-height: 48px; padding: 8px 12px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--surface); }
.summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.clear { min-height: 44px; border: 0; background: transparent; color: var(--blue); text-decoration: underline; font-weight: 600; }
.sessions { list-style: none; border-top: 1px solid var(--line); }
.session { display: grid; gap: 8px; padding-block: 18px; border-bottom: 1px solid var(--line); }
.when { display: flex; flex-wrap: wrap; gap: 2px 12px; font-size: .9rem; color: var(--muted); text-transform: capitalize; }
.when strong { color: var(--ink); font-variant-numeric: tabular-nums; }
.what h2 { font-size: 1.14rem; line-height: 1.3; letter-spacing: 0; }
.place { font-weight: 550; margin-top: 4px; font-size: .94rem; }
.what .muted { font-size: .92rem; }
.themes { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.more { align-self: center; }
.empty { padding-block: 26px; }
@media (min-width: 700px) {
  .filters { grid-template-columns: 2fr 1fr; }
  .session { grid-template-columns: 170px 1fr; gap: 20px; }
  .when { flex-direction: column; }
}
</style>
