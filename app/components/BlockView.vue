<script setup lang="ts">
import type { Block } from '~/content/types'

defineProps<{ block: Block }>()
const { tx, lp, dateLabel } = useSite()
const dateOpts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }
</script>

<template>
  <section class="block">
    <h2 v-if="'h' in block && block.h">{{ tx(block.h) }}</h2>

    <template v-if="block.k === 'p'">
      <p v-for="(line, i) in block.text" :key="i" class="prose">{{ tx(line) }}</p>
    </template>

    <template v-else-if="block.k === 'list'">
      <p v-if="block.intro" class="prose intro">{{ tx(block.intro) }}</p>
      <ul class="bullets"><li v-for="(item, i) in block.items" :key="i">{{ tx(item) }}</li></ul>
    </template>

    <ol v-else-if="block.k === 'steps'" class="steps">
      <li v-for="(item, i) in block.items" :key="i"><span class="step-n" aria-hidden="true">{{ i + 1 }}</span><span>{{ tx(item) }}</span></li>
    </ol>

    <div v-else-if="block.k === 'cards'" class="grid">
      <template v-for="(c, i) in block.items" :key="i">
        <NuxtLink v-if="c.to" :to="lp(c.to)" class="tile card-link">
          <span v-if="c.tag" class="tag tag-blue tag-start">{{ tx(c.tag) }}</span>
          <h3>{{ tx(c.title) }}</h3>
          <p v-if="c.text">{{ tx(c.text) }}</p>
          <span class="arrow arrow-flip" aria-hidden="true">→</span>
        </NuxtLink>
        <div v-else class="tile card-link">
          <span v-if="c.tag" class="tag tag-blue tag-start">{{ tx(c.tag) }}</span>
          <time v-if="c.date" :datetime="c.date" class="card-date">{{ dateLabel(c.date, dateOpts) }}</time>
          <h3>{{ tx(c.title) }}</h3>
          <p v-if="c.text">{{ tx(c.text) }}</p>
          <ExtLink v-if="c.href" :href="c.href">{{ $t('official') }}</ExtLink>
        </div>
      </template>
    </div>

    <dl v-else-if="block.k === 'facts'" class="facts">
      <div v-for="(f, i) in block.items" :key="i"><dt>{{ tx(f.label) }}</dt><dd>{{ tx(f.value) }}</dd></div>
    </dl>

    <ul v-else-if="block.k === 'people'" class="people">
      <li v-for="p in block.items" :key="p.name"><strong>{{ p.name }}</strong><span>{{ tx(p.role) }}</span></li>
    </ul>

    <ul v-else-if="block.k === 'names'" class="names">
      <li v-for="n in block.items" :key="n.name"><strong>{{ n.name }}</strong><span v-if="n.note">{{ tx(n.note) }}</span></li>
    </ul>

    <ul v-else-if="block.k === 'contacts'" class="contacts">
      <li v-for="(c, i) in block.items" :key="i">
        <span class="c-label">{{ tx(c.label) }}</span>
        <span class="c-vals">
          <a v-if="c.email" :href="`mailto:${c.email}`">{{ c.email }}</a>
          <a v-if="c.phone" :href="`tel:${c.phone.replace(/\s/g, '')}`">{{ c.phone }}</a>
          <ExtLink v-if="c.href" :href="c.href">{{ c.hrefLabel ?? c.href }}</ExtLink>
        </span>
      </li>
    </ul>

    <ul v-else-if="block.k === 'links'" class="links">
      <li v-for="l in block.items" :key="l.href">
        <a v-if="l.href.startsWith('mailto:')" :href="l.href">{{ tx(l.label) }}</a>
        <ExtLink v-else :href="l.href">{{ tx(l.label) }}</ExtLink>
        <small v-if="l.note">{{ tx(l.note) }}</small>
      </li>
    </ul>

    <div v-else-if="block.k === 'faq'" class="faq">
      <details v-for="(f, i) in block.items" :key="i">
        <summary>{{ tx(f.q) }}</summary>
        <p>{{ tx(f.a) }}</p>
      </details>
    </div>

    <div v-else-if="block.k === 'note'" class="note" :class="{ 'note-warn': block.tone === 'warn' }">
      <p>{{ tx(block.text) }}</p>
    </div>

    <ol v-else-if="block.k === 'timeline'" class="timeline">
      <li v-for="item in block.items" :key="item.year + tx(item.title)">
        <span class="year">{{ item.year }}</span>
        <div><strong>{{ tx(item.title) }}</strong><p>{{ tx(item.text) }}</p></div>
      </li>
    </ol>

    <DayStrip v-else-if="block.k === 'days'" :zone="block.zone" full />
    <TargetGrid v-else-if="block.k === 'targets'" />
    <ThemeGrid v-else-if="block.k === 'themes'" />
    <VenueMap v-else-if="block.k === 'venue'" />

    <ul v-else-if="block.k === 'rooms'" class="names">
      <li v-for="r in block.items" :key="r.code" translate="no"><small class="room-code">{{ r.code }}</small><strong>{{ r.name }}</strong><span>{{ r.place }}</span></li>
    </ul>

    <ul v-else-if="block.k === 'docs'" class="docs">
      <li v-for="d in block.items" :key="d.name">
        <strong>{{ d.name }}</strong>
        <span class="doc-files"><ExtLink v-for="f in d.files" :key="f.href" :href="f.href">{{ tx(f.label) }} (PDF)</ExtLink></span>
      </li>
    </ul>

    <SessionBrowser v-else-if="block.k === 'sessions'" :zone="block.zone" />
  </section>
