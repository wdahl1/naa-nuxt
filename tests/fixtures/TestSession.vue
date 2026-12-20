<script setup lang="ts">
const { execute } = await useAdmsFetch('/api/test-session', {
  immediate: useRoute().query.ssr === '1'
})
</script>

<template>
  <button @click="execute()">
    Request application
  </button>
</template>
