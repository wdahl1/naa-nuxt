import { defineHandler, getCookie } from 'nuxt/server'

export default defineHandler((event) => {
  event.res.headers.set('Cache-Control', 'private, no-store')
  return { hasAccessToken: Boolean(getCookie(event, 'accessToken')?.trim()) }
})
