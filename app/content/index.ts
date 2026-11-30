import type { ContentPage } from './types'
import { VISIT_PAGES } from './pages-visit'
import { PROGRAM_PAGES } from './pages-program'
import { ABOUT_PAGES } from './pages-about'
import { MEDIA_PAGES, LEGAL_PAGES } from './pages-media'

export const PAGES: ContentPage[] = [...VISIT_PAGES, ...PROGRAM_PAGES, ...ABOUT_PAGES, ...MEDIA_PAGES, ...LEGAL_PAGES]

const bySlug = new Map(PAGES.map(p => [p.slug, p]))

export const findPage = (slug: string) => bySlug.get(slug)
