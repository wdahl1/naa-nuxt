<script setup lang="ts">
const videoUrl = '/asu-admission.mp4'
const emit = defineEmits<{ viewApplicationDetails: [] }>()
const video = useTemplateRef('video')
const desktop = ref(false)
const playing = ref(false)
const unavailable = ref(false)

onMounted(() => {
  const media = window.matchMedia('(min-width: 64rem)')
  function updateViewport() {
    desktop.value = media.matches
    if (!desktop.value) {
      video.value?.pause()
      playing.value = false
    }
  }
  updateViewport()
  media.addEventListener('change', updateViewport)
  onBeforeUnmount(() => media.removeEventListener('change', updateViewport))
})

async function togglePlayback() {
  const player = video.value
  if (!player) return

  if (!player.paused) {
    player.pause()
    return
  }

  try {
    await player.play()
  } catch {
    // Playback may be denied or interrupted by a viewport change.
    playing.value = false
  }
}
</script>

<template>
  <UPageHero
    class="bg-inverted text-inverted"
    :ui="{
      container: 'min-h-64 lg:min-h-96 lg:flex justify-end pb-6 sm:pb-6 lg:pb-12',
      wrapper: 'text-left',
      footer: 'mt-4 lg:mt-6 flex items-center justify-between'
    }"
  >
    <template #top>
      <div
        class="absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <img
          src="/asu-hero.png"
          alt=""
          fetchpriority="high"
          class="size-full object-cover"
        >
        <video
          v-if="desktop && !unavailable"
          ref="video"
          class="absolute inset-0 size-full object-cover"
          :src="videoUrl"
          poster="/asu-hero.png"
          autoplay
          muted
          loop
          playsinline
          @playing="playing = true"
          @pause="playing = false"
          @error="unavailable = true"
        />
        <div class="absolute inset-0 bg-linear-to-t from-(--ui-bg-inverted) via-(--ui-bg-inverted)/40 to-transparent" />
      </div>
    </template>

    <template #header>
      <h1 class="w-fit lg:bg-inverted">
        Apply to ASU
      </h1>
      <p class="mt-4 hidden w-fit bg-inverted text-xl/7 font-bold text-secondary lg:block">
        Your ASU undergraduate journey starts here
      </p>
    </template>

    <template #footer>
      <SharedButton
        label="View application details"
        color="gold"
        :ui="{ base: 'px-6 lg:px-8 lg:py-4' }"
        @click="emit('viewApplicationDetails')"
      />
      <SharedButton
        v-if="desktop && !unavailable"
        color="gray"
        :ui="{ base: 'bg-default/75 p-4 hover:bg-default' }"
        :icon="playing ? 'i-lucide-pause' : 'i-lucide-play'"
        :aria-label="playing ? 'Pause video' : 'Play video'"
        @click="togglePlayback"
      />
    </template>
  </UPageHero>
</template>
