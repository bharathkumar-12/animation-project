<template>
  <div class="relative w-full">
    <!-- Sequence One -->
    <section ref="sequenceOne" class="relative h-screen w-full overflow-hidden">
      <img
        ref="bgOne"
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1740&q=80"
        alt="Sequence one background"
        class="pointer-events-none select-none absolute inset-0 h-full w-full object-cover opacity-0"
      />
      <div class="absolute inset-0">
        <div class="relative h-full w-full">
          <div
            v-for="(b, i) in blocks"
            :key="b.id || i"
            ref="blockEls1"
            class="block-fade1 absolute inset-0 flex items-center justify-center px-4"
          >
            <div
              class="max-w-3xl bg-indigo-600/60 backdrop-blur-sm rounded-xl shadow-xl p-8 text-white"
            >
              <h2
                v-if="b.title"
                class="text-3xl font-bold mb-4"
                v-text="b.title"
              />
              <p
                class="text-lg leading-relaxed whitespace-pre-line"
                v-text="b.paragraph"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sequence Two -->
    <section ref="sequenceTwo" class="relative h-screen w-full overflow-hidden">
      <img
        ref="bgTwo"
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1740&q=80"
        alt="Sequence two background"
        class="pointer-events-none select-none absolute inset-0 h-full w-full object-cover opacity-0"
      />
      <div class="absolute inset-0">
        <div class="relative h-full w-full">
          <div
            v-for="(b, i) in blocks2"
            :key="b.id || i"
            ref="blockEls2"
            class="block-fade2 absolute inset-0 flex items-end justify-start p-8"
          >
            <div class="max-w-2xl rounded-xl p-8 text-white">
              <h2
                v-if="b.title"
                class="text-3xl font-bold mb-4"
                v-text="b.title"
              />
              <p
                class="text-2xl leading-relaxed whitespace-pre-line"
                v-text="b.paragraph"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sequence Three (single block) -->
    <section
      ref="sequenceThree"
      class="relative h-screen w-full overflow-hidden"
    >
      <img
        ref="bgThree"
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1740&q=80"
        alt="Sequence three background"
        class="pointer-events-none select-none absolute inset-0 h-full w-full object-cover opacity-0"
      />
      <div class="absolute inset-0">
        <div class="relative h-full w-full">
          <div
            v-for="(b, i) in blocks3"
            :key="b.id || i"
            ref="blockEls3"
            class="block-fade3 absolute inset-0 flex items-center justify-center p-8"
          >
            <div
              class="max-w-3xl rounded-xl p-8 text-white bg-black/50 backdrop-blur-sm"
            >
              <h2
                v-if="b.title"
                class="text-4xl font-bold mb-6"
                v-text="b.title"
              />
              <p
                class="text-2xl leading-relaxed whitespace-pre-line"
                v-text="b.paragraph"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sequence Four: Pinned photo + text blocks (side-switching) -->
    <section ref="sequencePhoto" class="relative w-full py-24 md:py-40">
      <div class="mx-auto max-w-7xl px-6 md:px-12">
        <div class="grid grid-cols-12 gap-10">
          <!-- Sticky image column (always left) -->
          <div class="col-span-12 md:col-span-5">
            <div
              ref="photoPinned"
              class="sticky top-0 h-[70vh] md:h-screen flex items-center"
            >
              <div class="relative w-full h-full">
                <img
                  :src="photoPrimaryImage"
                  alt="Pinned visual"
                  class="absolute inset-0 h-full w-full object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
          <!-- Scrollable text blocks column -->
          <div class="col-span-12 md:col-span-7 md:pl-4">
            <div
              v-for="(pb, i) in photoBlocks"
              :key="pb.id || i"
              ref="photoTextEls"
              class="mb-32 last:mb-0 opacity-0 translate-y-6 will-change-[opacity,transform]"
            >
              <div
                class="max-w-prose bg-neutral-900/60 backdrop-blur-sm text-white rounded-xl p-8 shadow-lg border border-white/10"
              >
                <p
                  class="text-lg md:text-xl leading-relaxed whitespace-pre-line"
                  v-text="pb.paragraph"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sequence Five: Dissolving image fade in/out -->
    <section ref="sequenceDissolve" class="relative w-full h-[260vh]">
      <div
        class="sticky top-0 h-screen w-full flex items-center justify-center bg-white"
      >
        <div
          ref="dissolveImageEl"
          class="relative w-[75vw] max-w-5xl aspect-[16/9] overflow-hidden dissolve-wrapper"
        >
          <img
            src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1740&q=80"
            alt="Dissolving sequence"
            class="absolute inset-0 h-full w-full object-cover dissolve-target"
          />
        </div>
      </div>
    </section>

    <!-- Extra scroll room after sequences -->
    <div class="h-[120vh]"></div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  // Local copy of type (Nuxt auto-registers components so import not required)
  interface TextBlock {
    id?: string;
    title: string;
    paragraph: string;
    position?:
      | 'top-left'
      | 'top-center'
      | 'top-right'
      | 'center-left'
      | 'center'
      | 'center-right'
      | 'bottom-left'
      | 'bottom-center'
      | 'bottom-right';
  }

  const blocks: TextBlock[] = [
    {
      id: 'intro',
      title: 'Introduction',
      paragraph: 'This is the opening paragraph.',
      position: 'center-left',
    },
    {
      id: 'context',
      title: 'Context',
      paragraph: 'Some background context appears here.',
      position: 'center-left',
    },
    {
      id: 'final',
      title: 'Wrap Up',
      paragraph: 'Final thoughts to conclude the scene.',
      position: 'center-left',
    },
    {
      id: 'extra1',
      title: 'Extended 1',
      paragraph:
        'Additional dynamic paragraph content to simulate longer sequence (1).',
      position: 'center-left',
    },
    {
      id: 'extra2',
      title: 'Extended 2',
      paragraph:
        'More lines to ensure scrolling distributes time properly based on height (2).',
      position: 'center-left',
    },
    {
      id: 'extra3',
      title: 'Extended 3',
      paragraph: 'Final extra block making total of six for sequence one.',
      position: 'center-left',
    },
  ];

  const blocks2: TextBlock[] = [
    {
      id: 'intro',
      title: '',
      paragraph: '# 3 weeks after my mother died',
      position: 'bottom-left',
    },
    {
      id: 'context',
      title: 'Context',
      paragraph: 'Some background context appears here.',
      position: 'bottom-left',
    },
    {
      id: 'final',
      title: 'Wrap Up',
      paragraph: 'Final thoughts to conclude the scene.',
      position: 'bottom-left',
    },
  ];

  const blocks3: TextBlock[] = [
    {
      id: 'single',
      title: 'Epilogue',
      paragraph:
        'A solitary closing line to test single-block timing and persistent visibility.',
      position: 'center',
    },
  ];

  // For now static; later you can tie to scroll/GSAP
  const active = 0;

  /* GSAP Setup */
  const sequenceOne = ref<HTMLElement | null>(null);
  const sequenceTwo = ref<HTMLElement | null>(null);
  const sequenceThree = ref<HTMLElement | null>(null);
  const blockEls1 = ref<HTMLElement[]>([]); // text blocks sequence one
  const blockEls2 = ref<HTMLElement[]>([]); // text blocks sequence two
  const blockEls3 = ref<HTMLElement[]>([]); // text blocks sequence three
  const bgOne = ref<HTMLImageElement | null>(null);
  const bgTwo = ref<HTMLImageElement | null>(null);
  const bgThree = ref<HTMLImageElement | null>(null);
  /* Sequence Four: pinned photo + text */
  interface PhotoBlock {
    id?: string;
    title?: string;
    paragraph: string;
    image: string;
    side?: 'left' | 'right';
  }
  const photoBlocks: PhotoBlock[] = [
    {
      id: 'ph1',
      title: '',
      paragraph: `The ridge is quiet except for a filament of wind combing through dry grass and the faint ticking of cooling rock. First light does not arrive all at once; it rehearses itself along the far horizon in rehearsed gradients—iron blue surrendering to dilute violet, then a smear of apricot that feels too soft to belong to stone. Each breath condenses a brief ghost that folds back into the air before I can attach meaning to it. I catalogue textures: powdery lichen scabs, mica flashes caught like stray thoughts, the granular crunch beneath my boots that sounds uncannily like the tearing of thick paper. Far below, a pale river loosens its own night, sketching a silver parenthesis around the valley. I think about the arbitrary borders inside memory—what gets framed, what erodes without protest, what is burnished by repeated internal handling. The mountain is indifferent to these archival habits yet it becomes a perfect surface to project them upon. A slow warming slides laterally across slabs, revealing hairline fractures and yesterday’s boot scuffs as if they were newly printed notes. I delay movement, letting anticipation lengthen the moment before descent decisions and weather math intrude. Silence here is not the absence of narrative but a spacious editing room in which every possible beginning floats, unassigned, patient.`,
      image:
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
      side: 'left',
    },
    {
      id: 'ph2',
      title: '',
      paragraph: `Mid‑morning drifts toward uncertainty as a pale ribbon of vapor lowers itself over the saddle, unspooling like an afterthought that insists on becoming the main premise. Plans, even the modest ones, must now bend. I watch contrast drain from distant ridgelines until they flatten into stacked silhouettes—paper cutouts graded from charcoal to ash. The body adjusts by listening harder: small avalanching pebbles, a crow threading harsh syllables through the softened air, fabric micro‑flutter against a sleeve. I slow to synchronize with the weather’s revision cycle. Each step becomes a deliberate annotation rather than a line in a hurried paragraph. Moisture beads on basalt, turning dull surfaces into articulated gloss maps that highlight micro‑contours normally invisible. I am reminded that forecasting is a genre of speculative fiction with better charts; the mountain edits liberally. In this diluted light, depth cues shrink and the mind begins to project remembered detail over ambiguous shapes, a cognitive filling that feels both helpful and suspect. I practice deferring certainty, letting ambiguity remain an open bracket instead of rushing to close it with a likely but brittle guess. The fog is not an adversary here; it is a temporary encryption layer over terrain, inviting patience as method. Fatigue, once a background process, now composes foreground sentences, advocating for recalibrated pacing and warmer layers. Yet beneath negotiation there is a quiet satisfaction—participating in change while not needing to author it.`,
      image:
        'https://images.unsplash.com/photo-1499084732479-de2c02d45fcc?auto=format&fit=crop&w=1200&q=80',
      side: 'right',
    },
    {
      id: 'ph3',
      title: '',
      paragraph: `The glacier’s exposed tongue feels like a library aisle where volumes have slumped forward, revealing marginalia of previous seasons. Fine dust veils embedded bubbles—a muted constellation mapping atmospheric footnotes from long before my vocabulary formed. Meltwater channels scribble fresh edits across blue strata; some lines terminate abruptly in collapsed serifs of ice, others converge into a lucent pool that tilts the sky back at a darker saturation. Kneeling, I trace temperature gradients with gloved fingertips, the surface granular like cold sugar before smoothing inward to compressed translucence. It is strange to witness something appear both in retreat and in the act of authoring elaborate, ephemeral typography. The slow ablation reads as a patience more than a loss, though I know the metrics argue otherwise in annual reports and advocacy decks. Time assumes new valence: not a linear corridor but a stack of thin, partially transparent tracing sheets, misregistered in places, aligned in others with unsettling precision. Each drip is a syllable escaping an archive, contributing to a downstream sentence I may never read in its compiled form. I listen for sub‑surface fractures—subaudible punctuation—wondering which future warm spell will liberate the overhanging cornice above the moraine. A cloud shadow passes, deepening blues almost theatrically, then glides on, and I feel the subtle cognitive recalibration that light edits initiate. Present, here, becomes a negotiated clause linking vanished accumulation to unguaranteed persistence.`,
      image:
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
      side: 'left',
    },
    {
      id: 'ph4',
      title: '',
      paragraph: `Dusk does not fall so much as it thins structural certainties, replacing them with gradients that ask slower questions. The trail unwinds beneath a sky migrating from cobalt to a matte indigo where the first stars audition through residual glare. Temperature drops like a quiet clause inserted into an earlier sentence; breath now drafts small revisions onto the cooling air. Conversation with my own pacing becomes a metronome negotiation: conserve heat, extend observation, arrive before headlamp necessity hardens into rule. Resin scent concentrates as conifers exhale their stored afternoon. A distant rockfall smudges the valley acoustically, its echo lag a reminder of lateral space still to be translated into descent. Muscles file status reports—minor stiffness in the left ankle, a persuasive argument for a longer pause at the next flat. I review the day’s unsorted images: fog braids, ice calligraphy, ridge chiaroscuro. None feel definitive; each is a draft pane layered over others instead of a final exported frame. This pleases me. Completion is an overrated compression algorithm. Near camp, a faint thermal current lifts, softening the edge of fatigue just enough to widen attentional aperture for the closing minutes. When darkness finally edits out intermediate tones, leaving only deep shadow and point light, I sense not an ending but an elegant handoff to a slower subsystem tasked with nocturnal archiving.`,
      image:
        'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=80',
      side: 'right',
    },
  ];
  const sequencePhoto = ref<HTMLElement | null>(null);
  const photoPinned = ref<HTMLElement | null>(null);
  const photoTextEls = ref<HTMLElement[]>([]);
  const photoPrimaryImage = photoBlocks[0]?.image || '';
  /* Sequence Five (dissolve) */
  const sequenceDissolve = ref<HTMLElement | null>(null);
  const dissolveImageEl = ref<HTMLElement | null>(null);
  let ctx: gsap.Context | null = null;

  const buildFadeTimeline = (
    container: HTMLElement,
    elements: HTMLElement[],
    keepLastVisible = true,
  ) => {
    if (!elements.length) return;

    // Measure heights to weight scroll time for larger content blocks.
    const viewportH = window.innerHeight;
    const base = 1; // base weight
    const weights = elements.map((el) => {
      const h = el.scrollHeight;
      // Additional weight proportional to overflow beyond viewport, capped.
      const extra = Math.min(2, Math.max(0, (h - viewportH) / viewportH));
      return base + extra; // so range ~1..3
    });
    // Precompute total timeline length with overlaps (cross-fade)
    let totalTime = 0;
    const segments = weights.map((w) => {
      const fadeInDur = 0.3 * w;
      const holdDur = 0.4 * w;
      const fadeOutDur = 0.3 * w;
      const cross = fadeInDur * 0.6; // overlap amount between outgoing and next incoming
      return { fadeInDur, holdDur, fadeOutDur, cross };
    });
    segments.forEach((s, i) => {
      if (i < segments.length - 1) {
        totalTime += s.fadeInDur + s.holdDur + s.fadeOutDur - s.cross; // account for overlap
      } else {
        totalTime +=
          s.fadeInDur + s.holdDur + (keepLastVisible ? 0 : s.fadeOutDur);
      }
    });

    const scrollPerUnit = viewportH * 0.9; // base scroll distance per unit time
    const endDistance = totalTime * scrollPerUnit;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: '+=' + endDistance,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    let cursor = 0; // timeline position
    elements.forEach((el, i) => {
      const w = weights[i] ?? 1;
      const seg = segments[i] || {
        fadeInDur: 0.3,
        holdDur: 0.4,
        fadeOutDur: 0.3,
        cross: 0.18,
      };
      const { fadeInDur, holdDur, fadeOutDur, cross } = seg;
      gsap.set(el, { autoAlpha: 0 });
      // Fade in
      tl.to(el, { autoAlpha: 1, duration: fadeInDur, ease: 'none' }, cursor);
      // Hold visible
      tl.to(
        el,
        { autoAlpha: 1, duration: holdDur, ease: 'none' },
        cursor + fadeInDur,
      );
      const isLast = i === elements.length - 1;
      if (!isLast || !keepLastVisible) {
        // Fade out, overlapping with next fade in (except if last & keepLastVisible)
        tl.to(
          el,
          { autoAlpha: 0, duration: fadeOutDur, ease: 'none' },
          cursor + fadeInDur + holdDur - (isLast ? 0 : cross),
        );
      }
      // Advance cursor subtracting overlap if not last
      if (!isLast) {
        cursor += fadeInDur + holdDur + fadeOutDur - cross;
      } else {
        cursor += fadeInDur + holdDur + (keepLastVisible ? 0 : fadeOutDur);
      }
    });
  };

  onMounted(async () => {
    // Nuxt SSR guard
    // @ts-ignore - Nuxt injects process.client
    if (typeof process !== 'undefined' && (process as any).server) return;
    gsap.registerPlugin(ScrollTrigger);
    await nextTick();
    ctx = gsap.context(() => {
      if (sequenceOne.value)
        buildFadeTimeline(sequenceOne.value, blockEls1.value, false);
      if (sequenceTwo.value)
        buildFadeTimeline(sequenceTwo.value, blockEls2.value, true);
      if (sequenceThree.value)
        buildFadeTimeline(sequenceThree.value, blockEls3.value, true);
      if (sequencePhoto.value) initPhotoScroll();
      if (sequenceDissolve.value) buildDissolveSequence();
      applyDissolveToImages();
      ScrollTrigger.refresh();
    });
    // Rebuild on resize for accurate height-based weighting (debounced).
    let resizeTO: number | null = null;
    window.addEventListener('resize', () => {
      if (resizeTO) window.clearTimeout(resizeTO);
      resizeTO = window.setTimeout(() => {
        ctx?.revert();
        ctx = gsap.context(() => {
          if (sequenceOne.value)
            buildFadeTimeline(sequenceOne.value, blockEls1.value, false);
          if (sequenceTwo.value)
            buildFadeTimeline(sequenceTwo.value, blockEls2.value, true);
          if (sequenceThree.value)
            buildFadeTimeline(sequenceThree.value, blockEls3.value, true);
          if (sequencePhoto.value) initPhotoScroll();
          if (sequenceDissolve.value) buildDissolveSequence();
          applyDissolveToImages();
          ScrollTrigger.refresh();
        });
      }, 180);
    });
  });

  function initPhotoScroll() {
    // Fade/translate each text block when it enters viewport
    photoTextEls.value.forEach((el) => {
      if ((el as any)._symReveal) return;
      (el as any)._symReveal = true;
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 40%',
            scrub: true,
          },
        },
      );
    });
    // Subtle parallax on pinned image
    if (photoPinned.value) {
      const img = photoPinned.value.querySelector('img');
      if (img) {
        gsap.to(img, {
          y: '10%',
          ease: 'none',
          scrollTrigger: {
            trigger: sequencePhoto.value,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }
    }
  }

  function buildDissolveSequence() {
    if (!sequenceDissolve.value || !dissolveImageEl.value) return;
    // Reset initial state
    gsap.set(dissolveImageEl.value, {
      opacity: 0,
      '--reveal': '0%',
      filter: 'blur(25px) contrast(1.4) saturate(0.3)',
      scale: 1.08,
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sequenceDissolve.value,
        start: 'top top',
        end: '+=200% top',
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });
    // Fade/Dissolve in (0 -> 40% scroll)
    tl.to(dissolveImageEl.value, {
      opacity: 1,
      '--reveal': '140%',
      filter: 'blur(0px) contrast(1) saturate(1)',
      scale: 1,
      duration: 0.6,
      ease: 'none',
    });
    // Hold (40% -> 60%)
    tl.to(dissolveImageEl.value, { opacity: 1, duration: 0.25, ease: 'none' });
    // Fade/Dissolve out (60% -> 100%)
    tl.to(dissolveImageEl.value, {
      opacity: 0,
      '--reveal': '220%',
      filter: 'blur(18px) contrast(0.8) saturate(0.6)',
      scale: 1.04,
      duration: 0.6,
      ease: 'none',
    });
  }

  // Replaces previous applyDissolveToImages for symmetric scroll behaviour
  function applyDissolveToImages() {
    const simpleConfigs: {
      el: HTMLElement | null;
      trigger: HTMLElement | null;
    }[] = [
      { el: bgOne.value, trigger: sequenceOne.value },
      { el: bgTwo.value, trigger: sequenceTwo.value },
    ];
    // Edge-only dissolve for backgrounds (enter near top, leave near bottom) keeps them hidden until section really arrives.
    simpleConfigs.forEach(({ el, trigger }) => {
      if (!el || !trigger) return;
      if ((el as any)._dissolveEdge) return;
      (el as any)._dissolveEdge = true;
      // Initial hidden state
      gsap.set(el, {
        opacity: 0,
        filter: 'blur(24px) contrast(1.35) saturate(0.3)',
        scale: 1.055,
      });
      // Fade / sharpen IN near top entering
      gsap.to(el, {
        opacity: 1,
        filter: 'blur(0px) contrast(1) saturate(1)',
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger,
          // start just before it starts occupying viewport; ensures reverse symmetry
          start: 'top 90%',
          end: 'top 55%',
          scrub: true,
        },
      });
      // Fade / blur OUT when leaving
      gsap.to(el, {
        opacity: 0,
        filter: 'blur(18px) contrast(0.85) saturate(0.7)',
        scale: 1.035,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'bottom 55%',
          end: 'bottom 15%',
          scrub: true,
        },
      });
    });

    // FULL progress-based dissolve for pinned photo so it appears also when entering viewport from bottom while scrolling upward.
    if (photoPinned.value) {
      const img = photoPinned.value.querySelector('img') as HTMLElement | null;
      const trigger = sequencePhoto.value;
      if (img && trigger && !(img as any)._dissolveFull) {
        (img as any)._dissolveFull = true;
        gsap.set(img, {
          opacity: 0,
          filter: 'blur(26px) contrast(1.4) saturate(0.3)',
          scale: 1.07,
        });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger,
            start: 'top bottom', // section still below viewport -> progress 0
            end: 'bottom top', // section fully scrolled past top -> progress 1
            scrub: true,
          },
        });
        // in (0 -> 0.25)
        tl.to(img, {
          opacity: 1,
          filter: 'blur(0px) contrast(1) saturate(1)',
          scale: 1,
          duration: 0.25,
          ease: 'none',
        });
        // hold (0.25 -> 0.75)
        tl.to(img, { opacity: 1, duration: 0.5, ease: 'none' });
        // out (0.75 -> 1)
        tl.to(img, {
          opacity: 0,
          filter: 'blur(18px) contrast(0.85) saturate(0.7)',
          scale: 1.035,
          duration: 0.25,
          ease: 'none',
        });
      }
    }

    // FULL progress dissolve for sequence three background (symmetric entry from bottom)
    if (
      bgThree.value &&
      sequenceThree.value &&
      !(bgThree.value as any)._dissolveFull
    ) {
      (bgThree.value as any)._dissolveFull = true;
      gsap.set(bgThree.value, {
        opacity: 0,
        filter: 'blur(26px) contrast(1.4) saturate(0.3)',
        scale: 1.065,
      });
      const tl3 = gsap.timeline({
        scrollTrigger: {
          trigger: sequenceThree.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      tl3.to(bgThree.value, {
        opacity: 1,
        filter: 'blur(0px) contrast(1) saturate(1)',
        scale: 1,
        duration: 0.25,
        ease: 'none',
      });
      tl3.to(bgThree.value, { opacity: 1, duration: 0.5, ease: 'none' });
      tl3.to(bgThree.value, {
        opacity: 0,
        filter: 'blur(18px) contrast(0.85) saturate(0.7)',
        scale: 1.03,
        duration: 0.25,
        ease: 'none',
      });
    }
  }

  onBeforeUnmount(() => {
    ctx?.revert();
    ScrollTrigger.getAll().forEach((st) => st.kill());
  });
</script>

<style scoped></style>
