// Çok dilli satırları (app/content/dictionary-rows.ts) dil başına birer JSON dosyasına böler.
// Ziyaretçi böylece yalnızca kendi dilinin sözlüğünü indirir. Çıktı üretilir, elle düzenlenmez.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const jiti = createJiti(import.meta.url)
const { buildDicts } = await jiti.import(join(root, 'app/content/dictionary-rows.ts'))

const out = join(root, 'app/content/dict')
mkdirSync(out, { recursive: true })
for (const [locale, dict] of Object.entries(buildDicts())) {
  writeFileSync(join(out, `${locale}.json`), JSON.stringify(dict))
}
