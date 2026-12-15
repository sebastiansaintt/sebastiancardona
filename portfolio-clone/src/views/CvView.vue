<script setup>
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const cvSrc = computed(() =>
  locale.value === 'es' ? '/CV_Sebastian_Cardona_Colombia.pdf' : '/CV_Sebastian_Cardona_EN.pdf'
)

const toggleLanguage = () => {
  locale.value = locale.value === 'es' ? 'en' : 'es'
  localStorage.setItem('user-lang', locale.value)
}

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
  const savedLang = localStorage.getItem('user-lang')
  if (savedLang) locale.value = savedLang
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-slate-900 text-slate-400">
    <header class="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div class="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <router-link
          to="/"
          class="group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 transition-colors hover:text-teal-300"
        >
          <span aria-hidden="true" class="transition-transform group-hover:-translate-x-0.5">←</span>
          <span>{{ t('backToPortfolio') }}</span>
        </router-link>
        <h1 class="font-mono text-xs font-semibold uppercase tracking-widest text-slate-200">
          {{ t('cvTitle') }}
        </h1>
        <button
          type="button"
          class="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/50 px-3 font-mono text-xs font-semibold text-slate-300 transition-colors hover:border-teal-400/40 hover:text-teal-300"
          @click="toggleLanguage"
          :title="locale === 'es' ? 'Switch to English' : 'Cambiar a Español'"
        >
          {{ locale.toUpperCase() }}
        </button>
      </div>
    </header>

    <main class="mx-auto flex w-full max-w-5xl flex-1 flex-col px-2 py-4 sm:px-6 sm:py-6">
      <iframe
        :key="cvSrc"
        :src="`${cvSrc}#view=FitH&toolbar=0&navpanes=0`"
        :title="t('cvTitle')"
        class="w-full flex-1 min-h-[80vh] rounded-xl border border-slate-800 bg-white"
      ></iframe>
    </main>
  </div>
</template>
