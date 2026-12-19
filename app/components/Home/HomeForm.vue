<script setup lang="ts">
const eassoLoginUrl = '/easso/login'
const attendance = ref<string>()
const degreeGoal = ref<string>()
const hasBachelorsDegree = ref<string>()
const startedAsuDegree = ref<string>()
const degreeStart = useTemplateRef('degreeStart')

const yesNoOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' }
]

const alertUi = {
  root: 'max-w-xl bg-muted p-6 sm:p-8',
  title: 'mb-4 text-base font-bold',
  description: 'text-sm leading-relaxed opacity-100',
  actions: 'mt-6'
}

watch(degreeGoal, () => {
  hasBachelorsDegree.value = undefined
})

watch(hasBachelorsDegree, () => {
  startedAsuDegree.value = undefined
})

async function pursueDegree() {
  degreeGoal.value = 'degree'
  await nextTick()
  degreeStart.value?.focus()
}

const attendanceOptions = [
  {
    value: 'in-person',
    label: 'In-person',
    description: 'I want to take most of my classes on campus or through ASU Sync.',
    image: '/application-details/school.svg'
  },
  {
    value: 'online',
    label: 'Online',
    description: 'I want to take most of my classes online where I can access my coursework anytime, anywhere.',
    image: '/laptop-video.svg'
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
        >
          <template #action="{ item }">
            <HomeAttendanceSlideover :online="item.value === 'online'" />
          </template>
        </SharedRadioGroupCard>
      </section>
      <section class="space-y-6 lg:col-span-5">
        <h2>
          <span class="bg-secondary px-2 text-default">Finish</span> your application
        </h2>
        <p>Sign in to submit your application or start another.</p>
        <SharedButton
          :to="eassoLoginUrl"
          external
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
          <h3
            ref="degreeStart"
            tabindex="-1"
            class="scroll-mt-24"
          >
            Now, let's get you started.
          </h3>
          <p>You can use your Google account, ASURITE ID, or an email address and password.</p>
          <SharedButton
            :to="eassoLoginUrl"
            external
            label="Continue"
            color="gold"
            :ui="{ base: 'px-8 py-4' }"
          />
        </section>
      </template>

      <div
        v-else-if="degreeGoal === 'nondegree'"
        class="max-w-2xl space-y-10"
      >
        <SharedRadioGroupButton
          v-model="hasBachelorsDegree"
          name="hasBachelorsDegree"
          label="Have you already earned a bachelor’s degree?"
          description="This includes a bachelor’s degree from ASU or another institution."
          :items="yesNoOptions"
        />

        <UAlert
          v-if="hasBachelorsDegree === 'yes'"
          role="status"
          color="neutral"
          variant="outline"
          class="max-w-md"
          :ui="alertUi"
        >
          <template #description>
            <p>
              Use the
              <ULink
                to="https://webapp4.asu.edu/dgsadmissions/Index.jsp"
                target="_blank"
                class="text-primary"
              >graduate application</ULink>
              to apply as a nondegree student if you already have an undergraduate degree.
              You'll still be able to take undergraduate courses.
            </p>
          </template>
        </UAlert>

        <template v-else-if="hasBachelorsDegree === 'no'">
          <SharedRadioGroupButton
            v-model="startedAsuDegree"
            name="startedAsuDegree"
            label="Have you previously started courses to pursue an associate or bachelor’s degree at ASU but didn’t complete your degree?"
            :items="yesNoOptions"
          />

          <UAlert
            v-if="startedAsuDegree === 'yes'"
            role="status"
            color="neutral"
            variant="outline"
            title="Welcome back"
            :ui="alertUi"
          >
            <template #description>
              <p>
                As a former degree-seeking student at ASU, you are not currently eligible to take classes
                as a nondegree student, but you can continue the degree you started.
                <ULink
                  to="https://admission.asu.edu/apply/first-year/readmission"
                  target="_blank"
                  class="text-primary"
                >Learn more about readmission</ULink>.
              </p>
            </template>
            <template #actions>
              <SharedButton
                color="black"
                label="Apply to pursue a degree"
                :ui="{ label: 'whitespace-normal' }"
                @click="pursueDegree"
              />
            </template>
          </UAlert>

          <UAlert
            v-else-if="startedAsuDegree === 'no'"
            role="status"
            color="neutral"
            variant="outline"
            icon="i-lucide-clipboard-list"
            title="Important notes for nondegree and visiting students"
            :ui="{ ...alertUi, root: [alertUi.root, 'flex-row-reverse'], icon: 'hidden size-14 text-muted sm:block' }"
          >
            <template #description>
              <ul class="list-disc space-y-4 ps-4">
                <li>
                  You cannot earn a degree as a nondegree student. You’ll need to re-apply if you decide to
                  pursue a degree. Nondegree students are also not eligible for financial aid or academic advising.
                  <ULink
                    to="https://admission.asu.edu/apply/nondegree"
                    target="_blank"
                    class="text-primary underline"
                  >Learn more about nondegree</ULink>.
                </li>
                <li>
                  <ULink
                    to="https://admission.asu.edu/visiting"
                    target="_blank"
                    class="text-primary underline"
                  >Visiting students</ULink>
                  should check with their home institution to confirm whether their ASU course(s) will transfer before enrolling.
                </li>
                <li>F1 students are not issued an I-20 for nondegree admissions.</li>
              </ul>
            </template>
            <template #actions>
              <SharedButton
                :to="eassoLoginUrl"
                external
                color="black"
                label="Continue"
              />
            </template>
          </UAlert>
        </template>
      </div>
    </template>
  </div>
</template>
