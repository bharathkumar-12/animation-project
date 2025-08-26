<template>
  <div class="min-h-screen font-bree">
    <!-- Header/Navigation (if needed) -->
    <header class="relative z-50">
      <!-- Add navigation here if needed -->
    </header>

    <!-- Main content area -->
    <main>
      <slot />
    </main>

    <!-- Footer (if needed) -->
    <footer class="relative z-50">
      <!-- Add footer here if needed -->
    </footer>
  </div>
</template>

<script setup>
  // Global app configuration
  useHead({
    title: 'Animation Project',
    meta: [
      { name: 'description', content: 'GSAP Animation Project with Nuxt 4' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
  });

  // Global layout logic can go here
</script>

<style>
  /* Global styles */
  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, sans-serif;
  }

  /* Ensure smooth scrolling for animations */
  * {
    box-sizing: border-box;
  }

  /* Global GSAP optimizations */
  .gsap-element {
    will-change: transform, opacity;
    transform: translateZ(0);
    backface-visibility: hidden;
  }
</style>
