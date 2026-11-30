<script setup lang="ts">
const { t } = useI18n()
const { lp } = useSite()
const drawerOpen = useState('drawer-open', () => false)
</script>

<template>
  <nav class="tabs" :aria-label="t('menu')">
    <NuxtLink :to="lp()" class="tab">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z" /></svg>{{ t('tabHome') }}
    </NuxtLink>
    <NuxtLink :to="lp('program-takvimi')" class="tab">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>{{ t('tabProgram') }}
    </NuxtLink>
    <NuxtLink :to="lp('antalya-cop31-alani-etkinlik-alani-haritasi')" class="tab">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></svg>{{ t('tabMap') }}
    </NuxtLink>
    <NuxtLink :to="lp('ziyaretci-rehberi')" class="tab">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M9 9h6M9 13h6" /></svg>{{ t('tabGuide') }}
    </NuxtLink>
    <button type="button" class="tab" @click="drawerOpen = true">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>{{ t('menu') }}
    </button>
  </nav>
</template>

<style scoped>
.tabs { position: fixed; inset: auto 0 0; z-index: 30; display: grid; grid-template-columns: repeat(5, 1fr); background: var(--surface); border-top: 1px solid var(--line); padding-bottom: env(safe-area-inset-bottom); }
.tab { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-height: 64px; padding: 4px 2px; border: 0; background: transparent; color: var(--muted); font-size: .68rem; font-weight: 580; text-decoration: none; text-align: center; line-height: 1.1; }
.tab svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
.tab.router-link-exact-active { color: var(--blue); }
@media (min-width: 1100px) { .tabs { display: none; } }
</style>
