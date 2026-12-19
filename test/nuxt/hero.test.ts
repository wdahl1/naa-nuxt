import { mountSuspended } from '@nuxt/test-utils/runtime'
import { expect, it } from 'vitest'
import HomeHero from '~/components/Home/HomeHero.vue'

it('emits a details request when the application button is clicked', async () => {
  const hero = await mountSuspended(HomeHero)
  const button = hero.get('button')
  expect(button.text()).toBe('View application details')
  await button.trigger('click')
  expect(hero.emitted('viewApplicationDetails')).toHaveLength(1)
  hero.unmount()
})
