import { readFileSync, writeFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { PAGES } from '../app/content/index'
import { NAV, LEGAL_LINKS } from '../app/content/nav'
import { buildDicts } from '../app/content/dictionary-rows'
import { DAYS, ECOSYSTEM, OFFICIAL_LINKS, TARGETS, THEMES } from '../app/content/conference'
import { NEWS } from '../app/content/pages-media'
import { THEME_DETAILS } from '../app/content/theme-details'
import { CARETTA_AGENDA, CARETTA_CLOSING, CARETTA_DEPTHS, CARETTA_TOPICS, HOME_FAQS, HOME_TASKS, TARGET_WORDS, VENUE_LEGEND } from '../app/content/ui-content'
import type { T } from '../app/content/types'

const DICTS = buildDicts()
const lookup = (locale: string, source: string) => DICTS[locale]?.[source]

/** Her dilde aynı yazılan özel adlar. */
const PROPER_NOUNS = new Set([
  'UNFCCC', 'BoB', 'Coral Travel', '112', '08:00–19:00', '13.00–17.30', '10.00–17.00', 'Connect To Funds', 'GoTürkiye: Antalya',
  'Recep Tayyip Erdoğan', 'Emine Erdoğan', 'Murat Kurum', 'Chris Bowen', 'COP-Science 2026', 'SURFF',
])

const LOCALES = ['tr', 'en', 'ar', 'zh', 'fr', 'es', 'ru']
const CUSTOM = ['', 'program-takvimi', 'haberler', 'geri-sayim', 'caretta']
const ALL_SLUGS = [...CUSTOM, ...PAGES.map(p => p.slug)]

test('menüdeki her bağlantının bir sayfası var', () => {
  const known = new Set(ALL_SLUGS)
  const links = [...NAV.flatMap(g => g.links), ...LEGAL_LINKS].map(l => l.to)
  expect(links.filter(l => !known.has(l))).toEqual([])
})

test('dil dosyalarının anahtarları aynı', () => {
  const read = (l: string) => JSON.parse(readFileSync(`i18n/locales/${l}.json`, 'utf8')) as Record<string, string>
  const base = Object.keys(read('tr')).sort()
  for (const l of LOCALES) expect(Object.keys(read(l)).sort(), l).toEqual(base)
})

test('tüm sayfa içerikleri ve haberler çevrili', () => {
  const missing = new Map<string, Set<string>>()
  const check = (v: T | undefined) => {
    if (!v) return
    const source = typeof v === 'string' ? v : v.tr
    if (PROPER_NOUNS.has(source)) return
    for (const locale of ['en', 'fr', 'es', 'ru', 'zh', 'ar']) {
      if (lookup(locale, source)) continue
      if (locale === 'en' && typeof v !== 'string') continue
      if (!missing.has(source)) missing.set(source, new Set())
      missing.get(source)!.add(locale)
    }
  }
  for (const page of PAGES) {
    check(page.title)
    check(page.lead)
    for (const block of page.blocks) {
      const b = block as Record<string, unknown>
      for (const key of ['h', 'intro', 'text'] as const) {
        if (Array.isArray(b[key])) (b[key] as T[]).forEach(check)
        else check(b[key] as T | undefined)
      }
      for (const item of (b.items ?? []) as (T | Record<string, T>)[]) {
        if (typeof item === 'string' || 'tr' in item) check(item as T)
        else for (const key of ['title', 'text', 'tag', 'label', 'value', 'q', 'a', 'note', 'role']) check(item[key])
      }
    }
  }
  for (const n of NEWS) {
    check(n.title)
    check(n.summary)
  }
  for (const day of DAYS) {
    check(day.title)
    for (const topic of [...day.topics, ...(day.green?.topics ?? [])]) check(topic)
    if (day.green) check(day.green.title)
  }
  for (const th of THEMES) {
    check(th.title)
    check(th.text)
    for (const f of THEME_DETAILS[th.slug]!.docs.flatMap(d => d.files)) check(f.label)
  }
  for (const target of TARGETS) {
    check(target.title)
    check(target.text)
  }
  for (const tasks of Object.values(HOME_TASKS)) for (const task of tasks) check(task.title)
  for (const f of HOME_FAQS) {
    check(f.q)
    check(f.a)
  }
  for (const topic of CARETTA_TOPICS) {
    check(topic.label)
    check(topic.answer)
  }
  for (const d of CARETTA_DEPTHS) {
    if (typeof d.m !== 'string') check(d.m)
    check(d.title)
    check(d.text)
  }
  check(CARETTA_AGENDA)
  check(CARETTA_CLOSING)
  for (const l of VENUE_LEGEND) check(l.label)
  Object.values(TARGET_WORDS).forEach(check)
  // Bu sayfaların başlıkları kendi çeviri dosyalarında değil, tx() ile çözülüyor.
  check({ tr: 'Haberler ve Duyurular', en: 'News and Announcements' })
  for (const group of NAV) {
    check(group.label)
    check(group.hint)
    for (const l of group.links) check(l.label)
  }
  for (const l of LEGAL_LINKS) check(l.label)
  for (const l of [...ECOSYSTEM, ...OFFICIAL_LINKS]) check(l.label)
  for (const file of ['sessions', 'blue-sessions']) {
    for (const s of JSON.parse(readFileSync(`app/data/${file}.json`, 'utf8')) as { hub: string | null, themes: string[] }[]) {
      if (s.hub) check(s.hub)
      s.themes.forEach(check)
    }
  }
  if (process.env.I18N_DUMP) writeFileSync(process.env.I18N_DUMP, JSON.stringify([...missing.keys()], null, 0))
  expect([...missing.keys()]).toEqual([])
})

test('çevrilen sayfa seçilen dilde görünüyor', async ({ page }) => {
  await page.goto('/fr/vize-ve-giris', { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { name: 'En bref' })).toBeVisible()
  await expect(page.getByText('Le contenu détaillé')).toHaveCount(0)
  await page.goto('/ar/sss', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'المنطقة الزرقاء', exact: true }).click()
  await expect(page.getByText('ما هي المنطقة الزرقاء؟')).toBeVisible()
  await page.goto('/zh/konaklama', { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { name: '推荐区域' })).toBeVisible()
  await page.goto('/es/yesil-bolge', { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { name: 'Siete escenarios temáticos' })).toBeVisible()
  // İçerik sayfasındaki takvim, günün tüm alt başlıklarını gösterir.
  await page.goto('/ru/tematik-gunler', { waitUntil: 'networkidle' })
  await expect(page.getByText('Устойчивые системы обращения с отходами')).toBeVisible()
})

