import type { Ref } from 'vue';

export interface MotionApi {
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
  /** Scales a scroll distance in pixels by the visitor's pacing setting. */
  pace: (pixels: number) => number;
  /** Pass to ScrollTrigger's `markers` option. */
  markers: boolean;
}

/**
 * Runs `build` inside a gsap.context scoped to `scope`, but only while motion is on, and rebuilds it when the
 * motion settings change. The context is reverted on unmount, which also removes pins and their spacers.
 * Browser only: nothing here runs during server rendering.
 */
export function useScrollMotion(scope: Ref<HTMLElement | null>, build: (api: MotionApi) => void) {
  const { settings } = useMotion();
  const nuxtApp = useNuxtApp();
  let ctx: ReturnType<MotionApi['gsap']['context']> | null = null;

  function teardown() {
    ctx?.revert();
    ctx = null;
  }

  function setup() {
    teardown();
    if (settings.value.reduced || !scope.value) return;
    const gsap = nuxtApp.$gsap as MotionApi['gsap'];
    const ScrollTrigger = nuxtApp.$ScrollTrigger as MotionApi['ScrollTrigger'];
    const { pacing, markers } = settings.value;
    ctx = gsap.context(() => build({ gsap, ScrollTrigger, pace: (px) => px * pacing, markers }), scope.value);
    ScrollTrigger.refresh();
  }

  onMounted(() => nextTick(setup));
  watch(
    () => [settings.value.reduced, settings.value.pacing, settings.value.markers],
    () => nextTick(setup),
  );
  onBeforeUnmount(teardown);
}
