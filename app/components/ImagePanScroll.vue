<template>
  <!-- Static pan container (all scroll-driven pan animations removed) -->
  <div class="relative" :style="{ height: containerHeight }">
    <div
      class="h-screen sticky top-0 overflow-hidden"
      :class="containerClasses"
    >
      <img :src="imageUrl" :alt="imageAlt" class="h-full w-full object-cover" />
    </div>
  </div>
</template>

<script setup lang="ts">
  // All animation code removed – component kept minimal & static
  import {} from 'vue';

  interface ImagePanScrollProps {
    imageUrl: string;
    imageAlt?: string;
    containerHeight?: string;
    containerClasses?: string;
    /* Retained for API compatibility (now unused) */
    imageWidth?: number; // deprecated – image now fills container
    panAmount?: number; // deprecated – no pan applied
    scrollTriggerStart?: string; // deprecated
    scrollTriggerEnd?: string; // deprecated
    showMarkers?: boolean; // deprecated
    scrubValue?: boolean | number; // deprecated
  }

  const props = withDefaults(defineProps<ImagePanScrollProps>(), {
    imageAlt: 'Pan scroll image',
    containerHeight: '300vh',
    containerClasses: 'bg-emerald-200',
    imageWidth: 100,
    panAmount: 0,
    scrollTriggerStart: 'top top',
    scrollTriggerEnd: 'bottom bottom',
    showMarkers: false,
    scrubValue: false,
  });
  // No animation logic retained – future animation hooks can be re-added here
</script>

<style scoped>
  /* Removed animation styles intentionally – placeholder for future effects */
</style>
