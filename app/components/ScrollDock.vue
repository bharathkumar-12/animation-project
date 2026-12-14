<script setup lang="ts">
// Fixed bar at the bottom: where you are in the page, and the motion settings. Also draws a thin reading-progress
// line along the top edge. Both are driven by one ScrollTrigger over the whole page, so there is no scroll listener.
const nuxtApp = useNuxtApp();
const route = useRoute();

const sections = ref<Array<{ title: string }>>([]);
const index = ref(0);
const progress = ref(0);

let trigger: { kill: () => void } | null = null;
let nodes: HTMLElement[] = [];

function collect() {
  nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
  sections.value = nodes.map((n) => ({ title: n.dataset.title || n.getAttribute('aria-label') || 'Section' }));
  index.value = Math.min(index.value, Math.max(0, nodes.length - 1));
}

function build() {
  trigger?.kill();
  collect();
  const ScrollTrigger = nuxtApp.$ScrollTrigger as typeof import('gsap/ScrollTrigger').ScrollTrigger;
  trigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      progress.value = self.progress;
      // The current section is the last one whose top edge has passed 55% of the way up the viewport.
      const line = window.innerHeight * 0.55;
      let found = 0;
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i]!.getBoundingClientRect().top <= line) found = i;
      }
      index.value = found;
    },
  });
}

onMounted(() => {
  nextTick(build);
  // A new page has its own sections. Wait for it to be in the DOM.
  watch(
    () => route.path,
    () => {
      progress.value = 0;
      index.value = 0;
      nextTick(() => requestAnimationFrame(build));
    },
  );
});
onBeforeUnmount(() => trigger?.kill());

const label = computed(() => {
  const total = sections.value.length;
  if (!total) return '';
  return `${index.value + 1} / ${total}`;
});
</script>

<template>
  <div>
    <div class="progress" aria-hidden="true"><span :style="{ transform: `scaleX(${progress})` }" /></div>
    <aside class="dock glass" aria-label="Page tools">
      <p v-if="sections.length" class="where" aria-hidden="true">
        <span class="count">{{ label }}</span>
        <span class="name">{{ sections[index]?.title }}</span>
      </p>
      <MotionControls />
    </aside>
  </div>
</template>

<style scoped>
.progress {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 60;
  height: 3px;
  background: transparent;
  pointer-events: none;
}
.progress span {
  display: block;
  height: 100%;
  background: var(--color-accent);
  transform-origin: left;
  transform: scaleX(0);
}
.dock {
  position: fixed;
  bottom: 1rem;
  left: 50%;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  max-width: calc(100vw - 1.5rem);
  transform: translateX(-50%);
  border-radius: 999px;
  padding: 0.3rem 0.35rem 0.3rem 1rem;
  background: rgb(10 14 26 / 0.85);
}
.where {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  min-width: 0;
  margin: 0 0.5rem 0 0;
  font-size: 0.82rem;
  white-space: nowrap;
}
.count {
  font-variant-numeric: tabular-nums;
  color: var(--color-accent);
}
.name {
  overflow: hidden;
  max-width: 11rem;
  text-overflow: ellipsis;
  color: #e6e9f2;
}
@media (max-width: 420px) {
  .name {
    max-width: 6.5rem;
  }
}
</style>
