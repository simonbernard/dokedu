<script setup lang="ts">
const studentId = useRoute().params.id as string
await navigateTo(`/students/${studentId}/competences`)
</script>

<template>
  <div></div>
</template>
