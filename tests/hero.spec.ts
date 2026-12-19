import { expect, test } from '@nuxt/test-utils/playwright'

test('desktop hero autoplays and its controls follow playback', async ({ page, goto }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await goto('/', { waitUntil: 'hydration' })

  const video = page.locator('main video')
  const pause = page.getByRole('button', { name: 'Pause video' })
  const play = page.getByRole('button', { name: 'Play video' })

  await expect(video).toHaveJSProperty('muted', true)
  await expect(pause).toBeVisible()
  await expect(video).toHaveJSProperty('paused', false)
  await pause.click()
  await expect(play).toBeVisible()
  await expect(video).toHaveJSProperty('paused', true)
  await play.click()
  await expect(pause).toBeVisible()
  await expect(video).toHaveJSProperty('paused', false)

  await page.setViewportSize({ width: 375, height: 800 })
  await expect(video).toHaveCount(0)
  await expect(pause).toBeHidden()
  await expect(play).toBeHidden()
  await expect(page.getByRole('button', { name: 'View application details' })).toBeVisible()
})
