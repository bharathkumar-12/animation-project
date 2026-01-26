<template>
  <!-- Scroll driven mode: pin image + advance blocks as user scrolls -->
  <template v-if="scrollMode && multiBlocks">
    <div
      ref="pinEl"
      class="relative w-full h-screen overflow-hidden bg-cover bg-center bg-no-repeat"
      :style="{ backgroundImage: `url('${imageUrl}')` }"
    >
      <div
        v-if="activeBlock"
        :key="`scrollpin-${internalActiveIndex}-${activeBlock.id || 'default'}`"
        class="absolute z-10"
        :class="positionClass(activeBlock)"
      >
        <div class="story-block overflow-hidden" :class="wrapperClasses">
          <template v-if="showTitle && activeBlock.title">
            <h2 :class="titleClasses">{{ activeBlock.title }}</h2>
          </template>
          <div
            :class="['paragraph-fader', { revealed }]"
            v-if="paragraphLines.length"
          >
            <p
              v-for="(line, idx) in paragraphLines"
              :key="`p-${idx}`"
              :class="[paragraphClasses, 'fade-line']"
              :style="lineStyle(idx)"
            >
              {{ line }}
            </p>
          </div>
          <p v-else :class="paragraphClasses">{{ activeBlock.paragraph }}</p>
        </div>
      </div>
    </div>
    <!-- spacer drives scroll distance (N-1 screens) -->
    <div :style="{ height: extraScrollHeight }" aria-hidden="true"></div>
  </template>

  <!-- Static single / manual mode -->
  <div
    v-else
    class="relative h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat"
    :style="{ backgroundImage: `url('${imageUrl}')` }"
  >
    <div
      v-if="activeBlock"
      :key="`static-${internalActiveIndex}-${activeBlock.id || 'default'}`"
      class="absolute z-10"
      :class="positionClass(activeBlock)"
    >
      <div :class="wrapperClasses">
        <template v-if="showTitle && activeBlock.title">
          <h2 :class="titleClasses">{{ activeBlock.title }}</h2>
        </template>
        <div
          :class="['paragraph-fader', { revealed }]"
          v-if="paragraphLines.length"
        >
          <p
            v-for="(line, idx) in paragraphLines"
            :key="`p-${idx}`"
            :class="[paragraphClasses, 'fade-line']"
            :style="lineStyle(idx)"
          >
            {{ line }}
          </p>
        </div>
        <p v-else :class="paragraphClasses">{{ activeBlock.paragraph }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import {
    computed,
    ref,
    onMounted,
    watch,
    onBeforeUnmount,
    nextTick,
  } from 'vue';
  // @ts-ignore - Nuxt provides this alias at build time
  import { useNuxtApp } from '#app';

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
      activeIndex?: number; // Which block to show (external control when not scrollMode)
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
    }>(),
    {
      defaultPosition: 'center',
      activeIndex: 0,
      showTitle: true,
      blockBgClasses: 'bg-black/60 rounded-lg shadow-lg',
      blockPaddingClasses: 'p-6',
      titleClassesOverride: 'text-2xl font-semibold mb-3',
      paragraphClassesOverride: 'leading-relaxed',
      textSize: 'xl',
      textColor: 'text-white',
      backgroundColor: 'bg-black/50',
      scrollMode: false,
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

  /*********************************************************
   * Active index (external prop OR internally managed when scrollMode)
   *********************************************************/
  const internalActiveIndex = ref(props.activeIndex || 0);
  const activeBlock = computed(() => {
    return (
      normalizedBlocks.value[internalActiveIndex.value] ||
      normalizedBlocks.value[0]
    );
  });
  watch(
    () => props.activeIndex,
    (v) => {
      if (!props.scrollMode) internalActiveIndex.value = v || 0;
    },
  );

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
   * Static display only - no scroll or animation logic
   *********************************************************/
  const multiBlocks = computed(() => normalizedBlocks.value.length > 1);

  /*********************************************************
   * Paragraph line splitting & fade-in logic
   *********************************************************/
  // Split paragraphs by double line-break OR single line-break as fallback
  const paragraphLines = computed(() => {
    const text = activeBlock.value?.paragraph || '';
    // Prefer double newlines to designate distinct paragraphs; fallback to single if only one block
    if (!text) return [] as string[];
    const byDouble = text
      .split(/\n{2,}/)
      .map((t) => t.trim())
      .filter(Boolean);
    if (byDouble.length > 1) return byDouble;
    // If only one segment, try single newlines for graceful splitting (author might have used single breaks)
    const bySingle = text
      .split(/\n+/)
      .map((t) => t.trim())
      .filter(Boolean);
    if (bySingle.length > 1) return bySingle;
    return [] as string[]; // Return empty to signal we should use original single <p>
  });

  const revealed = ref(false);
  const baseDelay = 0.4; // seconds initial delay
  const stepDelay = 0.9; // seconds between lines (gentle & slow)
  const duration = 1.6; // seconds per line fade duration

  function lineStyle(idx: number) {
    const delay = baseDelay + idx * stepDelay;
    return {
      transitionDelay: `${delay}s`,
      transitionDuration: `${duration}s`,
    } as Record<string, string>;
  }

  function triggerReveal() {
    revealed.value = false; // reset
    // Next microtask to allow DOM paint before enabling transitions
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        revealed.value = true;
      });
    });
  }

  onMounted(() => {
    triggerReveal();
  });

  // Re-trigger when active block changes
  watch(
    () => internalActiveIndex.value,
    () => {
      triggerReveal();
    },
  );

  /*********************************************************
   * Scroll-driven mode (GSAP ScrollTrigger pin + index calculation)
   *********************************************************/
  const pinEl = ref<HTMLElement | null>(null);
  const extraScrollHeight = computed(
    () => `${Math.max(0, normalizedBlocks.value.length - 1) * 100}vh`,
  );
  let scrollTriggerInstance: any = null;

  function setupScrollTrigger() {
    const nuxtApp = useNuxtApp();
    const gsap = (nuxtApp as any).$gsap;
    const ScrollTrigger = (nuxtApp as any).$ScrollTrigger;
    if (!gsap || !ScrollTrigger || !pinEl.value) return;

    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
      scrollTriggerInstance = null;
    }

    const total = normalizedBlocks.value.length;
    if (total < 2) return;

    scrollTriggerInstance = ScrollTrigger.create({
      trigger: pinEl.value,
      start: 'top top',
      end: () => `+=${window.innerHeight * (total - 1)}`,
      pin: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self: any) => {
        const segment = 1 / (total - 1 || 1);
        let idx = Math.round(self.progress / segment);
        idx = Math.min(total - 1, Math.max(0, idx));
        if (internalActiveIndex.value !== idx) {
          internalActiveIndex.value = idx;
        }
      },
    });
  }

  onMounted(() => {
    if (props.scrollMode && multiBlocks.value) {
      nextTick(() => setupScrollTrigger());
    }
  });

  watch(
    () => [props.scrollMode, normalizedBlocks.value.length],
    () => {
      if (typeof window === 'undefined') return;
      if (props.scrollMode && multiBlocks.value) {
        nextTick(() => setupScrollTrigger());
      } else if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
        scrollTriggerInstance = null;
      }
    },
  );

  onBeforeUnmount(() => {
    if (scrollTriggerInstance) scrollTriggerInstance.kill();
  });
</script>

<style scoped>
  /* Sequential fade-in lines */
  .paragraph-fader .fade-line {
    opacity: 0;
    will-change: opacity;
    transition-property: opacity;
    /* duration & delay injected inline for per-line staggering */
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  .paragraph-fader.revealed .fade-line {
    opacity: 1;
  }
</style>
