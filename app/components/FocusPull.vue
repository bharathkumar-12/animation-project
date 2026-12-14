<script setup lang="ts">
import type { FocusStory } from '~~/config/stories';

defineProps<{ story: FocusStory }>();

const root = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);

// Rack focus, driven by scroll: the paragraph softens and fades while the heading sharpens into place.
// Only the text is blurred (small boxes), never the image.
useScrollMotion(root, ({ gsap, ScrollTrigger, pace, markers }) => {
  const heading = root.value?.querySelector('.focus__heading');
  const paragraph = root.value?.querySelector('.focus__paragraph');
  const img = root.value?.querySelector('.focus__img');
  if (!heading || !paragraph || !img || !stage.value) return;

  gsap.set(paragraph, { opacity: 1, filter: 'blur(0px)', y: 0 });
  gsap.set(heading, { opacity: 0, filter: 'blur(14px)', scale: 0.96 });

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.to(img, { scale: 1.08, duration: 3 }, 0)
    .to({}, { duration: 0.6 }, 0) // read the paragraph first
    .to(paragraph, { opacity: 0, filter: 'blur(14px)', y: -12, duration: 1 }, 0.6)
    .to(heading, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1 }, 1.1)
    .to({}, { duration: 0.8 }, 2.1);

  ScrollTrigger.create({
    animation: tl,
    trigger: root.value,
    pin: stage.value,
    start: 'top top',
    end: () => `+=${Math.round(pace(tl.duration() * window.innerHeight * 0.5))}`,
    scrub: 0.5,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    markers,
  });
});
</script>

<template>
  <section ref="root" class="focus" :aria-label="story.title" data-section :data-title="story.title">
    <div ref="stage" class="stage focus__stage">
      <img class="focus__img" :src="story.art.src" alt="" width="1600" height="900" loading="lazy" decoding="async" />
      <div class="focus__text">
        <div class="glass focus__card">
          <!-- Heading comes first in the DOM so screen readers and the plain layout read it first. -->
          <h2 class="focus__heading font-display text-3xl text-white md:text-5xl">{{ story.heading }}</h2>
          <p class="focus__paragraph mt-3 text-base leading-relaxed text-slate-100 md:text-xl">{{ story.paragraph }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.focus__stage {
  max-width: 72rem;
  margin: 0 auto;
  padding: 1rem 1.5rem 4rem;
}
.focus__img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;
  border-radius: 1rem;
}
.focus__text {
  max-width: 44rem;
  margin: 1.5rem auto 0;
}
.focus__card {
  padding: 1.75rem;
}

:global([data-motion='full'] .focus__stage){
  max-width: none;
  margin: 0;
  padding: 0;
}
:global([data-motion='full'] .focus__img){
  position: absolute;
  inset: 0;
  height: 100%;
  aspect-ratio: auto;
  border-radius: 0;
  will-change: transform;
}
:global([data-motion='full'] .focus__text){
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  max-width: none;
  margin: 0;
  padding: 1.5rem 1.5rem 5.5rem;
}
:global([data-motion='full'] .focus__card){
  display: grid;
  max-width: 40rem;
  padding: 2rem;
  text-align: center;
}
/* In full-motion mode the heading and the paragraph share one cell and swap places. */
:global([data-motion='full'] .focus__heading),
:global([data-motion='full'] .focus__paragraph){
  grid-area: 1 / 1;
  align-self: center;
  margin: 0;
}
</style>
