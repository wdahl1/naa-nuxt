import { expect, test } from '@nuxt/test-utils/playwright'

test('home page identifies the ASU New American Application', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  const title = 'ASU New American Application'
  await expect(page).toHaveTitle(title)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Arizona State University/)
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title)
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', title)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/asu-logo\.png$/)
})
