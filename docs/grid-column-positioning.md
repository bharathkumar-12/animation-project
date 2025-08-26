# CSS Grid Column Positioning Guide

## Overview

The `TwoColumnSticky` component uses CSS Grid with flexible column positioning. You can control which column contains the image and which contains the content by using CSS Grid positioning utilities.

## Grid Column Positioning Classes

### Basic Grid Setup

```typescript
containerClasses: 'grid grid-cols-2 gap-6 relative';
```

### Column Positioning Options

#### Standard Layout (Content Left, Image Right)

```typescript
leftColumnClasses: 'col-start-1 col-end-2 py-[150vh]',  // Content
rightColumnClasses: 'col-start-2 col-end-3 sticky top-0 max-h-screen overflow-clip'  // Image
```

#### Reversed Layout (Image Left, Content Right)

```typescript
leftColumnClasses: 'col-start-1 col-end-2 sticky top-0 max-h-screen overflow-clip',  // Image
rightColumnClasses: 'col-start-2 col-end-3 py-[150vh]'  // Content
```

## Column Detection Logic

The component automatically detects which column should contain the image by looking for these classes:

- `sticky` - Indicates fixed positioning
- `max-h-screen` - Image container height constraint
- `overflow-clip` or `overflow-hidden` - Image container overflow handling

## Configuration Examples

### Example 1: Image on Right (Default)

```typescript
const rightImageConfig = {
  styling: {
    containerClasses: 'grid grid-cols-2 gap-6 relative',
    leftColumnClasses: 'col-start-1 col-end-2 p-6 py-[150vh]',
    rightColumnClasses:
      'col-start-2 col-end-3 sticky top-0 max-h-screen overflow-clip',
  },
};
```

### Example 2: Image on Left

```typescript
const leftImageConfig = {
  styling: {
    containerClasses: 'grid grid-cols-2 gap-6 relative',
    leftColumnClasses:
      'col-start-1 col-end-2 sticky top-0 max-h-screen overflow-clip',
    rightColumnClasses: 'col-start-2 col-end-3 p-6 py-[150vh]',
  },
};
```

### Example 3: Custom Grid Spans

```typescript
const customLayoutConfig = {
  styling: {
    containerClasses: 'grid grid-cols-12 gap-4 relative',
    leftColumnClasses: 'col-start-1 col-end-8 p-6 py-[150vh]', // 7 columns for content
    rightColumnClasses:
      'col-start-8 col-end-13 sticky top-0 max-h-screen overflow-clip', // 5 columns for image
  },
};
```

## Advanced Grid Features

### Responsive Positioning

```typescript
containerClasses: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative',
leftColumnClasses: 'col-start-1 md:col-start-1 lg:col-start-2 col-end-2 md:col-end-2 lg:col-end-3',
rightColumnClasses: 'col-start-1 md:col-start-2 lg:col-start-1 col-end-2 md:col-end-3 lg:col-end-2 sticky top-0'
```

### Grid Areas (Alternative Approach)

```css
/* Custom CSS */
.grid-story {
  display: grid;
  grid-template-areas:
    'content image'
    'content image';
  grid-template-columns: 1fr 1fr;
}

.content-area {
  grid-area: content;
}
.image-area {
  grid-area: image;
}

/* Reversed layout */
.grid-story-reversed {
  grid-template-areas:
    'image content'
    'image content';
}
```

## Tips and Best Practices

1. **Always use explicit column positioning** with `col-start-*` and `col-end-*` for precise control
2. **Include indicator classes** like `sticky`, `max-h-screen`, `overflow-clip` on image columns for automatic detection
3. **Test responsive behavior** by using responsive prefixes like `md:col-start-2`
4. **Consider content flow** - ensure proper reading order for accessibility
5. **Use consistent gap spacing** across different layouts

## Common Patterns

### Three Column Layout with Centered Image

```typescript
containerClasses: 'grid grid-cols-3 gap-4 relative',
leftColumnClasses: 'col-start-1 col-end-2 py-[150vh]',     // Left content
rightColumnClasses: 'col-start-2 col-end-3 sticky top-0 max-h-screen overflow-clip',  // Center image
// Note: Would need additional column for right content
```

### Asymmetric Columns

```typescript
containerClasses: 'grid grid-cols-5 gap-6 relative',
leftColumnClasses: 'col-start-1 col-end-4 py-[150vh]',     // 3 columns for content
rightColumnClasses: 'col-start-4 col-end-6 sticky top-0 max-h-screen overflow-clip',  // 2 columns for image
```
