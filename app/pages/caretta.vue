<script setup lang="ts">
import { CARETTA_AGENDA, CARETTA_CLOSING, CARETTA_DEPTHS, CARETTA_TOPICS, type CarettaTopic } from '~/content/ui-content'
import { THEMES } from '~/content/conference'

const { t } = useI18n()
const { lp, tx } = useSite()

useHead({ title: () => t('carettaTitle') })

const topics = CARETTA_TOPICS
type Topic = CarettaTopic

const messages = ref<{ from: 'me' | 'bot', text: string, to?: string }[]>([])
const question = ref('')
const log = ref<HTMLElement>()

function reply(text: string, topic?: Topic) {
  messages.value.push({ from: 'me', text })
  messages.value.push(topic ? { from: 'bot', text: tx(topic.answer), to: topic.to } : { from: 'bot', text: t('carettaUnknown'), to: 'sss' })
  nextTick(() => {
    if (log.value) log.value.scrollTop = log.value.scrollHeight
  })
}

function ask() {
  const text = question.value.trim().slice(0, 120)
  if (!text) return
  const lower = text.toLocaleLowerCase('tr')
  reply(text, topics.find(topic => topic.keys.some(k => lower.includes(k))))
  question.value = ''
}
</script>

<template>
  <article>
    <PageHero :title="t('carettaTitle')" :lead="t('carettaLead')" :crumb="tx({ tr: 'Vizyon', en: 'Vision' })" :crumb-to="lp('cop31-vizyonu')">
      <CarettaMark class="mark art" />
    </PageHero>

    <ol class="dive">
      <li v-for="d in CARETTA_DEPTHS" :key="tx(d.m)" class="depth">
        <div class="wrap depth-in">
          <span class="m">{{ tx(d.m) }}</span>
          <div><h2>{{ tx(d.title) }}</h2><p>{{ tx(d.text) }}</p></div>
        </div>
      </li>
    </ol>

    <section class="wrap agenda">
      <h2>{{ tx(CARETTA_AGENDA) }}</h2>
      <ul>
        <li v-for="th in THEMES" :key="th.slug"><NuxtLink :to="lp(`cop31-aksiyon-ajandasi/${th.slug}`)">{{ tx(th.title) }}</NuxtLink></li>
      </ul>
      <p class="closing">{{ tx(CARETTA_CLOSING) }}</p>
    </section>

    <section class="wrap chat-wrap">
      <h2>{{ t('carettaAsk') }}</h2>
      <p class="muted">{{ t('carettaHint') }}</p>
      <div class="topics">
        <button v-for="topic in topics" :key="topic.to" type="button" @click="reply(tx(topic.label), topic)">{{ tx(topic.label) }}</button>
      </div>
      <div ref="log" class="log" role="log" aria-live="polite" tabindex="0">
        <p class="bubble bot">{{ t('carettaHello') }}</p>
        <div v-for="(m, i) in messages" :key="i" class="bubble" :class="m.from">
          {{ m.text }}
          <NuxtLink v-if="m.to" class="bubble-link" :to="lp(m.to)">{{ t('more') }} →</NuxtLink>
        </div>
      </div>
      <form class="ask" @submit.prevent="ask">
        <label for="caretta-q">{{ t('carettaInput') }}</label>
        <div class="ask-row">
          <input id="caretta-q" v-model="question" type="text" maxlength="120" autocomplete="off">
          <button class="btn btn-sun" type="submit">{{ t('carettaSend') }}</button>
        </div>
      </form>
    </section>
  </article>
</template>

<style scoped>
.mark { width: clamp(120px, 20vw, 190px); margin-top: 18px; }
.dive { list-style: none; }
.depth { color: #f1f7f5; padding-block: clamp(36px, 7vw, 76px); }
.depth:nth-child(1) { background: #1b6fb0; }
.depth:nth-child(2) { background: #13578f; }
.depth:nth-child(3) { background: #0c3f69; }
.depth:nth-child(4) { background: #06263f; }
.depth-in { display: grid; gap: 10px; }
.m { font-family: var(--font-display); font-weight: 800; font-size: clamp(2.2rem, 7vw, 4.4rem); line-height: 1; }
.depth p { max-width: 58ch; margin-top: 8px; }
.agenda { padding-block: 48px 0; display: flex; flex-direction: column; gap: 14px; }
.agenda ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; }
.agenda a { display: inline-flex; align-items: center; min-height: 44px; padding: 6px 16px; border-radius: 999px; border: 1.5px solid var(--line); background: var(--surface); color: inherit; font-weight: 600; text-decoration: none; }
.agenda a:hover { background: var(--blue-soft); }
.closing { font-family: var(--font-display); font-size: clamp(1.15rem, 2.4vw, 1.5rem); font-weight: 700; max-width: 40ch; }
.chat-wrap { display: flex; flex-direction: column; gap: 14px; padding-block: 48px 72px; max-width: 820px; }
.topics { display: flex; flex-wrap: wrap; gap: 8px; }
.topics button { min-height: 44px; padding: 6px 16px; border-radius: 999px; border: 1.5px solid var(--line); background: var(--surface); font-weight: 600; }
.log { display: flex; flex-direction: column; gap: 10px; min-height: 180px; max-height: 420px; overflow-y: auto; padding: 16px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.bubble { max-width: 85%; padding: 10px 14px; border-radius: 14px; }
.bot { align-self: flex-start; background: var(--green-soft); }
.me { align-self: flex-end; background: var(--blue-soft); }
.bubble-link { display: block; margin-top: 6px; font-weight: 620; }
.ask label { display: block; font-weight: 600; margin-bottom: 4px; }
.ask-row { display: flex; gap: 8px; }
.ask-row input { flex: 1; min-width: 0; min-height: 48px; padding: 8px 12px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--surface); }
@media (min-width: 700px) { .depth-in { grid-template-columns: 240px 1fr; align-items: start; } }
</style>