test('ana sayfa etkileşimleri çalışıyor', async ({ page }) => {
  await page.goto('/tr', { waitUntil: 'networkidle' })
  // 12 günlük takvim: tıklama ve ok tuşu
  await page.getByRole('tab', { name: /^Sal 10/ }).click()
  const dayPanel = page.locator('#day-panel')
  await expect(dayPanel.getByRole('heading', { name: 'Enerji ve Ulaştırma' })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dayPanel.getByRole('heading', { name: 'Sıfır Atık' })).toBeVisible()
  await dayPanel.getByRole('link').click()
  await expect(page).toHaveURL(/program-takvimi\?day=2026-11-11/)

  // Tema gezgini
  await page.goto('/tr', { waitUntil: 'networkidle' })
  await page.getByRole('tab', { name: 'Temiz Enerji Dönüşümü' }).click()
  const panel = page.locator('#theme-panel')
  await expect(panel.getByRole('heading', { name: 'Temiz Enerji Dönüşümü' })).toBeVisible()
  await expect(panel.getByRole('link')).toHaveAttribute('href', /temiz-enerji-donusumu$/)

  // Rol seçimi
  await page.locator('.role-tabs').getByRole('button', { name: 'Medya', exact: true }).click()
  await expect(page.getByRole('link', { name: /Medya akreditasyonu/ })).toBeVisible()

  // Alt bilgideki eski not kaldırıldı.
  await expect(page.getByText('itibarıyla derlenmiştir')).toHaveCount(0)
})

