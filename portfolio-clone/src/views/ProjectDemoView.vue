<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import maestroVideo from '../assets/maestro.mp4'
import veyraVideo from '../assets/veyra.mp4'

const route = useRoute()
const { t, tm, locale } = useI18n()

// Video registry mapping slugs and IDs to media assets
const videoRegistry = {
  'maestro': maestroVideo,
  '1': maestroVideo,
  'car-inspection': veyraVideo,
  'car_checking': veyraVideo,
  'veyra': veyraVideo,
  '2': veyraVideo
}

// Find current project by id or slug
const project = computed(() => {
  const param = route.params.id
  const projects = tm('projects') || []
  return projects.find(p => String(p.id) === String(param) || p.slug === String(param)) || projects[0]
})

// Current video source & orientation
const currentVideoSrc = computed(() => {
  if (!project.value) return null
  return videoRegistry[project.value.slug] || videoRegistry[String(project.value.id)] || null
})

const isPortraitVideo = computed(() => project.value?.videoOrientation === 'portrait')

// Cursor spotlight tracking (matching HomeView)
const mouseX = ref(0)
const mouseY = ref(0)
const onMouseMove = (e) => {
  mouseX.value = e.clientX
  mouseY.value = e.clientY
}

// Video element reference & playback state
const videoRef = ref(null)
const isPlaying = ref(false)
const isMuted = ref(false)
const playbackSpeed = ref(1)
const toastMessage = ref('')
let toastTimeout = null

const showToast = (msg) => {
  toastMessage.value = msg
  if (toastTimeout) clearTimeout(toastTimeout)
  toastTimeout = setTimeout(() => {
    toastMessage.value = ''
  }, 2400)
}

const formatTime = (sec) => {
  const mins = Math.floor(sec / 60)
  const secs = Math.floor(sec % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

// Jump video to chapter seconds
const jumpToTime = (seconds) => {
  if (!videoRef.value) return
  videoRef.value.currentTime = seconds
  videoRef.value.play().then(() => {
    isPlaying.value = true
  }).catch(() => {})
  showToast(`${formatTime(seconds)}`)
}

const togglePlay = () => {
  if (!videoRef.value) return
  if (videoRef.value.paused) {
    videoRef.value.play().then(() => {
      isPlaying.value = true
    }).catch(() => {})
  } else {
    videoRef.value.pause()
    isPlaying.value = false
  }
}

const toggleFullscreen = () => {
  if (!videoRef.value) return
  if (document.fullscreenElement) {
    document.exitFullscreen()
  } else {
    videoRef.value.requestFullscreen?.() || videoRef.value.webkitRequestFullscreen?.()
  }
}

const setSpeed = (spd) => {
  playbackSpeed.value = spd
  if (videoRef.value) {
    videoRef.value.playbackRate = spd
  }
  showToast(`${spd}x`)
}

// Copy URL
const copyShareLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href)
    showToast(t('demoLinkCopied'))
  } catch {
    showToast(window.location.href)
  }
}

// Language Switcher Logic
const toggleLanguage = () => {
  locale.value = locale.value === 'es' ? 'en' : 'es'
  localStorage.setItem('user-lang', locale.value)
  showToast(locale.value === 'es' ? 'Idioma: Español' : 'Language: English')
}

