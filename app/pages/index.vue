<script setup lang="ts">
import { APP_LINKS, THEMES } from '~/content/conference'
import { NEWS } from '~/content/pages-media'
import { LEADERS } from '~/content/pages-about'
import { HOME_FAQS, HOME_TASKS } from '~/content/ui-content'

const { t } = useI18n()
const { tx, lp, dateLabel } = useSite()

useHead({ title: () => t('heroKicker') })

const titleWords = computed(() => t('heroTitle').split(' '))

const role = ref<'visitor' | 'delegate' | 'media' | 'partner'>('visitor')
const roles = computed(() => ({
  visitor: { label: t('roleVisitor'), tasks: HOME_TASKS.visitor },
  delegate: { label: t('roleDelegate'), tasks: HOME_TASKS.delegate },
  media: { label: t('roleMedia'), tasks: HOME_TASKS.media },
  partner: { label: t('rolePartner'), tasks: HOME_TASKS.partner },
}))
const roleKeys = ['visitor', 'delegate', 'media', 'partner'] as const
const ROLE_ICONS: Record<typeof roleKeys[number], string> = {
  visitor: 'M12 21s7-6.300 7-11a7 7 0 1 0-14 0c0 4.700 7 11 7 11Zm0-8.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  delegate: 'M4 8h16v12H4zM9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M4 13h16M12 12v2',
  media: 'M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  partner: 'M8 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm8 0a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2 20c0-3.500 2.500-6 6-6s6 2.500 6 6m1-5.800c3.500-.800 7 1.300 7 5.800',
}

const latest = NEWS.slice(0, 3)
const newsUrl = (slug: string) => `https://cop31.tr/tr/${slug}`
const { ios: iosUrl, android: androidUrl } = APP_LINKS
const faqs = computed(() => HOME_FAQS.map(f => ({ q: tx(f.q), a: tx(f.a) })))
</script>

