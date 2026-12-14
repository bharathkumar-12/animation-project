<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();

const notFound = computed(() => props.error.statusCode === 404);
useHead({ title: notFound.value ? 'Page not found' : 'Something went wrong' });

function home() {
  clearError({ redirect: '/' });
}
</script>

<template>
  <NuxtLayout>
    <div class="mx-auto max-w-3xl px-6 pb-32 pt-16 text-center">
      <p class="eyebrow">{{ error.statusCode }}</p>
      <h1 class="mt-4 font-display text-4xl text-white md:text-5xl">
        {{ notFound ? 'That scene does not exist' : 'Something went wrong' }}
      </h1>
      <p class="mx-auto mt-4 max-w-lg text-slate-300">
        {{ notFound ? 'The page you asked for is not part of this showcase.' : 'The page could not be shown. Try again from the overview.' }}
      </p>
      <button type="button" class="btn btn-primary mt-8" @click="home">Back to the overview</button>
    </div>
  </NuxtLayout>
</template>
