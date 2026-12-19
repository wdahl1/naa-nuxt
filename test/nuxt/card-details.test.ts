import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import HomeApplicationDetails from '~/components/Home/HomeApplicationDetails.vue'

it('presents application details in order with direct admissions links', async () => {
  const wrapper = await mountSuspended(HomeApplicationDetails)

  expect(wrapper.get('section').attributes('aria-labelledby')).toBe(wrapper.get('h2').attributes('id'))
  expect(wrapper.findAll('h3').map(heading => heading.text())).toEqual([
    'Time to apply',
    'Application fee',
    'School info',
    'Help'
  ])
  expect(wrapper.findAll('li')).toHaveLength(4)
  expect(wrapper.get('a[href="mailto:admissions@asu.edu"]').text()).toBe('admissions@asu.edu')
  expect(wrapper.get('a[href="tel:+18662776589"]').text()).toBe('866-277-6589')

  wrapper.unmount()
})
