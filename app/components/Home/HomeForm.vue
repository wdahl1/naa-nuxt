<script setup lang="ts">
const accountUrl = 'https://apply.apps.asu.edu/user/login'
const attendance = ref<string>()
const degreeGoal = ref<string>()
const attendanceOptions = [
  {
    value: 'in-person',
    label: 'In-person',
    description: 'I want to take most of my classes on campus or through ASU Sync.',
    image: '/application-details/school.svg',
    link: { to: 'https://www.asu.edu/about/locations-maps' }
  },
  {
    value: 'online',
    label: 'Online',
    description: 'I want to take most of my classes online where I can access my coursework anytime, anywhere.',
    image: '/laptop-video.svg',
    link: { to: 'https://asuonline.asu.edu/' }
  }
]

const degreeOptions = [
  { value: 'degree', label: 'Yes, I want to pursue an associate or bachelor\'s degree.' },
  { value: 'nondegree', label: 'No, I want to take individual classes as a nondegree or visiting student.' }
]
</script>

<template>
  <div class="space-y-12 py-12 lg:pb-24">
    <div class="grid gap-y-12 lg:grid-cols-12 lg:gap-6">
      <section class="space-y-8 lg:col-span-7">
        <h2>
          <span class="bg-secondary px-2 text-default">Get started</span>
        </h2>
        <SharedRadioGroupCard
          v-model="attendance"
          name="attendance"
          label="How would you like to attend ASU?"
          class="max-w-xl"
          :items="attendanceOptions"
        />
      </section>
      <section class="space-y-6 lg:col-span-5">
        <h2>
          <span class="bg-secondary px-2 text-default">Finish</span> your application
        </h2>
        <p>Sign in to submit your application or start another.</p>
        <SharedButton
          :to="accountUrl"
          label="Sign in"
          size="md"
        />
      </section>
    </div>

    <template v-if="attendance">
      <USeparator />
      <SharedRadioGroupCard
        v-model="degreeGoal"
        name="degreeGoal"
        label="Are you pursuing a degree or only interested in taking classes?"
        description="If you are visiting from another college or university, select the nondegree or visiting option."
        :items="degreeOptions"
        stacked
      >
        <template #description="{ description }">
          {{ description }}
          <br>
          <ULink
            to="https://admission.asu.edu/visiting"
            target="_blank"
            class="text-primary"
          >
            Learn more
          </ULink>
        </template>
      </SharedRadioGroupCard>

      <template v-if="degreeGoal === 'degree'">
        <USeparator />
        <section class="space-y-6">
          <h3>Now, let's get you started.</h3>
          <p>You can use your Google account, ASURITE ID, or an email address and password.</p>
          <SharedButton
            :to="accountUrl"
            label="Continue"
            color="gold"
            :ui="{ base: 'px-8 py-4' }"
          />
        </section>
      </template>
    </template>
  </div>
</template>
