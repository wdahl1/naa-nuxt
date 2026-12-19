import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it, vi } from 'vitest'
import SharedButton from '~/components/Shared/SharedButton.vue'

it('renders a labeled link with a trailing arrow', async () => {
  const button = await mountSuspended(SharedButton, {
    props: { label: 'Continue', to: '/apply', trailingIcon: 'i-lucide-arrow-right' }
  })
  expect(button.get('a').attributes('href')).toBe('/apply')
  expect(button.text()).toBe('Continue')
  expect(button.find('[data-slot="trailingIcon"]').exists()).toBe(true)
  button.unmount()
})

it('preserves slot content and respects disabled state', async () => {
  const onClick = vi.fn()
  const button = await mountSuspended(SharedButton, {
    props: { color: 'gold', disabled: true, onClick },
    slots: { default: () => 'Submit' }
  })
  expect(button.text()).toBe('Submit')
  await button.get('button').trigger('click')
  expect(onClick).not.toHaveBeenCalled()
  await button.setProps({ disabled: false })
  await button.get('button').trigger('click')
  expect(onClick).toHaveBeenCalledTimes(1)
  button.unmount()
})
