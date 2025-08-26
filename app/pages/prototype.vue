<template>
  <div>
    <!-- Scene 1: Mountain Landscape -->
    <PinnedImageBox :config="heroConfig" />

    <TwoColumnSticky :config="scene2Config" />

    <TwoColumnSticky :config="scene3Config" />



     <RadialBlurImage
      v-if="$device.isDesktop"
      :image-url="'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/nighthouse-@@-900@x2.jpg'"
      :image-alt="'Mountain landscape with radial blur effect'"
      :container-height="'400vh'"
      :blur-amount="6"
    />

    <!-- Image Pan Scroll Section -->
    <ImagePanScroll
      v-if="!$device.isDesktop"
      :image-url="'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/nighthouse-@@-900@x2.jpg'"
      :image-alt="'Mountain landscape with pan effect'"
      :container-height="'300vh'"
      :container-classes="'bg-emerald-200'"
      :image-width="300"
      :pan-amount="-66.67"
      :show-markers="false"
    />

    <TwoColumnSticky :config="scene4Config" />

    <!-- https://static01.nyt.com/images/2025/06/11/opinion/11vuong-mobile-03/11vuong-mobile-03-superJumbo.jpg -->
<RadialBlurImage
      v-if="$device.isDesktop"
      :image-url="'https://static01.nyt.com/images/2025/06/11/opinion/11vuong-mobile-03/11vuong-mobile-03-superJumbo.jpg'"
      :image-alt="'Mountain landscape with radial blur effect'"
      :container-height="'400vh'"
      :blur-amount="6"
    />

    <!-- Image Pan Scroll Section -->
    <ImagePanScroll
      v-if="!$device.isDesktop"
      :image-url="'https://static01.nyt.com/images/2025/06/11/opinion/11vuong-mobile-03/11vuong-mobile-03-superJumbo.jpg'"
      :image-alt="'Mountain landscape with pan effect'"
      :container-height="'300vh'"
      :container-classes="'bg-emerald-200'"
      :image-width="300"
      :pan-amount="-66.67"
      :show-markers="false"
    />

    <TwoColumnSticky :config="scene5Config" />

    <TwoColumnSticky :config="scene6Config" />

    <RadialBlurImage
      v-if="$device.isDesktop"
      :image-url="'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/3a92765b-7764-425c-a91c-e9f430c550c0/_assets/tree.jpg'"
      :image-alt="'Mountain landscape with radial blur effect'"
      :container-height="'400vh'"
      :blur-amount="6"
    />

    <!-- Image Pan Scroll Section -->
    <ImagePanScroll
      v-if="!$device.isDesktop"
      :image-url="'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/3a92765b-7764-425c-a91c-e9f430c550c0/_assets/tree.jpg'"
      :image-alt="'Mountain landscape with pan effect'"
      :container-height="'300vh'"
      :container-classes="'bg-emerald-200'"
      :image-width="300"
      :pan-amount="-66.67"
      :show-markers="false"
    />

    <!-- Scene 7: Family Bonding -->
    <TwoColumnSticky :config="scene7Config" />

    <RadialBlurImage
      v-if="$device.isDesktop"
      :image-url="'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/3a92765b-7764-425c-a91c-e9f430c550c0/_assets/brotherroom.jpg'"
      :image-alt="'Mountain landscape with radial blur effect'"
      :container-height="'400vh'"
      :blur-amount="6"
    />

    <!-- Image Pan Scroll Section -->
    <ImagePanScroll
      v-if="!$device.isDesktop"
      :image-url="'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/3a92765b-7764-425c-a91c-e9f430c550c0/_assets/brotherroom.jpg'"
      :image-alt="'Mountain landscape with pan effect'"
      :container-height="'300vh'"
      :container-classes="'bg-emerald-200'"
      :image-width="300"
      :pan-amount="-66.67"
      :show-markers="false"
    />

    <!-- <TwoColumnSticky :config="scene8Config" /> -->

    <!-- <TwoColumnSticky :config="scene9Config" />

    <TwoColumnSticky :config="scene10Config" />

    <TwoColumnSticky :config="scene11Config" />

    <TwoColumnSticky :config="scene12Config" />

    <TwoColumnSticky :config="scene13Config" />

    <TwoColumnSticky :config="scene14Config" />

    <TwoColumnSticky :config="scene15Config" />

    <TwoColumnSticky :config="scene16Config" />

    <TwoColumnSticky :config="scene17Config" />

    <TwoColumnSticky :config="scene18Config" />

    <TwoColumnSticky :config="scene19Config" /> -->

    <!-- Two Column Sticky Demo -->
    <!-- <TwoColumnSticky :config="loremDemoConfig" /> -->

    <!-- Two Column Sticky Demo with Right Image -->
    <!-- <TwoColumnSticky :config="rightImageConfig" /> -->

    <!-- Radial Blur Image Component -->
    <!-- <RadialBlurImage
      v-if="$device.isDesktop"
      :image-url="'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1740&q=80'"
      :image-alt="'Mountain landscape with radial blur effect'"
      :container-height="'400vh'"
      :blur-amount="6"
    /> -->

    <!-- Image Pan Scroll Section -->
    <!-- <ImagePanScroll
      v-if="!$device.isDesktop"
      :image-url="'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=6000&h=2000&q=80'"
      :image-alt="'Mountain landscape with pan effect'"
      :container-height="'300vh'"
      :container-classes="'bg-emerald-200'"
      :image-width="300"
      :pan-amount="-66.67"
      :show-markers="false"
    /> -->

    <!-- Content after animation completes -->
    <div class="h-screen bg-blue-400 flex items-center justify-center">
      <h2 class="text-3xl text-white p-4">All animation sequences completed!</h2>
    </div>
  </div>
