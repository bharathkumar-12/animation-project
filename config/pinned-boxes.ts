// Configuration for pinned image box components
export interface PinnedBoxConfig {
  id: string;
  imageUrl: string;
  imageAlt: string;
  contents: Array<{
    text: string;
    effect: 'wipe' | 'dissolve';
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
    classes?: string;
  }>;
  styling: {
    containerHeight: string;
    containerClasses: string;
    contentClasses: string;
  };
  animation: {
    duration: number;
    ease: string;
    scrub: number;
    readingTime: number;
    transitionDuration: number;
    showMarkers: boolean;
  };
}

// Predefined configurations
export const pinnedBoxConfigs: Record<string, PinnedBoxConfig> = {
  'landscape-demo': {
    id: 'landscape-demo',
    imageUrl:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1740&q=80',
    imageAlt: 'Beautiful landscape background',
    contents: [
      {
        text: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi pariatur expedita dolor reiciendis quidem quam error molestiae officia dolorem explicabo laudantium deleniti, voluptas architecto assumenda iusto molestias ipsam totam deserunt!',
        effect: 'wipe',
      },
      {
        text: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi pariatur expedita dolor reiciendis quidem quam error molestiae officia dolorem explicabo laudantium deleniti, voluptas architecto assumenda iusto molestias ipsam totam deserunt!',
        effect: 'dissolve',
      },
      {
        text: '',
        effect: 'wipe',
      },
    ],
    styling: {
      containerHeight: '400vh',
      containerClasses: 'bg-red-400',
      contentClasses:
        'text-lg md:text-3xl left-0 lg:w-1/2 bottom-[100px] p-4 text-white bg-neutral-900/40 backdrop-blur-sm rounded-md',
    },
    animation: {
      duration: 2.5,
      ease: 'power2.inOut',
      scrub: 1,
      readingTime: 2.5,
      transitionDuration: 1,
      showMarkers: true,
    },
  },

  'forest-story': {
    id: 'forest-story',
    imageUrl:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1740&q=80',
    imageAlt: 'Misty forest path',
    contents: [
      {
        text: 'Deep in the ancient forest, where sunlight barely penetrates the thick canopy above, a winding path beckons travelers forward into the unknown.',
        effect: 'dissolve',
      },
      {
        text: 'The air is thick with mist and the scent of moss, while distant sounds hint at wildlife moving unseen through the undergrowth.',
        effect: 'wipe',
      },
      {
        text: 'Each step deeper into this mystical realm reveals new wonders and ancient secrets waiting to be discovered by those brave enough to venture forth.',
        effect: 'dissolve',
      },
    ],
    styling: {
      containerHeight: '500vh',
      containerClasses: 'bg-green-900',
      contentClasses:
        'text-xl md:text-4xl right-0 lg:w-1/2 top-[100px] p-6 bg-emerald-800 text-white',
    },
    animation: {
      duration: 3.0,
      ease: 'power3.inOut',
      scrub: 0.8,
      readingTime: 3.5,
      transitionDuration: 1.2,
      showMarkers: false,
    },
  },
};
