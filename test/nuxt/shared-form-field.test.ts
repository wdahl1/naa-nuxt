import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import { h } from 'vue'
import { UApp } from '#components'
import SharedFormField from '~/components/Shared/SharedFormField.vue'

it('places the description before the control and validation feedback directly after it', async () => {
  const field = await mountSuspended(SharedFormField, {
    props: { label: 'Heading', description: 'Body text', help: 'Example' },
    slots: { default: () => h('input') }
  })
  const order = () => field.findAll('label, p, input, [data-slot="help"], [data-slot="error"]')
    .map(element => element.attributes('data-slot') ?? element.element.localName)

  expect(order()).toEqual(['label', 'description', 'input', 'help'])
  await field.setProps({ error: 'This is a required field.' })
  expect(order()).toEqual(['label', 'description', 'input', 'error'])
  field.unmount()
})

it('shows a leading required marker or an optional badge, never both', async () => {
  const field = await mountSuspended(SharedFormField, { props: { label: 'Email' } })
  const label = field.get('label')
  expect(label.text()).toBe('Email')
  expect(field.find('button').exists()).toBe(false)

  await field.setProps({ optional: true })
  expect(label.text()).toContain('Optional')

  await field.setProps({ required: true })
  expect(label.text()).toMatch(/^\*\s*Email$/)
  field.unmount()
})

it('keeps the tooltip trigger outside the label and preserves the hint', async () => {
  const field = await mountSuspended(UApp, {
    slots: {
      default: () => h(SharedFormField, {
        label: 'Email',
        tooltip: 'Use your personal email.',
        hint: 'Personal'
      })
    }
  })
  const trigger = field.get('button')
  expect(trigger.attributes('type')).toBe('button')
  expect(trigger.attributes('aria-label')).toContain('Email')
  expect(field.get('label').find('button').exists()).toBe(false)
  expect(field.text()).toContain('Personal')
  field.unmount()
})
