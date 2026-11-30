const KEY = 'cop31-a11y'

export interface A11yPrefs {
  fontScale: number
  lineScale: number
  letter: number
  font: '' | 'readable' | 'dyslexic'
  theme: '' | 'dark'
  contrast: boolean
  filter: '' | 'invert' | 'gray'
  hlHeadings: boolean
  hlLinks: boolean
  still: boolean
  hideImages: boolean
  eco: boolean
  bigCursor: boolean
  focus: boolean
}

const defaults = (): A11yPrefs => ({
  fontScale: 0, lineScale: 0, letter: 0, font: '', theme: '', contrast: false, filter: '',
  hlHeadings: false, hlLinks: false, still: false, hideImages: false, eco: false, bigCursor: false, focus: false,
})

export function useA11y() {
  const prefs = useState<A11yPrefs>('a11y', defaults)
  const open = useState('a11y-open', () => false)

  function apply() {
    const root = document.documentElement
    const p = prefs.value
    root.style.setProperty('--font-scale', String(1 + p.fontScale * 0.1))
    root.style.setProperty('--line-scale', String(1 + p.lineScale * 0.1))
    root.style.setProperty('--letter', `${p.letter * 0.02}em`)
    const attr = (name: string, value: string | boolean) => {
      if (value) root.setAttribute(name, value === true ? '' : value)
      else root.removeAttribute(name)
    }
    attr('data-font', p.font)
    attr('data-theme', p.theme)
    attr('data-contrast', p.contrast ? 'high' : '')
    attr('data-filter', p.filter)
    attr('data-hl-headings', p.hlHeadings)
    attr('data-hl-links', p.hlLinks)
    attr('data-still', p.still)
    attr('data-hide-images', p.hideImages)
    attr('data-eco', p.eco)
    attr('data-big-cursor', p.bigCursor)
    attr('data-focus', p.focus)
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) prefs.value = { ...defaults(), ...JSON.parse(raw) as Partial<A11yPrefs> }
    }
    catch { /* Depolama kapalıysa varsayılanlarla devam edilir. */ }
    apply()
  }

  function save() {
    apply()
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs.value))
    }
    catch { /* Tercih yalnızca bu oturumda geçerli kalır. */ }
  }

  function reset() {
    prefs.value = defaults()
    apply()
    try {
      localStorage.removeItem(KEY)
    }
    catch { /* Silinecek kayıt yok. */ }
  }

  return { prefs, open, load, save, reset }
}
