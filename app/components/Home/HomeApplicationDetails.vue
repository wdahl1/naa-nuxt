<script setup lang="ts">
const headingId = useId()

// First-year application fees from https://admission.asu.edu/apply/first-year/admission
const fees = [
  { label: 'Arizona residents', amount: 55 },
  { label: 'Domestic nonresidents', amount: 85 },
  { label: 'International nonresidents', amount: 90 },
  { label: 'ASU Online', amount: 75 }
]

const cardUi = { root: 'rounded-none', body: 'space-y-4 p-6 lg:p-8' }
</script>

<template>
  <UContainer
    as="section"
    :aria-labelledby="headingId"
    class="space-y-8 py-12 lg:py-24"
  >
    <h2 :id="headingId">
      <span class="box-decoration-clone bg-secondary px-2 text-default">Application details</span>
    </h2>

    <UPageGrid class="lg:grid-cols-4">
      <UCard :ui="cardUi">
        <img
          src="/application-details/clock.svg"
          alt=""
          width="32"
          height="32"
        >
        <h3>Time to apply</h3>
        <p>
          Allow about <strong class="bg-secondary px-1 text-default">30–60 minutes</strong>
          to complete your application. You can save your application and come back later.
        </p>
      </UCard>

      <UCard :ui="cardUi">
        <img
          src="/application-details/credit-card.svg"
          alt=""
          width="32"
          height="32"
        >
        <h3>Application fee</h3>
        <ul class="space-y-2">
          <li
            v-for="fee in fees"
            :key="fee.label"
          >
            <strong>{{ fee.label }}:</strong> ${{ fee.amount }}
          </li>
        </ul>
      </UCard>

      <UCard :ui="cardUi">
        <img
          src="/application-details/school.svg"
          alt=""
          width="32"
          height="32"
        >
        <h3>School info</h3>
        <p>It will be handy to have your high school and previous college information available.</p>
      </UCard>

      <UCard :ui="cardUi">
        <img
          src="/application-details/help.svg"
          alt=""
          width="32"
          height="32"
        >
        <h3>Help</h3>
        <div class="space-y-2 wrap-anywhere">
          <p>
            <strong>Email:</strong>
            <ULink
              to="mailto:admissions@asu.edu"
              class="text-primary underline"
            >
              admissions@asu.edu
            </ULink>
          </p>
          <p>
            <strong>Phone:</strong>
            <ULink
              to="tel:+18662776589"
              class="text-primary underline"
            >
              866-277-6589
            </ULink>
          </p>
        </div>
        <p>
          Monday, 8 a.m.–4 p.m.<br>
          Tuesday–Friday, 8 a.m.–5 p.m. (Arizona time)
        </p>
      </UCard>
    </UPageGrid>
  </UContainer>
</template>
