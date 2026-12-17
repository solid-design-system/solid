---
name: interactive
title: Interactive
components:
  - sd-headline
  - sd-headline--size-3xl
  - sd-icon
  - sd-input
  - sd-interactive
  - sd-interactive--reset
  - sd-leadtext
  - sd-leadtext--size-lg
  - sd-navigation-item
  - sd-tab
  - sd-tab-group
  - sd-tab-panel
  - sd-video
version: 1.0.0
---

## Template: Interactive with Right Icon with Label

```html
<div class="flex flex-wrap gap-8">
  <div class="flex items-center gap-2">
    <span class="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-200">
      <img src="./images/icon-storybook.svg" alt="" class="h-5" />
    </span>
    <a
      href="https://storybook.js.org"
      target="_blank"
      class="sd-interactive sd-interactive--reset flex flex-row items-center gap-2 font-bold"
    >
      <span>Storybook</span>
      <sd-icon name="system/arrow-right"></sd-icon>
    </a>
  </div>
  <div class="flex items-center gap-2">
    <span class="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-200">
      <img src="./images/icon-figma.svg" alt="" class="h-5" />
    </span>
    <a
      href="https://www.figma.com"
      target="_blank"
      class="sd-interactive sd-interactive--reset flex flex-row items-center gap-2 font-bold"
    >
      <span>Figma</span>
      <sd-icon name="system/arrow-right"></sd-icon>
    </a>
  </div>
</div>
```

## Template: Navigation Item with Icon Only Interactive

```html
<div class="max-w-[391px]">
  <sd-navigation-item vertical separated href="javascript:void(0)">
    <span class="font-bold">Sustainable investing</span>
    <span slot="description">
      Investing helps your money grow over time, opening doors to financial freedom and long-term security. Start small,
      think big, and let your wealth work for you.
    </span>
    <sd-navigation-item vertical indented slot="children" href="javascript:void(0)">
      Sustainability at Union Investment
    </sd-navigation-item>
  </sd-navigation-item>
  <sd-navigation-item vertical chevron href="javascript:void(0)">Investment process</sd-navigation-item>
</div>
```

## Template: Video with Icon Only Interactive in Play Button

```html
<figure class="max-w-[655px]">
  <sd-video>
    <video controls class="aspect-video w-full">
      <source src="./placeholders/videos/sds-placeholder-video/sds-placeholder-video.webm" type="video/webm" />
      <track
        label="English"
        kind="subtitles"
        srclang="en"
        src="./placeholders/videos/sds-placeholder-video/sds-placeholder-video.vtt"
        default
      />
      Your browser does not support the video tag.
    </video>
    <img
      slot="poster"
      alt="Skyline of a city at dusk"
      class="w-full aspect-video object-cover"
      src="./placeholders/images/skyline.jpg"
    />
  </sd-video>
  <figcaption class="mt-3">Video: A smarter way to invest.</figcaption>
</figure>
```

## Template: Input with Icon Only Interactive

```html
<div class="max-w-[300px]">
  <sd-input placeholder="Search term">
    <span slot="label" class="sr-only">Search</span>
    <button slot="right" class="sd-interactive sd-interactive--reset flex" title="Search" type="submit">
      <sd-icon name="system/magnifying-glass" label="Search"></sd-icon>
    </button>
  </sd-input>
</div>
```

## Template: Tab Group with Icon Only Interactive

```html
<style>
  /* Figma tabs have 24px horizontal padding, so exactly two tabs fit before the scroll controls. */
  #interactive-tab-group sd-tab::part(base) {
    padding-inline: 1.5rem;
  }
</style>
<div class="max-w-[410px]">
  <sd-tab-group id="interactive-tab-group" activation="auto">
    <sd-tab slot="nav" panel="brand-manager">Brand Manager</sd-tab>
    <sd-tab-panel name="brand-manager">
      <h3 class="sd-headline sd-headline--size-3xl !text-2xl">Cohesive Brand Experience</h3>
      <p class="sd-leadtext sd-leadtext--size-lg">
        Brand managers benefit from a design system that ensures consistency, CD compliance, and a consistent user
        experience.
      </p>
    </sd-tab-panel>
    <sd-tab slot="nav" panel="product-team">Product Team</sd-tab>
    <sd-tab-panel name="product-team">
      <h3 class="sd-headline sd-headline--size-3xl !text-2xl">Faster Product Delivery</h3>
      <p class="sd-leadtext sd-leadtext--size-lg">
        Product teams ship faster with ready-to-use, tested and accessible components.
      </p>
    </sd-tab-panel>
    <sd-tab slot="nav" panel="developers">Developers</sd-tab>
    <sd-tab-panel name="developers">
      <h3 class="sd-headline sd-headline--size-3xl !text-2xl">Reliable Building Blocks</h3>
      <p class="sd-leadtext sd-leadtext--size-lg">
        Developers rely on documented components that behave the same across projects.
      </p>
    </sd-tab-panel>
    <sd-tab slot="nav" panel="designers">Designers</sd-tab>
    <sd-tab-panel name="designers">
      <h3 class="sd-headline sd-headline--size-3xl !text-2xl">One Source of Truth</h3>
      <p class="sd-leadtext sd-leadtext--size-lg">
        Designers work with the same tokens and components that end up in code.
      </p>
    </sd-tab-panel>
  </sd-tab-group>
</div>
```
