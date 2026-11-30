<script setup lang="ts">
const { t, locale } = useI18n()
const head = useLocaleHead()
const { load, open } = useA11y()

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang ?? locale.value, dir: head.value.htmlAttrs?.dir ?? 'ltr' },
  link: head.value.link,
  titleTemplate: (title?: string) => `${title ? `${title} · ` : ''}COP31 Antalya`,
}))

function onKey(e: KeyboardEvent) {
  if (e.ctrlKey && e.key.toLowerCase() === 'u') {
    e.preventDefault()
    open.value = !open.value
  }
}

onMounted(() => {
  load()
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <a class="skip" href="#main">{{ t('skip') }}</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <NuxtPage />
  </main>
  <SiteFooter />
  <MobileTabs />
  <SearchDialog />
  <A11yPanel />
</template>
