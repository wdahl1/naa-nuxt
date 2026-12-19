import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import AppFooter from '~/components/App/AppFooter.vue'

it('provides university resources, rankings and policies in the global footer', async () => {
  const footer = await mountSuspended(AppFooter)
  const resources = footer.get('nav[aria-label="ASU resources"]')
  const policies = footer.get('nav[aria-label="ASU policies and emergency information"]')

  expect(resources.get('a[href="https://my.asu.edu"]').text()).toBe('My ASU')
  expect(policies.get('a[href="https://accessibility.asu.edu/report"]').text()).toBe('Accessibility')
  expect(policies.get('a[href="https://www.asu.edu/emergency"]').text()).toBe('Emergency')
  expect(footer.get('a[href="https://www.asu.edu/rankings"] img').attributes('alt')).toContain('ASU rankings')
  footer.unmount()
})
