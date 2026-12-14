<script setup lang="ts">
// Sets data-motion on <html> before first paint so the page never flashes the wrong layout.
useHead({ script: [{ innerHTML: MOTION_BOOT_SCRIPT, tagPosition: 'head' }] });
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