test('hareket azaltılınca içerik gizli kalmıyor', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/tr', { waitUntil: 'networkidle' })
  expect(await page.locator('.rv').count()).toBe(0)
  await context.close()
})

test('masaüstü menüsü her dilde tek satırda kalıyor', async ({ page }) => {
  test.setTimeout(120000)
  for (const width of [1100, 1280, 1400, 1480, 1920]) {
    await page.setViewportSize({ width, height: 800 })
    for (const locale of LOCALES) {
      await page.goto(`/${locale}`, { waitUntil: 'load' })
      expect(await page.locator('.head .bar').evaluate(e => (e as HTMLElement).offsetHeight), `${locale} @ ${width}`).toBeLessThanOrEqual(70)
    }
  }
})

test('Mavi Bölge programı ve yeni içerikler çalışıyor', async ({ page, request }) => {
  const blue = await (await request.get('/api/sessions?zone=blue')).json()
  expect(blue.total).toBe(1000)
  const green = await (await request.get('/api/sessions?zone=gecersiz')).json()
  expect(green.total).toBe(462)

  await page.goto('/tr/mavi-alan-programi', { waitUntil: 'networkidle' })
  await expect(page.getByText('1000 oturum', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: /^9 Kas/ }).click()
  await expect(page.getByText('121 oturum', { exact: true })).toBeVisible()

  await page.goto('/tr/salonlar', { waitUntil: 'networkidle' })
  await expect(page.locator('.names li')).toHaveCount(45)

  await page.goto('/fr/cop31-aksiyon-ajandasi/sifir-atik', { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { name: 'Pourquoi est-ce important ?' })).toBeVisible()
  const pdf = page.getByRole('link', { name: /Note conceptuelle/ }).first()
  await expect(pdf).toHaveAttribute('href', /cop31-hld-methane-waste-concept-note\.pdf$/)

  await page.goto('/ar/caretta', { waitUntil: 'networkidle' })
  await expect(page.getByRole('heading', { name: 'الأجندة التي أدافع عنها' })).toBeVisible()
  await page.getByRole('button', { name: 'المناطق' }).click()
  await expect(page.getByText('مساحة التفاوض للمشاركين المعتمدين')).toBeVisible()
})

test('ziyaretçi yalnızca kendi dilinin sözlüğünü indirir', async ({ page }) => {
  const sizes: number[] = []
  page.on('response', async (res) => {
    if (res.url().endsWith('.js')) sizes.push((await res.body().catch(() => Buffer.alloc(0))).length)
  })
  await page.goto('/tr', { waitUntil: 'networkidle' })
  // 7 dili birlikte taşıyan paket 800 KB idi.
  expect(Math.max(...sizes)).toBeLessThan(300 * 1024)
})

test('dil değişince metinler yeni sözlükten geliyor', async ({ page }) => {
  await page.goto('/tr/salonlar', { waitUntil: 'networkidle' })
  await page.locator('details.lang summary').click()
  await page.getByRole('link', { name: '中文' }).click()
  await expect(page).toHaveURL(/\/zh\/salonlar/)
  await expect(page.getByRole('heading', { name: '全体会议厅' })).toBeVisible()
})

test('dil menüsü dili ve yazı yönünü değiştiriyor', async ({ page }) => {
  await page.goto('/tr/konaklama', { waitUntil: 'networkidle' })
  await page.locator('details.lang summary').click()
  await page.getByRole('link', { name: 'العربية' }).click()
  await expect(page).toHaveURL(/\/ar\/konaklama/)
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('الإقامة')
  await page.locator('details.lang summary').click()
  await page.getByRole('link', { name: 'Français' }).click()
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hébergement')
})

