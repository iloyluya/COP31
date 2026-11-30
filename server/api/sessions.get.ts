import green from '~~/app/data/sessions.json'
import blue from '~~/app/data/blue-sessions.json'

interface Session {
  id: number
  title: string
  organizer: string | null
  date: string
  start: string
  end: string
  place: string | null
  hub: string | null
  themes: string[]
  zone: string | null
  cancelled: boolean
}

const PAGE_SIZE = 30

const fold = (v: string) => v.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i')

function buildSource(all: Session[]) {
  return {
    all,
    hubs: [...new Set(all.map(s => s.hub).filter((h): h is string => !!h))].sort((a, b) => a.localeCompare(b, 'tr')),
    dates: new Set(all.map(s => s.date)),
    index: new Map(all.map(s => [s.id, fold([s.title, s.organizer, s.place, ...s.themes].filter(Boolean).join(' '))])),
  }
}

const SOURCES = { green: buildSource(green as Session[]), blue: buildSource(blue as Session[]) }

/** Girdiler izin listesine göre okunur; bilinmeyen değerler filtre sayılmaz. */
const single = (v: unknown) => (typeof v === 'string' ? v : '')

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const source = single(query.zone) === 'blue' ? SOURCES.blue : SOURCES.green
  const day = source.dates.has(single(query.day)) ? single(query.day) : ''
  const hub = source.hubs.includes(single(query.hub)) ? single(query.hub) : ''
  const q = fold(single(query.q).trim().slice(0, 80))
  const page = Math.min(Math.max(Number.parseInt(single(query.page), 10) || 1, 1), 100)

  const matching = source.all.filter(s =>
    (!hub || s.hub === hub)
    && (!q || (source.index.get(s.id) ?? '').includes(q)))

  const counts: Record<string, number> = {}
  for (const s of matching) counts[s.date] = (counts[s.date] ?? 0) + 1

  const list = day ? matching.filter(s => s.date === day) : matching

  setResponseHeader(event, 'cache-control', 'public, max-age=300')
  return { total: list.length, counts, hubs: source.hubs, items: list.slice(0, page * PAGE_SIZE), hasMore: list.length > page * PAGE_SIZE }
})
