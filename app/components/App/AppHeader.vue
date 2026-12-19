<script setup lang="ts">
const {
  account,
  admin,
  mode,
  showHelp = false,
  helpUrl = 'https://admission.asu.edu/contact',
  feedbackUrl = 'https://admission.asu.edu/contact'
} = defineProps<{
  account?: { name: string, email: string, dashboard: string, profile: string }
  admin?: { applicationId: string }
  mode?: string
  showHelp?: boolean
  helpUrl?: string
  feedbackUrl?: string
}>()

const emit = defineEmits<{ signOut: [], changeMode: [] }>()
const { adminHomeUrl, adminViewUrl } = useRuntimeConfig().public
const open = ref(false)

const adminLinks = computed(() => admin
  ? [
      { label: 'Admin home', icon: 'i-lucide-house', to: adminHomeUrl },
      { label: 'Search for another application', icon: 'i-lucide-search', to: adminViewUrl }
    ]
  : [])

const profileLinks = computed(() => account && !admin
  ? [
      { label: 'Dashboard', icon: 'i-lucide-layout-dashboard', to: account.dashboard },
      { label: 'Edit profile', icon: 'i-lucide-pencil', to: account.profile }
    ]
  : [])

const signOut = {
  label: 'Sign out',
  icon: 'i-lucide-log-out',
  onSelect() {
    open.value = false
    emit('signOut')
  }
}

const accountMenu = computed(() => {
  if (!account) return []
  return [
    { type: 'label' as const, label: account.name, description: account.email, icon: 'i-lucide-user' },
    { type: 'separator' as const },
    ...profileLinks.value,
    signOut
  ]
})

const mobileMenu = computed(() => [
  ...adminLinks.value,
  ...profileLinks.value,
  ...(account ? [signOut] : []),
  ...(admin ? [] : [{ label: 'Need help?', icon: 'i-lucide-circle-question-mark', to: helpUrl }])
])
</script>

<template>
  <UHeader
    v-model:open="open"
    :ui="{
      root: ['bg-default lg:h-24', admin && 'border-error/50'],
      container: admin ? 'bg-error/5' : undefined,
      left: 'gap-2 lg:gap-4',
      right: 'gap-2 lg:gap-4',
      body: 'space-y-4'
    }"
  >
    <template #left>
      <NuxtLink
        to="/"
        aria-label="ASU home"
        class="shrink-0"
      >
        <img
          src="/asu-logo.png"
          alt=""
          width="1494"
          height="877"
          class="h-12 w-auto lg:h-16"
        >
      </NuxtLink>
      <div
        v-if="admin"
        class="text-sm"
      >
        <strong>Admin<span class="hidden lg:inline"> View</span></strong>
        <div class="text-muted">
          <span class="lg:hidden">App</span><span class="hidden lg:inline">Application</span> ID: {{ admin.applicationId }}
        </div>
      </div>
      <UBadge
        v-else-if="!mode"
        color="neutral"
        size="sm"
        class="lg:hidden"
      >
        Beta
      </UBadge>
    </template>

    <UNavigationMenu
      v-if="admin"
      :items="adminLinks"
      :ui="{
        list: 'gap-4',
        link: 'rounded-full bg-default px-4 font-bold ring ring-default before:rounded-full'
      }"
    />

    <template #right>
      <SharedButton
        v-if="mode"
        color="black"
        size="md"
        variant="ghost"
        trailing-icon="i-lucide-circle-ellipsis"
        :ui="{ trailingIcon: 'text-primary' }"
        @click="emit('changeMode')"
      >
        <span class="text-left">
          <span class="block text-xs text-muted uppercase">Attending</span>
          {{ mode }}
        </span>
      </SharedButton>
      <SharedButton
        v-else-if="showHelp && !admin"
        class="hidden lg:inline-flex"
        color="black"
        size="md"
        variant="outline"
        icon="i-lucide-circle-question-mark"
        label="Need help?"
        :to="helpUrl"
      />
      <UDropdownMenu
        v-if="account"
        :items="accountMenu"
        :content="{ align: 'end' }"
      >
        <SharedButton
          class="hidden lg:inline-flex"
          color="gold"
          :ui="{ base: 'p-4' }"
          icon="i-lucide-user"
          aria-label="Account menu"
        />
      </UDropdownMenu>
    </template>

    <template #body>
      <p
        v-if="!admin"
        class="bg-muted p-4 text-sm"
      >
        Help us improve the application and your admission experience.
        <NuxtLink :to="feedbackUrl">Provide feedback</NuxtLink>.
      </p>
      <UUser
        v-if="account"
        :name="account.name"
        :description="account.email"
        :avatar="{ icon: 'i-lucide-user' }"
        :ui="{ avatar: 'bg-secondary text-default', name: 'font-bold' }"
      />
      <UNavigationMenu
        :items="mobileMenu"
        orientation="vertical"
      />
    </template>
  </UHeader>
</template>
