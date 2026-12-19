<script setup lang="ts">
import type { FormFieldProps } from '@nuxt/ui'

defineOptions({ inheritAttrs: false })

withDefaults(defineProps<Pick<FormFieldProps, 'name' | 'label' | 'description' | 'hint' | 'help' | 'error' | 'required'> & {
  items: { label: string, value: string, disabled?: boolean }[]
  legend?: string
  optional?: boolean
  tooltip?: string
}>(), { error: undefined })

const model = defineModel<string>()
</script>

<template>
  <SharedFormField
    :name="name"
    :label="label ?? legend"
    :optional="optional"
    :tooltip="tooltip"
    :description="description"
    :hint="hint"
    :help="help"
    :error="error"
    :required="required"
  >
    <URadioGroup
      v-model="model"
      :items="items"
      :required="required"
      :aria-label="label ?? legend"
      v-bind="$attrs"
      variant="card"
      orientation="horizontal"
      indicator="hidden"
      :ui="{
        fieldset: 'gap-4',
        item: 'items-center rounded-[5px] bg-default p-4 text-muted shadow-md has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary has-data-[state=checked]:text-inverted',
        label: 'flex items-center gap-2 text-sm font-bold text-inherit lg:text-base'
      }"
    >
      <template #label="{ item, modelValue }">
        {{ item.label }}
        <span
          v-if="modelValue === item.value"
          aria-hidden="true"
          class="flex size-4 shrink-0 items-center justify-center rounded-full bg-elevated text-primary"
        >
          <UIcon
            name="i-lucide-check"
            class="size-3.5"
          />
        </span>
        <UIcon
          v-else
          name="i-lucide-circle"
          aria-hidden="true"
          class="size-4 shrink-0"
        />
      </template>
    </URadioGroup>
  </SharedFormField>
</template>
