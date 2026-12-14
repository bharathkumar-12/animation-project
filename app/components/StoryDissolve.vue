<script setup lang="ts">
import type { DissolveStory } from '~~/config/stories';

defineProps<{ story: DissolveStory }>();

const root = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);

// The picture comes out of a soft, low-contrast blur as the section scrolls in, the caption is held on top of
// it while the section is pinned, then the picture dissolves away again. Blur is kept small: it is a filter
// on a full-viewport image, which is the most expensive thing on this site.
useScrollMotion(root, ({ gsap, ScrollTrigger, pace, markers }) => {
  const img = root.value?.querySelector('.dissolve__img');
  const caption = root.value?.querySelector('.dissolve__caption');
  if (!img || !caption || !stage.value) return;

  gsap.set(img, { opacity: 0, scale: 1.14, filter: 'blur(12px) contrast(0.7)' });
  gsap.set(caption, { opacity: 0, y: 24 });

  gsap.to(img, {
    opacity: 1,
    scale: 1.06,
    filter: 'blur(0px) contrast(1)',
    ease: 'none',
    scrollTrigger: { trigger: root.value, start: 'top 85%', end: 'top top', scrub: 0.5, markers },
  });

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  tl.to(img, { scale: 1, duration: 3.2 }, 0)
    .to(caption, { opacity: 1, y: 0, duration: 0.7 }, 0.2)
    .to(caption, { opacity: 0, y: -24, duration: 0.7 }, 2.0)
    .to(img, { opacity: 0, filter: 'blur(12px) contrast(0.7)', duration: 0.9 }, 2.3);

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
  <section ref="root" class="dissolve" :aria-label="story.title" data-section :data-title="story.title">
    <div ref="stage" class="stage dissolve__stage">
      <img class="dissolve__img" :src="story.art.src" alt="" width="1600" height="900" loading="lazy" decoding="async" />
      <div class="dissolve__caption">
        <div class="glass dissolve__card">
          <h2 class="font-display text-2xl text-white md:text-3xl">{{ story.caption.title }}</h2>
          <p class="mt-3 text-base leading-relaxed text-slate-100 md:text-lg">{{ story.caption.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dissolve__stage {
  max-width: 72rem;
  margin: 0 auto;
  padding: 1rem 1.5rem 4rem;
}
.dissolve__img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;
  border-radius: 1rem;
}
.dissolve__caption {
  max-width: 44rem;
  margin: 1.5rem auto 0;
}
.dissolve__card {
  padding: 1.75rem;
}

:global([data-motion='full'] .dissolve__stage){
  max-width: none;
  margin: 0;
  padding: 0;
}
:global([data-motion='full'] .dissolve__img){
  position: absolute;
  inset: 0;
  height: 100%;
  aspect-ratio: auto;
  border-radius: 0;
  will-change: transform, opacity, filter;
}
:global([data-motion='full'] .dissolve__caption){
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  max-width: none;
  margin: 0;
  padding: 1.5rem 1.5rem 5.5rem;
  opacity: 0;
}
:global([data-motion='full'] .dissolve__card){
  max-width: 36rem;
  padding: 2rem;
  text-align: center;
}
</style>
