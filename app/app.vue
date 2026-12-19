<script lang="ts" setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Nuxt Starter Template'
const description = 'A clean slate for your next Nuxt app. Everything you need to start, nothing you\'ll delete. Nuxt UI, Tailwind CSS, TypeScript and ESLint, configured and ready to go.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <div class="flex flex-col min-h-screen">
      <AppHeader />

      <UMain class="flex-1 flex items-center min-h-0">
        <NuxtPage />
      </UMain>

      <UFooter :ui="{ root: 'border-t border-muted', container: 'py-4 lg:py-4' }">
        <template #left>
          <p class="text-sm text-dimmed">
            Get started by editing
            <code class="font-mono text-xs text-toned">app/pages/index.vue</code>
          </p>
        </template>

        <template #right>
          <p class="hidden lg:block text-sm text-dimmed">
            Built with
            <NuxtLink
              class="font-medium text-toned"
              target="_blank"
              to="https://ui.nuxt.com"
            >
              Nuxt UI
            </NuxtLink>
            · © {{ new Date().getFullYear() }}
          </p>
        </template>
      </UFooter>
    </div>
  </UApp>
</template>
