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
