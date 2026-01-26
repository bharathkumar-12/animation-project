<template>
  <div class="min-h-screen bg-slate-950 text-white">
    <div class="mx-auto max-w-6xl px-6 py-20">
      <div class="grid gap-12 lg:grid-cols-[1.2fr,0.8fr] items-center">
        <div>
          <p class="text-xs uppercase tracking-[0.3em] text-slate-400">
            Motion Sequence Showcase
          </p>
          <h1
            class="mt-4 text-4xl md:text-6xl font-semibold leading-tight font-display"
          >
            Cinematic UI animation with clear pacing and flow
          </h1>
          <p class="mt-6 text-lg text-slate-300 max-w-xl">
            A portfolio-grade animation experience built with Nuxt and GSAP,
            focused on smooth transitions, readable content, and responsive
            motion.
          </p>
          <div class="mt-8 flex flex-wrap gap-4">
            <NuxtLink
              to="/scene-one"
              class="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Start Scene One
            </NuxtLink>
            <NuxtLink
              to="/prototype"
              class="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              View Prototype
            </NuxtLink>
          </div>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 class="text-lg font-semibold">How to explore</h2>
          <ul class="mt-4 space-y-3 text-slate-300">
            <li>• Scroll to progress through sequences</li>
            <li>• Each scene has entry, hold, and exit phases</li>
            <li>• Motion is tuned for smooth pacing and clarity</li>
          </ul>
        </div>
      </div>

      <div class="mt-16 grid gap-6 md:grid-cols-3">
        <NuxtLink
          to="/scene-one"
          class="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30 hover:bg-white/10"
        >
          <h3 class="text-lg font-semibold">Scene One</h3>
          <p class="mt-2 text-sm text-slate-300">
            Multi-step narrative blocks with crossfades and pinned imagery.
          </p>
          <span class="mt-4 inline-flex items-center text-sm text-indigo-300">
            Open scene →
          </span>
        </NuxtLink>

        <NuxtLink
          to="/prototype"
          class="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30 hover:bg-white/10"
        >
          <h3 class="text-lg font-semibold">Prototype Stack</h3>
          <p class="mt-2 text-sm text-slate-300">
            Stacked sequences with smooth crossfade timing.
          </p>
          <span class="mt-4 inline-flex items-center text-sm text-indigo-300">
            Open prototype →
          </span>
        </NuxtLink>

        <NuxtLink
          to="/advanced"
          class="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30 hover:bg-white/10"
        >
          <h3 class="text-lg font-semibold">Advanced Transition</h3>
          <p class="mt-2 text-sm text-slate-300">
            Focused blur + opacity crossover with scroll control.
          </p>
          <span class="mt-4 inline-flex items-center text-sm text-indigo-300">
            Open advanced →
          </span>
        </NuxtLink>
      </div>

      <div class="mt-16 rounded-2xl border border-white/10 bg-white/5 p-8">
        <h2 class="text-xl font-semibold">Motion principles</h2>
        <div class="mt-4 grid gap-4 md:grid-cols-3 text-sm text-slate-300">
          <div>
            <p class="font-semibold text-white">Clarity</p>
            <p>Each motion sequence reinforces structure and reading flow.</p>
          </div>
          <div>
            <p class="font-semibold text-white">Consistency</p>
            <p>Shared easing and pacing create a cohesive visual language.</p>
          </div>
          <div>
            <p class="font-semibold text-white">Performance</p>
            <p>Transforms and opacity prioritize smooth frame rates.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  // Page meta
  useHead({
    title: 'Motion Sequence Showcase',
    meta: [
      {
        name: 'description',
        content:
          'A portfolio-grade animation sequence project showcasing smooth transitions and scroll-driven motion in Nuxt and GSAP.',
      },
    ],
  });
</script>
