<script setup lang="ts">
import { fieldNotes, sequences } from '~~/config/stories';

const info = sequences[0]!;
useSeoMeta({
  title: info.title,
  description: 'A five-part scroll story: pinned cross-fades, a sticky picture that follows the text, and a dissolve.',
});
</script>

<template>
  <div>
    <PageIntro :eyebrow="`Sequence ${info.number}`" :title="info.title" :summary="info.summary" :techniques="info.techniques" />
    <StoryCrossfade :story="fieldNotes.opening" />
    <StoryCrossfade :story="fieldNotes.meadow" />
    <StoryPhotos :story="fieldNotes.photos" />
    <StoryDissolve :story="fieldNotes.dissolve" />
    <StoryCrossfade :story="fieldNotes.epilogue" />
    <NextUp :current="info.path" />
  </div>
</template>
