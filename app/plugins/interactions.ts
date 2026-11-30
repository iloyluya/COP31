/**
 * Kaydırınca beliren içerik, sayarak dolan rakamlar, kart ışığı ve okuma çubuğu.
 * Hepsi yalnızca tarayıcıda çalışır; sunucu çıktısı ve JS kapalıyken içerik tam görünür.
 */
export function motionAllowed() {
  if (!import.meta.client) return false
  const root = document.documentElement
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    && !root.hasAttribute('data-still') && !root.hasAttribute('data-eco')
}

function runCount(el: HTMLElement) {
  const template = el.textContent ?? ''
  const digits = template.replace(/\D/g, '')
  if (!digits) return
  const target = Number(digits)
  const start = performance.now()
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / 1300)
    const value = String(Math.round(target * (1 - (1 - p) ** 3))).padStart(digits.length, '0')
    let i = 0
    el.textContent = template.replace(/\d/g, () => value[i++] ?? '0')
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export default defineNuxtPlugin((nuxtApp) => {
  let revealer: IntersectionObserver | undefined
  let counter: IntersectionObserver | undefined

  if (import.meta.client) {
    revealer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('rv-in')
        revealer?.unobserve(e.target)
      }
    }, { rootMargin: '0px 0px -6% 0px' })
    counter = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        counter?.unobserve(e.target)
        runCount(e.target as HTMLElement)
      }
    }, { threshold: .4 })

    // Kartların üzerinde imleci izleyen hafif ışık.
    if (window.matchMedia('(hover: hover)').matches) {
      document.addEventListener('pointermove', (e) => {
        const tile = (e.target as Element | null)?.closest?.<HTMLElement>('.tile')
        if (!tile) return
        const r = tile.getBoundingClientRect()
        tile.style.setProperty('--mx', `${e.clientX - r.left}px`)
        tile.style.setProperty('--my', `${e.clientY - r.top}px`)
      }, { passive: true })
    }

    // Okuma çubuğu
    let queued = false
    const progress = () => {
      queued = false
      const root = document.documentElement
      const max = root.scrollHeight - root.clientHeight
      root.style.setProperty('--read', String(max > 0 ? root.scrollTop / max : 0))
    }
    window.addEventListener('scroll', () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(progress)
      }
    }, { passive: true })
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, binding: { value?: number }) {
      if (!motionAllowed() || !revealer) return
      // Açılışta zaten ekranda olan içerik gizlenip yanıp sönmesin.
      if (el.getBoundingClientRect().top < window.innerHeight * .92) {
        el.classList.add('rv-in')
        return
      }
      el.classList.add('rv')
      if (binding.value) el.style.setProperty('--rv-delay', `${binding.value * 70}ms`)
      revealer.observe(el)
    },
    unmounted(el: HTMLElement) {
      revealer?.unobserve(el)
    },
  })

  nuxtApp.vueApp.directive('count', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement) {
      if (motionAllowed()) counter?.observe(el)
    },
    unmounted(el: HTMLElement) {
      counter?.unobserve(el)
    },
  })
})
