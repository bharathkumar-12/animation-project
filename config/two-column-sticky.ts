// Configuration for two-column sticky layout components
export interface TwoColumnStickyConfig {
  id: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
  content: {
    text: string;
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
    classes?: string;
  };
  styling: {
    containerHeight: string;
    containerClasses?: string;
    contentClasses?: string;
    imageClasses?: string;
    theme?: 'default' | 'article' | 'dark' | 'minimal';
  };
  animation?: {
    duration: number;
    ease: string;
    scrub: number;
    showMarkers: boolean;
  };
}

// Export the demo config for direct use
export const loremDemoConfig: TwoColumnStickyConfig = {
  id: 'lorem-demo',
  imageUrl:
    'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Demo image',
  imagePosition: 'left',
  content: {
    text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat vitae facilis minus eaque nemo similique maiores assumenda fugit? Excepturi repudiandae magni laudantium vel similique velit nam ex molestias quod aliquam!
    Quod delectus earum deserunt labore consequatur quis velit, sequi unde in quibusdam doloribus commodi ad eos inventore? Excepturi placeat quas, magni, deserunt quo illo sunt dignissimos, nobis architecto quibusdam suscipit.
    Earum tempora temporibus perferendis dolorum cupiditate sequi, animi nobis id provident deserunt porro expedita enim fugiat qui suscipit magnam commodi exercitationem placeat alias consequatur consequuntur ullam. Natus nobis asperiores earum!
    Ipsa libero natus perferendis accusantium, tempore illum dolor suscipit, voluptatibus, voluptas nemo nisi aut tempora voluptates! Officia aut consectetur consequatur laborum. Perspiciatis aut blanditiis aspernatur asperiores exercitationem excepturi debitis culpa.`,
    tag: 'p',
    classes: 'text-[18px]',
  },
  styling: {
    containerHeight: '450vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

// Configuration with image on the right side
export const rightImageConfig: TwoColumnStickyConfig = {
  id: 'right-image-demo',
  imageUrl:
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Mountain landscape on the right',
  imagePosition: 'right',
  content: {
    text: `Mountain Majesty: Where Earth Touches Sky

    High above the bustling world below, snow-capped peaks stand as eternal sentinels against the azure sky. These towering giants have witnessed countless sunrises and sunsets, each painting their faces with hues of gold and crimson.

    The mountain air carries a crisp clarity that awakens the soul and sharpens the mind. Here, in this realm of stone and sky, one finds perspective on life's endless complexities.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene2Config: TwoColumnStickyConfig = {
  id: 'ocean-sunset',
  imageUrl:
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Ocean waves at golden sunset',
  imagePosition: 'right',
  content: {
    text: `The Power of Visual Storytelling

In the digital age, combining compelling imagery with engaging narrative creates powerful user experiences. This demonstration showcases how smooth scrolling animations can guide readers through a story.

The technique of parallax scrolling, where background and foreground elements move at different speeds, creates depth and dimension. When paired with sticky positioning and carefully timed reveals, it transforms a simple webpage into an immersive journey.`,
    tag: 'p',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene3Config: TwoColumnStickyConfig = {
  id: 'forest-path',
  imageUrl:
    'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Serene forest path',
  imagePosition: 'left',
  content: {
    text: `Design Principles in Motion

Creating effective scroll-based animations requires balancing technical execution with design sensibility. The key is to enhance the content without overwhelming it - animations should feel natural and purposeful.

Consider pacing: readers need time to absorb information. By controlling scroll speed and animation timing, designers can create a rhythm that respects the audience's attention span.`,
    tag: 'p',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene4Config: TwoColumnStickyConfig = {
  id: 'cityscape',
  imageUrl:
    'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Urban cityscape at dusk',
  imagePosition: 'left',
  content: {
    text: `Building for the Web

The modern web developer's toolkit includes powerful animation libraries like GSAP, which provide precise control over timing, easing, and sequencing. Combined with frameworks like Vue and Nuxt, developers can create sophisticated interactive experiences.

Performance remains crucial. Using hardware-accelerated CSS properties like transform and opacity ensures smooth animations even on mobile devices.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene5Config: TwoColumnStickyConfig = {
  id: 'workspace',
  imageUrl:
    'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Creative workspace',
  imagePosition: 'left',
  content: {
    text: `The Creative Process

Every great web experience begins with an idea. Whether sketching wireframes on paper or prototyping in code, the creative process involves constant iteration and refinement.

Collaboration between designers and developers is essential. Designers envision the experience, while developers bring technical expertise about what's possible and performant.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene6Config: TwoColumnStickyConfig = {
  id: 'desert-landscape',
  imageUrl:
    'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Desert landscape',
  imagePosition: 'right',
  content: {
    text: `Simplicity and Focus

In a world of endless distractions, minimalist design helps focus attention on what matters most. By stripping away unnecessary elements, we create space for content to breathe.

White space is not empty space - it's a design element that provides visual rest and helps guide the eye through the composition.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene7Config: TwoColumnStickyConfig = {
  id: 'mountain-lake',
  imageUrl:
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Peaceful mountain lake',
  imagePosition: 'left',
  content: {
    text: `Performance Matters

A beautiful design means nothing if it loads slowly or stutters during interaction. Performance optimization should be baked into the development process from the start.

Modern build tools can optimize assets, split code into efficient bundles, and minimize what gets sent to the browser.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene8Config: TwoColumnStickyConfig = {
  id: 'northern-lights',
  imageUrl:
    'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Northern lights in the sky',
  imagePosition: 'left',
  content: {
    text: `Innovation and Inspiration

The web is constantly evolving, with new techniques and technologies emerging regularly. Staying current requires curiosity and a willingness to experiment.

Drawing inspiration from diverse sources enriches our creative palette. The best digital experiences often incorporate principles from traditional media.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene9Config: TwoColumnStickyConfig = {
  id: 'autumn-forest',
  imageUrl:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Autumn forest colors',
  imagePosition: 'right',
  content: {
    text: `Color and Composition

Color choices profoundly impact mood and readability. Understanding color theory helps create visually harmonious interfaces that are accessible to all users.

Typography is equally important. Font choices, sizing, line height, and letter spacing all contribute to readability and visual hierarchy.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

export const scene10Config: TwoColumnStickyConfig = {
  id: 'coastal-view',
  imageUrl:
    'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Coastal landscape view',
  imagePosition: 'left',
  content: {
    text: `Looking Forward

As web technologies continue to advance, the possibilities for creative expression expand. The challenge is using these tools wisely - to enhance rather than overwhelm.

The future of web design lies in crafting experiences that are both technically sophisticated and deeply human-centered.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '700vh',
    theme: 'default',
  },
  animation: {
    duration: 2.4,
    ease: 'power3.inOut',
    scrub: 0.9,
    showMarkers: false,
  },
};

// Additional scene configs
export const scene11Config: TwoColumnStickyConfig = {
  id: 'demo-scene-11',
  imageUrl:
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Natural landscape',
  imagePosition: 'left',
  content: {
    text: `Demo scene showcasing the flexibility of the animation system. Content can be adjusted to any length, and sticky positioning keeps the image visible.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene12Config: TwoColumnStickyConfig = {
  id: 'demo-scene-12',
  imageUrl:
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Misty mountains',
  imagePosition: 'right',
  content: {
    text: `Each scene can be independently configured with different animation timing, positioning, and styling for varied experiences.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.2,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene13Config: TwoColumnStickyConfig = {
  id: 'demo-scene-13',
  imageUrl:
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Scenic vista',
  imagePosition: 'left',
  content: {
    text: `The system handles responsive behavior automatically, adapting layouts for different screen sizes.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene14Config: TwoColumnStickyConfig = {
  id: 'demo-scene-14',
  imageUrl:
    'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Sunset scene',
  imagePosition: 'right',
  content: {
    text: `All images are sourced from Unsplash, providing high-quality, royalty-free photographs.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene15Config: TwoColumnStickyConfig = {
  id: 'demo-scene-15',
  imageUrl:
    'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Forest canopy',
  imagePosition: 'left',
  content: {
    text: `This framework can be adapted for storytelling, product showcases, portfolios, or interactive articles.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene16Config: TwoColumnStickyConfig = {
  id: 'demo-scene-16',
  imageUrl:
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Mountain peaks',
  imagePosition: 'right',
  content: {
    text: `The configuration system allows for easy customization without diving into component code.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene17Config: TwoColumnStickyConfig = {
  id: 'demo-scene-17',
  imageUrl:
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Nature pathway',
  imagePosition: 'left',
  content: {
    text: `Performance optimization ensures smooth scrolling across all devices.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene18Config: TwoColumnStickyConfig = {
  id: 'demo-scene-18',
  imageUrl:
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Foggy forest',
  imagePosition: 'right',
  content: {
    text: `Modular design makes it easy to add, remove, or reorder scenes.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};

export const scene19Config: TwoColumnStickyConfig = {
  id: 'demo-scene-19',
  imageUrl:
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1740&q=80',
  imageAlt: 'Starry night sky',
  imagePosition: 'left',
  content: {
    text: `This project demonstrates modern web development: TypeScript, Vue/Nuxt, and GSAP. All content and images are open-source and free to use.`,
    tag: 'div',
    classes: 'text-2xl leading-relaxed text-slate-800',
  },
  styling: {
    containerHeight: '500vh',
    theme: 'default',
  },
  animation: {
    duration: 2.0,
    ease: 'power2.inOut',
    scrub: 1,
    showMarkers: false,
  },
};
