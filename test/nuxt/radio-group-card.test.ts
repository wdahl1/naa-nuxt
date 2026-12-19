import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import SharedRadioGroupCard from '~/components/Shared/RadioGroup/SharedRadioGroupCard.vue'

const items = [
  { value: 'campus', label: 'In person', icon: 'i-lucide-school', description: 'Attend classes on campus.' },
  { value: 'online', label: 'Online', link: { to: '#online' } },
  { value: 'other', label: 'Other', disabled: true }
]

it('selects one card and respects disabled options', async () => {
  const group = await mountSuspended(SharedRadioGroupCard, {
    props: { items, legend: 'Attendance', modelValue: 'campus' }
  })
  const radios = group.findAll('[role="radio"]')
  expect(radios[0]?.attributes('aria-checked')).toBe('true')
  expect(radios[2]?.attributes('disabled')).toBeDefined()
  await group.get('a').trigger('click')
  expect(group.emitted('update:modelValue')).toBeUndefined()
  await radios[1]?.trigger('click')
  expect(group.emitted('update:modelValue')).toEqual([['online']])
  await group.setProps({ modelValue: 'online' })
  expect(radios[0]?.attributes('aria-checked')).toBe('false')
  expect(radios[1]?.attributes('aria-checked')).toBe('true')
  group.unmount()
})
