export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) {
    useResponseHeader('Cache-Control').value = 'private, no-store'
  } else {
    const nuxt = useNuxtApp()
    if (nuxt.isHydrating && nuxt.payload.serverRendered) return
  }

  const { data, error } = await useAdmsFetch('/api/session', { getCachedData: () => undefined })
  if (error.value) throw error.value
  if (!data.value?.hasAccessToken) return navigateTo('/', { replace: true })
})
