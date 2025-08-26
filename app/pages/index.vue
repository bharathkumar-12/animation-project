<template>
  <div class="min-h-screen bg-gray-900 text-white">
    <div class="container mx-auto px-4 py-16">
      <div class="text-center">
        <h1 class="text-6xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Animation Project
        </h1>
        <p class="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          A modern storytelling platform with immersive scroll-based animations
          powered by Vue 3, Nuxt 4, and GSAP.
        </p>
        <div class="flex justify-center gap-4">
          <NuxtLink to="/scene-one" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
            Explore Version 1
          </NuxtLink>
          <NuxtLink to="/prototype" class="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
            Explore Version 2
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Page meta
useHead({
  title: 'Animation Project - Interactive Storytelling',
  meta: [
    { name: 'description', content: 'An immersive animation project featuring scroll-based storytelling with Vue 3, Nuxt 4, and GSAP.' }
  ]
})
</script>
