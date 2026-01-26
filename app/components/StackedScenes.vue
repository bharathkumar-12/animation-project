<template>
  <div ref="stackRoot" :class="['relative', `h-[${containerHeight}]`]">
    <div class="sticky top-0 h-screen overflow-hidden">
      <div class="relative w-full h-full">
        <div
          v-for="(scene, i) in scenes"
          :key="`stack-scene-${i}`"
          :ref="setSceneRef"
          :class="`absolute inset-0 will-change-transform will-change-opacity ${
            i === 0 ? 'opacity-100' : 'opacity-0'
          }`"
        >
          <!-- Dynamic component injection -->
          <component :is="scene.component" v-bind="scene.props" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import {
    ref,
    onMounted,
    onUnmounted,
    computed,
    nextTick,
    type ComponentPublicInstance,
  } from 'vue';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  interface StackedSceneItem {
    component: string; // name of auto-registered component (Nuxt auto-import)
    props?: Record<string, any>;
  }

  interface Props {
    scenes: StackedSceneItem[];
    fadeDuration?: number; // seconds per crossfade tween
    segmentScroll?: number; // px scroll distance allocated per transition
    ease?: string;
    showMarkers?: boolean;
    initialHold?: number; // px before first transition starts
    containerExtra?: number; // additional scroll px after last fade
  }

  const props = withDefaults(defineProps<Props>(), {
    fadeDuration: 2, // gentle
    segmentScroll: 900,
    ease: 'power2.inOut',
    showMarkers: false,
    initialHold: 200,
    containerExtra: 400,
  });

  const stackRoot = ref<HTMLElement | null>(null);
  const sceneWrappers = ref<HTMLElement[]>([]);

  const setSceneRef = (el: Element | ComponentPublicInstance | null) => {
    if (el instanceof HTMLElement && !sceneWrappers.value.includes(el)) {
      sceneWrappers.value.push(el);
    }
  };

  // Compute container height based on number of scenes
  const containerHeight = computed(() => {
    const transitions = Math.max(props.scenes.length - 1, 0);
    const px =
      props.initialHold +
      transitions * props.segmentScroll +
      props.containerExtra;
    // convert to vh approximation by dividing by window height later? Simpler: use px via arbitrary size
    // We'll produce vh-like value by estimating 100vh ~ window.innerHeight at runtime; but SSR-safe: fallback 100*transitions
    if (typeof window === 'undefined') return `${(transitions + 2) * 100}vh`;
    const vh = (px / window.innerHeight) * 100;
    return `${vh.toFixed(1)}vh`;
  });

  let ctx: gsap.Context | null = null;

  onMounted(() => {
    nextTick(() => {
      ctx = gsap.context(() => {
        if (!stackRoot.value) return;

        // Prepare: first visible, rest hidden
        sceneWrappers.value.forEach((el, i) => {
          gsap.set(el, { autoAlpha: i === 0 ? 1 : 0 });
        });

        const total = sceneWrappers.value.length;
        if (total <= 1) return; // nothing to animate

        const scrollSpan =
          props.initialHold +
          (total - 1) * props.segmentScroll +
          props.containerExtra;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stackRoot.value,
            start: 'top top',
            end: () => `+=${scrollSpan}`,
            scrub: true,
            pin: true,
            markers: props.showMarkers,
          },
        });

        // Scale huge pixel offsets into manageable timeline positions (seconds-like logical units)
        const desiredSpan = total * (props.fadeDuration + 0.5);
        const scale = scrollSpan > 0 ? desiredSpan / scrollSpan : 0.01;

        for (let i = 1; i < total; i++) {
          const prev = sceneWrappers.value[i - 1];
          const curr = sceneWrappers.value[i];
          if (!prev || !curr) continue;
          const rawAt = props.initialHold + (i - 1) * props.segmentScroll;
          const at = rawAt * scale; // normalized timeline position

          tl.to(
            prev as HTMLElement,
            {
              autoAlpha: 0,
              duration: props.fadeDuration,
              ease: props.ease,
            },
            at,
          );

          tl.to(
            curr as HTMLElement,
            {
              autoAlpha: 1,
              duration: props.fadeDuration,
              ease: props.ease,
            },
            at,
          );
        }
      }, stackRoot);
    });
  });

  onUnmounted(() => {
    if (ctx) ctx.revert();
  });
</script>

<style scoped>
  /* Scene wrappers fade smoothly; let GSAP control opacity */
</style>
