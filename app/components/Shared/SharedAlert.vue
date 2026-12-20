<script setup lang="ts">
import type { AlertProps, AlertSlots } from '@nuxt/ui'

const icons = {
  success: 'i-lucide-circle-check',
  error: 'i-lucide-triangle-alert',
  info: 'i-lucide-info',
  warning: 'i-lucide-bell'
} as const

interface Props extends Pick<AlertProps, 'title' | 'description' | 'close'> {
  color?: keyof typeof icons
  size?: 'sm' | 'md'
}

const { color = 'info', size = 'md', close = true } = defineProps<Props>()
const open = defineModel<boolean>('open', { default: true })
const slots = defineSlots<Pick<AlertSlots, 'title' | 'description'>>()
</script>

<template>
  <UAlert
    v-if="open"
    :role="color === 'error' || color === 'warning' ? 'alert' : 'status'"
    :color="color"
    variant="subtle"
    :icon="icons[color]"
    :title="title"
    :description="description"
    :close="close"
    :ui="{
      root: 'items-center gap-4 ring-current sm:gap-6',
      icon: 'size-6 text-default',
      wrapper: 'text-default wrap-anywhere',
      title: size === 'sm' ? 'text-sm font-normal' : 'text-base font-bold',
      description: ['opacity-100', size === 'md' && 'text-base', size === 'md' && !title && !slots.title && 'font-bold'],
      close: 'size-8 justify-center rounded-full bg-default text-muted ring-1 ring-current hover:bg-muted'
    }"
    @update:open="open = $event"
  >
    <template
      v-for="(_, name) in slots"
      #[name]
    >
      <slot :name="name" />
    </template>
  </UAlert>
</template>
