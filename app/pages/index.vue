<script setup lang="ts">
const route = useRoute()
const signInMessage = computed(() => {
  const { signin, errorMessage } = route.query
  if (signin === 'failed' && typeof errorMessage === 'string' && errorMessage.trim()) {
    return errorMessage
  }
  return 'Please start again using the Sign in button.'
})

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
          v-if="route.query.signin === 'expired'"
          color="warning"
          variant="soft"
          class="mt-6"
          title="Your session has expired."
          description="Please sign in again to continue."
        />
        <UAlert
          v-else-if="route.query.signin === 'invalid' || route.query.signin === 'failed'"
          color="error"
          variant="soft"
          class="mt-6"
          title="We couldn’t sign you in."
          :description="signInMessage"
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
