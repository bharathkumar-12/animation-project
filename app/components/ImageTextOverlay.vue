<template>
  <!-- Scroll driven mode -->
  <div
    v-if="scrollMode && multiBlocks"
    ref="scrollContainer"
    :style="{ height: totalHeightVh + 'vh' }"
    class="relative w-full"
  >
    <div
      ref="backgroundElement"
      class="sticky top-0 h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat"
      :style="{ backgroundImage: `url('${imageUrl}')` }"
    >
      <div
        v-for="(block, i) in normalizedBlocks"
        :key="block.id || i"
        class="absolute z-10"
        :class="positionClass(block)"
      >
        <div
          class="story-block opacity-0 overflow-hidden"
          :class="wrapperClasses"
          :ref="makeBlockRef(i)"
        >
          <template v-if="showTitle && block.title">
            <h2 :class="titleClasses">{{ block.title }}</h2>
          </template>
          <p :class="paragraphClasses">{{ block.paragraph }}</p>
        </div>
      </div>
    </div>
  </div>

  <!-- Static single / manual mode -->
  <div
    v-else
    class="relative h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat"
    :style="{ backgroundImage: `url('${imageUrl}')` }"
  >
    <div
      v-if="activeBlock"
      class="absolute z-10"
      :class="positionClass(activeBlock)"
    >
      <div :class="wrapperClasses">
        <template v-if="showTitle && activeBlock.title">
          <h2 :class="titleClasses">{{ activeBlock.title }}</h2>
        </template>
        <p :class="paragraphClasses">{{ activeBlock.paragraph }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, onMounted, onUnmounted, nextTick } from 'vue';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  // @ts-ignore
  if (process.client) gsap.registerPlugin(ScrollTrigger);

  /*********************************************************
   * Props & Types
   *********************************************************/
  export type PositionKey =
    | 'top-left'
    | 'top-center'
    | 'top-right'
    | 'center-left'
    | 'center'
    | 'center-right'
    | 'bottom-left'
    | 'bottom-center'
    | 'bottom-right';

  export interface TextBlock {
    id?: string;
    title: string;
    paragraph: string;
    position?: PositionKey;
  }

  const props = withDefaults(
    defineProps<{
      imageUrl: string;
      blocks?: TextBlock[]; // Array of narrative blocks
      defaultPosition?: PositionKey; // Fallback position
      activeIndex?: number; // Which block to show
      showTitle?: boolean; // Toggle title visibility
      blockBgClasses?: string; // Wrapper background classes
      blockPaddingClasses?: string; // Padding classes
      titleClassesOverride?: string; // Override title styling
      paragraphClassesOverride?: string; // Override paragraph styling
      textSize?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
      /* Legacy fallback props (will be ignored if blocks provided) */
      text?: string;
      position?: PositionKey;
      textColor?: string;
      backgroundColor?: string;
      /* scroll */
      scrollMode?: boolean;
      segmentVh?: number; // height (vh) each block occupies
      wipeDuration?: number; // animation seconds for in/out
      holdDuration?: number; // fully visible segment seconds
      finalFadeOut?: boolean; // fade last block out
    }>(),
    {
      defaultPosition: 'center',
      activeIndex: 0,
      showTitle: true,
      blockBgClasses: 'bg-black/60 backdrop-blur-sm rounded-lg shadow-lg',
      blockPaddingClasses: 'p-6',
      titleClassesOverride: 'text-2xl font-semibold mb-3',
      paragraphClassesOverride: 'leading-relaxed',
      textSize: 'xl',
      textColor: 'text-white',
      backgroundColor: 'bg-black/50',
      scrollMode: false,
      segmentVh: 80, // Reduced from 120 for more compact layout
      wipeDuration: 0.8, // Increased from 0.4 for smoother transitions
      holdDuration: 2.0, // Increased from 0.6 for better readability
      finalFadeOut: true,
    },
  );

  /*********************************************************
   * Derived Data & Legacy Fallback
   *********************************************************/
  // If no blocks provided, derive one from legacy single-text props so page doesn't break
  const normalizedBlocks = computed<TextBlock[]>(() => {
    if (props.blocks && props.blocks.length) return props.blocks;
    if (props.text) {
      return [{ title: '', paragraph: props.text, position: props.position }];
    }
    return [];
  });

  const activeBlock = computed(() => {
    return (
      normalizedBlocks.value[props.activeIndex] || normalizedBlocks.value[0]
    );
  });

  /*********************************************************
   * Position Helpers (classes + transform styles)
   *********************************************************/
  /* Tailwind positioning (utility classes) */
  const posClassMap: Record<PositionKey, string> = {
    'top-left': 'top-8 left-8',
    'top-center': 'top-8 left-1/2 -translate-x-1/2',
    'top-right': 'top-8 right-8',
    'center-left': 'top-1/2 left-8 -translate-y-1/2',
    center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    'center-right': 'top-1/2 right-8 -translate-y-1/2',
    'bottom-left': 'bottom-8 left-8',
    'bottom-center': 'bottom-8 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-8 right-8',
  };
  function positionClass(block?: TextBlock) {
    const p = (block?.position || props.defaultPosition) as PositionKey;
    return posClassMap[p] || posClassMap.center;
  }
  /* Provide empty style objects for static path compatibility */
  const positionStyle = computed(() => ({}));
  const transformStyle = computed(() => ({}));

  /*********************************************************
   * Styling Classes
   *********************************************************/
  const wrapperClasses = computed(() =>
    [
      props.blockBgClasses,
      props.blockPaddingClasses,
      props.textColor,
      `text-${props.textSize}`,
      'max-w-prose',
    ].join(' '),
  );

  const titleClasses = computed(() => props.titleClassesOverride);
  const paragraphClasses = computed(() => props.paragraphClassesOverride);

  /*********************************************************
   * Scroll timeline (wipe) - animate inner wrapper only
   *********************************************************/
  const multiBlocks = computed(() => normalizedBlocks.value.length > 1);
  const scrollContainer = ref<HTMLElement | null>(null);
  const backgroundElement = ref<HTMLElement | null>(null);
  const blockRefs = ref<HTMLElement[]>([]);
  function setBlockRef(el: any, i: number) {
    const target = el?.$el ? (el.$el as HTMLElement) : el;
    if (target instanceof HTMLElement) blockRefs.value[i] = target;
  }
  function makeBlockRef(i: number) {
    return (el: any) => setBlockRef(el, i);
  }
  // Computed responsive durations to keep height calc in sync
  const responsiveDurations = computed(() => {
    // @ts-ignore
    if (!process.client)
      return { wipe: props.wipeDuration, hold: props.holdDuration };
    const vwFactor = Math.min(window.innerWidth / 1440, 1.2);
    return {
      wipe: props.wipeDuration * vwFactor,
      hold: props.holdDuration * vwFactor,
    };
  });

  const totalHeightVh = computed(() => {
    return 100; // Always use single viewport height
  });
  let tl: gsap.core.Timeline | null = null;
  function clearTl() {
    if (tl) {
      tl.scrollTrigger?.kill();
      tl.kill();
      tl = null;
    }
  }
  function buildTl() {
    // @ts-ignore
    if (!process.client || !props.scrollMode || !multiBlocks.value) return;
    clearTl();

    // Initialize text blocks
    blockRefs.value.forEach((el, index) => {
      if (!el) return;
      if (index === 0) {
        // First block: start visible automatically
        gsap.set(el, { opacity: 1, clipPath: 'inset(0 0 0% 0)' });
      } else {
        // Other blocks: start hidden for scroll-based animation
        gsap.set(el, { opacity: 0, clipPath: 'inset(0 0 100% 0)' });
      }
    });

    // Initialize background and create independent fade + blur animations
    if (backgroundElement.value) {
      gsap.set(backgroundElement.value, {
        opacity: 0,
        filter: 'blur(10px)', // Start with heavy blur
      });

      // Independent fade-in + blur-to-focus animation (not tied to scroll)
      gsap.to(backgroundElement.value, {
        opacity: 1,
        filter: 'blur(0px)', // Clear focus when fully visible
        duration: 1.5, // Fixed 1.5 second fade-in
        ease: 'power2.out',
        delay: 0.2, // Small delay for smooth entry
      });

      // Independent fade-out + focus-to-blur animation (if enabled)
      if (props.finalFadeOut) {
        gsap.to(backgroundElement.value, {
          opacity: 0,
          filter: 'blur(8px)', // Blur as it fades out
          duration: 1.5, // Fixed 1.5 second fade-out
          ease: 'power2.in',
          delay: 4, // Start fade-out after 4 seconds
        });
      }
    }

    const totalPx = () => (totalHeightVh.value * window.innerHeight) / 100;
    const { wipe, hold } = responsiveDurations.value;

    tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollContainer.value,
        start: 'top top',
        end: () => '+=' + totalPx(),
        scrub: true,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -1,
      },
    });

    // Build timeline with proper spacing - skip first block since it's already visible
    const totalBlocks = normalizedBlocks.value.length;
    const totalDuration = totalBlocks * 2;

    normalizedBlocks.value.forEach((_, i) => {
      const el = blockRefs.value[i];
      if (!el) return;
      const isFirst = i === 0;
      const isLast = i === normalizedBlocks.value.length - 1;

      if (isFirst) {
        // First block: handle fade-out only (if not the last block)
        if (totalBlocks > 1) {
          const fadeOutProgress = (1 / totalBlocks) * totalDuration - wipe;
          tl!.to(
            el,
            {
              opacity: 0,
              clipPath: 'inset(0 0 100% 0)',
              duration: wipe,
              ease: 'none',
            },
            fadeOutProgress,
          );
        }
      } else {
        // Other blocks: normal scroll-based animation
        const startProgress = (i / totalBlocks) * totalDuration;
        const endProgress =
          isLast && !props.finalFadeOut
            ? totalDuration
            : ((i + 1) / totalBlocks) * totalDuration;

        // Fade in
        tl!.to(
          el,
          {
            opacity: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: wipe,
            ease: 'none',
          },
          startProgress,
        );

        // Hold
        if (hold > 0) {
          tl!.to(
            el,
            {
              opacity: 1,
              duration: hold,
              ease: 'none',
            },
            startProgress + wipe,
          );
        }

        // Fade out (if not last or if finalFadeOut is true)
        if (!isLast || props.finalFadeOut) {
          tl!.to(
            el,
            {
              opacity: 0,
              clipPath: 'inset(0 0 100% 0)',
              duration: wipe,
              ease: 'none',
            },
            endProgress - wipe,
          );
        }
      }
    });

    ScrollTrigger.refresh();
  }
  onMounted(() => {
    // @ts-ignore
    if (!process.client) return;
    nextTick(buildTl);
  });
  onUnmounted(() => clearTl());
</script>

<style scoped>
  /* No forced overrides; keep minimal */
</style>
