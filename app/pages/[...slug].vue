<script setup lang="ts">
import { findPage } from '~/content'
import { NAV } from '~/content/nav'
import { OFFICIAL } from '~/content/conference'

const route = useRoute()
const { t } = useI18n()
const { tx, lp } = useSite()

const slug = computed(() => {
  const s = route.params.slug
  return Array.isArray(s) ? s.join('/') : (s ?? '')
})
const page = computed(() => findPage(slug.value))

if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Not Found', fatal: true })

const group = computed(() => NAV.find(g => g.id === page.value?.group))
const groupLink = computed(() => group.value?.links[0])
const officialUrl = computed(() => `${OFFICIAL}${page.value?.official ?? `/tr/${slug.value}`}`)

useHead({ title: () => (page.value ? tx(page.value.title) : '') })
useSeoMeta({ description: () => (page.value ? tx(page.value.lead) : '') })
</script>

<template>
  <article v-if="page">
    <PageHero :title="tx(page.title)" :lead="tx(page.lead)" :crumb="group ? tx(group.label) : undefined" :crumb-to="groupLink ? lp(groupLink.to) : undefined" />
    <div class="wrap layout">
      <div class="content">
        <BlockView v-for="(b, i) in page.blocks" :key="i" :block="b" />
        <p v-if="!page.own" class="official"><ExtLink :href="officialUrl">{{ t('official') }}</ExtLink></p>
      </div>
      <nav v-if="group" class="side" :aria-label="t('inSection')">
        <h2>{{ t('inSection') }}</h2>
        <ul>
          <li v-for="l in group.links" :key="l.to"><NuxtLink :to="lp(l.to)">{{ tx(l.label) }}</NuxtLink></li>
        </ul>
      </nav>
    </div>
  </article>
</template>

<style scoped>
.layout { display: grid; gap: 40px; padding-block: 36px 72px; }
.content { display: flex; flex-direction: column; gap: 34px; min-width: 0; }
.official { font-weight: 620; padding-top: 18px; border-top: 1px solid var(--line); }
.side h2 { font-family: var(--font-body); font-size: .78rem; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); margin-bottom: 8px; font-weight: 650; }
.side ul { list-style: none; }
.side a { display: block; padding: 7px 10px; border-radius: 8px; color: inherit; text-decoration: none; font-size: .94rem; }
.side a:hover { background: var(--blue-soft); }
.side a.router-link-exact-active { background: var(--deep); color: var(--on-deep); font-weight: 600; }
@media (min-width: 980px) {
  .layout { grid-template-columns: minmax(0, 1fr) 270px; align-items: start; }
  .side { position: sticky; top: 92px; max-height: calc(100vh - 110px); overflow-y: auto; }
}
</style>
