import { loadDictionary } from '~/content/dictionary'

const localeOf = (path: string) => path.split('/')[1] ?? ''

/** Sayfa çizilmeden önce adresteki dilin sözlüğünü yükler; dil değişiminde de aynısını yapar. */
export default defineNuxtPlugin(async () => {
  await loadDictionary(localeOf(useRequestURL().pathname))
  useRouter().beforeEach(to => loadDictionary(localeOf(to.path)))
})
