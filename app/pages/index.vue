<script setup lang="ts">
const route = useRoute()

function viewApplicationDetails() {
  const details = document.getElementById('application-details')
  if (!details) return

  details.focus({ preventScroll: true })
  details.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  })
}
</script>

<template>
  <div>
    <HomeHero @view-application-details="viewApplicationDetails" />
    <UContainer>
      <ClientOnly>
        <UAlert
          v-if="route.query.signin === 'invalid' || route.query.signin === 'failed'"
          color="error"
          variant="soft"
          class="mt-6"
          title="We couldn’t sign you in."
          description="Please start again using the Sign in button."
        />
      </ClientOnly>
      <HomeGradLink />
      <HomeForm />
    </UContainer>
    <div class="bg-muted">
      <HomeApplicationDetails
        id="application-details"
        tabindex="-1"
        class="scroll-mt-(--ui-header-height) lg:scroll-mt-24"
      />
    </div>
  </div>
</template>
