<template>
  <div
    ref="containerRef"
    :class="`relative h-[${
      config.styling.containerHeight
    }] ${getContainerClasses()}`"
  >
    <div class="md:hidden relative">
      <!-- Radial Blur Overlay for Mobile Image -->
      <div
        ref="mobileRadialBlurOverlay"
        class="absolute inset-0 pointer-events-none z-10"
        style="
          background: radial-gradient(
            circle at 50% 0%,
            rgba(255, 255, 255, 1) 0%,
            rgba(255, 255, 255, 0.8) 30%,
            rgba(255, 255, 255, 0) 70%
          );
          backdrop-filter: blur(0px);
          opacity: 1;
        "
      ></div>

      <img
        ref="mobileImageRef"
        :src="config.imageUrl"
        :alt="config.imageAlt"
        :class="getImageClasses()"
        class="w-full h-auto object-cover"
      />
    </div>

    <!-- Left Column -->
    <div :class="getLeftColumnClasses()">
      <template v-if="config.imagePosition === 'left'">
        <!-- Radial Blur Overlay for Enter/Exit Animation -->
        <div
          ref="radialBlurOverlay"
          class="absolute inset-0 pointer-events-none z-10"
          style="
            background: radial-gradient(
              circle at 50% 0%,
              rgba(255, 255, 255, 1) 0%,
              rgba(255, 255, 255, 0.8) 30%,
              rgba(255, 255, 255, 0) 70%
            );
            backdrop-filter: blur(0px);
            opacity: 1;
          "
        ></div>

        <img
          ref="imageRef" class="my-4"
          :src="config.imageUrl"
          :alt="config.imageAlt"
          :class="getImageClasses()"
        />
      </template>
      <template v-else>
        <component :is="getContentTag()" :class="getContentClasses()">
          {{ config.content.text }}
        </component>
      </template>
    </div>

    <!-- Right Column -->
    <div :class="getRightColumnClasses()">
      <template v-if="config.imagePosition === 'right'">
        <!-- Radial Blur Overlay for Enter/Exit Animation -->
        <div
          ref="radialBlurOverlay"
          class="absolute inset-0 pointer-events-none z-10"
          style="
            background: radial-gradient(
              circle at 50% 0%,
              rgba(255, 255, 255, 1) 0%,
              rgba(255, 255, 255, 0.8) 30%,
              rgba(255, 255, 255, 0) 70%
            );
            backdrop-filter: blur(0px);
            opacity: 1;
          "
        ></div>

        <img
          ref="imageRef" class="my-8"
          :src="config.imageUrl"
          :alt="config.imageAlt"
          :class="getImageClasses()"
        />
      </template>
      <template v-else>
        <component :is="getContentTag()" :class="getContentClasses()">
          {{ config.content.text }}
        </component>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
  import type { TwoColumnStickyConfig } from '../../config/two-column-sticky';

  // Props
  const props = defineProps<{
    config: TwoColumnStickyConfig;
  }>();

  // Template refs
  const containerRef = ref<HTMLElement>();
  const imageRef = ref<HTMLImageElement>();
  const mobileImageRef = ref<HTMLImageElement>();
  const radialBlurOverlay = ref<HTMLElement>();
  const mobileRadialBlurOverlay = ref<HTMLElement>();

  // Animation variables
  let scrollTriggerInstance: any = null;
  let mobileScrollTriggerInstance: any = null;

  // Theme constants
  const THEME_CLASSES = {
    default: {
      container: 'grid grid-cols-1 md:grid-cols-2 p-6 gap-8 relative',
      imageColumn: 'hidden md:block sticky top-0 max-h-screen overflow-hidden ',
      contentColumn: 'py-[150vh] p-8 col-span-1 md:col-span-1',
      image: 'object-fit w-full',
    },
    article: {
      container: 'grid grid-cols-1 md:grid-cols-2 p-6 gap-8 relative',
      imageColumn:
        'hidden md:block  overflow-hidden sticky top-8 max-h-[calc(100vh-4rem)]',
      contentColumn: ' p-8 py-[120vh] col-span-1 md:col-span-1',
      image: 'object-cover w-full h-full',
    },
    dark: {
      container: 'grid grid-cols-1 md:grid-cols-2 p-6 gap-8 relative',
      imageColumn:
        'hidden md:block overflow-hidden sticky top-4 max-h-[calc(100vh-2rem)] ',
      contentColumn: 'p-6 py-[120vh] col-span-1 md:col-span-1',
      image: 'object-cover w-full h-full',
    },
    minimal: {
      container: 'grid grid-cols-1 md:grid-cols-2 p-6 gap-8 relative',
      imageColumn:
        'hidden md:block sticky top-8 max-h-[calc(100vh-4rem)] overflow-hidden',
      contentColumn: ' p-8 py-[150vh] col-span-1 md:col-span-1',
      image: 'object-cover w-full h-full',
    },
  };

  // Helper functions
  const getTheme = () => props.config.styling.theme || 'default';

  const getContainerClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const customClasses = props.config.styling.containerClasses || '';
    return `${theme.container} ${customClasses}`.trim();
  };

  const getLeftColumnClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const isImageColumn = props.config.imagePosition === 'left';
    const baseClasses = isImageColumn ? theme.imageColumn : theme.contentColumn;
    const gridClasses = isImageColumn
      ? 'col-start-1 col-end-2 md:col-start-1 md:col-end-2'
      : 'col-span-1 md:col-start-1 md:col-end-2';

    return `${baseClasses} ${gridClasses}`;
  };

  const getRightColumnClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const isImageColumn = props.config.imagePosition === 'right';
    const baseClasses = isImageColumn ? theme.imageColumn : theme.contentColumn;
    const gridClasses = isImageColumn
      ? 'col-start-2 col-end-3 md:col-start-2 md:col-end-3'
      : 'col-span-1 md:col-start-2 md:col-end-3';

    return `${baseClasses} ${gridClasses}`;
  };

  const getImageClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const customClasses = props.config.styling.imageClasses || '';
    return `${theme.image} ${customClasses}`.trim();
  };

  const getContentTag = () => {
    return props.config.content.tag || 'p';
  };

  const getContentClasses = () => {
    const baseClasses = props.config.styling.contentClasses || '';
    const customClasses = props.config.content.classes || '';
    return `${baseClasses} ${customClasses}`.trim();
  };

  // Initialize GSAP animations
  const initializeAnimations = async () => {
    if (!props.config.animation) return;

    const { gsap, ScrollTrigger } = await import('gsap/all');
    gsap.registerPlugin(ScrollTrigger);

    await nextTick();

    // Desktop animation (for images in columns)
    if (containerRef.value && radialBlurOverlay.value && imageRef.value) {
      const container = containerRef.value;
      const overlay = radialBlurOverlay.value;

      // Set initial state for radial blur overlay
      gsap.set(overlay, {
        opacity: 1,
        backdropFilter: 'blur(20px)',
      });

      // Create ScrollTrigger animation for desktop
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: props.config.animation.scrub,
        markers: props.config.animation.showMarkers,
        animation: gsap
          .timeline()
          .to(overlay, {
            opacity: 0,
            backdropFilter: 'blur(0px)',
            duration: props.config.animation.duration,
            ease: props.config.animation.ease,
          })
          .to(
            overlay,
            {
              opacity: 1,
              backdropFilter: 'blur(20px)',
              duration: props.config.animation.duration,
              ease: props.config.animation.ease,
            },
            '+=0.5',
          ),
      });
    }

    // Mobile animation (for mobile image)
    if (mobileImageRef.value && mobileRadialBlurOverlay.value) {
      const mobileImage = mobileImageRef.value;
      const mobileOverlay = mobileRadialBlurOverlay.value;

      // Set initial state for mobile image (start with 0% opacity)
      gsap.set(mobileImage, {
        opacity: 0,
      });

      // Set initial state for mobile radial blur overlay
      gsap.set(mobileOverlay, {
        opacity: 1,
        backdropFilter: 'blur(20px)',
      });

      // Create ScrollTrigger animation for mobile image
      mobileScrollTriggerInstance = ScrollTrigger.create({
        trigger: mobileImage,
        start: 'top bottom',
        end: 'bottom top',
        scrub: props.config.animation.scrub,
        markers: props.config.animation.showMarkers,
        animation: gsap
          .timeline()
          // First half: Fade in image (0% to 100% opacity) and clear blur
          .to(mobileImage, {
            opacity: 1,
            duration: props.config.animation.duration,
            ease: props.config.animation.ease,
          })
          .to(
            mobileOverlay,
            {
              opacity: 0,
              backdropFilter: 'blur(0px)',
              duration: props.config.animation.duration,
              ease: props.config.animation.ease,
            },
            0,
          ) // Start at the same time as image fade in
          // Second half: Fade out image (100% to 0% opacity) and add blur back
          .to(mobileImage, {
            opacity: 0,
            duration: props.config.animation.duration,
            ease: props.config.animation.ease,
          })
          .to(
            mobileOverlay,
            {
              opacity: 1,
              backdropFilter: 'blur(20px)',
              duration: props.config.animation.duration,
              ease: props.config.animation.ease,
            },
            '<',
          ), // Start at the same time as image fade out
      });
    }
  };

  // Lifecycle
  onMounted(() => {
    initializeAnimations();
  });

  // Cleanup on unmount
  onBeforeUnmount(() => {
    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
    }
    if (mobileScrollTriggerInstance) {
      mobileScrollTriggerInstance.kill();
    }
  });
</script>
