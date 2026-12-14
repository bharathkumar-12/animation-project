<script setup lang="ts">
import { focusPulls, sequences } from '~~/config/stories';

const info = sequences[2]!;
useSeoMeta({
  title: info.title,
  description: 'A paragraph blurs away while a heading comes into focus, tied directly to scroll position.',
});
</script>

<template>
  <div>
    <PageIntro :eyebrow="`Sequence ${info.number}`" :title="info.title" :summary="info.summary" :techniques="info.techniques" />
    <FocusPull v-for="s in focusPulls" :key="s.id" :story="s" />
    <NextUp :current="info.path" />
  </div>
</template>
