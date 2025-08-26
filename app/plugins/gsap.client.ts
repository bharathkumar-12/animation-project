import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Register plugins only on client side
if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

export default defineNuxtPlugin(() => {
  return {
    provide: {
      gsap,
      ScrollTrigger,
    },
  };
});
