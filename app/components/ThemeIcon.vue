<script setup lang="ts">
defineProps<{ slug: string }>()

const PATHS: Record<string, string> = {
  'sifir-atik': 'M12 3l3 5h-2.2M12 3 9 8m-5 5-1 2 3 5h5m-7-7 2.500-4.300M21 15l-3 5h-5l2-3m6-2-2.500-4.300-3.700 2',
  'okyanuslar-ve-denizler': 'M2 8c2.500 0 2.500 2 5 2s2.500-2 5-2 2.500 2 5 2 2.500-2 5-2M2 13c2.500 0 2.500 2 5 2s2.500-2 5-2 2.500 2 5 2 2.500-2 5-2M2 18c2.500 0 2.500 2 5 2s2.500-2 5-2 2.500 2 5 2 2.500-2 5-2',
  'gida-guvenligi': 'M12 22V8m0 5c-3 0-5-2-5-5 3 0 5 2 5 5Zm0 0c3 0 5-2 5-5-3 0-5 2-5 5Zm0 5c-3 0-5-2-5-5 3 0 5 2 5 5Zm0 0c3 0 5-2 5-5-3 0-5 2-5 5ZM12 8c-1.500-1.500-1.500-3.500 0-6 1.500 2.500 1.500 4.500 0 6Z',
  'iklim-direncli-sehirler': 'M3 21h18M5 21V10l5-3v14m0-8h9v8M13 13V4l6 3v6M7.500 12v.01M7.500 16v.01M15.500 17v.01M15.500 9v.01',
  'iklim-uygulama-koprusu': 'M2 18h20M4 18v-5m16 5v-5M2 13c5 0 7-5 10-5s5 5 10 5M8 18v-7m8 7v-7m-4 7V8',
  'genclik-ve-egitim': 'M2 9l10-5 10 5-10 5zM6 11.500V17c2 2 10 2 12 0v-5.500M22 9v6',
  'yesil-sanayilesme': 'M3 21V11l6 4v-4l6 4V5h6v16zM7 18h.01M12 18h.01M17 18h.01M16 2c1 0 2 .500 3 .500',
  'temiz-enerji-donusumu': 'M13 2 4 14h7l-1 8 10-13h-7z',
  'rio-sinerjisi': 'M12 21c0-6 0-9 4-13 2-2 4-3 6-3 0 5-1 9-5 11-2 1-3 1-5 1m0 4c0-4-1-7-4-9-2-1-4-2-6-2 0 4 1 7 4 8 2 1 4 1 6 1',
  'saglik-sistemleri': 'M12 21C5 16 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 8-10 13ZM5 12h4l2-3 2 5 2-2h4',
}
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path :d="PATHS[slug]" />
  </svg>
</template>
