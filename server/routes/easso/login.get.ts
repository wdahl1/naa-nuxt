import { defineHandler, sendRedirect, setCookie, setResponseStatus, useRuntimeConfig } from 'nuxt/server'

export default defineHandler((event) => {
  event.res.headers.set('Cache-Control', 'no-store')
  const login = URL.parse(useRuntimeConfig().public.eassoLoginUrl)
  if (login?.protocol !== 'https:' || !login.searchParams.get('redirect_uri')) {
    setResponseStatus(event, 503)
    return 'Sign-in is temporarily unavailable.'
  }

  // Generate state per login, outside the prerendered home page.
  const state = crypto.randomUUID()
  setCookie(event, 'easso-state', state, {
    path: '/easso/callback',
    httpOnly: true,
    secure: !import.meta.dev,
    sameSite: 'lax',
    maxAge: 600
  })
  login.searchParams.set('state', state)
  return sendRedirect(event, login.href)
})
