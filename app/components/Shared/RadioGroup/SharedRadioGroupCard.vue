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
    :name="name"
    :label="label ?? legend"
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
      :orientation="horizontal ? 'horizontal' : 'vertical'"
      variant="card"
      indicator="end"
      :ui="{
        fieldset: 'gap-4 lg:flex-row lg:flex-wrap lg:gap-6',
        item: 'relative items-stretch p-6 lg:flex-1 lg:basis-56',
        container: 'absolute end-6 top-6',
        wrapper: 'me-0 flex min-w-0 flex-col gap-4 lg:text-center',
        label: 'flex flex-col gap-4 lg:items-center lg:pt-6',
        description: 'flex flex-1 flex-col gap-4 empty:hidden'
      }"
    >
      <template #label="{ item }">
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
          class="size-10 lg:size-16"
        />
        <strong
          class="text-base lg:text-2xl/7"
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
