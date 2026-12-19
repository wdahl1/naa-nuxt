import { expect, test } from '@nuxt/test-utils/playwright'

test('applicants can change attendance with the keyboard on desktop and mobile', async ({ page, goto }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await goto('/', { waitUntil: 'hydration' })

  const group = page.getByRole('radiogroup', { name: 'How would you like to attend ASU?' })
  await expect(group.getByRole('link', { name: 'Learn more - In-person' })).toHaveAttribute('href', 'https://www.asu.edu/about/locations-maps')
  await expect(group.getByRole('link', { name: 'Learn more - Online' })).toHaveAttribute('href', 'https://asuonline.asu.edu/')
  const campus = group.getByRole('radio', { name: /In-person/ })
  const online = group.getByRole('radio', { name: /Online/ })
  await expect(group.getByRole('radio', { checked: true })).toHaveCount(0)
  await campus.click()
  await expect(campus).toBeChecked()
  await page.keyboard.down('ArrowRight')
  await expect(online).toBeChecked()
  await page.keyboard.up('ArrowRight')

  await page.setViewportSize({ width: 375, height: 800 })
  await expect(group).toHaveAttribute('aria-orientation', 'vertical')
  await page.keyboard.down('ArrowUp')
  await expect(campus).toBeChecked()
  await page.keyboard.up('ArrowUp')
  await expect(online).not.toBeChecked()
})
