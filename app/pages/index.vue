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
      <div class="grid gap-y-12 py-12 lg:grid-cols-12 lg:gap-6 lg:pb-24">
        <HomeForm class="lg:col-span-7" />
        <section class="space-y-6 lg:col-span-5">
          <h2>
            <span class="bg-secondary px-2 text-default">Finish</span> your application
          </h2>
          <p>Sign in to submit your application or start another.</p>
          <SharedButton
            to="https://apply.apps.asu.edu/user/login"
            label="Sign in"
            size="md"
          />
        </section>
      </div>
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
