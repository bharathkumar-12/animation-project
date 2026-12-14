<script setup lang="ts">
import type { PhotoStory } from '~~/config/stories';

const props = defineProps<{ story: PhotoStory }>();

const root = ref<HTMLElement | null>(null);
const active = ref(0);
const pad = (n: number) => String(n).padStart(2, '0');

// A picture stays put beside the text. As each block takes over the viewport the picture changes to match.
useScrollMotion(root, ({ gsap, ScrollTrigger, markers }) => {
  const blocks = gsap.utils.toArray<HTMLElement>('.photos__block', root.value);
  const imgs = gsap.utils.toArray<HTMLElement>('.photos__img', root.value);
  if (!blocks.length || imgs.length !== blocks.length) return;

  gsap.set(imgs, { opacity: 0 });
  gsap.set(imgs[0]!, { opacity: 1 });
  active.value = 0;

  const show = (i: number) => {
    active.value = i;
    gsap.to(imgs, { opacity: (j: number) => (j === i ? 1 : 0), duration: 0.7, ease: 'power1.inOut', overwrite: 'auto' });
  };

  blocks.forEach((block, i) => {
    const card = block.querySelector('.glass');
    if (card) {
      gsap.fromTo(
        card,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, ease: 'none', scrollTrigger: { trigger: block, start: 'top 88%', end: 'top 52%', scrub: true, markers } },
      );
    }
    ScrollTrigger.create({
      trigger: block,
      start: 'top 60%',
      end: 'bottom 60%',
      markers,
      onToggle: (self) => self.isActive && show(i),
    });
  });

  // A slow push-in across the whole section.
  gsap.fromTo(
    imgs,
    { scale: 1.1 },
    { scale: 1, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: true } },
  );
});
</script>

<template>
  <section ref="root" class="photos" :aria-label="story.title" data-section :data-title="story.title">
    <div class="photos__grid">
      <div class="photos__media" aria-hidden="true">
        <div class="photos__frame">
          <img
            v-for="b in story.blocks"
            :key="b.id"
            class="photos__img"
            :src="b.art.src"
            alt=""
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <p class="photos__caption">
            <span class="text-accent">{{ pad(active + 1) }}</span> / {{ pad(story.blocks.length) }}
            <span class="mx-1.5 opacity-50">·</span>{{ story.blocks[active]?.caption }}
          </p>
        </div>
      </div>

      <div class="photos__blocks">
        <article v-for="b in story.blocks" :key="b.id" class="photos__block">
          <div class="glass photos__card">
            <figure class="photos__figure full-sr-only">
              <img :src="b.art.src" :alt="b.art.alt" width="1600" height="900" loading="lazy" decoding="async" />
              <figcaption>{{ b.caption }}</figcaption>
            </figure>
            <h2 class="font-display text-2xl text-white md:text-3xl">{{ b.title }}</h2>
            <p class="mt-3 text-base leading-relaxed text-slate-100 md:text-lg">{{ b.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Document layout: no sticky column; each block brings its own picture. */
.photos__grid {
  max-width: 72rem;
  margin: 0 auto;
  padding: 2rem 1.5rem 4rem;
}
.photos__media {
  display: none;
}
.photos__blocks {
  display: grid;
  gap: 2rem;
  max-width: 44rem;
  margin: 0 auto;
}
.photos__card {
  padding: 1.75rem;
}
.photos__figure {
  margin: -0.5rem -0.5rem 1.25rem;
}
.photos__figure img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 0.75rem;
}
.photos__figure figcaption {
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #aab2c8;
}

/* Full-motion layout: a sticky picture that follows the text. */
:global([data-motion='full'] .photos__grid){
  display: grid;
  grid-template-columns: 1fr;
  max-width: 80rem;
  padding: 0 1.5rem;
}
:global([data-motion='full'] .photos__media){
  display: block;
  position: sticky;
  top: 0;
  z-index: 5;
  padding: 0.75rem 0;
  background: var(--color-ink);
}
:global([data-motion='full'] .photos__frame){
  position: relative;
  height: 36svh;
  overflow: hidden;
  border-radius: 1rem;
}
:global([data-motion='full'] .photos__img){
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  will-change: transform, opacity;
}
:global([data-motion='full'] .photos__img:first-child){
  opacity: 1;
}
.photos__caption {
  position: absolute;
  left: 0.75rem;
  bottom: 0.75rem;
  z-index: 2;
  border-radius: 999px;
  background: rgb(6 9 20 / 0.7);
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  color: #fff;
  backdrop-filter: blur(6px);
}
:global([data-motion='full'] .photos__blocks){
  max-width: none;
  gap: 0;
}
:global([data-motion='full'] .photos__block){
  display: flex;
  align-items: center;
  min-height: 62svh;
  padding: 2rem 0;
}
:global([data-motion='full'] .photos__card){
  opacity: 0;
  max-width: 36rem;
}

@media (min-width: 768px) {
  :global([data-motion='full'] .photos__grid){
    grid-template-columns: 5fr 7fr;
    gap: 3rem;
  }
  :global([data-motion='full'] .photos__media){
    height: 100svh;
    display: flex;
    align-items: center;
    padding: 0;
    background: transparent;
  }
  :global([data-motion='full'] .photos__frame){
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    max-height: 82svh;
  }
  :global([data-motion='full'] .photos__block){
    min-height: 100svh;
  }
}
</style>
