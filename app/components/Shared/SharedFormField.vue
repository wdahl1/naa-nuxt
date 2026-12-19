<script setup lang="ts">
import type { FormFieldProps, FormFieldSlots } from '@nuxt/ui'

const { optional, tooltip, required, error = undefined, ui, ...field } = defineProps<FormFieldProps & {
  optional?: boolean
  tooltip?: string
}>()
const slots = defineSlots<FormFieldSlots>()
</script>

<template>
  <UFormField
    v-bind="field"
    :error="error"
    :ui="{
      wrapper: 'space-y-4',
      labelWrapper: 'justify-start',
      label: 'inline-flex items-center gap-1 text-lg font-bold',
      hint: 'inline-flex items-center gap-1',
      container: field.orientation !== 'horizontal' && 'mt-4',
      error: 'mt-1 font-bold',
      ...ui
    }"
  >
    <template
      v-if="field.label || slots.label"
      #label="props"
    >
      <span
        v-if="required"
        aria-hidden="true"
        class="text-base font-normal"
      >*</span>
      <slot
        name="label"
        v-bind="props"
      >
        {{ props.label }}
      </slot>
      <UBadge
        v-if="optional && !required"
        color="neutral"
        variant="soft"
        size="sm"
        label="Optional"
        :ui="{ base: 'px-2 py-1 text-xs font-normal' }"
      />
    </template>

    <template
      v-if="tooltip || field.hint || slots.hint"
      #hint="props"
    >
      <UTooltip
        v-if="tooltip"
        :text="tooltip"
        :ui="{ content: 'h-auto max-w-xs', text: 'whitespace-normal' }"
      >
        <SharedButton
          type="button"
          color="black"
          variant="ghost"
          size="xs"
          icon="i-lucide-info"
          :aria-label="field.label ? 'More information about ' + field.label : 'More information'"
          :ui="{ base: 'size-6 justify-center p-0 text-muted' }"
        />
      </UTooltip>
      <slot
        name="hint"
        v-bind="props"
      >
        {{ props.hint }}
      </slot>
    </template>

    <template
      v-if="slots.description"
      #description="props"
    >
      <slot
        name="description"
        v-bind="props"
      />
    </template>
    <template
      v-if="slots.help"
      #help="props"
    >
      <slot
        name="help"
        v-bind="props"
      />
    </template>
    <template
      v-if="slots.error"
      #error="props"
    >
      <slot
        name="error"
        v-bind="props"
      />
    </template>
    <template #default="props">
      <slot v-bind="props" />
    </template>
  </UFormField>
</template>
