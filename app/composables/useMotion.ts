export interface MotionSettings {
  /** Reduce motion: no pinning or scrubbing, content is laid out as a normal page. */
  reduced: boolean;
  /** Multiplies how much scroll distance each sequence uses (0.5 = quicker, 2 = slower). */
  pacing: number;
  /** Draw GSAP ScrollTrigger start/end markers. */
  markers: boolean;
  /** True once the visitor has chosen; until then the operating-system setting decides. */
  explicit: boolean;
}

const STORAGE_KEY = 'motion-sequence:settings';
const DEFAULTS: MotionSettings = { reduced: false, pacing: 1, markers: false, explicit: false };

/**
 * Runs in <head>, before first paint. Sets data-motion="full" | "reduced" on <html>, which the layout CSS keys on.
 * Anything other than "full" (no JavaScript, script blocked) falls back to the plain, fully readable layout.
 * Keep the decision here identical to readStored() below.
 */
export const MOTION_BOOT_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem('${STORAGE_KEY}')||'null');var r=s&&s.explicit?!!s.reduced:matchMedia('(prefers-reduced-motion: reduce)').matches;document.documentElement.dataset.motion=r?'reduced':'full'}catch(e){document.documentElement.dataset.motion='full'}})()`;

function readStored(): MotionSettings {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      const explicit = raw.explicit === true;
      const pacing = Number(raw.pacing);
      return {
        explicit,
        reduced: explicit ? raw.reduced === true : media,
        pacing: Number.isFinite(pacing) ? Math.min(2, Math.max(0.5, pacing)) : 1,
        markers: raw.markers === true,
      };
    }
  } catch {
    // Unreadable or blocked storage: fall through to the defaults.
  }
  return { ...DEFAULTS, reduced: media };
}

export function useMotion() {
  const settings = useState<MotionSettings>('motion-settings', () => ({ ...DEFAULTS }));

  function apply() {
    document.documentElement.dataset.motion = settings.value.reduced ? 'reduced' : 'full';
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings.value));
    } catch {
      // Storage blocked: the choice still applies for this visit.
    }
  }

  /** Client only. Called once from the motion plugin. */
  function init() {
    settings.value = readStored();
    apply();
    // Follow the operating-system setting until the visitor makes their own choice.
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', (event) => {
      if (settings.value.explicit) return;
      settings.value = { ...settings.value, reduced: event.matches };
      apply();
    });
  }

  function update(patch: Partial<Omit<MotionSettings, 'explicit'>>) {
    // Changing the reduce-motion switch is an explicit choice that overrides the system setting.
    const explicit = settings.value.explicit || 'reduced' in patch;
    settings.value = { ...settings.value, ...patch, explicit };
    persist();
    apply();
  }

  function followSystem() {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    settings.value = { ...settings.value, reduced: media, explicit: false };
    persist();
    apply();
  }

  return { settings, init, update, followSystem };
}
