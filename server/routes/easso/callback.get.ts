import { defineHandler, deleteCookie, getCookie, getQuery, sendRedirect, setCookie, useRuntimeConfig } from 'nuxt/server'
import type { ApiResult } from '#shared/types/api'

export default defineHandler(async (event) => {
  event.res.headers.set('Cache-Control', 'no-store')
  event.res.headers.set('Referrer-Policy', 'no-referrer')

  const { code, state, error } = getQuery(event)
  const expected = getCookie(event, 'easso-state')
  if (!expected || state !== expected) {
    return sendRedirect(event, '/?signin=invalid', 303)
  }
  deleteCookie(event, 'easso-state', { path: '/easso/callback' })

  if (error !== undefined || typeof code !== 'string' || !/^[!-~]{1,2048}$/.test(code)) {
    return sendRedirect(event, '/?signin=failed', 303)
  }

  const { apiBaseUrl, public: { eassoLoginUrl } } = useRuntimeConfig()
  const redirectUri = URL.parse(eassoLoginUrl)?.searchParams.get('redirect_uri')
  if (!apiBaseUrl || !redirectUri) {
    return sendRedirect(event, '/?signin=failed', 303)
  }

  const result = await $fetch<ApiResult<{ accessToken: string }>>('/ug/oauth2/token', {
    baseURL: apiBaseUrl,
    method: 'POST',
    headers: {
      'Accept': 'application/aaa.v1+json',
      'Content-Type': 'application/aaa.v1+json'
    },
    body: { code, redirectUri },
    redirect: 'error',
    retry: 0,
    timeout: 10000
  }).catch(() => null)

  if (typeof result?.code !== 'number' || 'errors' in result) {
    return sendRedirect(event, '/?signin=failed', 303)
  }

  const token = result.data?.accessToken
  if (typeof token !== 'string' || !token.trim()) {
    return sendRedirect(event, '/?signin=failed', 303)
  }

  setCookie(event, 'accessToken', token, {
    path: '/',
    httpOnly: true,
    secure: !import.meta.dev,
    sameSite: 'lax'
  })
  return sendRedirect(event, '/dashboard', 303)
})