// Reset playback state & scroll when navigating between project detail routes
watch(
  () => route.params.id,
  () => {
    playbackSpeed.value = 1
    isPlaying.value = false
    if (videoRef.value) {
      videoRef.value.playbackRate = 1
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
)

// Keyboard shortcuts for video player
const handleKeydown = (e) => {
  if (['input', 'textarea'].includes(document.activeElement?.tagName?.toLowerCase())) return

  if (e.code === 'Space' && videoRef.value) {
    e.preventDefault()
    togglePlay()
  } else if (e.code === 'KeyF' && videoRef.value) {
    toggleFullscreen()
  } else if (e.code === 'KeyM' && videoRef.value) {
    videoRef.value.muted = !videoRef.value.muted
    isMuted.value = videoRef.value.muted
  }
}

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('keydown', handleKeydown)

  const savedLang = localStorage.getItem('user-lang')
  if (savedLang) {
    locale.value = savedLang
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('keydown', handleKeydown)
  if (toastTimeout) clearTimeout(toastTimeout)
})
</script>

<template>
  <div class="relative min-h-screen flex flex-col bg-slate-900 leading-relaxed text-slate-400 selection:bg-teal-300 selection:text-teal-900">
    <!-- Cursor Spotlight Background Gradient Layer (matches HomeView) -->
    <div
      class="pointer-events-none fixed inset-0 z-30 transition duration-300 motion-reduce:transition-none"
      :style="{
        background: `radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(29, 78, 216, 0.15), transparent 80%)`
      }"
    ></div>

    <!-- Sticky Translucent Top Navigation Bar (floating chrome) -->
    <header class="sticky top-0 z-40 w-full glass-header" role="banner">
      <div class="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <!-- Back to Portfolio Link -->
        <router-link
          to="/"
          class="group inline-flex min-h-[44px] items-center gap-2 pr-2 text-xs sm:text-sm font-medium text-slate-300 transition-colors hover:text-teal-300"
          :title="t('backToPortfolio')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4 shrink-0 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none" aria-hidden="true">
            <path fill-rule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clip-rule="evenodd" />
          </svg>
          <span>{{ t('backToPortfolio') }}</span>
        </router-link>

        <!-- Center Breadcrumb / Project Identifier -->
        <div class="hidden md:flex items-center gap-2 font-mono text-xs text-slate-400">
          <span
            class="size-2 rounded-full"
            :class="project?.hasDemo ? 'bg-teal-400 shadow-[0_0_8px_rgba(94,234,212,0.8)]' : 'bg-slate-500'"
          ></span>
          <span class="truncate max-w-[260px] font-medium text-slate-200">{{ project?.title }}</span>
          <span v-if="project?.hasDemo" class="text-slate-600">/</span>
          <span v-if="project?.hasDemo" class="text-teal-300 font-semibold uppercase tracking-wider text-[10px]">Demo</span>
        </div>

        <!-- Right Controls: Share & Language Switcher -->
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/50 px-2.5 text-slate-300 transition-all hover:border-teal-400/40 hover:text-teal-300 active:scale-[0.98] motion-reduce:transition-none cursor-pointer"
            @click="copyShareLink"
            :title="t('shareDemo')"
            :aria-label="t('shareDemo')"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4" aria-hidden="true">
              <path d="M13 4.5a2.5 2.5 0 11.702 1.737L6.97 9.604a2.518 2.518 0 010 .792l6.733 3.367a2.5 2.5 0 11-.671 1.341l-6.733-3.367a2.5 2.5 0 110-3.475l6.733-3.366A2.52 2.52 0 0113 4.5z" />
            </svg>
          </button>

          <button
            type="button"
            class="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/50 px-3 font-mono text-xs font-semibold text-slate-300 transition-all hover:border-teal-400/40 hover:text-teal-300 active:scale-[0.98] motion-reduce:transition-none cursor-pointer"
            @click="toggleLanguage"
            :title="locale === 'es' ? 'Switch to English' : 'Cambiar a Español'"
            :aria-label="locale === 'es' ? 'Switch to English' : 'Cambiar a Español'"
          >
            {{ locale.toUpperCase() }}
          </button>
        </div>
      </div>
    </header>

    <!-- Main Container -->
    <main class="relative z-10 flex-1 w-full mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <!-- Project Hero Header -->
      <section class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span
              class="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium"
              :class="project?.hasDemo
                ? 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                : 'border-slate-700 bg-slate-800/60 text-slate-300'"
            >
              <span
                class="size-1.5 rounded-full"
                :class="project?.hasDemo ? 'bg-teal-400 animate-pulse' : 'bg-slate-400'"
              ></span>
              {{ project?.hasDemo ? t('demoAvailable') : t('livePreview') }}
            </span>
            <span class="font-mono text-xs text-slate-500 tracking-wider">
              {{ project?.num }}
            </span>
          </div>

          <!-- GitHub Repository Action -->
          <a
            v-if="project?.github_link"
            :href="project.github_link"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-800/60 px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition-all hover:border-teal-400/40 hover:text-teal-300 active:scale-[0.98] motion-reduce:transition-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="size-3.5" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <span>{{ t('openGithub') }}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="space-y-2">
          <span class="block font-mono text-xs font-semibold uppercase tracking-widest text-teal-400/90">
            {{ project?.badge }}
          </span>
          <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
            {{ project?.title }}
          </h1>
          <p v-if="project?.subtitle" class="font-mono text-xs sm:text-sm text-slate-400">
            {{ project.subtitle }}
          </p>
        </div>

        <p class="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-400">
          {{ project?.demoDescription || project?.description }}
        </p>
      </section>

      <!-- VIDEO PLAYER SECTION -->
      <section v-if="currentVideoSrc" class="space-y-5">
        <div class="overflow-hidden rounded-2xl border border-slate-400/10 bg-slate-800/40 shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
          <!-- Player Control Bar -->
          <div class="flex items-center justify-between gap-3 border-b border-slate-400/10 bg-slate-800/60 px-4 py-2.5 select-none">
            <div class="flex items-center gap-2 font-mono text-xs text-slate-300 truncate">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4 shrink-0 text-teal-300" aria-hidden="true">
                <path fill-rule="evenodd" d="M2 10a8 8 0 1116 0 8 8 0 01-16 0zm6.39-2.908a.75.75 0 01.766.027l3.5 2.25a.75.75 0 010 1.262l-3.5 2.25A.75.75 0 018 12.25v-4.5a.75.75 0 01.39-.658z" clip-rule="evenodd" />
              </svg>
              <span class="truncate">{{ project?.slug || 'demo' }}-demo.mp4</span>
            </div>

            <!-- Playback Speed Quick Selector -->
            <div class="flex items-center gap-1 font-mono text-[11px]" role="group" aria-label="Playback speed">
              <button
                v-for="spd in [1, 1.25, 1.5]"
                :key="spd"
                type="button"
                class="min-h-[32px] min-w-[40px] rounded-md px-2 py-1 transition-all active:scale-[0.98] motion-reduce:transition-none cursor-pointer"
                :class="playbackSpeed === spd
                  ? 'border border-teal-400/30 bg-teal-400/15 font-semibold text-teal-300'
                  : 'border border-transparent text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'"
                @click="setSpeed(spd)"
              >
                {{ spd }}x
              </button>
            </div>
          </div>

          <!-- Video Element Wrapper (Portrait 9:16 vs Landscape 16:9) -->
          <div
            v-if="isPortraitVideo"
            class="relative flex w-full items-center justify-center bg-slate-950/90 px-4 py-5 sm:py-6"
          >
            <video
              ref="videoRef"
              :src="currentVideoSrc"
              :poster="project?.preview"
              class="max-h-[70vh] w-auto aspect-[9/16] rounded-xl bg-black object-contain shadow-2xl ring-1 ring-slate-400/15"
              controls
              playsinline
              preload="metadata"
              @play="isPlaying = true"
              @pause="isPlaying = false"
            >
              Your browser does not support HTML5 video streaming.
            </video>
          </div>
          <div
            v-else
            class="relative aspect-video w-full overflow-hidden bg-slate-950 flex items-center justify-center"
          >
            <video
              ref="videoRef"
              :src="currentVideoSrc"
              :poster="project?.preview"
              class="size-full object-contain"
              controls
              playsinline
              preload="metadata"
              @play="isPlaying = true"
              @pause="isPlaying = false"
            >
              Your browser does not support HTML5 video streaming.
            </video>
          </div>

          <!-- Bottom Player Subbar -->
          <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/10 bg-slate-800/30 px-4 py-2.5 font-mono text-xs text-slate-400">
            <div class="flex items-center gap-2.5">
              <span class="flex items-center gap-1.5 text-slate-300">
                <span class="size-1.5 rounded-full bg-teal-400"></span>
                <span>{{ isPortraitVideo ? '1080×1920 · 9:16' : '1080p FHD · 16:9' }}</span>
              </span>
              <span class="text-slate-600">•</span>
              <span>MP4 H.264 / AAC</span>
            </div>
            <div class="hidden sm:flex items-center gap-2 text-[11px] text-slate-400">
              <span>
                <kbd class="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">Space</kbd>
                Play/Pause
              </span>
              <span>
                <kbd class="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">F</kbd>
                Fullscreen
              </span>
              <span>
                <kbd class="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">M</kbd>
                Mute
              </span>
            </div>
          </div>
        </div>

        <!-- Interactive Chapters / Walkthrough Timeline -->
        <div v-if="project?.chapters?.length" class="space-y-3 pt-1">
          <h2 class="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4 text-teal-300" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
            </svg>
            <span>{{ t('interactiveChapters') }}</span>
          </h2>

          <div class="group/list grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <button
              v-for="(chapter, idx) in project.chapters"
              :key="idx"
              type="button"
              class="group flex flex-col text-left p-3.5 rounded-xl border border-slate-400/10 bg-slate-800/40 transition-all hover:bg-slate-800/70 hover:border-teal-400/30 active:scale-[0.98] motion-reduce:transition-none lg:hover:!opacity-100 lg:group-hover/list:opacity-60 cursor-pointer"
              @click="jumpToTime(chapter.seconds)"
            >
              <div class="mb-1.5 flex items-center justify-between gap-2 w-full">
                <span class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-300 group-hover:underline">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-3.5" aria-hidden="true">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                  <span>{{ chapter.time }}</span>
                </span>
                <span class="font-mono text-[10px] text-slate-500">
                  0{{ idx + 1 }}
                </span>
              </div>
              <h3 class="text-sm font-medium text-slate-200 transition-colors group-hover:text-teal-300">
                {{ chapter.title }}
              </h3>
              <p class="mt-1 text-xs leading-relaxed text-slate-400 line-clamp-2">
                {{ chapter.desc }}
              </p>
            </button>
          </div>
        </div>
      </section>

      <!-- FALLBACK FOR PROJECTS WITHOUT A VIDEO -->
      <section v-else class="rounded-2xl border border-slate-400/10 bg-slate-800/40 p-8 text-center space-y-4 shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
        <div class="mx-auto flex size-12 items-center justify-center rounded-xl border border-slate-400/10 bg-slate-800 text-teal-300">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-6" aria-hidden="true">
            <path d="M3.25 4A2.25 2.25 0 001 6.25v7.5A2.25 2.25 0 003.25 16h7.5A2.25 2.25 0 0013 13.75v-7.5A2.25 2.25 0 0010.75 4h-7.5zM19 4.75a.75.75 0 00-1.28-.53l-3 3a.75.75 0 00-.22.53v4.5c0 .199.079.39.22.53l3 3a.75.75 0 001.28-.53V4.75z" />
          </svg>
        </div>
        <div class="space-y-1.5">
          <h2 class="text-lg font-bold text-slate-100">{{ t('demoComingSoonTitle') }}</h2>
          <p class="mx-auto max-w-lg text-xs sm:text-sm leading-relaxed text-slate-400">
            {{ t('demoComingSoonDesc') }}
          </p>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <router-link
            to="/projects/maestro"
            class="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-400 px-4 py-2.5 text-xs font-semibold text-slate-900 transition-all hover:bg-teal-300 active:scale-[0.98] motion-reduce:transition-none"
          >
            <span>{{ locale === 'es' ? 'Ver Demo de Maestro' : 'Watch Maestro Demo' }}</span>
            <span aria-hidden="true">→</span>
          </router-link>
          <router-link
            to="/projects/car-inspection"
            class="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-teal-400/40 hover:text-teal-300 active:scale-[0.98] motion-reduce:transition-none"
          >
            <span>{{ locale === 'es' ? 'Ver Demo de VEYRA' : 'Watch VEYRA Demo' }}</span>
            <span aria-hidden="true">→</span>
          </router-link>
        </div>
      </section>

      <!-- Technical Deep-Dive Cards (Architecture & Technologies) -->
      <section class="grid gap-6 md:grid-cols-2">
        <!-- Architecture Principles / Bullet Points -->
        <div class="flex flex-col rounded-2xl border border-slate-400/10 bg-slate-800/40 p-6 shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
          <h2 class="mb-4 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4 text-teal-300" aria-hidden="true">
              <path fill-rule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z" clip-rule="evenodd" />
            </svg>
            <span>{{ t('systemCapabilities') }}</span>
          </h2>

          <ul class="flex-1 space-y-3 text-sm leading-relaxed text-slate-400">
            <li
              v-for="(bullet, bIdx) in project?.bullet_points"
              :key="bIdx"
              class="flex items-start gap-3"
            >
              <span class="mt-2 size-1.5 shrink-0 rounded-full bg-teal-400"></span>
              <span>{{ bullet }}</span>
            </li>
          </ul>
        </div>

        <!-- Tech Stack Tags & Actions -->
        <div class="flex flex-col justify-between rounded-2xl border border-slate-400/10 bg-slate-800/40 p-6 shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]">
          <div>
            <h2 class="mb-4 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4 text-teal-300" aria-hidden="true">
                <path fill-rule="evenodd" d="M6.28 5.22a.75.75 0 010 1.06L2.56 10l3.72 3.72a.75.75 0 01-1.06 1.06L.97 10.53a.75.75 0 010-1.06l4.25-4.25a.75.75 0 011.06 0zm7.44 0a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L17.44 10l-3.72-3.72a.75.75 0 010-1.06zM11.377 2.011a.75.75 0 01.612.867l-2.5 14.5a.75.75 0 01-1.478-.255l2.5-14.5a.75.75 0 01.866-.612z" clip-rule="evenodd" />
              </svg>
              <span>{{ t('techStackHeading') }}</span>
            </h2>

            <ul class="flex flex-wrap gap-2" aria-label="Technologies used">
              <li
                v-for="(tech, tIdx) in project?.technologies"
                :key="tIdx"
                class="flex items-center rounded-full bg-teal-400/10 px-3 py-1 font-mono text-xs font-medium leading-5 text-teal-300"
              >
                {{ tech }}
              </li>
            </ul>
          </div>

          <!-- Bottom Action Row -->
          <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/10 pt-4">
            <a
              v-if="project?.github_link"
              :href="project.github_link"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:text-teal-300"
            >
              <span>{{ t('openGithub') }}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <router-link
              to="/"
              class="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-teal-300 transition-colors hover:text-teal-200 hover:underline"
            >
              <span aria-hidden="true">←</span>
              <span>{{ t('backToPortfolio') }}</span>
            </router-link>
          </div>
        </div>
      </section>

      <!-- Other Projects Switcher -->
      <section class="space-y-3 pt-2">
        <h2 class="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
          {{ t('exploreOtherProjects') }}
        </h2>

        <div class="group/list grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <router-link
            v-for="p in tm('projects')"
            :key="p.id"
            :to="`/projects/${p.slug || p.id}`"
            class="group flex flex-col justify-between p-4 rounded-xl border transition-all motion-reduce:transition-none lg:hover:!opacity-100 lg:group-hover/list:opacity-60"
            :class="p.id === project?.id
              ? 'border-teal-400/40 bg-slate-800/70 shadow-[inset_0_1px_0_0_rgba(94,234,212,0.15)]'
              : 'border-slate-400/10 bg-slate-800/40 hover:bg-slate-800/70 hover:border-teal-400/30'"
          >
            <div>
              <div class="mb-1.5 flex items-center justify-between gap-1 font-mono text-[10px] text-slate-500">
                <span>{{ p.num }}</span>
                <span v-if="p.hasDemo" class="flex items-center gap-1 font-semibold text-teal-300">
                  <span class="size-1.5 rounded-full bg-teal-400"></span>
                  Demo
                </span>
              </div>
              <h3 class="text-xs font-semibold text-slate-200 transition-colors group-hover:text-teal-300 line-clamp-2">
                {{ p.title }}
              </h3>
            </div>
            <div class="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400 group-hover:text-slate-200">
              <span class="truncate">{{ p.badge }}</span>
              <span class="shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true">→</span>
            </div>
          </router-link>
        </div>
      </section>
    </main>

    <!-- Global Toast Feedback (matches HomeView) -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform translate-y-4 opacity-0 scale-95"
      enter-to-class="transform translate-y-0 opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-y-0 opacity-100 scale-100"
      leave-to-class="transform translate-y-4 opacity-0 scale-95"
    >
      <div
        v-if="toastMessage"
        class="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/95 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-100 shadow-xl backdrop-blur-md"
        role="status"
      >
        <span class="size-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(94,234,212,0.8)]"></span>
        <span>{{ toastMessage }}</span>
      </div>
    </Transition>
  </div>
</template>
