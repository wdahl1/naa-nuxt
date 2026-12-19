<script setup lang="ts">
import type { ButtonProps, ButtonSlots } from '@nuxt/ui'

const colors = {
  maroon: 'primary',
  gold: 'secondary',
  black: 'neutral',
  gray: 'neutral',
  white: 'neutral'
} as const

// Let Vue pass untouched props through so omitted booleans keep Nuxt UI's defaults.
interface Props extends /* @vue-ignore */ Omit<ButtonProps, 'color'>, Pick<ButtonProps, 'label' | 'square' | 'size' | 'variant' | 'ui'> {
  color?: keyof typeof colors
}

const { color = 'maroon', ui, ...button } = defineProps<Props>()
const slots = defineSlots<ButtonSlots>()

const buttonUi = computed(() => ({
  ...ui,
  base: typeof ui?.base === 'function'
    ? ui.base
    : [
        'rounded-full font-bold disabled:opacity-50 aria-disabled:opacity-50',
        !button.square && (button.label || slots.default) && 'px-4',
        color === 'gold' && 'text-default',
        color === 'white' && 'bg-default text-muted hover:bg-muted active:bg-elevated disabled:bg-default aria-disabled:bg-default',
        ui?.base
      ]
}))
</script>

<template>
  <UButton
    v-bind="button"
    :size="button.size ?? 'xl'"
    :color="colors[color]"
    :variant="button.variant ?? (color === 'gray' ? 'soft' : 'solid')"
    :ui="buttonUi"
  >
    <template
      v-for="(_, name) in slots"
      #[name]="slotProps"
    >
      <slot
        :name="name"
        v-bind="slotProps"
      />
    </template>
  </UButton>
</template>
