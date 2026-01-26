<template>
  <!-- Scroll container gives space for the transition -->
  <div ref="sectionRef" class="relative h-[300vh]">
    <!-- Sticky viewport -->
    <div class="sticky top-0 h-screen overflow-hidden">
      <!-- Background image layer -->
      <div class="absolute inset-0">
        <img
          class="w-full h-full object-cover"
          :src="imageUrl"
          :alt="imageAlt"
          draggable="false"
        />
        <!-- Optional dark overlay for text readability -->
        <div class="absolute inset-0 bg-black/30" />
      </div>

      <!-- Text layers wrapper -->
      <div
        class="relative z-10 flex items-end justify-center w-full h-full p-6"
      >
        <!-- Paragraph (first) -->
        <p
          ref="paraRef"
          class="max-w-3xl text-lg leading-relaxed font-light text-white drop-shadow-md mb-8"
        >
          {{ paragraphText }}
        </p>

        <!-- Heading (second) -->
        <h2
          ref="headingRef"
          class="absolute bottom-0 left-1/2 -translate-x-1/2 max-w-4xl text-5xl md:text-7xl font-semibold tracking-tight text-white drop-shadow-xl opacity-0 pb-8"
        >
          {{ headingText }}
        </h2>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, nextTick } from 'vue';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  gsap.registerPlugin(ScrollTrigger);

  // Static content (could be moved to config later)
  const imageUrl =
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/3a92765b-7764-425c-a91c-e9f430c550c0/_assets/top2.jpg';
  const imageAlt = 'Snow-capped mountain peaks at sunrise';
  const paragraphText =
    'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illum modi saepe officia molestiae. Nesciunt illo tempore quisquam quo? Tenetur blanditiis, a incidunt pariatur consequuntur temporibus rerum facere saepe enim sint!';
  const headingText = 'Stacked Scenes Words';

  // Refs
  const sectionRef = ref<HTMLElement | null>(null);
  const paraRef = ref<HTMLElement | null>(null);
  const headingRef = ref<HTMLElement | null>(null);
  let ctx: gsap.Context | null = null;

  onMounted(() => {
    nextTick(() => {
      ctx = gsap.context(() => {
        if (!sectionRef.value || !paraRef.value || !headingRef.value) return;

        const prefersReduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;

        // Initial states
        gsap.set(paraRef.value, { autoAlpha: 1, filter: 'blur(0px)' });
        gsap.set(headingRef.value, { autoAlpha: 0, filter: 'blur(14px)' });

        // Normalized logical timeline (0 -> 1). Improves stability across viewport sizes.
        const holdPortion = 0.25; // initial hold
        const blurPortion = 0.3; // fraction of crossover focused on blur change
        const totalScrollFactor = 1.6; // multiplier of viewport height for scroll distance
        const markers = false; // toggle for debugging

        // Kill older trigger (HMR safety)
        ScrollTrigger.getAll()
          .filter((t) => (t.vars as any).id === 'advXF')
          .forEach((t) => t.kill());

        const tl = gsap.timeline({ defaults: { ease: 'none' } });

        // Phase 0 hold
        tl.to({}, { duration: holdPortion });
        tl.add('cross');

        if (!prefersReduced) {
          // Blur changes complete earlier; opacity spans whole cross section
          tl.to(
            paraRef.value,
            {
              filter: 'blur(14px)',
              duration: blurPortion,
              ease: 'power2.out',
            },
            'cross',
          )
            .to(
              paraRef.value,
              {
                autoAlpha: 0,
                duration: 1 - holdPortion,
                ease: 'power2.inOut',
              },
              'cross',
            )
            .to(
              headingRef.value,
              {
                filter: 'blur(0px)',
                duration: blurPortion,
                ease: 'power2.out',
              },
              'cross',
            )
            .to(
              headingRef.value,
              {
                autoAlpha: 1,
                duration: 1 - holdPortion,
                ease: 'power2.inOut',
              },
              'cross',
            );
        } else {
          // Reduced motion: jump to end state
          tl.to(paraRef.value, { autoAlpha: 0, duration: 0.01 }, 'cross').to(
            headingRef.value,
            { autoAlpha: 1, duration: 0.01 },
            'cross',
          );
        }

        ScrollTrigger.create({
          id: 'advXF',
          animation: tl,
          trigger: sectionRef.value,
          start: 'top top',
          end: () => '+=' + (window.innerHeight * totalScrollFactor).toFixed(0),
          scrub: true,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          markers,
        });

        ScrollTrigger.refresh();
      }, sectionRef);
    });
  });

  onUnmounted(() => {
    if (ctx) ctx.revert();
  });
</script>

<style scoped>
  /* Ensure smoother GPU handling for blur */
  p,
  h2 {
    will-change: opacity, filter;
  }
</style>
