import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import SharedRadioGroupButton from '~/components/Shared/RadioGroup/SharedRadioGroupButton.vue'

const items = [
  { label: 'In person', value: 'campus' },
  { label: 'Online', value: 'online' },
  { label: 'Other', value: 'other', disabled: true }
]

it('keeps one option selected and ignores disabled buttons', async () => {
  const group = await mountSuspended(SharedRadioGroupButton, {
    props: { legend: 'Attendance', items, modelValue: 'campus' }
  })
  const campus = group.get('[role="radio"][value="campus"]')
  const online = group.get('[role="radio"][value="online"]')
  const other = group.get('[role="radio"][value="other"]')

  expect(campus.attributes('aria-checked')).toBe('true')
  expect(other.attributes('disabled')).toBeDefined()
  await other.trigger('click')
  await campus.trigger('click')
  expect(group.emitted('update:modelValue')).toBeUndefined()

  await online.trigger('click')
  expect(group.emitted('update:modelValue')).toEqual([['online']])
  await group.setProps({ modelValue: 'online' })
  expect(campus.attributes('aria-checked')).toBe('false')
  expect(online.attributes('aria-checked')).toBe('true')
  group.unmount()
})

it('links the button group to its field label and validation feedback', async () => {
  const group = await mountSuspended(SharedRadioGroupButton, {
    props: { items, name: 'attendance', label: 'Attendance', required: true, help: 'Choose one' }
  })
  const radios = group.get('[role="radiogroup"]')
  expect(radios.attributes('aria-label')).toBe('Attendance')
  expect(radios.attributes('aria-required')).toBe('true')
  expect(group.get('fieldset').attributes('aria-describedby')).toContain(group.get('[data-slot="help"]').attributes('id'))

  await group.setProps({ error: 'Attendance is required' })
  const error = group.get('[data-slot="error"]')
  expect(error.text()).toBe('Attendance is required')
  expect(group.get('fieldset').attributes('aria-invalid')).toBe('true')
  expect(group.get('fieldset').attributes('aria-describedby')).toContain(error.attributes('id'))
  group.unmount()
})
