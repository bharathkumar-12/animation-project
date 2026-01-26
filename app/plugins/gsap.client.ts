import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default defineNuxtPlugin(() => {
  let prefersReducedMotion = false;
  const noopMatchMedia = (_: Record<string, () => any>) => {};
  let matchMediaFn: (queries: Record<string, () => any>) => any =
    noopMatchMedia;

  if (process.client) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });
    prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    matchMediaFn = (queries) => ScrollTrigger.matchMedia(queries);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  return {
    provide: {
      gsap,
      ScrollTrigger,
      matchMedia: matchMediaFn,
      prefersReducedMotion,
    },
  };
});
