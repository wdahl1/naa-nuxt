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

      <UMain class="flex-1 min-h-0">
        <NuxtPage />
      </UMain>

      <AppFooter />
    </div>
  </UApp>
</template>
