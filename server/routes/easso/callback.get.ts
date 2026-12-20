import { defineHandler, deleteCookie, getCookie, getQuery, sendRedirect, setCookie, useRuntimeConfig } from 'nuxt/server'
import * as z from 'zod'
import { admsErrorResponseSchema } from '#shared/schemas/adms'

const stateSchema = z.string().min(1)
const callbackSchema = z.object({
  code: z.string().regex(/^[!-~]{1,2048}$/),
  error: z.never().optional()
})
const redirectUriSchema = z.url({ protocol: /^https?$/ })
const tokenSchema = z.object({ accessToken: z.string().trim().min(1) })
const fetchErrorSchema = z.object({ data: admsErrorResponseSchema }).transform(error => error.data)

export default defineHandler(async (event) => {
  event.res.headers.set('Cache-Control', 'no-store')
  event.res.headers.set('Referrer-Policy', 'no-referrer')

  const query = getQuery(event)
  const state = stateSchema.safeParse(query.state)
  if (!state.success || state.data !== getCookie(event, 'easso-state')) {
    return sendRedirect(event, '/?signin=invalid', 303)
  }
  deleteCookie(event, 'easso-state', { path: '/easso/callback' })

  const callback = callbackSchema.safeParse(query)
  const { eassoLoginUrl } = useRuntimeConfig().public
  const redirectUri = redirectUriSchema.safeParse(URL.parse(eassoLoginUrl)?.searchParams.get('redirect_uri'))
  if (!callback.success || !redirectUri.success) {
    return sendRedirect(event, '/?signin=failed', 303)
  }

  let token: string
  try {
    const result = await admsFetch(event, '/ug/oauth2/token', {
      authenticated: false,
      method: 'POST',
      body: { code: callback.data.code, redirectUri: redirectUri.data }
    })
    token = tokenSchema.parse(result.data).accessToken
  } catch (cause) {
    const failure = fetchErrorSchema.safeParse(cause)
    const message = failure.data?.errors[0]?.trim()
    const params = new URLSearchParams({ signin: 'failed' })
    if (message) params.set('errorMessage', message)
    return sendRedirect(event, `/?${params}`, 303)
  }

  setCookie(event, 'accessToken', token, {
    path: '/',
    httpOnly: true,
    secure: !import.meta.dev,
    sameSite: 'lax'
  })
  return sendRedirect(event, '/dashboard', 303)
})
