import type { T } from '~/content/types'
import { DAYS, FIRST_DAY, LAST_DAY, OPENS_AT } from '~/content/conference'
import { lookup } from '~/content/dictionary'

const DATE_LOCALES: Record<string, string> = {
  tr: 'tr-TR',
  en: 'en-GB',
  fr: 'fr-FR',
  es: 'es-ES',
  ru: 'ru-RU',
  zh: 'zh-CN',
  ar: 'ar-u-nu-latn',
}

/** Çok dilli metni ve yerel bağlantıyı tek noktadan çözer. */
export function useSite() {
  const { locale } = useI18n()
  const tx = (v: T): string => {
    if (locale.value === 'tr') return typeof v === 'string' ? v : v.tr
    if (typeof v === 'string') return lookup(locale.value, v) ?? v
    if (locale.value === 'en') return v.en
    return lookup(locale.value, v.tr) ?? v.en
  }
  const lp = (slug = '') => `/${locale.value}${slug ? `/${slug}` : ''}`
  const dateLabel = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }) =>
    new Intl.DateTimeFormat(DATE_LOCALES[locale.value] ?? 'en-GB', { ...opts, timeZone: 'Europe/Istanbul' }).format(new Date(`${iso}T12:00:00+03:00`))
  return { locale, tx, lp, dateLabel }
}

/** Antalya saatine göre bugünün tarihi (YYYY-MM-DD). */
function antalyaToday(now: Date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(now)
}

/**
 * Geri sayım ve "bugün" durumu. Sunucu çıktısı saate bağlı olmasın diye değerler
 * yalnızca tarayıcıda dolar.
 */
export function useConferenceClock() {
  const now = ref<Date | null>(null)
  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    now.value = new Date()
    timer = setInterval(() => { now.value = new Date() }, 1000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  const today = computed(() => (now.value ? antalyaToday(now.value) : null))
  const phase = computed<'unknown' | 'before' | 'during' | 'after'>(() => {
    if (!today.value || !now.value) return 'unknown'
    if (now.value.getTime() < new Date(OPENS_AT).getTime()) return 'before'
    if (today.value > LAST_DAY) return 'after'
    return today.value < FIRST_DAY ? 'before' : 'during'
  })
  const currentDay = computed(() => DAYS.find(d => d.date === today.value) ?? null)
  const remaining = computed(() => {
    if (!now.value) return null
    const ms = Math.max(0, new Date(OPENS_AT).getTime() - now.value.getTime())
    const s = Math.floor(ms / 1000)
    return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
  })
  return { today, phase, currentDay, remaining }
}
