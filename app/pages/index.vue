<script lang="ts" setup>
const scripts = [{
  command: 'pnpm dev',
  description: 'Start the dev server'
}, {
  command: 'pnpm build',
  description: 'Build for production'
}, {
  command: 'pnpm typecheck',
  description: 'Check types with vue-tsc'
}]
</script>

<template>
  <UPageHero
    :ui="{
      root: 'w-full',
      container: 'py-10 lg:py-12 gap-10 sm:gap-y-10 lg:gap-x-18 lg:grid-cols-[minmax(0,1fr)_520px]',
      title: 'text-[2.25rem]/10 sm:text-[2.25rem]/10 md:text-[4rem]/17 tracking-[-0.035em] text-balance',
      description: 'mt-3 sm:mt-5 max-w-[520px] text-xl/7 sm:text-xl/7 text-default',
      footer: 'mt-5 sm:mt-8'
    }"
    description="Everything you need to start, nothing you'll delete. Nuxt UI, Tailwind CSS, TypeScript and ESLint, configured and ready to go."
    orientation="horizontal"
    title="A clean slate for your next Nuxt app."
  >
    <template #footer>
      <UButton
        class="h-11 px-4.5 rounded-lg font-bold bg-secondary text-(--color-uds-900) hover:bg-secondary active:bg-secondary hover:underline"
        label="Get started"
        size="xl"
        target="_blank"
        to="https://ui.nuxt.com/docs/getting-started/installation/nuxt"
        trailing-icon="i-lucide-arrow-right"
      />

      <dl class="hidden lg:flex flex-col mt-12 max-w-[520px] border-t border-muted">
        <div
          v-for="script in scripts"
          :key="script.command"
          class="flex items-center justify-between gap-4 py-3 border-b border-muted"
        >
          <dt class="font-mono text-sm text-highlighted">
            {{ script.command }}
          </dt>
          <dd class="text-sm text-muted">
            {{ script.description }}
          </dd>
        </div>
      </dl>
    </template>

    <CodePanel class="min-w-0"/>
  </UPageHero>
</template>
