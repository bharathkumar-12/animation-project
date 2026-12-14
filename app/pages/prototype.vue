<script setup lang="ts">
import { sequences, stackedScenes } from '~~/config/stories';

const info = sequences[1]!;
useSeoMeta({
  title: info.title,
  description: 'Full-screen panels that cross-fade in place, with a slow push-in on each image.',
});
</script>

<template>
  <div>
    <PageIntro :eyebrow="`Sequence ${info.number}`" :title="info.title" :summary="info.summary" :techniques="info.techniques" />
    <StoryStack :story="stackedScenes" />
    <NextUp :current="info.path" />
  </div>
</template>
