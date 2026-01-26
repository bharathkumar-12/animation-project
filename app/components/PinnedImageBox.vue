<template>
  <div
    ref="pinContainer"
    :class="`relative h-[${sceneConfig.styling.containerHeight}]`"
  >
    <div
      class="relative h-screen overflow-hidden flex flex-col"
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
      <!-- Static content rendering (animations removed) -->
      <div
        v-for="(content, index) in sceneConfig.contents"
        :key="`content-${index}`"
        :class="`absolute z-10 ${sceneConfig.styling.contentClasses} ${
          index === 0 ? '' : 'opacity-0'
        }`"
        :ref="setContentRef"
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
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  gsap.registerPlugin(ScrollTrigger);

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
    fadeFactor?: number; // multiplier for transitionDuration -> actual tween duration
    segmentFactor?: number; // multiplier controlling scroll spacing per crossfade
    initialHoldFactor?: number; // fraction of fadeDuration to wait before first transition
  }

  const props = withDefaults(defineProps<Props>(), {
    sceneId: 'landscape-demo',
    containerHeight: 'h-[400vh]',
    fadeFactor: 2.2,
    segmentFactor: 1.6,
    initialHoldFactor: 0.3,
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
  const pinContainer = ref<HTMLElement | null>(null);
  const contentEls = ref<HTMLElement[]>([]);
  const setContentRef = (el: Element | ComponentPublicInstance | null) => {
    if (el instanceof HTMLElement && !contentEls.value.includes(el)) {
      contentEls.value.push(el);
    }
  };

  let ctx: gsap.Context | null = null;

  // Helper functions for content rendering
  const getContentTag = (content: any) => {
    return content.tag || 'div';
  };

  const getContentClasses = (content: any) => {
    return `font-semibold content-text ${content.classes || ''}`;
  };

  onMounted(() => {
    // Defer until DOM painted
    nextTick(() => {
      ctx = gsap.context(() => {
        if (!pinContainer.value) return;

        // Prepare elements: first visible, rest hidden below
        contentEls.value.forEach((el, i) => {
          if (i === 0) {
            gsap.set(el, { autoAlpha: 1, y: 0 });
          } else {
            gsap.set(el, { autoAlpha: 0, y: 32 });
          }
        });

        // Base fade duration from config; apply prop multiplier for customization
        const base = sceneConfig.value.animation.transitionDuration || 1;
        const fadeDuration = base * (props.fadeFactor ?? 1);
        const total = contentEls.value.length;

        // Timeline controlling sequential fade-ins over scroll
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinContainer.value,
            start: 'top top',
            end: () =>
              `+=${(sceneConfig.value.animation.readingTime || 3) * 800}`,
            scrub: true,
            pin: true,
            pinSpacing: true, // set to false if you don't want extra space after section
            markers: sceneConfig.value.animation.showMarkers || false,
          },
        });

        // Crossfade: each next paragraph fades in while previous fades out
        const segments = contentEls.value.length - 1;
        // Scroll distance per transition (longer than fade to allow full crossfade before next starts)
        const segDuration = fadeDuration * (props.segmentFactor ?? 1.6);
        const initialHold = fadeDuration * (props.initialHoldFactor ?? 0);

        for (let i = 1; i < contentEls.value.length; i++) {
          const prev = contentEls.value[i - 1];
          const curr = contentEls.value[i];
          if (!prev || !curr) continue;
          const at = initialHold + (i - 1) * segDuration;
          tl.to(
            prev as HTMLElement,
            {
              autoAlpha: 0,
              y: -16,
              duration: fadeDuration,
              ease: 'power2.inOut',
            },
            at,
          );
          tl.to(
            curr as HTMLElement,
            {
              autoAlpha: 1,
              y: 0,
              duration: fadeDuration,
              ease: 'power2.inOut',
            },
            at,
          ); // simultaneous for smooth crossfade
        }
      }, pinContainer);
    });
  });

  onUnmounted(() => {
    if (ctx) ctx.revert();
  });
</script>

<style scoped>
  /* Additional subtle enhancement if JS disabled */
  .content-text {
    transition: opacity 1s ease, transform 1s ease;
  }
</style>
