<template>
  <!-- Static radial image (all dynamic blur/opacity animations removed) -->
  <div class="relative" :style="{ height: containerHeight }">
    <div class="sticky top-0 h-screen w-full overflow-hidden">
      <img :src="imageUrl" :alt="imageAlt" class="h-full w-full object-cover" />
      <div
        v-if="$slots.overlay"
        class="absolute inset-0 flex items-center justify-center"
      >
        <slot name="overlay" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  // Animation removed – keeping prop API for forward compatibility
  import {} from 'vue';

  interface Props {
    imageUrl: string;
    imageAlt: string;
    containerHeight: string;
    blurAmount?: number; // deprecated – no blur applied now
    reverse?: boolean; // deprecated
  }

  const props = withDefaults(defineProps<Props>(), {
    blurAmount: 0,
    reverse: false,
  });
</script>

<style scoped>
  /* Placeholder for future radial blur / opacity effects */
</style>