<template>
  <div>
    <section class="hero">
      <HeroScene />
      <div class="wrap hero-in">
        <div class="hero-main">
          <p class="chip"><span aria-hidden="true" class="chip-dot" />{{ t('brandLine') }}</p>
          <p class="kicker">{{ t('heroKicker') }}</p>
          <h1>
            <template v-for="(w, i) in titleWords" :key="i">
              <span class="word" :class="{ accent: titleWords.length > 1 && i === titleWords.length - 1 }">{{ w }}</span>{{ ' ' }}
            </template>
          </h1>
          <p class="hero-text">{{ t('heroText') }}</p>
          <div class="actions">
            <NuxtLink class="btn btn-sun" :to="lp('program-takvimi')">{{ t('heroProgram') }} <span class="arrow-flip" aria-hidden="true">→</span></NuxtLink>
            <NuxtLink class="btn btn-ghost" :to="lp('ziyaret-kaydi')">{{ t('register') }}</NuxtLink>
          </div>
        </div>
        <CountdownCard class="hero-count" />
      </div>
    </section>

    <div class="ticker" aria-hidden="true">
      <div class="ticker-in">
        <template v-for="n in 2" :key="n">
          <span v-for="th in THEMES" :key="th.slug" :data-t="th.slug" class="tick"><ThemeIcon :slug="th.slug" />{{ tx(th.title) }}</span>
        </template>
      </div>
    </div>

    <section class="wrap section role">
      <div v-reveal class="section-head">
        <div><h2>{{ t('roleTitle') }}</h2><p>{{ t('roleText') }}</p></div>
      </div>
      <div class="role-grid">
        <div class="role-tabs" role="group" :aria-label="t('roleTitle')">
          <button v-for="key in roleKeys" :key="key" type="button" class="role-tab" :aria-pressed="role === key" @click="role = key">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path :d="ROLE_ICONS[key]" /></svg>
            {{ roles[key].label }}
          </button>
        </div>
        <TransitionGroup tag="ul" name="task" class="tasks">
          <li v-for="(task, i) in roles[role].tasks" :key="`${role}-${task.to}`" :class="`task-${i}`">
            <NuxtLink :to="lp(task.to)">
              <span class="task-n" aria-hidden="true">{{ i + 1 }}</span>
              <span class="task-t">{{ tx(task.title) }}</span>
              <span class="task-go arrow-flip" aria-hidden="true">→</span>
            </NuxtLink>
          </li>
        </TransitionGroup>
      </div>
    </section>

    <section class="wrap section days">
      <div v-reveal class="section-head">
        <div><h2>{{ t('daysTitle') }}</h2><p>{{ t('daysText') }}</p></div>
        <NuxtLink class="btn btn-line" :to="lp('tematik-gunler')">{{ t('more') }}</NuxtLink>
      </div>
      <div v-reveal><DayExplorer /></div>
    </section>

    <section class="zones" :aria-label="t('zonesTitle')">
      <NuxtLink :to="lp('mavi-bolge')" class="zone zone-b">
        <span class="zone-art art" aria-hidden="true"><i /><i /><i /></span>
        <p class="zone-access">{{ t('blueAccess') }}</p>
        <h2>{{ t('blueZone') }}</h2>
        <p class="zone-text">{{ t('blueText') }}</p>
        <span aria-hidden="true" class="zone-go arrow-flip">→</span>
      </NuxtLink>
      <NuxtLink :to="lp('yesil-bolge')" class="zone zone-g">
        <span class="zone-art art" aria-hidden="true"><i /><i /><i /></span>
        <p class="zone-access">{{ t('greenAccess') }}</p>
        <h2>{{ t('greenZone') }}</h2>
        <p class="zone-text">{{ t('greenText') }}</p>
        <span aria-hidden="true" class="zone-go arrow-flip">→</span>
      </NuxtLink>
    </section>

    <section class="wrap section">
      <div v-reveal class="section-head">
        <div><h2>{{ t('visionTitle') }}</h2><p>{{ t('visionText') }}</p></div>
        <NuxtLink class="btn btn-line" :to="lp('cop31-vizyonu')">{{ t('more') }}</NuxtLink>
      </div>
      <TargetGrid />
    </section>

    <section class="wrap section themes-sec">
      <div v-reveal class="section-head">
        <div><h2>{{ t('themesTitle') }}</h2><p>{{ t('themesText') }}</p></div>
      </div>
      <div v-reveal><ThemeExplorer /></div>
    </section>

    <section class="wrap section leaders-sec">
      <div v-reveal class="section-head"><div><h2>{{ t('leadersTitle') }}</h2></div></div>
      <ul class="leaders">
        <li v-for="(l, i) in LEADERS" :key="l.slug" v-reveal="i">
          <NuxtLink class="tile card-link leader" :to="lp(`lider/${l.slug}`)">
            <span class="mono" aria-hidden="true">{{ l.name.split(' ').map(w => w[0]).slice(0, 2).join('') }}</span>
            <small>{{ tx(l.area) }}</small>
            <strong>{{ l.name }}</strong>
            <span class="leader-role">{{ tx(l.role) }}</span>
            <span class="arrow arrow-flip" aria-hidden="true">→</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="city">
      <svg class="city-ridge art" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 210C90 170 150 110 240 100s150 70 240 80 150-90 250-110 170 90 270 100 150-60 230-70 130 50 210 80V260H0Z" /></svg>
      <div class="wrap city-in">
        <div v-reveal>
          <h2>{{ t('cityTitle') }}</h2>
          <p>{{ t('cityText') }}</p>
          <div class="actions">
            <NuxtLink class="btn btn-sun" :to="lp('antalya-cop31-alani-etkinlik-alani-haritasi')">{{ t('cityVenue') }}</NuxtLink>
            <NuxtLink class="btn btn-ghost" :to="lp('ulasim')">{{ t('cityTransport') }}</NuxtLink>
          </div>
          <p class="weather"><ExtLink href="https://cop31.mgm.gov.tr">{{ t('cityWeather') }}</ExtLink></p>
        </div>
        <dl class="stats">
          <div><dt>{{ t('statParties') }}</dt><dd v-count>197</dd></div>
          <div><dt>{{ t('statTarget') }}</dt><dd v-count>1,5°C</dd></div>
          <div><dt>{{ t('statSession') }}</dt><dd v-count>31.</dd></div>
          <div><dt>{{ t('statPeople') }}</dt><dd v-count>~100.000</dd></div>
        </dl>
      </div>
    </section>

    <CarettaBand />

    <section class="wrap section explore">
      <div v-reveal class="tile card-link feature">
        <h2>{{ t('app') }}</h2>
        <p>{{ t('appText') }}</p>
        <p class="store">
          <ExtLink :href="iosUrl">App Store</ExtLink>
          <ExtLink :href="androidUrl">Google Play</ExtLink>
        </p>
      </div>
      <div v-reveal="1" class="tile card-link feature">
        <h2>{{ t('atlas') }}</h2>
        <p>{{ t('atlasText') }}</p>
        <p class="store"><ExtLink href="https://cop31impactatlas.org/">Impact Atlas</ExtLink></p>
      </div>
    </section>

    <section class="wrap section news">
      <div v-reveal class="section-head">
        <div><h2>{{ t('newsTitle') }}</h2></div>
        <NuxtLink class="btn btn-line" :to="lp('haberler')">{{ t('newsAll') }}</NuxtLink>
      </div>
      <ul class="grid news-list">
        <li v-for="(n, i) in latest" :key="n.slug" v-reveal="i" class="tile card-link">
          <time v-if="n.date" :datetime="n.date" class="muted">{{ dateLabel(n.date) }}</time>
          <h3><ExtLink :href="newsUrl(n.slug)">{{ tx(n.title) }}</ExtLink></h3>
          <p v-if="n.summary">{{ tx(n.summary) }}</p>
        </li>
      </ul>
    </section>

    <section class="wrap section faq-home">
      <div v-reveal class="section-head">
        <div><h2>{{ t('faqTitle') }}</h2></div>
        <NuxtLink class="btn btn-line" :to="lp('sss')">{{ t('faqAll') }}</NuxtLink>
      </div>
      <details v-for="f in faqs" :key="f.q"><summary>{{ f.q }}</summary><p>{{ f.a }}</p></details>
    </section>
  </div>
