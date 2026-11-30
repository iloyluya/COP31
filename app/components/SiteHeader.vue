<script setup lang="ts">
import { NAV } from '~/content/nav'

const { t } = useI18n()
const { tx, lp } = useSite()
const route = useRoute()
const a11y = useA11y()
const searchOpen = useState('search-open', () => false)
const drawerOpen = useState('drawer-open', () => false)

const openGroup = ref<string | null>(null)
const drawer = ref<HTMLDialogElement>()
const header = ref<HTMLElement>()

const activeGroup = computed(() => NAV.find(g => g.id === openGroup.value) ?? null)

// Ana sayfada başlık sahnenin üstünde şeffaf durur, kaydırınca dolar.
const scrolled = ref(false)
const isHome = computed(() => route.path.replace(/\/$/, '') === lp().replace(/\/$/, ''))
const over = computed(() => isHome.value && !scrolled.value && !openGroup.value)
function onScroll() {
  scrolled.value = window.scrollY > 24
}

function toggle(id: string) {
  openGroup.value = openGroup.value === id ? null : id
}

function onDocClick(e: MouseEvent) {
  if (openGroup.value && header.value && !header.value.contains(e.target as Node)) openGroup.value = null
}
function onEsc(e: KeyboardEvent) {
  if (e.key === 'Escape') openGroup.value = null
}

watch(drawerOpen, (v) => {
  if (v) drawer.value?.showModal()
  else drawer.value?.close()
})
watch(() => route.fullPath, () => {
  openGroup.value = null
  drawerOpen.value = false
})

onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onEsc)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onEsc)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header ref="header" class="head" :class="{ over }">
    <div class="read art" aria-hidden="true" />
    <div class="wrap bar">
      <NuxtLink :to="lp()" class="brand">
        <img class="brand-logo" src="/logo/cop31-logo-white.svg" width="130" height="52" alt="COP31 Türkiye">
        <span class="brand-text"><small>{{ t('brandLine') }}</small></span>
      </NuxtLink>

      <nav class="desk" :aria-label="t('menu')">
        <button
          v-for="g in NAV"
          :key="g.id"
          type="button"
          class="nav-btn"
          :aria-expanded="openGroup === g.id"
          :aria-controls="`mega-${g.id}`"
          @click="toggle(g.id)"
        >
          {{ tx(g.label) }}<span aria-hidden="true" class="chev">⌄</span>
        </button>
      </nav>

      <div class="tools">
        <button type="button" class="icon-btn" :aria-label="t('search')" @click="searchOpen = true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        </button>
        <button type="button" class="icon-btn" :aria-label="t('a11y')" @click="a11y.open.value = true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="4.5" r="2" /><path d="M4 9c5 1.300 11 1.300 16 0M12 10.500V15m0 0-3.500 6M12 15l3.500 6" /></svg>
        </button>
        <LangMenu />
        <NuxtLink class="btn btn-sun reg" :to="lp('ziyaret-kaydi')">{{ t('register') }}</NuxtLink>
      </div>
    </div>

    <div v-if="activeGroup" :id="`mega-${activeGroup.id}`" class="mega">
      <div class="wrap mega-in">
        <div class="mega-intro">
          <h2>{{ tx(activeGroup.label) }}</h2>
          <p>{{ tx(activeGroup.hint) }}</p>
        </div>
        <ul class="mega-links">
          <li v-for="l in activeGroup.links" :key="l.to"><NuxtLink :to="lp(l.to)">{{ tx(l.label) }}</NuxtLink></li>
        </ul>
      </div>
    </div>
  </header>

  <dialog ref="drawer" class="modal drawer" :aria-label="t('menu')" @close="drawerOpen = false">
    <div class="modal-head">
      <strong>{{ t('menu') }}</strong>
      <button type="button" class="icon-btn" @click="drawerOpen = false">{{ t('close') }}</button>
    </div>
    <div class="drawer-body">
      <NuxtLink class="btn btn-sun drawer-reg" :to="lp('ziyaret-kaydi')">{{ t('register') }}</NuxtLink>
      <details v-for="g in NAV" :key="g.id" class="drawer-group">
        <summary>{{ tx(g.label) }}</summary>
        <ul>
          <li v-for="l in g.links" :key="l.to"><NuxtLink :to="lp(l.to)">{{ tx(l.label) }}</NuxtLink></li>
        </ul>
      </details>
    </div>
  </dialog>
