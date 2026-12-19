<script setup lang="ts">
import type { FormFieldProps } from '@nuxt/ui'

defineOptions({ inheritAttrs: false })

interface CardItem {
  value: string
  label: string
  description?: string
  icon?: string
  image?: string
  link?: { to: string, label?: string }
  disabled?: boolean
}

withDefaults(defineProps<Pick<FormFieldProps, 'name' | 'label' | 'description' | 'hint' | 'help' | 'error' | 'required'> & {
  items: CardItem[]
  legend?: string
}>(), { error: undefined })

const model = defineModel<string>()
const horizontal = ref(false)

// Match arrow-key navigation to the visual direction of the cards.
onMounted(() => {
  const desktop = window.matchMedia('(min-width: 64rem)')
  function syncOrientation() {
    horizontal.value = desktop.matches
  }
  syncOrientation()
  desktop.addEventListener('change', syncOrientation)
  onBeforeUnmount(() => desktop.removeEventListener('change', syncOrientation))
})
</script>

<template>
  <UFormField
    v-slot="{ error: fieldError }"
    :name="name"
    :label="label ?? legend"
    :description="description"
    :hint="hint"
    :help="help"
    :error="error"
    :required="required"
    :ui="{ label: 'text-xl font-bold lg:text-2xl/7', container: 'mt-6 lg:mt-8' }"
  >
    <URadioGroup
      v-model="model"
      :items="items"
      :required="required"
      :aria-label="label ?? legend"
      v-bind="$attrs"
      :orientation="horizontal ? 'horizontal' : 'vertical'"
      variant="card"
      color="secondary"
      indicator="end"
      :ui="{
        fieldset: 'gap-4 lg:flex-row lg:gap-6',
        item: [
          'group/card relative items-stretch rounded-none p-6 lg:flex-1 lg:basis-56 has-focus-visible:outline-primary',
          !fieldError && 'border-inverted/50 hover:not-has-disabled:ring-1 hover:not-has-disabled:ring-inverted/50 has-data-[state=checked]:bg-default has-data-[state=checked]:border-secondary has-data-[state=checked]:ring-1 has-data-[state=checked]:ring-secondary'
        ],
        container: 'absolute end-4 top-4 size-6',
        base: ['size-6', !fieldError && 'ring-2 ring-inverted/50 data-[state=checked]:ring-0'],
        indicator: 'after:hidden',
        wrapper: 'me-0 flex min-w-0 flex-col gap-4 lg:text-center',
        label: 'flex flex-col gap-4 lg:items-center lg:pt-6',
        description: 'flex flex-1 flex-col gap-4 text-base empty:hidden'
      }"
    >
      <template #label="{ item, modelValue }">
        <UIcon
          v-if="!item.disabled || modelValue === item.value"
          name="i-lucide-check"
          aria-hidden="true"
          class="pointer-events-none absolute end-5 top-5 size-4"
          :class="{
            'hidden text-muted group-hover/card:block': modelValue !== item.value,
            'text-inverted': fieldError && modelValue === item.value
          }"
        />
        <img
          v-if="item.image"
          :src="item.image"
          alt=""
          width="56"
          height="56"
          class="size-10 lg:size-14"
        >
        <UIcon
          v-else-if="item.icon"
          :name="item.icon"
          aria-hidden="true"
          class="size-10 lg:size-14"
        />
        <strong
          class="text-base lg:text-xl"
          :class="{ 'pe-8 lg:pe-0': !item.icon && !item.image }"
        >
          {{ item.label }}
        </strong>
      </template>

      <template #description="{ item }">
        <span v-if="item.description">{{ item.description }}</span>
        <ULink
          v-if="item.link"
          :to="item.link.to"
          :aria-label="(item.link.label || 'Learn more') + ' - ' + item.label"
          class="mt-auto self-start text-primary underline lg:self-center"
          @click.stop
        >
          {{ item.link.label || 'Learn more' }}
        </ULink>
      </template>
    </URadioGroup>
  </UFormField>
</template>
