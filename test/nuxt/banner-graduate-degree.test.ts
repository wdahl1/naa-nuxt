import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import BannerGraduateDegree from '~/components/Banner/BannerGraduateDegree.vue'

it('directs graduate applicants to the separate ASU application in a new tab', async () => {
  const banner = await mountSuspended(BannerGraduateDegree)
  const link = banner.get('a')
  expect(banner.text()).toContain('Pursuing a graduate degree?')
  expect(link.text()).toBe('Apply here')
  expect(link.attributes('href')).toBe('https://webapp4.asu.edu/dgsadmissions/Index.jsp')
  expect(link.attributes('target')).toBe('_blank')
  banner.unmount()
})
