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

const title = 'ASU New American Application'
const description = 'Start or continue your application for admission to Arizona State University with the ASU New American Application.'
const { siteUrl } = useRuntimeConfig().public
const logo = siteUrl ? new URL('/asu-logo.png', siteUrl).href : '/asu-logo.png'
const logoAlt = 'Arizona State University logo'

useSeoMeta({
  title,
  description,
  ogType: 'website',
  ogSiteName: title,
  ogTitle: title,
  ogDescription: description,
  ogImage: logo,
  ogImageAlt: logoAlt,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: logo,
  twitterImageAlt: logoAlt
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
