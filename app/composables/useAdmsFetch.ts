import * as z from 'zod'

const sessionExpiredSchema = z.object({ data: z.object({ sessionExpired: z.literal(true) }) })

export const useAdmsFetch = createUseFetch(({ onResponseError }) => {
  const nuxtApp = useNuxtApp()
  const hooks = onResponseError ? [onResponseError].flat() : []

  return {
    onResponseError: [
      async ({ response }) => {
        if (response.status !== 401 || !sessionExpiredSchema.safeParse(response._data).success) return

        await nuxtApp.runWithContext(() => {
          // Internal SSR requests do not forward Set-Cookie to the browser.
          if (import.meta.server) {
            useCookie('accessToken', { path: '/', httpOnly: true }).value = null
          }
          return navigateTo('/?signin=expired', { replace: true })
        })
      },
      ...hooks
    ]
  }
})
