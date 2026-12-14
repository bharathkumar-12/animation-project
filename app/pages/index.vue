<script setup lang="ts">
import { sequences } from '~~/config/stories';

useSeoMeta({
  title: 'Scroll-driven storytelling with GSAP',
  description:
    'Three scroll-driven sequences built with Nuxt 4, GSAP ScrollTrigger and Tailwind CSS 4: config-driven, reduced-motion aware, no photos required.',
});

const principles = [
  {
    title: 'Stories are data',
    text: 'Every block of copy, every image and every alignment lives in config/stories.ts. Components only know how to animate; a new sequence is a data change.',
  },
  {
    title: 'Motion is optional',
    text: 'Pinning and scrubbing are layered on top of a normal document. With reduced motion on (or no JavaScript) every scene is plain, readable content.',
  },
  {
    title: 'You can tune it',
    text: 'The Motion control at the bottom of the screen changes scroll length, switches ScrollTrigger markers on and overrides the system setting. It rebuilds the scenes live.',
  },
];
</script>

<template>
  <div>
    <section data-section data-title="Overview" aria-labelledby="home-title">
      <div class="mx-auto max-w-6xl px-6 pb-20 pt-10 md:pb-28 md:pt-20">
        <p class="eyebrow">Nuxt 4 · GSAP ScrollTrigger · Tailwind CSS 4</p>
        <h1 id="home-title" class="mt-5 max-w-4xl font-display text-5xl leading-[1.05] text-white md:text-7xl">
          Scroll-driven stories that still work when motion is off.
        </h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          Three sequences, each one a different way of tying a story to scroll position. Everything you see is
          generated or written for this project, and every scene falls back to a plain page.
        </p>
        <div class="mt-9 flex flex-wrap gap-3">
          <NuxtLink to="/scene-one" class="btn btn-primary no-underline">Start with Field notes <span aria-hidden="true">→</span></NuxtLink>
          <a href="#sequences" class="btn btn-ghost no-underline">See all sequences</a>
        </div>
      </div>
    </section>

    <section id="sequences" class="mx-auto max-w-6xl scroll-mt-6 px-6 pb-20" data-section data-title="Sequences" aria-labelledby="seq-title">
      <h2 id="seq-title" class="font-display text-3xl text-white md:text-4xl">Sequences</h2>
      <ul class="mt-8 grid gap-6 md:grid-cols-3">
        <li v-for="s in sequences" :key="s.path">
          <NuxtLink
            :to="s.path"
            class="card group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white/[0.03] no-underline transition-colors hover:border-accent/60"
          >
            <img :src="s.art.src" alt="" width="1600" height="900" loading="lazy" decoding="async" class="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <span class="flex flex-1 flex-col p-5">
              <span class="eyebrow">Sequence {{ s.number }}</span>
              <span class="mt-2 font-display text-2xl text-white">{{ s.title }}</span>
              <span class="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{{ s.summary }}</span>
              <span class="mt-4 flex flex-wrap gap-1.5">
                <span v-for="t in s.techniques" :key="t" class="chip">{{ t }}</span>
              </span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="mx-auto max-w-6xl px-6 pb-16" data-section data-title="How it works" aria-labelledby="how-title">
      <h2 id="how-title" class="font-display text-3xl text-white md:text-4xl">How it works</h2>
      <ol class="mt-8 grid gap-6 md:grid-cols-3">
        <li v-for="(p, i) in principles" :key="p.title" class="rounded-2xl border border-line p-6">
          <span class="eyebrow">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="mt-3 font-display text-xl text-white">{{ p.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-300">{{ p.text }}</p>
        </li>
      </ol>
    </section>
  </div>
</template>
