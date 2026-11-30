<script setup lang="ts">
import { motionAllowed } from '~/plugins/interactions'

const root = ref<HTMLElement>()
let frame = 0
let px = 0
let py = 0

function paint() {
  frame = 0
  const el = root.value
  if (!el) return
  el.style.setProperty('--px', px.toFixed(3))
  el.style.setProperty('--py', py.toFixed(3))
  el.style.setProperty('--sy', Math.min(1, window.scrollY / 700).toFixed(3))
}
const queue = () => { frame ||= requestAnimationFrame(paint) }
function onPointer(e: PointerEvent) {
  px = e.clientX / window.innerWidth * 2 - 1
  py = e.clientY / window.innerHeight * 2 - 1
  queue()
}

onMounted(() => {
  if (!motionAllowed()) return
  window.addEventListener('scroll', queue, { passive: true })
  if (window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', onPointer, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', queue)
  window.removeEventListener('pointermove', onPointer)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div ref="root" class="scene art" aria-hidden="true">
    <div class="stars" />
    <div class="sun"><span /></div>
    <svg class="birds" viewBox="0 0 120 40" focusable="false"><path d="M4 22q7-9 13 0q6-9 13 0M52 10q5-7 10 0q5-7 10 0M88 28q5-6 9 0q4-6 9 0" /></svg>
    <svg class="ridge far" viewBox="0 0 1440 260" preserveAspectRatio="none" focusable="false"><path d="M0 170C70 140 130 70 220 62s130 62 210 80 120-20 190-60 130-70 210-40 110 90 200 96 140-70 220-82 130 30 190 62V260H0Z" /></svg>
    <svg class="ridge near" viewBox="0 0 1440 260" preserveAspectRatio="none" focusable="false"><path d="M0 214C110 170 200 130 320 150s170 62 290 50 190-80 310-72 180 66 280 62 170-40 240-30V260H0Z" /></svg>
    <div class="glint"><i /><i /><i /><i /><i /></div>
    <HorizonArt class="waves" />
  </div>
</template>

<style scoped>
.scene { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.stars { position: absolute; inset: 0 0 55%; opacity: .6; background-image: radial-gradient(1.500px 1.500px at 12% 22%, #fff 99%, transparent), radial-gradient(1px 1px at 26% 60%, #fff 99%, transparent), radial-gradient(1.500px 1.500px at 38% 14%, #fff 99%, transparent), radial-gradient(1px 1px at 54% 40%, #fff 99%, transparent), radial-gradient(1.500px 1.500px at 66% 18%, #fff 99%, transparent), radial-gradient(1px 1px at 78% 52%, #fff 99%, transparent), radial-gradient(1px 1px at 90% 26%, #fff 99%, transparent); animation: twinkle 5s ease-in-out infinite alternate; }
@keyframes twinkle { to { opacity: .25; } }
.sun { position: absolute; inset-inline-end: clamp(-20px, 10vw, 200px); bottom: clamp(40px, 6vw, 80px); width: clamp(150px, 21vw, 290px); aspect-ratio: 1; transform: translate3d(calc(var(--px, 0) * 26px), calc(var(--py, 0) * 12px + var(--sy, 0) * 150px), 0); }
.sun span { display: block; width: 100%; height: 100%; border-radius: 50%; background: radial-gradient(circle at 50% 42%, #fff1c2 0, #ffd166 38%, #ff9f43 68%, #f4693f 100%); box-shadow: 0 0 70px 18px rgb(255 170 80 / .55), 0 0 190px 70px rgb(255 120 70 / .28); animation: rise 1.600s cubic-bezier(.2, .8, .2, 1) both, breathe 7s ease-in-out 1.600s infinite alternate; }
@keyframes rise { from { transform: translateY(46%); opacity: 0; } }
@keyframes breathe { to { transform: scale(1.035); } }
.birds { position: absolute; inset-inline-end: 24%; top: 52%; width: clamp(70px, 9vw, 120px); fill: none; stroke: rgb(255 255 255 / .75); stroke-width: 1.800; stroke-linecap: round; animation: glide 13s ease-in-out infinite alternate; }
@keyframes glide { from { transform: translate(40px, 10px); } to { transform: translate(-70px, -14px); } }
.ridge { position: absolute; inset-inline: -4%; width: 108%; display: block; }
.far { bottom: clamp(26px, 3.500vw, 46px); height: clamp(120px, 17vw, 230px); fill: #245672; transform: translate3d(calc(var(--px, 0) * -10px), 0, 0); }
.near { bottom: clamp(22px, 3vw, 40px); height: clamp(90px, 12vw, 165px); fill: #0d3148; transform: translate3d(calc(var(--px, 0) * -22px), 0, 0); }
@media (max-width: 700px) { .birds { display: none; } }
.glint { position: absolute; inset-inline-end: clamp(-10px, 11vw, 250px); bottom: 6px; width: clamp(110px, 19vw, 270px); height: clamp(52px, 7vw, 92px); display: grid; align-content: space-evenly; justify-items: center; z-index: 2; }
.glint i { display: block; height: 3px; border-radius: 3px; background: #ffd98e; animation: shimmer 2.600s ease-in-out infinite alternate; }
.glint i:nth-child(1) { width: 92%; }
.glint i:nth-child(2) { width: 66%; animation-delay: .4s; }
.glint i:nth-child(3) { width: 80%; animation-delay: .8s; }
.glint i:nth-child(4) { width: 44%; animation-delay: 1.200s; }
.glint i:nth-child(5) { width: 58%; animation-delay: 1.600s; }
@keyframes shimmer { from { opacity: .2; transform: scaleX(.75); } to { opacity: .85; } }
.waves { height: clamp(66px, 9vw, 116px); z-index: 1; }
</style>
