<script lang="ts" setup>
const colors = ['asu', 'monochrome']

const appConfig = useAppConfig()
</script>

<template>
  <div
    aria-label="Primary color"
    class="flex items-center"
    role="group"
  >
    <button
      v-for="color in colors"
      :key="color"
      :aria-label="`Use ${color} as primary color`"
      :aria-pressed="appConfig.ui.colors.primary === color"
      :style="{ '--swatch': `var(--color-${color}-500)`, '--swatch-dark': `var(--color-${color}-400)` }"
      class="flex items-center justify-center size-9 lg:size-7 rounded-full cursor-pointer focus-visible:outline-3 outline-primary/25"
      type="button"
      @click="appConfig.ui.colors.primary = color"
    >
      <span
        :class="appConfig.ui.colors.primary === color && 'outline-2 outline-(--swatch) dark:outline-(--swatch-dark)'"
        aria-hidden="true"
        class="rounded-full size-[18px] lg:size-3.5 bg-(--swatch) dark:bg-(--swatch-dark) outline-offset-2"
      />
    </button>
  </div>
</template>
