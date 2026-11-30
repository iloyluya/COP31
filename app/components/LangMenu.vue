<script setup lang="ts">
const { t, locale, locales } = useI18n()
const switchPath = useSwitchLocalePath()
const route = useRoute()
const menu = ref<HTMLDetailsElement>()

const close = () => {
  if (menu.value) menu.value.open = false
}
function onDocClick(e: MouseEvent) {
  if (menu.value?.open && !menu.value.contains(e.target as Node)) close()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

watch(() => route.fullPath, close)
onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <details ref="menu" class="lang">
    <summary class="icon-btn">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
      <span class="sr">{{ t('language') }}: </span><span>{{ locale.toUpperCase() }}</span>
    </summary>
    <ul>
      <li v-for="l in locales" :key="l.code">
        <NuxtLink :to="switchPath(l.code)" :lang="l.code" :hreflang="l.code" :aria-current="l.code === locale ? 'true' : undefined">{{ l.name }}</NuxtLink>
      </li>
    </ul>
  </details>
</template>

<style scoped>
.lang { position: relative; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
summary { list-style: none; cursor: pointer; font-weight: 650; font-size: .88rem; }
summary::-webkit-details-marker { display: none; }
ul { position: absolute; inset-inline-end: 0; top: calc(100% + 6px); z-index: 50; list-style: none; min-width: 170px; padding: 6px; background: var(--surface); color: var(--ink); border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 14px 34px rgb(3 20 26 / .25); }
a { display: block; padding: 10px 12px; min-height: 44px; border-radius: 8px; color: inherit; text-decoration: none; }
a:hover { background: var(--blue-soft); }
a[aria-current] { background: var(--deep); color: var(--on-deep); font-weight: 620; }
</style>
