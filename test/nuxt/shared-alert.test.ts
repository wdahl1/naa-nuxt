import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import SharedAlert from '~/components/Shared/SharedAlert.vue'

it.each(['success', 'info', 'warning', 'error'] as const)('renders and dismisses a %s alert', async (color) => {
  const alert = await mountSuspended(SharedAlert, {
    props: { color, title: 'Message', description: 'Details' }
  })
  expect(alert.attributes('role')).toBe(['warning', 'error'].includes(color) ? 'alert' : 'status')
  expect(alert.get('[data-slot="title"]').text()).toBe('Message')
  expect(alert.get('[data-slot="description"]').text()).toBe('Details')
  expect(alert.find('[data-slot="icon"]').exists()).toBe(true)
  await alert.get('button[aria-label]').trigger('click')
  expect(alert.emitted('update:open')).toEqual([[false]])
  expect(alert.find('button').exists()).toBe(false)
  alert.unmount()
})

it('supports a small message without a close button', async () => {
  const alert = await mountSuspended(SharedAlert, {
    props: { color: 'error', size: 'sm', close: false },
    slots: { description: () => 'Check the field.' }
  })
  expect(alert.get('[data-slot="description"]').classes()).toContain('text-sm')
  expect(alert.text()).toBe('Check the field.')
  expect(alert.find('button').exists()).toBe(false)
  alert.unmount()
})
