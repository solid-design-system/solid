---
name: media
title: Media
components:
  - sd-ai-label
  - sd-ai-label--type-modified
  - sd-copyright
  - sd-media
version: 1.0.0
---

## Template: AI Label

```html
<figure class="sd-media p-4">
  <div class="sd-copyright" style="--copyright: '© Union Investment 2025'">
    <img
      src="./placeholders/images/architecture.jpg"
      alt="A generic placeholder jpg"
      class="aspect-video object-cover"
    />
  </div>
</figure>
```

## Template: AI Label

```html
<figure class="sd-media p-4">
  <div class="relative">
    <img
      src="./placeholders/images/architecture.jpg"
      alt="AI-generated image of a modern building."
      class="aspect-video object-cover"
    />
    <span class="sd-ai-label absolute bottom-2 left-4"></span>
  </div>
</figure>
```

## Template: AI Label and Copyright

```html
<style>
  .media-attribution .sd-copyright::after {
    position: static;
    padding: 0;
    width: auto;
  }
</style>
<figure class="sd-media p-4">
  <div class="relative">
    <img
      src="./placeholders/images/architecture.jpg"
      alt="AI-modified image of a modern building."
      class="aspect-video object-cover"
    />
    <div
      class="media-attribution absolute bottom-0 left-0 right-0 flex flex-wrap items-center gap-x-3 gap-y-1 px-4 pb-2"
    >
      <span class="sd-ai-label sd-ai-label--type-modified"></span>
      <span class="sd-copyright" style="--copyright: '© Union Investment 2025'"></span>
    </div>
  </div>
</figure>
```