test('tüm sayfalar tüm dillerde açılıyor', async ({ request }) => {
  test.setTimeout(180000)
  for (const locale of LOCALES) {
    for (const slug of ALL_SLUGS) {
      const res = await request.get(`/${locale}${slug ? `/${slug}` : ''}`)
      expect(res.status(), `${locale}/${slug}`).toBe(200)
    }
  }
})

test('bilinmeyen sayfa 404 döner', async ({ request }) => {
  expect((await request.get('/tr/olmayan-sayfa')).status()).toBe(404)
})

test('güvenlik başlıkları ve çerezsizlik', async ({ request }) => {
  const res = await request.get('/tr')
  const h = res.headers()
  const csp = h['content-security-policy'] ?? ''
  expect(csp).toContain("default-src 'none'")
  expect(csp).toContain("object-src 'none'")
  expect(csp).toContain("frame-ancestors 'none'")
  expect(csp).toMatch(/script-src [^;]*'nonce-/)
  expect(csp).not.toContain('unsafe-inline')
  expect(csp).not.toContain('unsafe-eval')
  expect(h['strict-transport-security']).toContain('max-age=63072000')
  expect(h['x-content-type-options']).toBe('nosniff')
  expect(h['x-frame-options']).toBe('DENY')
  expect(h['x-robots-tag']).toContain('noindex')
  expect(h['x-powered-by']).toBeUndefined()
  expect(h['set-cookie']).toBeUndefined()
})

test('tarayıcıda CSP ihlali ve konsol hatası yok, çerez yazılmıyor', async ({ page, context }) => {
  const problems: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(m.text())
  })
  page.on('pageerror', e => problems.push(e.message))
  for (const path of ['/tr', '/tr/program-takvimi', '/tr/vize-ve-giris', '/en/caretta']) {
    await page.goto(path, { waitUntil: 'networkidle' })
  }
  expect(problems).toEqual([])
  expect(await context.cookies()).toEqual([])
})

test('API girdileri temizlenir ve filtreler çalışır', async ({ request }) => {
  const all = await (await request.get('/api/sessions')).json()
  expect(all.total).toBe(462)
  expect(all.items.length).toBe(30)

  const day = await (await request.get('/api/sessions?day=2026-11-09')).json()
  expect(day.total).toBe(48)

  const hub = await (await request.get(`/api/sessions?hub=${encodeURIComponent('Sıfır Atık')}`)).json()
  expect(hub.total).toBe(68)

  const turkish = await (await request.get(`/api/sessions?q=${encodeURIComponent('IKLIM')}`)).json()
  expect(turkish.total).toBeGreaterThan(0)

  // Bilinmeyen değerler filtre sayılmaz, hata veya yansıma üretmez.
  const bad = await (await request.get("/api/sessions?day=' OR 1=1&hub=../../etc/passwd&page=-5")).json()
  expect(bad.total).toBe(462)

  const xss = await request.get('/api/sessions?q=%3Cscript%3Ealert(1)%3C/script%3E')
  expect(await xss.text()).not.toContain('<script>')

  const huge = await request.get(`/api/sessions?q=${'a'.repeat(4000)}`)
  expect(huge.status()).toBeLessThan(500)

  // Rota yalnızca GET tanımlar; diğer yöntemler için handler hiç çalışmaz.
  expect([404, 405]).toContain((await request.post('/api/sessions', { data: {} })).status())
})

test('program filtresi sayfada çalışıyor', async ({ page }) => {
  await page.goto('/tr/program-takvimi', { waitUntil: 'networkidle' })
  await expect(page.getByText('462 oturum')).toBeVisible()
  await page.getByRole('button', { name: /^9 Kas/ }).click()
  await expect(page.getByText('48 oturum')).toBeVisible()
  await expect(page).toHaveURL(/day=2026-11-09/)
  await page.getByRole('button', { name: /^11 Kas/ }).click()
  await expect(page.getByText('Yeşil Bölge bu gün ziyaretçilere kapalıdır.')).toBeVisible()
})