</template>

<style scoped>
.block { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
h2 { font-size: clamp(1.3rem, 2.4vw, 1.65rem); }
.prose { max-width: 68ch; }
.bullets { padding-inline-start: 20px; display: grid; gap: 6px; max-width: 72ch; }
.bullets li::marker { color: var(--sun); }
.steps { list-style: none; display: grid; gap: 12px; max-width: 72ch; }
.steps li { display: flex; gap: 14px; align-items: flex-start; }
.step-n { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: var(--deep); color: var(--on-deep); font-weight: 700; font-size: .9rem; }
.tag-start { align-self: flex-start; }
.facts { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 1px; margin: 0; background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
.facts div { background: var(--surface); padding: 14px 16px; }
dt { font-size: .8rem; color: var(--muted); font-weight: 600; }
dd { margin: 3px 0 0; font-weight: 600; }
.people { list-style: none; display: grid; gap: 10px 22px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); }
.people li { padding: 10px 0; border-top: 1px solid var(--line); }
.people span { display: block; font-size: .9rem; color: var(--muted); }
.names { list-style: none; display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr)); }
.names li { padding: 12px 14px; background: var(--surface); border: 1px solid var(--line); border-radius: 10px; }
.names strong { font-weight: 600; }
.names span { display: block; font-size: .84rem; color: var(--muted); }
.room-code { display: block; font-size: .74rem; font-weight: 700; color: var(--blue); letter-spacing: .03em; }
.card-date { font-size: .86rem; color: var(--muted); font-weight: 600; }
.docs { list-style: none; border-top: 1px solid var(--line); }
.docs li { display: grid; gap: 4px; padding: 12px 2px; border-bottom: 1px solid var(--line); }
.docs strong { font-weight: 620; unicode-bidi: plaintext; }
.doc-files { display: flex; flex-wrap: wrap; gap: 2px 18px; font-size: .92rem; }
.contacts { list-style: none; border-top: 1px solid var(--line); }
.contacts li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 18px; padding: 12px 2px; border-bottom: 1px solid var(--line); }
.c-label { font-weight: 560; }
.c-vals { display: flex; flex-wrap: wrap; gap: 2px 16px; min-width: 0; }
.links { list-style: none; display: grid; gap: 4px; }
.links li { padding: 8px 0; }
.links a { font-weight: 580; }
.links small { display: block; color: var(--muted); }
.faq details { border-bottom: 1px solid var(--line); }
.faq summary { padding: 13px 2px; font-weight: 600; cursor: pointer; }
.faq p { padding: 0 2px 14px; color: var(--muted); max-width: 72ch; }
.timeline { list-style: none; border-inline-start: 2px solid var(--line); margin-inline-start: 6px; display: grid; gap: 16px; }
.timeline li { display: grid; grid-template-columns: 56px 1fr; gap: 10px; padding-inline-start: 16px; position: relative; }
.timeline li::before { content: ""; position: absolute; inset-inline-start: -7px; top: 7px; width: 12px; height: 12px; border-radius: 50%; background: var(--sun); }
.year { font-family: var(--font-display); font-weight: 700; }
.timeline p { color: var(--muted); font-size: .94rem; }
</style>
