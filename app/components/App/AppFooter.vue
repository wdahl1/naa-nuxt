<script setup lang="ts">
const resources = [
  { label: 'Maps and Locations', to: 'https://www.asu.edu/about/locations-maps' },
  { label: 'Jobs', to: 'https://cfo.asu.edu/applicant' },
  { label: 'Directory', to: 'https://search.asu.edu/?search-tabs=web_dir_faculty_staff' },
  { label: 'Contact ASU', to: 'https://www.asu.edu/about/contact' },
  { label: 'My ASU', to: 'https://my.asu.edu' }
]

const policies = [
  { label: 'Copyright and Trademark', to: 'https://www.asu.edu/about/copyright-trademark' },
  { label: 'Accessibility', to: 'https://accessibility.asu.edu/report' },
  { label: 'Privacy', to: 'https://www.asu.edu/about/privacy' },
  { label: 'Terms of Use', to: 'https://www.asu.edu/about/terms-of-use' },
  { label: 'Emergency', to: 'https://www.asu.edu/emergency' }
]

const linkLayout = 'grid grid-flow-col grid-rows-[auto_auto_auto] grid-cols-[3fr_2fr] gap-4 lg:flex lg:flex-wrap lg:gap-6'
</script>

<template>
  <UFooter
    class="bg-elevated"
    :ui="{
      top: 'bg-secondary py-6 lg:py-6',
      container: 'py-6 lg:py-4',
      left: 'hidden',
      right: 'hidden',
      center: 'mt-0 justify-start'
    }"
  >
    <template #top>
      <UContainer class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <nav
          aria-label="ASU resources"
          :class="linkLayout"
        >
          <ULink
            v-for="link in resources"
            :key="link.to"
            :to="link.to"
            class="font-bold text-default hover:underline"
          >
            {{ link.label }}
          </ULink>
        </nav>

        <ULink
          to="https://www.asu.edu/rankings"
          class="max-w-full self-center"
        >
          <img
            src="/asu-rankings.png"
            alt="ASU rankings: Repeatedly ranked #1 on 30+ lists in the last 3 years"
            width="640"
            height="105"
            class="w-80"
          >
        </ULink>
      </UContainer>
    </template>

    <nav
      aria-label="ASU policies and emergency information"
      :class="linkLayout"
    >
      <ULink
        v-for="link in policies"
        :key="link.to"
        :to="link.to"
        class="text-default hover:underline"
      >
        {{ link.label }}
      </ULink>
    </nav>
  </UFooter>
</template>