test('SSS konu seçimi ve arama çalışıyor', async ({ page }) => {
  await page.goto('/tr/sss', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Mavi Bölge', exact: true }).click()
  await expect(page.getByText('14 soru')).toBeVisible()
  await page.getByRole('button', { name: 'Tümü' }).click()
  await page.getByLabel('Sorularda ara').fill('WI-FI')
  await expect(page.getByText('1 soru')).toBeVisible()
  await expect(page.getByText('Wi-Fi var mı?')).toBeVisible()
})

test('arama ve erişilebilirlik paneli klavyeyle çalışıyor', async ({ page }) => {
  await page.goto('/tr', { waitUntil: 'networkidle' })
  await page.keyboard.press('Control+k')
  await page.locator('#site-search').fill('vize')
  await expect(page.getByRole('link', { name: /Vize ve Giriş/ }).first()).toBeVisible()
  await page.keyboard.press('Escape')

  await page.keyboard.press('Control+u')
  const panel = page.getByRole('dialog', { name: 'Erişilebilirlik' })
  await expect(panel).toBeVisible()
  await panel.getByRole('button', { name: 'Yüksek kontrast' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high')
  await panel.getByRole('button', { name: 'Düşük karbon modu' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-eco', '')
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.locator('html')).toHaveAttribute('data-contrast', 'high')
})

for (const path of ['/tr', '/tr/program-takvimi', '/tr/vize-ve-giris', '/tr/yesil-bolge', '/tr/caretta', '/tr/sss', '/tr/iletisim', '/en', '/ar', '/ar/vize-ve-giris', '/ar/yesil-bolge', '/zh', '/fr', '/es', '/ru']) {
  test(`axe WCAG 2.2 AA: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' })
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    const summary = results.violations.map(v => `${v.id}: ${v.nodes.length} → ${v.nodes[0]?.target}`)
    expect(summary).toEqual([])
  })
}

for (const width of [920, 1100]) {
  test.describe(`${width} px genişlik`, () => {
    test.use({ viewport: { width, height: 700 } })
    for (const locale of LOCALES) {
      test(`yatay taşma yok: /${locale}`, async ({ page }) => {
        await page.goto(`/${locale}`, { waitUntil: 'networkidle' })
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(overflow).toBeLessThanOrEqual(0)
      })
    }
  })
}

test('Arapça sayfada çevrilmemiş metin kendi yönünde akıyor', async ({ page }) => {
  await page.goto('/ar/vize-ve-giris', { waitUntil: 'networkidle' })
  const bidi = await page.locator('dd').first().evaluate(el => getComputedStyle(el).unicodeBidi)
  expect(bidi).toBe('plaintext')
})

test.describe('mobil', () => {
  test.use({ viewport: { width: 360, height: 760 } })
  for (const path of ['/tr', '/tr/program-takvimi', '/tr/partnerler/ortakliklar', '/tr/lojistik', '/tr/antalya-cop31-alani-etkinlik-alani-haritasi', '/en', '/ar', '/ar/program-takvimi', '/zh', '/fr', '/es', '/ru', '/ru/program-takvimi']) {
    test(`yatay taşma yok: ${path}`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'networkidle' })
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(0)
    })
  }

  test('alt menü ve çekmece çalışıyor', async ({ page }) => {
    await page.goto('/tr', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Menü' }).click()
    const drawer = page.getByRole('dialog', { name: 'Menü' })
    await expect(drawer).toBeVisible()
    await drawer.getByText('Katılım').click()
    await drawer.getByRole('link', { name: 'Konaklama' }).click()
    await expect(page).toHaveURL(/konaklama/)
    await expect(page.getByRole('heading', { level: 1, name: 'Konaklama' })).toBeVisible()
  })
})
