<script setup lang="ts">
import { motionAllowed } from '~/plugins/interactions'

const { t } = useI18n()
const { lp } = useSite()

const band = ref<HTMLElement>()
const swimmer = ref<HTMLElement>()
let raf = 0
let x = 0
let y = 0
let tx = 0
let ty = 0
let angle = 0

function swim() {
  const dx = tx - x
  const dy = ty - y
  x += dx * .045
  y += dy * .045
  // Çizimde baş sağa bakar; en kısa yönden dönmesi için fark -180..180 aralığına alınır.
  if (Math.hypot(dx, dy) > 6) {
    const diff = ((Math.atan2(dy, dx) * 180 / Math.PI - angle + 540) % 360) - 180
    angle += diff * .06
  }
  if (swimmer.value) swimmer.value.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`
  raf = Math.hypot(dx, dy) > .5 ? requestAnimationFrame(swim) : 0
}

function onMove(e: PointerEvent) {
  if (!band.value || !swimmer.value) return
  const r = band.value.getBoundingClientRect()
  const s = swimmer.value.offsetWidth / 2
  tx = e.clientX - r.left - s
  ty = e.clientY - r.top - s
  raf ||= requestAnimationFrame(swim)
}

onMounted(() => {
  if (!band.value || !swimmer.value || !motionAllowed()) return
  const r = band.value.getBoundingClientRect()
  x = tx = r.width * (document.dir === 'rtl' ? .14 : .72)
  y = ty = r.height * .3
  swimmer.value.style.transform = `translate3d(${x}px, ${y}px, 0)`
  swimmer.value.classList.add('live')
})
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <section ref="band" class="band" @pointermove="onMove">
    <div class="bubbles art" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
    <div ref="swimmer" class="swimmer art" aria-hidden="true"><CarettaMark class="turtle" /></div>
    <div class="wrap band-in">
      <h2>{{ t('caretta') }}</h2>
      <p>{{ t('carettaText') }}</p>
      <NuxtLink class="btn btn-sun" :to="lp('caretta')">{{ t('more') }} <span class="arrow-flip" aria-hidden="true">→</span></NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.band { position: relative; overflow: hidden; color: #fff; background: linear-gradient(180deg, #118ab2 0%, #0b5c86 42%, #05283f 100%); padding-block: clamp(64px, 10vw, 130px); }
:root[data-contrast="high"] .band { background: #000; }
.band-in { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
h2 { font-size: clamp(2.2rem, 6vw, 4.2rem); }
p { max-width: 46ch; font-size: 1.1rem; }
.swimmer { position: absolute; inset-inline-end: 8%; top: 18%; width: clamp(110px, 16vw, 200px); will-change: transform; }
.swimmer.live { inset: 0 auto auto 0; }
.turtle { display: block; width: 100%; animation: paddle 4s ease-in-out infinite alternate; }
@keyframes paddle { from { transform: rotate(-5deg) translateY(-5px); } to { transform: rotate(5deg) translateY(7px); } }
.bubbles { position: absolute; inset: 0; pointer-events: none; }
.bubbles i { position: absolute; bottom: -24px; width: 12px; height: 12px; border-radius: 50%; border: 1.500px solid rgb(255 255 255 / .55); animation: bubble 11s linear infinite; }
.bubbles i:nth-child(1) { left: 8%; }
.bubbles i:nth-child(2) { left: 22%; width: 7px; height: 7px; animation-delay: 3s; animation-duration: 8s; }
.bubbles i:nth-child(3) { left: 37%; width: 18px; height: 18px; animation-delay: 6s; }
.bubbles i:nth-child(4) { left: 49%; width: 8px; height: 8px; animation-delay: 1.500s; animation-duration: 9s; }
.bubbles i:nth-child(5) { left: 63%; animation-delay: 4.500s; animation-duration: 13s; }
.bubbles i:nth-child(6) { left: 74%; width: 6px; height: 6px; animation-delay: 7s; animation-duration: 7s; }
.bubbles i:nth-child(7) { left: 86%; width: 15px; height: 15px; animation-delay: 2s; }
.bubbles i:nth-child(8) { left: 95%; width: 9px; height: 9px; animation-delay: 5.500s; animation-duration: 10s; }
@keyframes bubble { to { transform: translateY(-620px) translateX(26px); opacity: 0; } }
</style>
