<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const route = useRoute()
const prefix = computed(() => route.path.split('/')[1] ?? '')
const en = computed(() => prefix.value !== 'tr')
const isNotFound = computed(() => props.error.statusCode === 404)

useHead({ title: () => (isNotFound.value ? (en.value ? 'Page not found' : 'Sayfa bulunamadı') : (en.value ? 'Error' : 'Hata')) })

const home = () => clearError({ redirect: ['tr', 'en', 'ar', 'zh', 'fr', 'es', 'ru'].includes(prefix.value) ? `/${prefix.value}` : '/tr' })
</script>

<template>
  <main class="err wrap">
    <p class="eyebrow">{{ error.statusCode }}</p>
    <h1>{{ isNotFound ? (en ? 'Page not found' : 'Sayfa bulunamadı') : (en ? 'Something went wrong' : 'Bir sorun oluştu') }}</h1>
    <p class="muted">{{ isNotFound ? (en ? 'The page may have moved.' : 'Aradığınız sayfa taşınmış olabilir.') : (en ? 'Please try again shortly.' : 'Lütfen biraz sonra yeniden deneyin.') }}</p>
    <button class="btn btn-sun" type="button" @click="home">{{ en ? 'Back to home' : 'Ana sayfaya dön' }}</button>
  </main>
</template>

<style scoped>
.err { min-height: 70vh; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 16px; }
</style>
