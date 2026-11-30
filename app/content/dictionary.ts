import { shallowRef } from 'vue'

/**
 * Çalışma zamanı sözlüğü. Her dil ayrı bir dosyadır ve yalnızca o dil seçildiğinde yüklenir;
 * Türkçe kaynak dil olduğu için sözlük gerektirmez. Dosyalar `npm run dict` ile üretilir.
 */
const LOADERS: Record<string, () => Promise<{ default: Record<string, string> }>> = {
  en: () => import('./dict/en.json'),
  fr: () => import('./dict/fr.json'),
  es: () => import('./dict/es.json'),
  ru: () => import('./dict/ru.json'),
  zh: () => import('./dict/zh.json'),
  ar: () => import('./dict/ar.json'),
}

const loaded = new Map<string, Record<string, string>>()
/** Sözlük geç gelirse ekrandaki metinler yenilensin diye okunur. */
const version = shallowRef(0)

export async function loadDictionary(locale: string) {
  const load = LOADERS[locale]
  if (!load || loaded.has(locale)) return
  loaded.set(locale, (await load()).default)
  version.value++
}

export function lookup(locale: string, source: string): string | undefined {
  void version.value
  return loaded.get(locale)?.[source]
}
