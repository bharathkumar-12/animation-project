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
    Ipsa libero natus perferendis accusantium, tempore illum dolor suscipit, voluptatibus, voluptas nemo nisi aut tempora voluptates! Officia aut consectetur consequatur laborum. Perspiciatis aut blanditiis aspernatur asperiores exercitationem excepturi debitis culpa.
    Maiores iste dolor tempore in ea! Qui ipsam quas dolores ut quasi quibusdam, vitae, vel, maxime iusto odio expedita distinctio delectus quaerat. Id fugit eveniet ullam enim quisquam aut voluptatum?
    Assumenda est unde magnam, et rerum perferendis delectus incidunt veritatis tenetur laudantium repellat tempore numquam, eligendi odit quod quis, qui iste impedit! Dicta at odio consequatur cupiditate asperiores quia nulla?
    Architecto minima nesciunt laudantium magnam labore! Totam velit facere enim culpa perferendis tenetur iure nesciunt vel, ipsum dolore ab voluptatibus magni blanditiis ut odit ullam eveniet voluptatum neque, excepturi est?
    A nihil veniam delectus pariatur doloribus necessitatibus, repudiandae amet hic consequatur cum quae, vel aliquid nisi repellat provident distinctio temporibus soluta sapiente at. Iste hic eos a nam autem non.
    Unde dicta totam porro explicabo aspernatur est nam modi hic neque quaerat at saepe, dolores voluptates, itaque ut quod expedita, a numquam in. Vitae vero possimus dolorum incidunt fuga repellendus?
    Perspiciatis obcaecati porro quas aperiam fugiat totam suscipit, nisi sunt aliquam eveniet ipsa minus aspernatur facilis laborum quibusdam officiis provident ullam reprehenderit dolor, repudiandae asperiores harum nulla quae aut. Dolore.`,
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

    The mountain air carries a crisp clarity that awakens the soul and sharpens the mind. Here, in this realm of stone and sky, one finds perspective on life's endless complexities. The challenges that seemed insurmountable below become mere pebbles in the shadow of these ancient formations.

    Each ridge tells a story millions of years in the making - of geological forces beyond human comprehension, of ice and wind sculpting masterpieces from solid rock. The silence here is not empty but full, pregnant with the wisdom of ages.

    In the presence of such grandeur, we remember our place in the vast tapestry of existence. We are but brief visitors to this world, yet we carry within us the capacity to appreciate beauty that transcends our fleeting mortality.

    The mountains teach us patience, persistence, and the quiet dignity of standing firm against the storms of time.`,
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
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/incense-@@-600@x2.jpg',
  imageAlt: 'Ocean waves at golden sunset',
  imagePosition: 'right',
  content: {
    text: `Hours after my mother took her last breath on earth, after I heard a scream that must have come from my mouth, after I wiped the snot from my face and chanted Buddhist sutras as each of her three sisters took turns kissing the crown of her head, her skin cooling by the minute, and we opened the windows to let the spirits out, after I covered her face with a Pikachu blanket and held her claylike hand in my own, after we sat around lighting one incense stick after another — for the chain of smoke must be unbroken until they take her away — my brother and I went down to the basement and watched mixed martial arts fighters beat each other into bloody masks.

When my brother abruptly got up and left our mother’s deathbed and I followed him to the makeshift room in the basement to make sure he was OK, the fights were already on. We found ourselves, in our shock, sitting between the boiler and the crumbling brick wall, our faces lit blue by TV light, watching the Vaseline-coated fighters punch and kick each other under stadium LEDs. This spectacle of combat, which has coursed through our civilizations at least since the days of the Roman Colosseum, felt both quintessentially and absurdly American now as we sat, motherless in the still of an autumn night in New England, our bodies inches apart but not touching.`,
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
    'https://static01.nyt.com/images/2025/06/05/opinion/ocean-vuong-family-brother-1749144563599/ocean-vuong-family-brother-1749144563599-mediumSquareAt3X.jpg',
  imageAlt: 'Serene forest path',
  imagePosition: 'left',
  content: {
    text: `Our mother’s body, according to our Buddhist custom, was to stay in place until dawn, undisturbed. My relatives took turns holding vigil beside the body upstairs. Then it was my turn, and then my brother’s, and we went back upstairs and circled my mother’s bed as the fighters circled each other before the empty couch in the basement.

After living with my mother for more than two decades — his whole life — my brother would soon move in with me.`,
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
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nyt.com/images/2025/06/11/opinion/11vuong-mobile-02/11vuong-mobile-02-superJumbo.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: `My brother was born on a chilly November evening in 1997, when I was 9 years old. We were born to different fathers — our mother, Rose (Hồng), was the only bridge between us. I stood beside her in the dim room at Hartford Hospital as she cradled him, hours from the womb, his eyes shut tight against the world. “What should we name him?” she asked. I looked over my shoulder, assuming her question was intended for an adult behind me, but there was no one there. My mother looked at me with a waning, exhausted smile, as if to say: Go on, I trust you.

“Nicky,” I said. “Like Mickey Mouse — but with an N.”

“Nicky,” my mother nodded to herself, her gaze fixed on the frost-lit evening outside. “Nicky,” she said again, grinning through the dark. “That’s easy to say. I can say that. He’ll be Nicky, then.”

When my stepdad returned from the bowels of the hospital, a banana and a paper plate of pasta salad in his hands, my mother told him the name of their son. He looked around the room, as if there might be alternatives written on the wall, his overalls stained with grease from his shift at Colt’s Manufacturing, then finally shrugged. “Nicky it is.”`,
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
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: `The subject of the first surviving photo was time. In 1827 the French physicist Joseph Nicéphore Niépce captured a shot from his upper-story window overlooking his property by inserting a specially treated pewter plate into a camera obscura and then exposing the plate for eight hours. The photo is a palimpsest of a single day’s sunlight hitting both sides of the rooftops and trees, a compound layering of time’s play on landscape akin to a hypercompressed time-lapse video.

One of the oldest photos in my family is also a photo of time. Taken by an unknown photographer sometime in 1974, a year before the fall of Saigon, it is the earliest photo I have of my mother. The frame holds my grandmother Lan and her three Amerasian daughters: Hồng, my mother, and her sisters Sen and Kim. They are huddled at the doorway of a banana-leaf thatched hut, erected haphazardly at the edge of a rice paddy, their former home having been destroyed by American bombing raids during the war.

Although the photo holds four faces, all I can see are the decades since the shutter clicked.

Everyone is smiling, whether because of the camera or because they are genuinely happy, I’ll never know.`,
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
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/family-@@-1200.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'right',
  content: {
    text: `The cover of my first book, “Night Sky With Exit Wounds,” is a photograph of my mother, my aunt Kim and me taken in 1989. We are framed by the entry to yet another shack, this one with a tin roof, built by the United Nations for the Bataan refugee camp in the Philippines.

A professional photographer, also a refugee, was walking around the camp trading his portraits for three cups of rice — the daily ration for each family. My father had left on an errand and the two women decided to have our picture taken, a luxury my father would have never allowed for such an exorbitant price.

What was it about these women that made them forgo nourishment in order to capture themselves, ourselves, in time, thereby orchestrating their own witnessing? What compelled them, through this act of domestic disobedience, to abandon the body’s needs in favor of its archival preservation?

My T-shirt, I notice only years later, reads: I Love Daddy!`,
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
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nyt.com/images/2025/06/11/opinion/11vuong-mobile-04/11vuong-mobile-04-superJumbo.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: `When I was 18 and my brother was 9, I left for New York City to attend college. Nicky asked me to take one last walk around our tenement complex before I headed to the bus station. As we walked, his hand wrapped around my finger, I pointed out the names of trees, trees I only learned to identify the year before: birch, yew, maple, oak, dogwood, cherry. After a while, I felt my finger being yanked. He had stopped, his head hung low, the way boys do when they don’t want you to see them cracking open. “I’m not good at people leaving,” he said to the ground. “I don’t know how to be good at you leaving.”`,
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
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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


export const scene11Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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

export const scene12Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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

export const scene13Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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

export const scene14Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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


export const scene15Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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


export const scene16Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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

export const scene17Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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

export const scene18Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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

export const scene19Config: TwoColumnStickyConfig = {
  id: 'ocean-vuong',
  imageUrl:
    'https://static01.nytimes.com/newsgraphics/2025-02-13-ocean-vuong/_images/bwfamily-crop-@@-900@x2.jpg',
  imageAlt: 'Ocean Vuong',
  imagePosition: 'left',
  content: {
    text: ``,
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
