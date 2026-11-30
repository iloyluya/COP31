/** Düz metin Türkçedir; iki dilli alanlar nesne olarak verilir. */
export type T = string | { tr: string, en: string }

export interface CardItem { title: T, text?: T, to?: string, href?: string, tag?: T, date?: string }
export interface ContactItem { label: T, text?: T, email?: string, phone?: string, href?: string, hrefLabel?: string }
export interface LinkItem { label: T, href: string, note?: T }

export type Block =
  | { k: 'p', h?: T, text: T[] }
  | { k: 'list', h?: T, intro?: T, items: T[] }
  | { k: 'steps', h?: T, items: T[] }
  | { k: 'cards', h?: T, items: CardItem[] }
  | { k: 'facts', h?: T, items: { label: T, value: T }[] }
  | { k: 'people', h?: T, items: { name: string, role: T }[] }
  | { k: 'names', h?: T, items: { name: string, note?: T }[] }
  | { k: 'contacts', h?: T, items: ContactItem[] }
  | { k: 'links', h?: T, items: LinkItem[] }
  | { k: 'faq', h?: T, items: { q: T, a: T }[] }
  | { k: 'note', tone?: 'info' | 'warn', text: T }
  | { k: 'timeline', h?: T, items: { year: string, title: T, text: T }[] }
  | { k: 'days', h?: T, zone: 'blue' | 'green' }
  | { k: 'targets', h?: T }
  | { k: 'themes', h?: T }
  | { k: 'venue', h?: T }
  /** Özel adlardan oluşur; yer adları çevrilmez. */
  | { k: 'rooms', h?: T, items: { code: string, name: string, place: string }[] }
  /** Belge adları resmî İngilizce başlıklarıyla kalır. */
  | { k: 'docs', h?: T, items: { name: string, files: { label: T, href: string }[] }[] }
  | { k: 'sessions', h?: T, zone: 'blue' | 'green' }

export type GroupId = 'visit' | 'program' | 'vision' | 'presidency' | 'partners' | 'media' | 'legal'

export interface ContentPage {
  slug: string
  group: GroupId
  title: T
  lead: T
  blocks: Block[]
  /** Resmî sitedeki karşılığı; varsayılan: /tr/{slug} */
  official?: string
  /** İç takip: resmî metin okunamadı, içerik diğer sayfalardan derlendi. Arayüzde gösterilmez. */
  partial?: boolean
  /** Bu projeye ait özgün metin (resmî sayfanın karşılığı değil). */
  own?: boolean
}
