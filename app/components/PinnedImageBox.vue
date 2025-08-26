<template>
  <div
    ref="pinContainer"
    :class="`relative h-[${sceneConfig.styling.containerHeight}]`"
  >
    <div
      class="sticky top-0 h-screen overflow-hidden flex flex-col"
      :class="sceneConfig.styling.containerClasses"
    >
      <!-- Background Image -->
      <img
        :src="sceneConfig.imageUrl"
        :alt="sceneConfig.imageAlt"
        class="object-cover w-full h-full"
      />

      <!-- Radial Blur Ending Effect -->
      <div
        ref="radialBlurOverlay"
        class="absolute inset-0 pointer-events-none radial-blur-overlay"
      ></div>

      <!-- Animated Content Overlays -->
      <div
        v-for="(content, index) in sceneConfig.contents"
        :key="`content-${index}`"
        :ref="(el) => setContentRef(el, index)"
        :class="`absolute ${sceneConfig.styling.contentClasses}`"
        class="wipe-element"
      >
        <component
          :is="getContentTag(content)"
          :class="getContentClasses(content)"
        >
          {{ content.text }}
        </component>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import {
    ref,
    onMounted,
    onUnmounted,
    nextTick,
    computed,
    type ComponentPublicInstance,
  } from 'vue';
  import {
    pinnedBoxConfigs,
    type PinnedBoxConfig,
  } from '../../config/pinned-boxes';

  interface ContentItem {
    text: string;
    effect: 'wipe' | 'dissolve';
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
    classes?: string;
  }

  // Create a deep partial type for the config
  type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
  };

  // Props - can accept either a config ID or deep partial configuration
  interface Props {
    sceneId?: string;
    config?: DeepPartial<PinnedBoxConfig>;
    containerHeight?: string;
  }

  const props = withDefaults(defineProps<Props>(), {
    sceneId: 'landscape-demo',
    containerHeight: 'h-[400vh]',
  });

  // Computed configuration that merges predefined config with props
  const sceneConfig = computed(() => {
    // Create a default config as fallback
    const defaultConfig: PinnedBoxConfig = {
      id: 'default',
      imageUrl:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1740&q=80',
      imageAlt: 'Default background',
      contents: [
        { text: 'Default content', effect: 'wipe' as const, tag: 'p' as const },
      ],
      styling: {
        containerHeight: '400vh',
        containerClasses: 'bg-red-400',
        contentClasses:
          'text-lg md:text-3xl left-0 lg:w-1/2 bottom-[100px] p-4 bg-blue-400',
      },
      animation: {
        duration: 2.5,
        ease: 'power2.inOut',
        scrub: 1,
        readingTime: 2.5,
        transitionDuration: 1,
        showMarkers: true,
      },
    };

    // Get base config, with fallback to default
    const baseConfig =
      pinnedBoxConfigs[props.sceneId || 'landscape-demo'] || defaultConfig;

    // Merge with any custom config passed from parent
    const mergedConfig: PinnedBoxConfig = {
      id: props.config?.id || baseConfig.id,
      imageUrl: props.config?.imageUrl || baseConfig.imageUrl,
      imageAlt: props.config?.imageAlt || baseConfig.imageAlt,
      contents:
        (props.config?.contents as ContentItem[]) || baseConfig.contents,
      // Deep merge nested objects
      styling: {
        containerHeight: props.containerHeight
          .replace('h-[', '')
          .replace(']', ''),
        containerClasses:
          props.config?.styling?.containerClasses ||
          baseConfig.styling.containerClasses,
        contentClasses:
          props.config?.styling?.contentClasses ||
          baseConfig.styling.contentClasses,
      },
      animation: {
        duration:
          props.config?.animation?.duration || baseConfig.animation.duration,
        ease: props.config?.animation?.ease || baseConfig.animation.ease,
        scrub: props.config?.animation?.scrub || baseConfig.animation.scrub,
        readingTime:
          props.config?.animation?.readingTime ||
          baseConfig.animation.readingTime,
        transitionDuration:
          props.config?.animation?.transitionDuration ||
          baseConfig.animation.transitionDuration,
        showMarkers:
          props.config?.animation?.showMarkers !== undefined
            ? props.config.animation.showMarkers
            : baseConfig.animation.showMarkers,
      },
    };

    return mergedConfig;
  });

  // Template refs
  const pinContainer = ref<HTMLElement>();
  const contentRefs = ref<HTMLElement[]>([]);
  const radialBlurOverlay = ref<HTMLElement>();

  // GSAP variables
  let scrollTriggerInstance: any = null;
  let timeline: any = null;

  // Function to set content refs
  const setContentRef = (
    el: Element | ComponentPublicInstance | null,
    index: number,
  ) => {
    if (el && el instanceof HTMLElement) {
      contentRefs.value[index] = el;
    }
  };

  // Helper functions for content rendering
  const getContentTag = (content: any) => {
    return content.tag || 'div';
  };

  const getContentClasses = (content: any) => {
    return `font-semibold content-text ${content.classes || ''}`;
  };

  onMounted(async () => {
    // Try to access GSAP from the global context
    // In Nuxt, useNuxtApp should be auto-imported
    try {
      // @ts-ignore - Nuxt auto-imports
      const { $gsap } = useNuxtApp();

      if (!$gsap || !pinContainer.value) {
        console.warn('GSAP not available or container not mounted');
        return;
      }

      const gsap = $gsap;

      // Import ScrollTrigger from gsap
      const ScrollTrigger = await import('gsap/ScrollTrigger').then(
        (module) => module.default,
      );
      gsap.registerPlugin(ScrollTrigger);

      // Wait for next tick to ensure all refs are set
      await nextTick();

      // Validate all elements are available
      const allElements = contentRefs.value.filter(Boolean);
      if (allElements.length !== sceneConfig.value.contents.length) {
        console.warn('Not all content elements are available');
        return;
      }

      console.log('Setting up GSAP animations for scene:', props.sceneId);

      // Clear any existing GSAP properties
      gsap.set(allElements, { clearProps: 'all' });

      // Set initial states - show only first content
      if (allElements[0]) {
        gsap.set(allElements[0], {
          opacity: 1,
          scale: 1,
          clipPath: 'inset(0% 0 0 0)',
          filter: 'blur(0px) brightness(1)',
        });
      }

      // Set initial state for radial blur overlay (hidden)
      if (radialBlurOverlay.value) {
        gsap.set(radialBlurOverlay.value, {
          opacity: 0,
          scale: 0.5,
          transformOrigin: 'top center',
          background:
            'radial-gradient(ellipse at top center, transparent 0%, transparent 50%, rgba(255, 255, 255, 0.9) 100%)',
        });
      }

      // Hide other content initially
      for (let i = 1; i < allElements.length; i++) {
        const element = allElements[i];
        if (!element) continue;

        const content = sceneConfig.value.contents[i];
        if (content && content.effect === 'wipe') {
          gsap.set(element, {
            opacity: 1,
            scale: 0.95,
            clipPath: 'inset(100% 0 0 0)',
            filter: 'blur(0px) brightness(1)',
          });
        } else {
          gsap.set(element, {
            opacity: 0,
            scale: 0.95,
            clipPath: 'inset(0% 0 0 0)',
            filter: 'blur(8px) brightness(0.3)',
          });
        }
      }

      // Create timeline
      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: pinContainer.value,
          start: 'top top',
          end: 'bottom bottom',
          pin: pinContainer.value.querySelector('.sticky'),
          scrub: sceneConfig.value.animation.scrub,
          anticipatePin: 1,
          markers: sceneConfig.value.animation.showMarkers,
          onRefresh: (self: any) => {
            scrollTriggerInstance = self;
          },
          onUpdate: (self: any) => {
            console.log('Scroll progress:', self.progress);
          },
        },
      });

      // Create animations for each content transition
      let currentTime = sceneConfig.value.animation.readingTime;

      for (let i = 0; i < allElements.length - 1; i++) {
        const currentContent = allElements[i];
        const nextContent = allElements[i + 1];
        const nextContentData = sceneConfig.value.contents[i + 1];

        if (!currentContent || !nextContent || !nextContentData) continue;

        // Animate current content out with enhanced multi-level effect
        const currentContentData = sceneConfig.value.contents[i];
        if (currentContentData && currentContentData.effect === 'wipe') {
          // Enhanced multi-level wipe-out animation
          const wipeOutTimeline = gsap.timeline();

          // Stage 1: Start reducing opacity and begin clipping from top
          wipeOutTimeline.to(currentContent, {
            opacity: 0.8,
            clipPath: 'inset(25% 0 0 0)',
            filter: 'blur(1px) brightness(0.9)',
            duration: sceneConfig.value.animation.transitionDuration * 0.2,
            ease: 'power2.in',
          });

          // Stage 2: Continue reducing opacity (50% clipped)
          wipeOutTimeline.to(currentContent, {
            opacity: 0.6,
            scale: 0.98,
            clipPath: 'inset(50% 0 0 0)',
            filter: 'blur(2px) brightness(0.8)',
            duration: sceneConfig.value.animation.transitionDuration * 0.3,
            ease: 'power2.in',
          });

          // Stage 3: Further reduction (75% clipped)
          wipeOutTimeline.to(currentContent, {
            opacity: 0.4,
            clipPath: 'inset(75% 0 0 0)',
            filter: 'blur(3px) brightness(0.6)',
            duration: sceneConfig.value.animation.transitionDuration * 0.3,
            ease: 'power2.in',
          });

          // Stage 4: Final fade out (completely clipped)
          wipeOutTimeline.to(currentContent, {
            opacity: 0,
            scale: 0.95,
            clipPath: 'inset(100% 0 0 0)',
            filter: 'blur(4px) brightness(0.3)',
            duration: sceneConfig.value.animation.transitionDuration * 0.2,
            ease: 'power3.in',
          });

          // Add the wipe-out timeline to the main timeline
          timeline.add(wipeOutTimeline, currentTime);
        } else {
          // Standard dissolve-out animation for non-wipe effects
          timeline.to(
            currentContent,
            {
              opacity: 0,
              scale: 0.95,
              clipPath: 'inset(0 0 100% 0)',
              filter: 'blur(8px) brightness(0.3)',
              duration: sceneConfig.value.animation.transitionDuration,
              ease: 'power3.in',
            },
            currentTime,
          );
        }

        // Animate next content in based on its effect
        if (nextContentData.effect === 'wipe') {
          // Enhanced multi-level wipe animation
          const wipeTimeline = gsap.timeline();

          // Stage 1: Start with element hidden and low opacity
          gsap.set(nextContent, {
            opacity: 0.2,
            scale: 0.9,
            clipPath: 'inset(0 0 100% 0)', // Start from bottom
            filter: 'blur(4px) brightness(0.6)',
          });

          // Stage 2: Gradually reveal with increasing opacity (25% reveal)
          wipeTimeline.to(nextContent, {
            opacity: 0.4,
            clipPath: 'inset(0 0 75% 0)',
            filter: 'blur(3px) brightness(0.7)',
            duration: sceneConfig.value.animation.transitionDuration * 0.3,
            ease: 'power2.out',
          });

          // Stage 3: Continue reveal with more opacity (50% reveal)
          wipeTimeline.to(nextContent, {
            opacity: 0.6,
            scale: 0.95,
            clipPath: 'inset(0 0 50% 0)',
            filter: 'blur(2px) brightness(0.8)',
            duration: sceneConfig.value.animation.transitionDuration * 0.3,
            ease: 'power2.out',
          });

          // Stage 4: Near full reveal (75% reveal)
          wipeTimeline.to(nextContent, {
            opacity: 0.8,
            clipPath: 'inset(0 0 25% 0)',
            filter: 'blur(1px) brightness(0.9)',
            duration: sceneConfig.value.animation.transitionDuration * 0.2,
            ease: 'power2.out',
          });

          // Stage 5: Full reveal with complete opacity
          wipeTimeline.to(nextContent, {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0 0 0% 0)',
            filter: 'blur(0px) brightness(1)',
            duration: sceneConfig.value.animation.transitionDuration * 0.2,
            ease: 'power3.out',
          });

          // Add the wipe timeline to the main timeline
          timeline.add(wipeTimeline, currentTime + 0.5);
        } else {
          timeline.fromTo(
            nextContent,
            {
              opacity: 0,
              scale: 0.95,
              clipPath: 'inset(0% 0 0 0)',
              filter: 'blur(8px) brightness(0.3)',
            },
            {
              opacity: 1,
              scale: 1,
              clipPath: 'inset(0% 0 0 0)',
              filter: 'blur(0px) brightness(1)',
              duration: sceneConfig.value.animation.transitionDuration,
              ease: 'power3.out',
            },
            currentTime + 0.5,
          );
        }

        currentTime += sceneConfig.value.animation.readingTime;
      }

      // Add final reading time for last content
      timeline.to(
        {},
        { duration: sceneConfig.value.animation.readingTime },
        currentTime,
      );

      // Add radial blur ending effect
      const endTime = currentTime + sceneConfig.value.animation.readingTime;

      if (radialBlurOverlay.value) {
        // Create a beautiful radial blur transition from top center
        timeline.to(
          radialBlurOverlay.value,
          {
            opacity: 1,
            scale: 2.5,
            transformOrigin: 'top center',
            background:
              'radial-gradient(ellipse at top center, transparent 0%, transparent 20%, rgba(255, 255, 255, 0.4) 40%, rgba(255, 255, 255, 0.8) 70%, rgba(255, 255, 255, 1) 100%)',
            backdropFilter: 'blur(4px)',
            duration: 1.5,
            ease: 'power2.inOut',
          },
          endTime,
        );

        // Final white blur crescendo from top center
        timeline.to(
          radialBlurOverlay.value,
          {
            opacity: 1,
            scale: 4,
            transformOrigin: 'top center',
            background:
              'radial-gradient(ellipse at top center, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.9) 30%, rgba(255, 255, 255, 1) 60%)',
            backdropFilter: 'blur(12px)',
            duration: 1,
            ease: 'power3.out',
          },
          endTime + 1.2,
        );
      }

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.refresh();
    } catch (error) {
      console.error('Error setting up GSAP animations:', error);
    }
  });

  onUnmounted(() => {
    console.log('Cleaning up GSAP animations for scene:', props.sceneId);

    // Cleanup
    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
      scrollTriggerInstance = null;
    }

    if (timeline) {
      timeline.kill();
      timeline = null;
    }

    // Note: GSAP cleanup is handled by the ScrollTrigger.kill() above
  });
