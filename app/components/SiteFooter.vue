<script setup lang="ts">
import { NAV, LEGAL_LINKS } from '~/content/nav'
import { ECOSYSTEM, OFFICIAL_LINKS, SOCIALS } from '~/content/conference'

const { t } = useI18n()
const { tx, lp } = useSite()
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <div class="logos">
        <img src="/logo/cop31-logo-white.svg" width="150" height="60" alt="COP31 Türkiye" loading="lazy">
        <img src="/logo/un-climate-change-logo.svg" width="170" height="40" alt="United Nations Climate Change" loading="lazy">
      </div>
      <p class="motto">{{ t('heroTitle') }}</p>
      <div class="cols">
        <section v-for="g in NAV" :key="g.id" class="site-nav">
          <h2>{{ tx(g.label) }}</h2>
          <ul><li v-for="l in g.links" :key="l.to"><NuxtLink :to="lp(l.to)">{{ tx(l.label) }}</NuxtLink></li></ul>
        </section>
        <section>
          <h2>{{ t('footerEco') }}</h2>
          <ul><li v-for="l in ECOSYSTEM" :key="l.href"><ExtLink :href="l.href">{{ tx(l.label) }}</ExtLink></li></ul>
        </section>
        <section>
          <h2>{{ t('footerOfficial') }}</h2>
          <ul><li v-for="l in OFFICIAL_LINKS" :key="l.href"><ExtLink :href="l.href">{{ tx(l.label) }}</ExtLink></li></ul>
        </section>
        <section>
          <h2>{{ t('footerSocial') }}</h2>
          <ul><li v-for="l in SOCIALS" :key="l.href"><ExtLink :href="l.href">{{ l.label }}</ExtLink></li></ul>
        </section>
      </div>
      <div class="base">
        <ul><li v-for="l in LEGAL_LINKS" :key="l.to"><NuxtLink :to="lp(l.to)">{{ tx(l.label) }}</NuxtLink></li></ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot { background: var(--deep); color: var(--on-deep); padding-block: 56px 28px; font-size: .92rem; }
.logos { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-bottom: 32px; }
.logos img { display: block; height: auto; max-width: 100%; }
.motto { font-family: var(--font-display); font-size: clamp(1.5rem, 4vw, 2.6rem); line-height: 1.1; font-weight: 700; max-width: 22ch; margin-bottom: 40px; }
.cols { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); gap: 30px 24px; }
h2 { font-family: var(--font-body); font-size: .8rem; letter-spacing: .08em; text-transform: uppercase; color: var(--on-deep-muted); margin-bottom: 10px; font-weight: 650; }
ul { list-style: none; }
li { padding-block: 3px; }
a { color: inherit; text-decoration-color: rgb(255 255 255 / .35); }
.base { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px 28px; margin-top: 40px; padding-top: 20px; border-top: 1px solid rgb(255 255 255 / .2); color: var(--on-deep-muted); }
.base ul { display: flex; flex-wrap: wrap; gap: 4px 16px; }
/* Mobilde aynı bağlantılar alt menünün çekmecesinde yer alır. */
@media (max-width: 1099px) { .site-nav { display: none; } }
</style>
