<script setup lang="ts">
const { online } = defineProps<{ online: boolean }>()

const campusDetails = {
  title: 'In-person',
  image: '/attendance/campus.png',
  heading: 'Earn your degree in-person',
  intro: 'You’ll have face-to-face interactions with your professors and access to libraries, labs, tutoring services and more. Join one of our more than 1,000 student clubs, attend campus events and engage in spontaneous and collaborative interactions with classmates.',
  sections: [
    {
      image: '/application-details/school.svg',
      heading: 'Campuses in metro Phoenix',
      text: 'ASU offers four metro Phoenix area campuses: Polytechnic in Mesa, West Valley in Glendale, Tempe and Downtown Phoenix. From small to large campuses, from quiet and serene to busy and energetic, you can find one that’s right for you.'
    },
    {
      image: '/attendance/location.svg',
      heading: 'Other learning locations',
      text: 'ASU has learning locations throughout Arizona, including at the Mesa City Center and Lake Havasu City. We also have locations in other parts of the U.S. such as Los Angeles and Washington, D.C.'
    },
    {
      image: '/attendance/sync.svg',
      heading: 'ASU Sync',
      text: 'ASU Sync courses use live Zoom lectures along with in-person instruction. This option is only available with select instructors and programs.'
    },
    {
      image: '/attendance/community.svg',
      heading: 'Community of support',
      text: 'ASU is always ready to support you with free tutoring, writing coaching, peer mentors, 24/7 counseling and career advisors so you can succeed in and outside the classroom.'
    }
  ]
}

const onlineDetails = {
  title: 'ASU Online',
  image: '/attendance/online.png',
  heading: 'Earn your degree online',
  intro: 'At ASU Online, you earn the same degree, follow the same curriculum and learn from the same faculty as on-campus students. All online diplomas and transcripts simply say “Arizona State University.”',
  sections: [
    {
      image: '/attendance/degree.svg',
      heading: 'Respected online degrees',
      text: 'ASU offers 195+ online bachelor’s degree programs in business, biology, social sciences and other high-demand areas. Our top-tier faculty and instructional designers collaborate to create courses with one-of-a-kind, leading-edge technology.'
    },
    {
      image: '/attendance/flexibility.svg',
      heading: 'Flexibility in learning',
      text: 'Most courses are asynchronous with no set log-in times, so you can complete assignments at your convenience as long as you meet syllabus deadlines.'
    },
    {
      image: '/attendance/courses.svg',
      heading: 'Online course experience',
      text: 'Online courses use Canvas, a top learning management platform with a discussion forum, course modules, assignment calendar and more. While most programs are 100% online, a few require minimal in-person attendance for labs or capstone courses to enhance your learning.'
    },
    {
      image: '/attendance/support.svg',
      heading: 'Personalized online support',
      text: 'Online students can access virtual office hours, tutoring, academic advising, counseling, tech support, career coaching and more to empower success in school and life.'
    }
  ]
}

const details = computed(() => online ? onlineDetails : campusDetails)
</script>

<template>
  <USlideover
    :title="details.title"
    side="right"
    :ui="{ content: 'sm:max-w-xl' }"
  >
    <button
      type="button"
      :aria-label="online ? 'Learn more - Online' : 'Learn more - In-person'"
      class="mt-auto cursor-pointer self-start text-primary underline lg:self-center"
      @click.stop
    >
      Learn more
    </button>

    <template #content="{ close }">
      <div class="px-2 py-3 sm:px-4">
        <SharedButton
          label="Back"
          icon="i-lucide-arrow-left"
          variant="ghost"
          color="black"
          @click="close"
        />
      </div>
      <div class="overflow-y-auto">
        <div class="relative flex aspect-15/8 items-end p-6 sm:p-8">
          <img
            :src="details.image"
            alt=""
            width="375"
            height="200"
            class="absolute inset-0 size-full object-cover"
          >
          <h2 class="relative bg-secondary px-1 text-default">
            {{ details.title }}
          </h2>
        </div>
        <div class="space-y-12 px-6 py-8 sm:px-8 sm:py-12">
          <div class="space-y-6">
            <h3>{{ details.heading }}</h3>
            <p>{{ details.intro }}</p>
          </div>
          <section
            v-for="section in details.sections"
            :key="section.heading"
            class="space-y-4"
          >
            <div class="flex size-14 items-center justify-center rounded-full bg-secondary">
              <img
                :src="section.image"
                alt=""
                width="32"
                height="32"
                class="size-8 object-contain"
              >
            </div>
            <h4>{{ section.heading }}</h4>
            <p>{{ section.text }}</p>
          </section>
          <USeparator />
          <HomeGradLink stacked />
        </div>
      </div>
    </template>
  </USlideover>
</template>
