import { createServer } from 'node:http'
import { once } from 'node:events'
import { resolve } from 'node:path'
import type { APIRequestContext } from '@playwright/test'
import { expect, test } from '@nuxt/test-utils/playwright'

const redirectUrl = 'http://localhost:8080/easso/callback/'
const loginUrl = `https://login.example.org/login?redirect_uri=${redirectUrl}&response_type=code&scope=openid%20email`
const code = 'test-code+with/symbols='
const firstError = 'Sign-in failed & <b>expired</b> + #1'
let tokenRequests = 0

const accessToken = 'opaque-test-token'

async function startLogin(request: APIRequestContext) {
  const response = await request.get('/easso/login', { maxRedirects: 0 })
  expect(response.status()).toBe(302)
  expect(response.headers()['cache-control']).toBe('no-store')
  const login = new URL(response.headers().location!)
  const state = login.searchParams.get('state')
  expect(state).toBeTruthy()
  login.searchParams.delete('state')
  const configured = new URL(loginUrl)
  expect(login.origin + login.pathname).toBe(configured.origin + configured.pathname)
  expect([...login.searchParams]).toEqual([...configured.searchParams])
  return state!
}

// The exchange runs in Nitro, outside the browser's request interception.
test.use({
  nuxt: async ({ nuxt }, use) => {
    const api = createServer(async (req, res) => {
      if (req.url === '/api/applications' && req.headers.authorization === `Bearer ${accessToken}`) {
        res.writeHead(401, { 'Content-Type': 'application/json' }).end(JSON.stringify({ code: 401, errors: ['Expired'] }))
        return
      }
      tokenRequests++
      const mediaType = 'application/aaa.v1+json'
      if (req.method !== 'POST' || req.url !== '/api/ug/oauth2/token'
        || req.headers.accept !== mediaType || req.headers['content-type'] !== mediaType) {
        res.writeHead(400).end()
        return
      }
      let body = ''
      for await (const chunk of req) body += chunk
      const data = JSON.parse(body || '{}')
      res.setHeader('Content-Type', mediaType)
      if (data.code === 'rejected') {
        res.statusCode = 401
        res.end(JSON.stringify({ code: 401, errors: [firstError, 'Second message'] }))
      } else if (data.code === 'empty-errors') {
        res.writeHead(400).end(JSON.stringify({ code: 400, errors: [] }))
      } else if (data.code === 'invalid-errors') {
        res.writeHead(500).end(JSON.stringify({ code: 500, errors: 'Internal details' }))
      } else if (data.code === code && data.redirectUri === redirectUrl) {
        res.end(JSON.stringify({ code: 200, data: { accessToken } }))
      } else if (data.code === 'malformed') {
        res.end(JSON.stringify({ code: '200', data: { accessToken: 'ignored' } }))
      } else if (data.code === 'null-data') {
        res.end(JSON.stringify({ code: 200, data: null }))
      } else if (data.code === 'blank-token') {
        res.end(JSON.stringify({ code: 200, data: { accessToken: '  ' } }))
      } else {
        res.end(JSON.stringify({ code: 200, data: {} }))
      }
    })
    api.listen(0, '127.0.0.1')
    await once(api, 'listening')
    try {
      const address = api.address()
      if (!address || typeof address === 'string') throw new Error('Missing test API address')
      await use({
        ...nuxt,
        nuxtConfig: {
          ...nuxt?.nuxtConfig,
          hooks: {
            'pages:extend'(pages) {
              pages.push({ name: 'test-session', path: '/test-session', file: resolve('tests/fixtures/TestSession.vue').replaceAll('\\', '/') })
            }
          },
          serverHandlers: [{ route: '/api/test-session', handler: '~~/tests/fixtures/session.get.ts' }]
        },
        env: {
          ...nuxt?.env,
          NUXT_API_BASE_URL: `http://127.0.0.1:${address.port}/api`,
          NUXT_PUBLIC_EASSO_LOGIN_URL: loginUrl
        }
      })
    } finally {
      api.close()
    }
  }
})

test('redirects dashboard requests without an access token to the home page', async ({ page }) => {
  const response = await page.request.get('/dashboard', { maxRedirects: 0 })
  expect(response.status()).toBe(302)
  expect(response.headers().location).toBe('/')
})