</template>

<script setup lang="ts">
  import {
    loremDemoConfig,
    rightImageConfig,
    scene2Config,
    scene3Config,
    scene4Config,
    scene5Config,
    scene6Config,
    scene7Config,
    scene8Config,
    scene9Config,
    scene10Config,
    scene11Config,
    scene12Config,
    scene13Config,
    scene14Config,
    scene15Config,
    scene16Config,
    scene17Config,
    scene18Config,
    scene19Config,
  } from '../../config/two-column-sticky';

  // Scene 1: Mountain Landscape Configuration
  const heroConfig = {
    id: 'mountain-landscape',
    imageUrl:
      'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/3a92765b-7764-425c-a91c-e9f430c550c0/_assets/top2.jpg',
    imageAlt: 'Snow-capped mountain peaks at sunrise',
    contents: [
      {
        text: '3 weeks after my mother died, my brother moved in with me. in my grief i emerged, oddly enough as brother',
        effect: 'wipe' as const,
        tag: 'p' as const,
        classes: 'text-2xl  leading-relaxed',
      },
      {
        text: 'My Brother’s Keeper',
        effect: 'wipe' as const,
        tag: 'h1' as const,
        classes: 'text-6xl md:text-8xl',
      },
    ],
    styling: {
      containerHeight: '450vh',
      containerClasses: '',
      contentClasses:
        'text-4xl md:text-6xl left-0 lg:w-1/2 bottom-[100px] p-6 text-white rounded-lg',
    },
    animation: {
      duration: 2.5,
      ease: 'power2.inOut',
      scrub: 1,
      readingTime: 3.0,
      transitionDuration: 1.2,
      showMarkers: false,
    },
  };

  // Scene 2: Ocean Sunset Configuration
  const scene2 = {
    id: 'ocean-sunset',
    imageUrl:
      'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/incense-@@-600@x2.jpg',
    imageAlt: 'Ocean waves at golden sunset',
    contents: [
      {
        text: 'The ocean stretches endlessly toward the horizon, its waves dancing in the golden light of the setting sun.',
        effect: 'dissolve' as const,
        tag: 'p' as const,
        classes: 'text-lg leading-relaxed',
      },
      {
        text: 'Each wave brings with it stories from distant shores, whispering secrets of the deep blue mysteries below.',
        effect: 'wipe' as const,
        tag: 'p' as const,
        classes: 'text-lg leading-relaxed italic',
      },
      {
        text: 'As twilight embraces the sea, the boundary between sky and water dissolves into infinite possibility.',
        effect: 'dissolve' as const,
        tag: 'p' as const,
        classes: 'text-lg leading-relaxed font-light',
      },
    ],
    styling: {
      containerHeight: '500vh',
      containerClasses: 'bg-blue-900',
      contentClasses:
        'text-xl md:text-4xl right-0 lg:w-2/3 top-[80px] p-8 bg-cyan-800 text-cyan-100 rounded-xl',
    },
    animation: {
      duration: 3.0,
      ease: 'power3.inOut',
      scrub: 0.8,
      readingTime: 3.5,
      transitionDuration: 1.5,
      showMarkers: false,
    },
  };

  // Scene 3: Forest Adventure Configuration
  const forestConfig = {
    id: 'forest-adventure',
    imageUrl:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1740&q=80',
    imageAlt: 'Mystical forest path with sunbeams',
    contents: [
      {
        text: 'Deep in the emerald heart of the ancient forest, where sunbeams filter through canopies of green.',
        effect: 'wipe' as const,
        tag: 'h3' as const,
        classes: 'text-2xl font-bold mb-4',
      },
      {
        text: 'Every step on the moss-covered path reveals new wonders, as nature unfolds its timeless secrets.',
        effect: 'dissolve' as const,
        tag: 'p' as const,
        classes: 'text-lg leading-loose',
      },
      {
        text: 'In this cathedral of trees, one discovers that the greatest adventures begin with a single step into the unknown.',
        effect: 'wipe' as const,
        tag: 'span' as const,
        classes: 'text-base font-light opacity-90',
      },
    ],
    styling: {
      containerHeight: '480vh',
      containerClasses: 'bg-green-900',
      contentClasses:
        'text-lg md:text-3xl left-1/2 transform -translate-x-1/2 lg:w-3/4 bottom-[120px] p-6 bg-green-800 text-green-100 rounded-2xl text-center',
    },
    animation: {
      duration: 2.8,
      ease: 'power4.inOut',
      scrub: 1.2,
      readingTime: 3.2,
      transitionDuration: 1.3,
      showMarkers: false,
    },
  };

  // Two Column Sticky Configuration
  const twoColumnConfig = loremDemoConfig;
  const rightImageDemoConfig = rightImageConfig;
</script>