</script>

<style scoped>
  /* Enhanced GPU acceleration for animations */
  .absolute {
    will-change: transform, opacity, clip-path, filter;
    backface-visibility: hidden;
    perspective: 1000px;
    transform: translateZ(0);
    -webkit-transform: translateZ(0);
    -webkit-backface-visibility: hidden;
    -webkit-perspective: 1000px;
  }

  /* Ensure smooth clip-path animations */
  .absolute {
    -webkit-clip-path: inset(0 0 0 0);
    clip-path: inset(0 0 0 0);
  }

  /* Enhanced wipe element styling for multi-level effects */
  .wipe-element {
    /* Enable hardware acceleration */
    transform: translate3d(0, 0, 0);

    /* Smooth transitions for all properties */
    transition-property: opacity, filter, clip-path, transform;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);

    /* Optimize for clip-path animations */
    -webkit-clip-path: inset(0 0 0 0);
    clip-path: inset(0 0 0 0);

    /* Layer composition optimization */
    isolation: isolate;
    contain: layout style paint;
  }

  /* Text content styling for better visual hierarchy during wipe */
  .content-text {
    /* Text rendering optimization */
    text-rendering: optimizeSpeed;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    /* Prevent text selection during animations */
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;

    /* Optimize text layout during transitions */
    transform: translateZ(0);
    backface-visibility: hidden;
  }

  /* Progressive enhancement for reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .wipe-element {
      transition-duration: 0.3s;
    }
  }

  /* Radial blur overlay for ending effect */
  .radial-blur-overlay {
    /* GPU acceleration and positioning */
    transform: translate3d(0, 0, 0);
    transform-origin: top center;
    will-change: transform, opacity, background;
    backface-visibility: hidden;

    /* Initial state - hidden */
    opacity: 0;
    scale: 0.5;

    /* Smooth transitions */
    transition-property: opacity, transform, background;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);

    /* Blend mode for beautiful overlay effect */
    mix-blend-mode: normal;

    /* Ensure it's above content but below any UI elements */
    z-index: 10;

    /* Smooth gradient background starting from top center */
    background: radial-gradient(
      ellipse at top center,
      transparent 0%,
      transparent 50%,
      rgba(255, 255, 255, 0.9) 100%
    );

    /* Backdrop filter for additional blur effect */
    backdrop-filter: blur(0px);
    -webkit-backdrop-filter: blur(0px);

    /* Optimize rendering */
    contain: layout style paint;
  }

  /* Animation states for radial blur */
  .radial-blur-overlay.active {
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
</style>
