<script setup lang="ts">
import type { CrossfadeStory } from '~~/config/stories';

const props = defineProps<{ story: CrossfadeStory }>();

const root = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);

// Blocks take turns on a pinned scene. The outgoing block is almost gone before the next one appears, so two
// paragraphs are never legible on top of each other. Longer blocks hold for longer. The scroll distance is the
// timeline's length, scaled by the pacing setting.
useScrollMotion(root, ({ gsap, ScrollTrigger, pace, markers }) => {
  const blocks = gsap.utils.toArray<HTMLElement>('.story__block', root.value);
  const bg = root.value?.querySelector('.story__bg');
  if (!blocks.length || !stage.value) return;

  const FADE = 0.35;
  const OVERLAP = 0.8; // the next block starts entering once the previous one is 80% faded
  const fadeOutLast = props.story.fadeOutLast ?? true;

  gsap.set(blocks, { opacity: 0, y: 24 });
  gsap.set(blocks[0]!, { opacity: 1, y: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  let cursor = 0; // when the current block starts to enter
  blocks.forEach((el, i) => {
    const hold = 1 + Math.min(1, (el.textContent?.length ?? 0) / 320);
    const last = i === blocks.length - 1;
    if (i > 0) tl.to(el, { opacity: 1, y: 0, duration: FADE }, cursor);
    const leaveAt = cursor + (i > 0 ? FADE : 0) + hold;
    if (!last || fadeOutLast) tl.to(el, { opacity: 0, y: -24, duration: FADE }, leaveAt);
    else tl.to({}, { duration: 0.001 }, leaveAt); // keep the final block on screen for its hold
    cursor = leaveAt + FADE * OVERLAP;
  });
  const total = tl.duration();
  if (bg) tl.fromTo(bg, { scale: 1.12 }, { scale: 1, duration: total }, 0);

  ScrollTrigger.create({
    animation: tl,
    trigger: root.value,
    pin: stage.value,
    start: 'top top',
    end: () => `+=${Math.round(pace(total * window.innerHeight * 0.6))}`,
    scrub: 0.5,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    markers,
  });
});
</script>

<template>
  <section ref="root" class="story" :aria-label="story.title" data-section :data-title="story.title">
    <div ref="stage" class="stage story__stage">
      <img
        class="story__bg"
        :src="story.art.src"
        alt=""
        width="1600"
        height="900"
        loading="lazy"
        decoding="async"
      />
      <div class="story__blocks">
        <article v-for="b in story.blocks" :key="b.id" class="story__block" :data-align="story.align">
          <div class="glass story__card">
            <h2 v-if="b.title" class="font-display text-2xl text-white md:text-3xl">{{ b.title }}</h2>
            <p class="mt-3 text-base leading-relaxed text-slate-100 md:text-lg">{{ b.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story {
  position: relative;
}

/* Plain document layout (the default, and the reduced-motion layout): a banner, then every block in order. */
.story__stage {
  max-width: 72rem;
  margin: 0 auto;
  padding: 1rem 1.5rem 4rem;
}
.story__bg {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 7;
  object-fit: cover;
  border-radius: 1rem;
}
.story__blocks {
  display: grid;
  gap: 1.25rem;
  max-width: 44rem;
  margin: 1.5rem auto 0;
}
.story__card {
  padding: 1.75rem;
}

/* Full-motion layout: a pinned, viewport-sized scene with the blocks stacked on top of each other. */
:global([data-motion='full'] .story__stage){
  max-width: none;
  margin: 0;
  padding: 0;
}
:global([data-motion='full'] .story__bg){
  position: absolute;
  inset: 0;
  height: 100%;
  aspect-ratio: auto;
  border-radius: 0;
  will-change: transform;
}
:global([data-motion='full'] .story__blocks){
  position: absolute;
  inset: 0;
  max-width: none;
  margin: 0;
  display: block;
}
:global([data-motion='full'] .story__block){
  position: absolute;
  inset: 0;
  display: flex;
  padding: 1.5rem 1.5rem 5.5rem;
  opacity: 0;
  pointer-events: none;
}
:global([data-motion='full'] .story__block:first-child){
  opacity: 1;
}
:global([data-motion='full'] .story__card){
  max-width: 42rem;
  padding: 2rem;
}
:global([data-motion='full'] .story__block[data-align='center']){
  align-items: center;
  justify-content: center;
  text-align: center;
}
:global([data-motion='full'] .story__block[data-align='center-left']){
  align-items: center;
  justify-content: flex-start;
}
:global([data-motion='full'] .story__block[data-align='bottom-left']){
  align-items: flex-end;
  justify-content: flex-start;
}
:global([data-motion='full'] .story__block[data-align='bottom-center']){
  align-items: flex-end;
  justify-content: center;
}
:global([data-motion='full'] .story__block[data-align='top-right']){
  align-items: flex-start;
  justify-content: flex-end;
  padding-top: 5rem;
}
@media (min-width: 768px) {
  :global([data-motion='full'] .story__block){
    padding-inline: 4rem;
  }
}
</style>
