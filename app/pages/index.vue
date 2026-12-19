<script setup lang="ts">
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
