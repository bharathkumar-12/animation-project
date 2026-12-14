import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// GSAP is registered once here. Components reach it through useScrollMotion(), which also takes care of
// the motion setting, cleanup and rebuilds.
export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  return { provide: { gsap, ScrollTrigger } };
});
