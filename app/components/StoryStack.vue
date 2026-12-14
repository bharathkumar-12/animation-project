<script setup lang="ts">
import type { StackStory } from '~~/config/stories';

const props = defineProps<{ story: StackStory }>();

const root = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);
const current = ref(0);
const pad = (n: number) => String(n).padStart(2, '0');

// Full-screen panels are layered in one pinned stage. Each new panel fades in over the last while the previous
// text steps aside first, so two paragraphs are never readable at the same time.
useScrollMotion(root, ({ gsap, ScrollTrigger, pace, markers }) => {
  const images = gsap.utils.toArray<HTMLElement>('.stack__img', root.value);
  const cards = gsap.utils.toArray<HTMLElement>('.stack__card', root.value);
  const n = props.story.panels.length;
  if (!stage.value || images.length !== n || cards.length !== n) return;

  const STEP = 1.7;
  const FADE = 0.6;
  gsap.set(images, { opacity: (i: number) => (i === 0 ? 1 : 0), scale: 1.12 });
  gsap.set(cards, { opacity: (i: number) => (i === 0 ? 1 : 0), y: (i: number) => (i === 0 ? 0 : 28) });
  current.value = 0;

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  for (let i = 0; i < n; i++) {
    const at = i * STEP;
    tl.to(images[i]!, { scale: 1, duration: STEP + 0.4 }, at);
    if (i > 0) {
      tl.to(cards[i - 1]!, { opacity: 0, y: -28, duration: FADE * 0.5 }, at - 0.1);
      tl.to(images[i]!, { opacity: 1, duration: FADE }, at);
      tl.to(cards[i]!, { opacity: 1, y: 0, duration: FADE * 0.7 }, at + FADE * 0.4);
    }
  }
  tl.to({}, { duration: 0.8 }, (n - 1) * STEP + FADE); // hold the last panel
  const total = tl.duration();

  ScrollTrigger.create({
    animation: tl,
    trigger: root.value,
    pin: stage.value,
    start: 'top top',
    end: () => `+=${Math.round(pace(total * window.innerHeight * 0.55))}`,
    scrub: 0.5,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    markers,
    onUpdate: (self) => {
      const t = self.progress * total;
      current.value = Math.min(n - 1, Math.max(0, Math.round((t - FADE / 2) / STEP)));
    },
  });
});
</script>

<template>
  <section ref="root" class="stack" :aria-label="story.title" data-section :data-title="story.title">
    <div ref="stage" class="stage stack__stage">
      <p class="stack__counter" aria-hidden="true">
        <span class="text-accent">{{ pad(current + 1) }}</span> / {{ pad(story.panels.length) }}
      </p>
      <article v-for="(p, i) in story.panels" :key="p.id" class="stack__panel">
        <img class="stack__img" :src="p.art.src" alt="" width="1600" height="900" loading="lazy" decoding="async" />
        <div class="stack__card glass" :data-index="i">
          <p class="eyebrow">{{ p.kicker }}</p>
          <h2 class="mt-2 font-display text-2xl text-white md:text-4xl">{{ p.title }}</h2>
          <p class="mt-3 text-base leading-relaxed text-slate-100 md:text-lg">{{ p.text }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.stack__stage {
  display: grid;
  gap: 2rem;
  max-width: 72rem;
  margin: 0 auto;
  padding: 1rem 1.5rem 4rem;
}
.stack__counter {
  display: none;
}
.stack__panel {
  display: grid;
  gap: 1rem;
}
.stack__img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;
  border-radius: 1rem;
}
.stack__card {
  padding: 1.75rem;
  max-width: 44rem;
}

:global([data-motion='full'] .stack__stage){
  display: block;
  max-width: none;
  margin: 0;
  padding: 0;
}
:global([data-motion='full'] .stack__counter){
  display: block;
  position: absolute;
  top: 1.25rem;
  right: 1.5rem;
  z-index: 10;
  font-variant-numeric: tabular-nums;
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  color: #fff;
  text-shadow: 0 1px 8px rgb(0 0 0 / 0.6);
}
:global([data-motion='full'] .stack__panel){
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 1.5rem 1.5rem 5.5rem;
  pointer-events: none;
}
:global([data-motion='full'] .stack__img){
  position: absolute;
  inset: 0;
  height: 100%;
  aspect-ratio: auto;
  border-radius: 0;
  will-change: transform, opacity;
}
:global([data-motion='full'] .stack__card){
  position: relative;
  padding: 1.75rem;
  opacity: 0;
}
:global([data-motion='full'] .stack__panel:first-of-type .stack__card){
  opacity: 1;
}
:global([data-motion='full'] .stack__panel:not(:first-of-type) .stack__img){
  opacity: 0;
}
@media (min-width: 768px) {
  :global([data-motion='full'] .stack__panel){
    align-items: center;
    padding: 1.5rem 4rem 5.5rem;
  }
  :global([data-motion='full'] .stack__card){
    padding: 2.25rem;
  }
}
</style>
