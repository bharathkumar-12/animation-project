<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  summary: string;
  techniques: string[];
}>();
</script>

<template>
  <section class="mx-auto max-w-6xl px-6 pb-24 pt-12 md:pb-32 md:pt-20" data-section data-title="Introduction" aria-label="Introduction">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1 class="mt-4 max-w-3xl font-display text-4xl leading-tight text-white md:text-6xl">{{ title }}</h1>
    <p class="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{{ summary }}</p>
    <ul class="mt-6 flex flex-wrap gap-2" aria-label="Techniques used">
      <li v-for="t in techniques" :key="t" class="chip">{{ t }}</li>
    </ul>
    <p class="mt-12 text-sm text-slate-400">
      Scroll to begin <span aria-hidden="true">↓</span>
    </p>
  </section>
</template>
