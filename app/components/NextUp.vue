<script setup lang="ts">
import { sequences } from '~~/config/stories';

const props = defineProps<{ current: string }>();

const index = computed(() => sequences.findIndex((s) => s.path === props.current));
const next = computed(() => sequences[index.value + 1]);
</script>

<template>
  <nav class="mx-auto max-w-6xl px-6 pb-8 pt-16" aria-label="Next sequence">
    <NuxtLink
      v-if="next"
      :to="next.path"
      class="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white/[0.03] p-6 no-underline transition-colors hover:border-accent/60 hover:bg-white/[0.06] md:p-8"
    >
      <span>
        <span class="eyebrow">Next · {{ next.number }}</span>
        <span class="mt-2 block font-display text-2xl text-white md:text-3xl">{{ next.title }}</span>
        <span class="mt-2 block max-w-xl text-slate-300">{{ next.summary }}</span>
      </span>
      <span class="btn btn-primary" aria-hidden="true">Continue <span class="transition-transform group-hover:translate-x-1">→</span></span>
    </NuxtLink>
    <NuxtLink
      v-else
      to="/"
      class="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white/[0.03] p-6 no-underline transition-colors hover:border-accent/60 hover:bg-white/[0.06] md:p-8"
    >
      <span>
        <span class="eyebrow">That's all three</span>
        <span class="mt-2 block font-display text-2xl text-white md:text-3xl">Back to the overview</span>
      </span>
      <span class="btn btn-ghost" aria-hidden="true">Overview</span>
    </NuxtLink>
  </nav>
</template>
