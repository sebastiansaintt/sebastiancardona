<script setup>
import { computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import maestroVideo from '../assets/maestro.mp4'
import veyraVideo from '../assets/veyra.mp4'

const route = useRoute()
const { t, tm, locale } = useI18n()

const videoRegistry = {
  'maestro': maestroVideo,
  'car-inspection': veyraVideo
}

const project = computed(() => {
  const param = String(route.params.id)
  const projects = tm('projects') || []
  return projects.find(p => String(p.id) === param || p.slug === param) || projects[0]
})

const videoSrc = computed(() => (project.value ? videoRegistry[project.value.slug] : null))
const isPortrait = computed(() => project.value?.videoOrientation === 'portrait')

const toggleLanguage = () => {
  locale.value = locale.value === 'es' ? 'en' : 'es'
  localStorage.setItem('user-lang', locale.value)
}

watch(() => route.params.id, () => window.scrollTo({ top: 0, behavior: 'smooth' }))

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
  const savedLang = localStorage.getItem('user-lang')
  if (savedLang) locale.value = savedLang
})
</script>

<template>
  <div class="min-h-screen bg-slate-900 leading-relaxed text-slate-400 selection:bg-teal-300 selection:text-teal-900">
    <header class="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div class="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-4 sm:px-6">
        <router-link
          to="/#projects"
          class="group inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 transition-colors hover:text-teal-300"
        >
          <span aria-hidden="true" class="transition-transform group-hover:-translate-x-0.5">←</span>
          <span>{{ t('backToPortfolio') }}</span>
        </router-link>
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

    <main class="mx-auto w-full max-w-3xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
      <!-- Description -->
      <section class="space-y-4">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
          {{ project?.title }}
        </h1>
        <p class="text-sm sm:text-base leading-relaxed text-slate-400">
          {{ project?.description }}
        </p>
      </section>

      <!-- Features -->
      <section v-if="project?.bullet_points?.length" class="space-y-4">
        <h2 class="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
          {{ t('projectFeatures') }}
        </h2>
        <ul class="space-y-3 text-sm sm:text-base leading-relaxed text-slate-400">
          <li v-for="(bullet, i) in project.bullet_points" :key="i" class="flex items-start gap-3">
            <span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal-400"></span>
            <span>{{ bullet }}</span>
          </li>
        </ul>
      </section>

      <!-- Demo video -->
      <section v-if="videoSrc" class="space-y-4">
        <h2 class="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
          {{ t('viewDemoVideo') }}
        </h2>
        <div
          class="flex justify-center overflow-hidden rounded-2xl border border-slate-800 bg-slate-950"
          :class="isPortrait ? 'py-5' : ''"
        >
          <video
            :key="videoSrc"
            :src="videoSrc"
            :poster="project?.preview"
            :class="isPortrait ? 'max-h-[75vh] w-auto aspect-[9/16] rounded-xl' : 'aspect-video w-full'"
            class="bg-black object-contain"
            controls
            playsinline
            preload="metadata"
          ></video>
        </div>
      </section>
    </main>
  </div>
</template>
