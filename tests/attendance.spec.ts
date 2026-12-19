import { expect, test } from '@nuxt/test-utils/playwright'

// Keep the login links testable on a clean checkout without a local .env.
process.env.NUXT_PUBLIC_EASSO_LOGIN_URL ??= 'https://login.example.org/login?response_type=code&scope=openid%20email'
const loginUrl = process.env.NUXT_PUBLIC_EASSO_LOGIN_URL

test('applicants can change attendance with the keyboard on desktop and mobile', async ({ page, goto }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await goto('/', { waitUntil: 'hydration' })

  const group = page.getByRole('radiogroup', { name: 'How would you like to attend ASU?' })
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

for (const width of [375, 1280]) {
  test(`attendance slideovers preserve the selected option at ${width}px`, async ({ page, goto }) => {
    await page.setViewportSize({ width, height: 800 })
    await goto('/', { waitUntil: 'hydration' })

    const group = page.getByRole('radiogroup', { name: 'How would you like to attend ASU?' })
    const campus = group.getByRole('button', { name: 'Learn more - In-person' })
    const online = group.getByRole('button', { name: 'Learn more - Online' })
    const slideover = page.getByRole('dialog')
    await campus.click()
    await expect(slideover).toHaveAccessibleName('In-person')
    await expect(slideover).toHaveAttribute('data-side', 'right')
    await expect(slideover).toHaveCSS('width', width === 375 ? '375px' : '576px')
    await expect(slideover.getByRole('heading', { name: 'Campuses in metro Phoenix' })).toBeVisible()
    await slideover.getByRole('button', { name: 'Back' }).click()
    await expect(slideover).toBeHidden()
    await expect(campus).toBeFocused()
    await expect(group.getByRole('radio', { checked: true })).toHaveCount(0)

    const inPerson = group.getByRole('radio', { name: /In-person/ })
    await inPerson.click()
    await online.focus()
    await page.keyboard.press('Enter')
    await expect(slideover).toHaveAccessibleName('ASU Online')
    await expect(slideover.getByRole('heading', { name: 'Respected online degrees' })).toBeVisible()
    await expect(slideover.getByRole('link', { name: /Apply here/ })).toHaveAttribute('href', /dgsadmissions/)
    await page.keyboard.press('Escape')
    await expect(slideover).toBeHidden()
    await expect(online).toBeFocused()
    await expect(inPerson).toBeChecked()
  })

  test(`nondegree applicants get guidance based on their education at ${width}px`, async ({ page, goto }) => {
    await page.setViewportSize({ width, height: 800 })
    await goto('/', { waitUntil: 'hydration' })

    const degree = page.getByRole('radiogroup', { name: /Are you pursuing a degree/ })
    const bachelors = page.getByRole('radiogroup', { name: /Have you already earned/ })
    const previous = page.getByRole('radiogroup', { name: /Have you previously started/ })
    const guidance = page.locator('main [role="status"]')
    const next = page.getByRole('link', { name: 'Continue' })
    const dividers = page.locator('main [role="separator"]')
    await expect(page.getByRole('link', { name: 'Sign in', exact: true })).toHaveAttribute('href', loginUrl)
    await expect(degree).toHaveCount(0)
    await expect(next).toHaveCount(0)
    await expect(dividers).toHaveCount(0)

    await page.getByRole('radio', { name: width === 375 ? /In-person/ : /Online/ }).click()
    await expect(degree).toHaveAttribute('aria-orientation', 'vertical')
    await expect(degree.locator('fieldset')).toHaveAccessibleDescription(/If you are visiting from another college or university/)
    await expect(dividers).toHaveCount(1)
    await expect(next).toHaveCount(0)

    await degree.getByRole('radio', { name: /^Yes,/ }).click()
    await expect(bachelors).toHaveCount(0)
    await expect(next).toBeVisible()
    await expect(next).toHaveAttribute('href', loginUrl)
    await expect(dividers).toHaveCount(2)

    await degree.getByRole('radio', { name: /^No,/ }).click()
    await expect(next).toHaveCount(0)
    await expect(dividers).toHaveCount(1)
    await expect(previous).toHaveCount(0)
    await expect(guidance).toHaveCount(0)

    await bachelors.getByText('Yes', { exact: true }).click()
    await expect(previous).toHaveCount(0)
    await expect(guidance.getByRole('link', { name: 'graduate application' })).toHaveAttribute('href', /dgsadmissions/)

    await bachelors.getByText('No', { exact: true }).click()
    await expect(guidance).toHaveCount(0)
    await previous.getByText('No', { exact: true }).click()
    await expect(guidance.getByRole('listitem')).toHaveCount(3)
    await expect(next).toBeVisible()
    await expect(next).toHaveAttribute('href', loginUrl)

    await bachelors.getByText('Yes', { exact: true }).click()
    await expect(next).toHaveCount(0)
    await bachelors.getByText('No', { exact: true }).click()
    await expect(previous.getByRole('radio', { checked: true })).toHaveCount(0)

    await previous.getByText('Yes', { exact: true }).click()
    await expect(guidance).toContainText('Welcome back')
    await expect(guidance.getByRole('link', { name: 'Learn more about readmission' })).toHaveAttribute('href', /readmission/)
    await guidance.getByRole('button', { name: 'Apply to pursue a degree' }).click()
    await expect(degree.getByRole('radio', { name: /^Yes,/ })).toBeChecked()
    await expect(bachelors).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Now, let\'s get you started.' })).toBeFocused()
    await expect(next).toBeVisible()
    await expect(next).toHaveAttribute('href', loginUrl)
  })
}
