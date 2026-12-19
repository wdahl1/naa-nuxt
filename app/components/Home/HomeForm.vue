<script setup lang="ts">
const attendance = ref<string>()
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
</script>

<template>
  <section class="space-y-8">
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
</template>