for (const mode of ['client', 'SSR']) {
  test(`returns home when an authenticated request expires during ${mode}`, async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    await page.context().addCookies([{ name: 'accessToken', value: accessToken, httpOnly: true, url: page.url() }])
    if (mode === 'SSR') {
      await goto('/test-session?ssr=1', { waitUntil: 'hydration' })
    } else {
      await goto('/test-session', { waitUntil: 'hydration' })
      await page.getByRole('button', { name: 'Request application' }).click()
    }
    await expect(page).toHaveURL(/\/\?signin=expired$/)
    await expect(page.getByText('Your session has expired.')).toBeVisible()
    expect((await page.context().cookies()).some(cookie => cookie.name === 'accessToken')).toBe(false)
  })
}

test('exchanges a code with matching state once and redirects to the dashboard', async ({ page, goto }) => {
  const state = await startLogin(page.request)
  const before = tokenRequests
  const params = { code, state }
  const response = await page.request.get('/easso/callback/', { params, maxRedirects: 0 })
  expect(response.status()).toBe(303)
  expect(response.headers().location).toBe('/dashboard')
  expect(response.headers()['cache-control']).toBe('no-store')
  expect(response.headers()['referrer-policy']).toBe('no-referrer')
  expect(await response.text()).not.toContain('test-code')
  const cookie = (await page.context().cookies()).find(cookie => cookie.name === 'accessToken')
  expect(cookie).toMatchObject({ httpOnly: true, path: '/', sameSite: 'Lax', value: accessToken })
  const dashboard = await goto('/dashboard', { waitUntil: 'hydration' })
  expect(dashboard?.status()).toBe(200)
  expect(dashboard?.headers()['cache-control']).toContain('no-store')
  await expect(page).toHaveURL(/\/dashboard$/)
  expect(await page.evaluate(() => document.cookie)).not.toContain(accessToken)
  expect(await page.content()).not.toContain(accessToken)

  const replay = await page.request.get('/easso/callback/', { params, maxRedirects: 0 })
  expect(replay.headers().location).toBe('/?signin=invalid')
  expect(tokenRequests).toBe(before + 1)
})

test('rejects missing, stale and duplicate state before calling the token API', async ({ page }) => {
  const before = tokenRequests
  const stale = await startLogin(page.request)
  const current = await startLogin(page.request)
  expect(current).not.toBe(stale)
  for (const query of ['', `&state=${stale}`, `&state=${current}&state=${current}`]) {
    const result = await page.request.get(`/easso/callback/?code=abc${query}`, { maxRedirects: 0 })
    expect(result.headers().location).toBe('/?signin=invalid')
  }
  expect(tokenRequests).toBe(before)
})

test('keeps the sign-in alert readable and keyboard dismissible on narrow screens', async ({ page, goto }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await goto('/?signin=invalid', { waitUntil: 'hydration' })
  const alert = page.getByRole('alert').filter({ hasText: 'We couldn’t sign you in.' })
  await expect(alert).toContainText('Please start again using the Sign in button.')
  await expect(alert.locator('[data-slot="title"]')).toHaveCSS('font-weight', '700')
  await expect(alert.locator('[data-slot="icon"]')).toHaveCSS('width', '24px')
  expect(await alert.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true)
  const close = alert.getByRole('button', { name: /close/i })
  await close.focus()
  await page.keyboard.press('Enter')
  await expect(alert).toHaveCount(0)
})

test('shows only the first API error as plain text after the sign-in redirect', async ({ page, goto }) => {
  const state = await startLogin(page.request)
  await goto(`/easso/callback/?state=${state}&code=rejected`, { waitUntil: 'hydration' })
  const url = new URL(page.url())
  expect(url.pathname).toBe('/')
  expect([...url.searchParams]).toEqual([['signin', 'failed'], ['errorMessage', firstError]])
  await expect(page.getByText(firstError, { exact: true })).toBeVisible()
  await expect(page.getByText('Second message')).toHaveCount(0)
  expect((await page.context().cookies()).some(cookie => cookie.name === 'accessToken')).toBe(false)
})

test('rejects missing, ambiguous and failed EASSO responses', async ({ page }) => {
  for (const query of [
    '', 'code=', 'code=a&code=b', 'error=access_denied&code=abc',
    'code=empty-errors', 'code=invalid-errors', 'code=no-token',
    'code=malformed', 'code=null-data', 'code=blank-token'
  ]) {
    const state = await startLogin(page.request)
    const result = await page.request.get(`/easso/callback/?state=${state}&${query}`, { maxRedirects: 0 })
    expect(result.status()).toBe(303)
    expect(result.headers().location).toBe('/?signin=failed')
    expect((await page.context().cookies()).some(cookie => cookie.name === 'accessToken')).toBe(false)
  }
})
