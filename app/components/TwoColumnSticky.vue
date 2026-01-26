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
          ref="imageRef"
          class="my-4"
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
          ref="imageRef"
          class="my-8"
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

  const props = defineProps<{ config: TwoColumnStickyConfig }>();

  // Refs
  const containerRef = ref<HTMLElement | null>(null);
  const imageRef = ref<HTMLImageElement | null>(null);
  const mobileImageRef = ref<HTMLImageElement | null>(null);
  const radialBlurOverlay = ref<HTMLElement | null>(null);
  const mobileRadialBlurOverlay = ref<HTMLElement | null>(null);

  // Theme map (same as original)
  const THEME_CLASSES: Record<string, any> = {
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

  const getTheme = () => props.config.styling.theme || 'default';
  const getContainerClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const custom = props.config.styling.containerClasses || '';
    return `${theme.container} ${custom}`.trim();
  };
  const getLeftColumnClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const isImage = props.config.imagePosition === 'left';
    const base = isImage ? theme.imageColumn : theme.contentColumn;
    const grid = isImage
      ? 'col-start-1 col-end-2 md:col-start-1 md:col-end-2'
      : 'col-span-1 md:col-start-1 md:col-end-2';
    return `${base} ${grid}`;
  };
  const getRightColumnClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const isImage = props.config.imagePosition === 'right';
    const base = isImage ? theme.imageColumn : theme.contentColumn;
    const grid = isImage
      ? 'col-start-2 col-end-3 md:col-start-2 md:col-end-3'
      : 'col-span-1 md:col-start-2 md:col-end-3';
    return `${base} ${grid}`;
  };
  const getImageClasses = () => {
    const theme = THEME_CLASSES[getTheme()];
    const custom = props.config.styling.imageClasses || '';
    return `${theme.image} ${custom}`.trim();
  };
  const getContentTag = () => props.config.content.tag || 'p';
  const getContentClasses = () => {
    const base = props.config.styling.contentClasses || '';
    const custom = props.config.content.classes || '';
    return `${base} ${custom}`.trim();
  };

  // Animation refs
  let desktopST: any = null;
  let mobileST: any = null;
  let mm: any = null;

  const initializeAnimations = async () => {
    if (!props.config.animation) return;
    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);
    await nextTick();

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const anim = props.config.animation;

    mm = ScrollTrigger.matchMedia({
      '(min-width: 768px)': () => {
        if (!containerRef.value || !radialBlurOverlay.value || !imageRef.value)
          return;
        const overlay = radialBlurOverlay.value;
        gsap.set(overlay, { opacity: 1, backdropFilter: 'blur(18px)' });
        desktopST = ScrollTrigger.create({
          trigger: containerRef.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: anim.scrub,
          markers: anim.showMarkers,
          fastScrollEnd: true,
          animation: gsap
            .timeline()
            .to(overlay, {
              opacity: reduced ? 0.2 : 0,
              backdropFilter: 'blur(0px)',
              duration: anim.duration,
              ease: anim.ease,
            })
            .to(
              overlay,
              {
                opacity: 1,
                backdropFilter: 'blur(18px)',
                duration: anim.duration,
                ease: anim.ease,
              },
              '+=0.4',
            ),
        });
      },
      '(max-width: 767px)': () => {
        if (!mobileImageRef.value || !mobileRadialBlurOverlay.value) return;
        const img = mobileImageRef.value;
        const overlay = mobileRadialBlurOverlay.value;
        gsap.set(img, { opacity: 0.15 });
        gsap.set(overlay, { opacity: 1, backdropFilter: 'blur(12px)' });
        mobileST = ScrollTrigger.create({
          trigger: img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          markers: false,
          fastScrollEnd: true,
          animation: gsap
            .timeline()
            .to(img, {
              opacity: reduced ? 0.85 : 1,
              duration: anim.duration * 0.8,
              ease: 'linear',
            })
            .to(
              overlay,
              {
                opacity: 0,
                backdropFilter: 'blur(0px)',
                duration: anim.duration * 0.8,
                ease: 'linear',
              },
              0,
            )
            .to(img, {
              opacity: 0.15,
              duration: anim.duration * 0.8,
              ease: 'linear',
            })
            .to(
              overlay,
              {
                opacity: 1,
                backdropFilter: 'blur(12px)',
                duration: anim.duration * 0.8,
                ease: 'linear',
              },
              '<',
            ),
        });
      },
    });
  };

  onMounted(() => {
    initializeAnimations();
  });

  onBeforeUnmount(() => {
    desktopST && desktopST.kill();
    mobileST && mobileST.kill();
    mm && mm.revert && mm.revert();
  });
</script>
