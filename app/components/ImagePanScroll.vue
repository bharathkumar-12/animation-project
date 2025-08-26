<template>
  <div ref="panContainer" class="relative" :style="{ height: containerHeight }">
    <div
      class="h-screen sticky top-0 overflow-hidden"
      :class="containerClasses"
    >
      <img
        ref="panImage"
        :src="imageUrl"
        :alt="imageAlt"
        class="h-full object-cover"
        :style="{ width: imageWidth + '%', minWidth: imageWidth + '%' }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  interface ImagePanScrollProps {
    imageUrl: string;
    imageAlt?: string;
    containerHeight?: string;
    containerClasses?: string;
    imageWidth?: number;
    panAmount?: number;
    scrollTriggerStart?: string;
    scrollTriggerEnd?: string;
    showMarkers?: boolean;
    scrubValue?: boolean | number;
  }

  const props = withDefaults(defineProps<ImagePanScrollProps>(), {
    imageAlt: 'Pan scroll image',
    containerHeight: '300vh',
    containerClasses: 'bg-emerald-200',
    imageWidth: 300,
    panAmount: -66.67,
    scrollTriggerStart: 'top top',
    scrollTriggerEnd: 'bottom bottom',
    showMarkers: false,
    scrubValue: true,
  });

  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // Template refs for pan effect
  const panContainer = ref<HTMLElement>();
  const panImage = ref<HTMLImageElement>();

  // Initialize pan animation on mount
  onMounted(() => {
    if (panContainer.value && panImage.value) {
      gsap.fromTo(
        panImage.value,
        {
          x: '0%',
        },
        {
          x: `${props.panAmount}%`,
          ease: 'none',
          scrollTrigger: {
            trigger: panContainer.value,
            start: props.scrollTriggerStart,
            end: props.scrollTriggerEnd,
            scrub: props.scrubValue,
            markers: props.showMarkers,
          },
        },
      );
    }
  });
</script>