</template>

<style scoped>
/* Şeffaf başlık sahnenin üstünde durur. */
.hero { position: relative; overflow: hidden; margin-top: -68px; min-height: min(100svh, 920px); display: flex; align-items: flex-start; color: #fff; background: linear-gradient(180deg, #041d30 0%, #07324d 36%, #0d4f6d 60%, #b9654f 79%, #f4a259 90%); padding-block: calc(68px + clamp(20px, 5vh, 56px)) clamp(190px, 21vw, 270px); }
:root[data-contrast="high"] .hero, :root[data-eco] .hero, :root[data-hide-images] .hero { background: #041d30; padding-bottom: 56px; min-height: 0; }
.hero-in { position: relative; z-index: 2; display: grid; gap: 26px; align-items: start; }
.hero-main { display: flex; flex-direction: column; align-items: flex-start; min-width: 0; }
.chip { display: inline-flex; align-items: center; gap: 8px; padding: 5px 14px; border-radius: 999px; font-size: .84rem; font-weight: 600; background: rgb(255 255 255 / .12); border: 1px solid rgb(255 255 255 / .24); backdrop-filter: blur(8px); margin-bottom: 18px; animation: lift .6s cubic-bezier(.2, .8, .2, 1) both; }
.chip-dot { width: 8px; height: 8px; border-radius: 50%; background: #ffd166; }
.kicker { font-weight: 600; color: #cfe2e6; margin-bottom: 10px; animation: lift .6s .05s cubic-bezier(.2, .8, .2, 1) both; }
.hero h1 { font-size: clamp(2.400rem, 5.400vw, 4.500rem); line-height: 1.04; letter-spacing: -0.025em; max-width: 18ch; }
/* Kelimeler ayrı kutular olduğundan satır yönü içerikten değil belgeden gelmeli. */
[dir="rtl"] .hero h1 { line-height: 1.25; letter-spacing: 0; unicode-bidi: normal; text-align: start; }
.word { display: inline-block; animation: lift .7s cubic-bezier(.2, .8, .2, 1) both; }
.word:nth-child(2) { animation-delay: .08s; }
.word:nth-child(3) { animation-delay: .16s; }
.word:nth-child(4) { animation-delay: .24s; }
.word:nth-child(5) { animation-delay: .32s; }
.word:nth-child(n + 6) { animation-delay: .4s; }
.accent { color: #ffd166; }
@keyframes lift { from { opacity: 0; transform: translateY(26px); } }
.hero-text { max-width: 52ch; margin-top: 18px; font-size: clamp(1.02rem, 1.800vw, 1.2rem); color: #e8f1f2; animation: lift .7s .3s cubic-bezier(.2, .8, .2, 1) both; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.hero-main > .actions { animation: lift .7s .4s cubic-bezier(.2, .8, .2, 1) both; }
.hero-count { animation: lift .7s .5s cubic-bezier(.2, .8, .2, 1) both; }

.ticker { overflow: hidden; padding-block: 8px 2px; direction: ltr; }
.ticker-in { display: flex; width: max-content; gap: 10px; animation: ticker 60s linear infinite; }
.ticker:hover .ticker-in { animation-play-state: paused; }
@keyframes ticker { to { transform: translateX(-50%); } }
.tick { display: inline-flex; align-items: center; gap: 9px; padding: 9px 18px 9px 12px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); font-family: var(--font-display); font-weight: 650; white-space: nowrap; }
.tick svg { width: 21px; height: 21px; color: var(--c); }
:root[data-eco] .ticker, :root[data-still] .ticker { display: none; }

.role { padding-bottom: 0; }
.role-grid { display: grid; gap: 14px; }
.role-tabs { display: flex; gap: 8px; overflow-x: auto; padding: 2px; scrollbar-width: none; }
.role-tabs::-webkit-scrollbar { display: none; }
.role-tab { flex: none; display: flex; align-items: center; gap: 12px; min-height: 58px; padding: 10px 20px 10px 14px; border-radius: 18px; border: 1px solid var(--line); background: var(--surface); font-weight: 640; text-align: start; transition: background-color .2s ease, color .2s ease, transform .2s ease; }
.role-tab svg { flex: none; width: 26px; height: 26px; }
.role-tab:hover { transform: translateY(-2px); }
.role-tab[aria-pressed="true"] { background: var(--deep); color: var(--on-deep); border-color: var(--deep); }
.tasks { position: relative; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 10px; }
.tasks a { display: flex; align-items: center; gap: 14px; min-height: 84px; height: 100%; padding: 14px 18px; border-radius: 18px; background: var(--surface); border: 1px solid var(--line); color: inherit; text-decoration: none; font-weight: 620; transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease; }
.tasks a:hover { border-color: var(--blue); transform: translateY(-3px); box-shadow: 0 16px 30px -22px rgb(6 48 63 / .8); }
.task-n { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--sun-soft); color: var(--sun); font-family: var(--font-display); font-weight: 800; }
.task-t { flex: 1; line-height: 1.3; }
.task-go { color: var(--blue); transition: translate .2s ease; }
.tasks a:hover .task-go { translate: 4px 0; }
[dir="rtl"] .tasks a:hover .task-go { translate: -4px 0; }
.task-enter-active { transition: opacity .3s ease, transform .3s cubic-bezier(.2, .8, .2, 1); }
.task-leave-active { display: none; }
.task-enter-from { opacity: 0; transform: translateY(16px); }
.task-1.task-enter-active { transition-delay: .05s; }
.task-2.task-enter-active { transition-delay: .1s; }
.task-3.task-enter-active { transition-delay: .15s; }

.days { padding-bottom: clamp(44px, 7vw, 88px); }

.zones { display: flex; flex-direction: column; }
.zone { position: relative; overflow: hidden; flex: 1 1 0; display: flex; flex-direction: column; justify-content: flex-end; gap: 10px; min-height: clamp(320px, 34vw, 460px); padding: clamp(24px, 4vw, 56px); color: #fff; text-decoration: none; transition: flex-grow .5s cubic-bezier(.2, .8, .2, 1); }
.zone h2 { position: relative; font-size: clamp(2.2rem, 5.500vw, 4rem); }
.zone-text { position: relative; max-width: 42ch; }
.zone-b { background: linear-gradient(150deg, #0a4f8c, #083460); }
.zone-g { background: linear-gradient(150deg, #0f7a4f, #0a4d32); }
.zone-access { position: absolute; top: clamp(20px, 3vw, 36px); inset-inline-start: clamp(24px, 4vw, 56px); font-size: .82rem; font-weight: 650; padding: 4px 12px; border: 1px solid rgb(255 255 255 / .6); border-radius: 999px; max-width: calc(100% - 48px); }
.zone-go { position: relative; font-size: 1.800rem; transition: translate .25s ease; }
.zone:hover .zone-go { translate: 10px 0; }
[dir="rtl"] .zone:hover .zone-go { translate: -10px 0; }
.zone-art { position: absolute; inset-inline-end: -8%; top: -14%; width: min(70%, 420px); aspect-ratio: 1; transition: transform .7s cubic-bezier(.2, .8, .2, 1); }
.zone:hover .zone-art { transform: scale(1.14) rotate(10deg); }
.zone-art i { position: absolute; inset: 0; border-radius: 50%; border: 1.500px solid rgb(255 255 255 / .28); }
.zone-art i:nth-child(2) { inset: 16%; border-style: dashed; }
.zone-art i:nth-child(3) { inset: 34%; background: rgb(255 255 255 / .1); }
.zone-g .zone-art i { border-radius: 58% 42% 55% 45%; }

.themes-sec { padding-bottom: 0; }

.leaders-sec { padding-bottom: clamp(44px, 7vw, 88px); }
.leaders { list-style: none; display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); }
.leader { height: 100%; }
.mono { display: grid; place-items: center; width: 62px; height: 62px; border-radius: 50%; color: #fff; background: linear-gradient(135deg, #0b6c8a, #084466); font-family: var(--font-display); font-size: 1.3rem; font-weight: 800; margin-bottom: 8px; transition: transform .3s cubic-bezier(.2, .8, .2, 1); }
.leader:hover .mono { transform: scale(1.1) rotate(-5deg); }
.leader small { color: var(--sun); font-weight: 650; font-size: .82rem; }
.leader strong { font-family: var(--font-display); font-size: 1.3rem; line-height: 1.2; }
.leader-role { color: var(--muted); font-size: .92rem; }

.city { position: relative; overflow: hidden; background: linear-gradient(180deg, #052338, #0a3f5a); color: var(--on-deep); padding-block: clamp(56px, 8vw, 104px); }
:root[data-contrast="high"] .city { background: #000; }
.city-ridge { position: absolute; inset: auto 0 0; width: 100%; height: 42%; fill: rgb(255 255 255 / .05); }
.city-in { position: relative; display: grid; gap: 34px; align-items: center; }
.city h2 { font-size: clamp(1.900rem, 4.400vw, 3.200rem); }
.city p { margin-top: 12px; max-width: 52ch; color: #d3e3e5; }
.weather a { color: inherit; font-weight: 600; }
.stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 0; }
.stats div { display: flex; flex-direction: column-reverse; padding: 18px; border-radius: 18px; background: rgb(255 255 255 / .07); border: 1px solid rgb(255 255 255 / .14); min-width: 0; }
.stats dd { margin: 0; font-family: var(--font-display); font-weight: 800; font-size: clamp(1.450rem, 3.200vw, 2.500rem); line-height: 1.05; color: #ffd166; font-variant-numeric: tabular-nums; white-space: nowrap; }
.stats dt { color: #d3e3e5; font-size: .88rem; margin-top: 4px; }

.explore { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); padding-bottom: 0; }
.feature h2 { font-size: 1.5rem; }
.store { display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: auto; padding-top: 8px; font-weight: 600; }
.news-list { list-style: none; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
.news-list h3 a { color: inherit; text-decoration-color: var(--line); }
.news-list time { font-size: .84rem; }
.news { padding-bottom: 0; }
.faq-home details { border-bottom: 1px solid var(--line); interpolate-size: allow-keywords; }
.faq-home summary { display: flex; justify-content: space-between; gap: 16px; padding: 18px 2px; font-family: var(--font-display); font-size: 1.1rem; font-weight: 650; cursor: pointer; list-style: none; }
.faq-home summary::-webkit-details-marker { display: none; }
.faq-home summary::after { content: "+"; flex: none; font-size: 1.5rem; line-height: 1; color: var(--blue); transition: transform .25s ease; }
.faq-home details[open] summary::after { transform: rotate(45deg); }
.faq-home details::details-content { block-size: 0; overflow: hidden; transition: block-size .28s ease, content-visibility .28s allow-discrete; }
.faq-home details[open]::details-content { block-size: auto; }
.faq-home details p { padding: 0 2px 18px; color: var(--muted); max-width: 72ch; }

@media (min-width: 1000px) {
  .hero-in { grid-template-columns: minmax(0, 1fr) auto; }
  .hero-count { margin-top: 56px; }
}
@media (min-width: 860px) {
  .zones { flex-direction: row; }
  .zone:hover { flex-grow: 1.5; }
  .city-in { grid-template-columns: 1.1fr .9fr; }
  .role-grid { grid-template-columns: minmax(250px, 310px) 1fr; }
  .role-tabs { flex-direction: column; overflow: visible; padding: 0; }
  .tasks { align-content: start; grid-template-columns: repeat(2, 1fr); }
}
</style>
