<script setup lang="ts">
const { settings, update, followSystem } = useMotion();

const open = ref(false);
const root = ref<HTMLElement | null>(null);
const toggle = ref<HTMLButtonElement | null>(null);

function close(returnFocus = true) {
  open.value = false;
  if (returnFocus) toggle.value?.focus();
}

function onDocumentClick(event: MouseEvent) {
  if (open.value && root.value && !root.value.contains(event.target as Node)) close(false);
}

function onKeydown(event: KeyboardEvent) {
  if (open.value && event.key === 'Escape') {
    event.stopPropagation();
    close();
  }
}

onMounted(() => document.addEventListener('click', onDocumentClick));
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick));

const pacingLabel = computed(() => `${settings.value.pacing}×`);
</script>

<template>
  <!-- The panel is positioned against the dock (ScrollDock), which is `position: fixed`. -->
  <div ref="root" @keydown="onKeydown">
    <button
      ref="toggle"
      type="button"
      class="motion-toggle"
      aria-controls="motion-panel"
      :aria-expanded="open"
      @click="open = !open"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
        <circle cx="16" cy="7" r="2" />
        <circle cx="8" cy="17" r="2" />
      </svg>
      Motion
      <span class="status" :class="{ 'is-off': settings.reduced }">{{ settings.reduced ? 'Reduced' : 'Full' }}</span>
    </button>

    <div v-if="open" id="motion-panel" class="panel glass" role="group" aria-label="Motion settings">
      <label class="row">
        <span>
          <span class="row-title">Reduce motion</span>
          <span class="row-help">Show every scene as a normal page. No pinning or scroll-linked animation.</span>
        </span>
        <input
          type="checkbox"
          role="switch"
          class="switch"
          :checked="settings.reduced"
          @change="update({ reduced: ($event.target as HTMLInputElement).checked })"
        />
      </label>

      <div class="row row-stack" :class="{ 'is-disabled': settings.reduced }">
        <label for="pacing" class="row-title">
          Scroll length
          <output class="ml-2 font-normal text-accent" for="pacing">{{ pacingLabel }}</output>
        </label>
        <input
          id="pacing"
          type="range"
          class="range"
          min="0.5"
          max="2"
          step="0.25"
          :value="settings.pacing"
          :disabled="settings.reduced"
          :aria-valuetext="`${pacingLabel} scroll distance`"
          @input="update({ pacing: Number(($event.target as HTMLInputElement).value) })"
        />
        <span class="row-help scale" aria-hidden="true"><span>Shorter</span><span>Longer</span></span>
      </div>

      <label class="row" :class="{ 'is-disabled': settings.reduced }">
        <span>
          <span class="row-title">Show ScrollTrigger markers</span>
          <span class="row-help">Draws the start and end lines GSAP is using.</span>
        </span>
        <input
          type="checkbox"
          role="switch"
          class="switch"
          :checked="settings.markers"
          :disabled="settings.reduced"
          @change="update({ markers: ($event.target as HTMLInputElement).checked })"
        />
      </label>

      <div class="foot">
        <p v-if="settings.explicit">You chose this setting. It is saved in this browser.</p>
        <p v-else>Following your system's reduced-motion setting.</p>
        <button v-if="settings.explicit" type="button" class="link" @click="followSystem">Follow system setting</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.motion-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 999px;
  padding: 0.45rem 0.8rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
}
.motion-toggle:hover {
  background: rgb(255 255 255 / 0.1);
}
.status {
  border-radius: 999px;
  background: rgb(242 184 128 / 0.18);
  padding: 0.05rem 0.5rem;
  font-size: 0.7rem;
  color: var(--color-accent-bright);
}
.status.is-off {
  background: rgb(255 255 255 / 0.12);
  color: #fff;
}
.panel {
  position: absolute;
  bottom: calc(100% + 0.75rem);
  left: 50%;
  transform: translateX(-50%);
  width: min(22rem, calc(100vw - 1.5rem));
  padding: 0.5rem;
  background: rgb(10 14 26 / 0.94);
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-radius: 0.75rem;
  padding: 0.75rem;
  cursor: pointer;
}
.row:hover {
  background: rgb(255 255 255 / 0.04);
}
.row-stack {
  display: grid;
  gap: 0.5rem;
  cursor: default;
}
.row-stack:hover {
  background: none;
}
.row-title {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
}
.row-help {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.78rem;
  line-height: 1.4;
  color: #aab2c8;
}
.scale {
  display: flex;
  justify-content: space-between;
}
.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.switch {
  appearance: none;
  position: relative;
  flex: none;
  width: 2.5rem;
  height: 1.4rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.2);
  cursor: pointer;
  transition: background-color 0.15s;
}
.switch::after {
  content: '';
  position: absolute;
  top: 0.2rem;
  left: 0.2rem;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.15s;
}
.switch:checked {
  background: var(--color-accent);
}
.switch:checked::after {
  background: var(--color-ink);
  transform: translateX(1.1rem);
}
.switch:disabled {
  cursor: not-allowed;
}
.range {
  width: 100%;
  accent-color: var(--color-accent);
}
.foot {
  border-top: 1px solid var(--color-line);
  margin-top: 0.25rem;
  padding: 0.75rem 0.75rem 0.5rem;
  font-size: 0.78rem;
  color: #aab2c8;
}
.link {
  margin-top: 0.4rem;
  color: var(--color-accent-bright);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
@media (prefers-reduced-motion: reduce) {
  .switch,
  .switch::after {
    transition: none;
  }
}
</style>
