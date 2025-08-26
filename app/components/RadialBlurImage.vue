<template>
  <div ref="containerRef" class="relative" :style="{ height: containerHeight }">
    <!-- Sticky Image Container -->
    <div class="sticky top-0 h-screen w-full overflow-hidden">
      <img
        ref="imageRef"
        :src="imageUrl"
        :alt="imageAlt"
        class="h-full w-full object-cover transition-opacity duration-300 ease-out"
        :style="{
          filter: `blur(${currentBlur}px)`,
          opacity: imageOpacity,
        }"
      />

      <!-- Optional overlay content -->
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
  import { ref, onMounted, onUnmounted } from 'vue';

  interface Props {
    imageUrl: string;
    imageAlt: string;
    containerHeight: string;
    blurAmount?: number;
    reverse?: boolean;
  }

  const props = withDefaults(defineProps<Props>(), {
    blurAmount: 8,
    reverse: false,
  });

  // @ts-ignore - Nuxt auto-imports
  const { $gsap, $ScrollTrigger } = useNuxtApp();

  const containerRef = ref<HTMLElement>();
  const imageRef = ref<HTMLImageElement>();

  // Simple opacity and blur animation
  const currentBlur = ref(props.blurAmount * 0.9); // Start at 90% blur
  const imageOpacity = ref(0.1); // Start at 10%

  onMounted(() => {
    if (!containerRef.value || !imageRef.value) return;

    // Simple scroll trigger for minimal opacity and blur animation
    const scrollTrigger = $ScrollTrigger.create({
      trigger: containerRef.value,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        // Simple curves that peak/dip at 50% scroll
        // Using a parabolic curve that goes from 0 to 1 back to 0
        const curve = 1 - Math.pow(2 * progress - 1, 2); // Parabola from 0 to 1 back to 0

        // Opacity: 10% -> 100% -> 10%
        imageOpacity.value = 0.1 + curve * 0.9; // Map to 10% - 100%

        // Blur: 90% -> 0% -> 90%
        // Inverse of the opacity curve
        const blurCurve = 1 - curve; // Inverted parabola from 1 to 0 back to 1
        currentBlur.value = props.blurAmount * (0.9 * blurCurve); // Map to 90% - 0% - 90%
      },
    });

    // Cleanup on unmount
    onUnmounted(() => {
      scrollTrigger.kill();
    });
  });
</script>