</template>

<style scoped>
.head { position: sticky; top: 0; z-index: 40; background: color-mix(in srgb, var(--deep) 94%, transparent); backdrop-filter: blur(12px); color: var(--on-deep); transition: background-color .3s ease, box-shadow .3s ease; box-shadow: 0 10px 28px -20px rgb(3 20 26 / .9); }
.head.over { background: transparent; backdrop-filter: none; box-shadow: none; }
.read { position: absolute; inset: 0 0 auto; height: 3px; background: linear-gradient(90deg, #ffd166, #f4693f); transform: scaleX(var(--read, 0)); transform-origin: left; }
[dir="rtl"] .read { transform-origin: right; }
.over .read { opacity: 0; }
.bar { display: flex; align-items: center; gap: 14px; min-height: 68px; }
.brand { display: flex; align-items: center; gap: 10px; color: inherit; text-decoration: none; margin-inline-end: auto; }
.brand-logo { height: 44px; width: auto; flex: none; }
.brand-text { display: flex; flex-direction: column; line-height: 1.1; }
.brand-text small { font-size: .7rem; color: var(--on-deep-muted); }
.desk { display: none; gap: 2px; margin-inline-end: auto; }
.nav-btn { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 8px; border: 0; border-radius: 10px; background: transparent; color: inherit; font-weight: 560; }
.nav-btn { transition: background-color .2s ease; }
.nav-btn:hover, .nav-btn[aria-expanded="true"] { background: rgb(255 255 255 / .14); }
.chev { transition: transform .2s ease; }
.mega { animation: drop .22s cubic-bezier(.2, .8, .2, 1); }
@keyframes drop { from { opacity: 0; transform: translateY(-8px); } }
.chev { font-size: .8em; line-height: 1; transform: translateY(-2px); }
.nav-btn[aria-expanded="true"] .chev { transform: rotate(180deg) translateY(-2px); }
.tools { display: flex; align-items: center; gap: 2px; }
.reg { display: none; min-height: 42px; margin-left: 8px; white-space: nowrap; }
.mega { position: absolute; inset-inline: 0; top: 100%; background: var(--surface); color: var(--ink); border-bottom: 1px solid var(--line); box-shadow: 0 18px 40px rgb(3 20 26 / .22); max-height: calc(100vh - 110px); overflow-y: auto; }
.mega-in { display: grid; grid-template-columns: minmax(180px, 280px) 1fr; gap: 32px; padding-block: 28px; }
.mega-intro p { color: var(--muted); margin-top: 8px; font-size: .95rem; }
.mega-links { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 2px 18px; }
.mega-links a { display: block; padding: 9px 10px; border-radius: 8px; color: inherit; text-decoration: none; font-weight: 530; }
.mega-links a:hover { background: var(--blue-soft); color: var(--blue); }
.drawer { margin-block: auto; margin-inline: auto 0; height: 100dvh; max-height: 100dvh; width: min(420px, 100vw); border-radius: 0; border-width: 0; }
.drawer-body { padding: 14px 16px 32px; }
.drawer-reg { width: 100%; margin-bottom: 12px; }
.drawer-group { border-bottom: 1px solid var(--line); }
.drawer-group summary { padding: 14px 4px; font-weight: 650; font-size: 1.05rem; cursor: pointer; }
.drawer-group ul { list-style: none; padding-bottom: 10px; }
.drawer-group a { display: block; padding: 10px 8px; color: inherit; text-decoration: none; }
@media (min-width: 1100px) { .desk { display: flex; flex-wrap: wrap; min-width: 0; } .brand { margin-inline-end: 10px; flex: none; } .brand-text small { white-space: nowrap; } .tools { flex: none; } }
/* Uzun dillerde menü tek satırda kalsın: dar masaüstünde alt satır, geniş ekranda kayıt düğmesi için yer açılır. */
.brand-text { display: none; }
@media (min-width: 600px) and (max-width: 1099px) { .brand-text { display: flex; } }
@media (min-width: 1480px) { .bar { width: min(1480px, 100%); } .reg { display: inline-flex; } }
@media (min-width: 1700px) { .bar { width: min(1660px, 100%); } .brand-text { display: flex; } }
</style>
