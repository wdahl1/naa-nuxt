<script setup lang="ts">
defineProps<{ stacked?: boolean }>()
</script>

<template>
  <p
    class="flex bg-default"
    :class="stacked ? 'flex-col items-start gap-4' : 'flex-wrap items-center gap-x-4 gap-y-2 border-b border-default py-6'"
  >
    <strong>Pursuing a graduate degree?</strong>
    <ULink
      to="https://webapp4.asu.edu/dgsadmissions/Index.jsp"
      target="_blank"
      aria-label="Apply here for graduate admission (opens in a new tab)"
      class="text-primary underline"
    >
      Apply here
    </ULink>
  </p>
</template>
