# Animation Project - Development Guidelines

## Framework & Technology Stack

- **Always use Vue 3 + Nuxt 4** with Composition API and `<script setup>` syntax
- **Never generate Options API** (avoid `data`, `methods`, etc.)
- **Use TailwindCSS** utility classes for layout and spacing
- **Package Manager**: Assume `npm` as the default package manager

## Animation & Interaction Guidelines

### GSAP Integration

- Always register GSAP plugins before usage:
  ```javascript
  gsap.registerPlugin(ScrollTrigger);
  ```

### Scroll Interactions

- **Use GSAP ScrollTrigger or Scrollama** for all scroll interactions
- **Never use** raw `window.addEventListener` for scroll events
- Build scroll animations through the `useScrollMotion` composable so they respect the visitor's motion settings and are reverted on unmount

### Story Configuration

- Story definitions **must come from config files** (`config/stories.ts`; YAML/JSON would work equally well)
- **Never hardcode** story content inside Vue components

## Code Quality & Architecture

### Component Design

- Components **must be reusable** and not tied to a single story
- Keep code **SSR-safe** by initializing animations in `onMounted()`

### Output Requirements

- Output should **always be ready-to-paste** into a Nuxt project
- **No partial snippets** - provide complete, working code


- use tailwind 4 syntax for all utility classes
