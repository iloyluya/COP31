<script setup lang="ts">
import { THEMES } from '~/content/conference'

const { tx, lp } = useSite()
</script>

<template>
  <ul class="themes">
    <li v-for="(th, i) in THEMES" :key="th.slug" v-reveal="i % 3" :data-t="th.slug">
      <NuxtLink class="tile card-link" :to="lp(`cop31-aksiyon-ajandasi/${th.slug}`)">
        <span class="ico"><ThemeIcon :slug="th.slug" /></span>
        <strong>{{ tx(th.title) }}</strong>
        <small>{{ tx(th.text) }}</small>
        <span class="go arrow-flip" aria-hidden="true">→</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.themes { list-style: none; display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); }
.themes a { height: 100%; }
a:hover { border-color: var(--c) !important; }
.ico { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 15px; background: var(--c); color: #fff; transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.ico svg { width: 27px; height: 27px; }
a:hover .ico { transform: rotate(-6deg) scale(1.08); }
strong { font-family: var(--font-display); font-size: 1.14rem; line-height: 1.25; margin-top: 6px; }
small { color: var(--muted); font-size: .9rem; }
.go { margin-top: auto; padding-top: 6px; color: var(--c); font-size: 1.2rem; font-weight: 700; transition: translate .2s ease; }
a:hover .go { translate: 5px 0; }
[dir="rtl"] a:hover .go { translate: -5px 0; }
:root:not([data-theme="light"]) .go { color: inherit; }
</style>
