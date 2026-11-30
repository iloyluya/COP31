<script setup lang="ts">
defineProps<{ title: string, lead: string, crumb?: string, crumbTo?: string }>()
const { t } = useI18n()
const { lp } = useSite()
</script>

<template>
  <header class="hero">
    <div class="glow art" aria-hidden="true" />
    <div class="wrap">
      <nav :aria-label="t('home')" class="crumbs">
        <NuxtLink :to="lp()">{{ t('home') }}</NuxtLink>
        <template v-if="crumb">
          <span aria-hidden="true"> / </span>
          <NuxtLink v-if="crumbTo" :to="crumbTo">{{ crumb }}</NuxtLink>
          <span v-else>{{ crumb }}</span>
        </template>
      </nav>
      <h1>{{ title }}</h1>
      <p class="lead">{{ lead }}</p>
      <slot />
    </div>
    <HorizonArt class="art waves" />
  </header>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; background: linear-gradient(170deg, #052338 0%, #0a4560 62%, #0f6a80 100%); color: var(--on-deep); padding-block: 36px 104px; }
:root[data-contrast="high"] .hero { background: #000; }
.glow { position: absolute; inset-inline-end: -60px; top: -90px; width: clamp(220px, 34vw, 430px); aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, rgb(255 190 92 / .9) 0, rgb(255 140 80 / .35) 42%, transparent 70%); animation: float 9s ease-in-out infinite alternate; }
@keyframes float { to { transform: translate(-26px, 22px) scale(1.06); } }
.wrap { position: relative; z-index: 1; }
.crumbs { font-size: .85rem; color: var(--on-deep-muted); margin-bottom: 18px; }
.crumbs a { color: inherit; }
h1 { font-size: clamp(2.1rem, 5.200vw, 3.600rem); max-width: 20ch; animation: lift .6s cubic-bezier(.2, .8, .2, 1) both; }
.lead { margin-top: 14px; font-size: clamp(1rem, 1.8vw, 1.18rem); max-width: 62ch; color: #d9e8ea; animation: lift .6s .1s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes lift { from { opacity: 0; transform: translateY(16px); } }
.waves { height: 76px; }
</style>
