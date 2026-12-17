import '../../../../components/src/solid-components';
import { html } from 'lit-html';

export default {
  tags: ['!dev', 'autodocs'],
  title: 'Templates/Interactive',
  parameters: {
    relatedLinks: [
      'styles/sd-interactive',
      'components/sd-navigation-item',
      'components/sd-video',
      'components/sd-input',
      'components/sd-tab-group'
    ],
    chromatic: { disableSnapshot: true },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/YDktJcseQIIQbsuCpoKS4V/Solid-DS-%E2%80%93-Component-Docs?node-id=3387-10057'
    }
  }
};

/**
 * Examples of the `sd-interactive` class:
 *
 * - Label only
 * - Icon only
 * - Left icon with label
 * - Label with right icon
 */
export const Examples = {
  render: () => html`
    <div class="flex flex-col gap-12">
      <button class="sd-interactive sd-interactive--reset" title="Action name">Text</button>
      <button class="sd-interactive sd-interactive--reset" title="Action name">
        <sd-icon name="system/image" label="Icon only button"></sd-icon>
      </button>
      <button class="sd-interactive sd-interactive--reset flex flex-row items-center gap-2" title="Action name">
        <sd-icon name="system/image"></sd-icon>
        <span>Text</span>
      </button>
      <button class="sd-interactive sd-interactive--reset flex flex-row items-center gap-2" title="Action name">
        <span>Text</span>
        <sd-icon name="system/image"></sd-icon>
      </button>
    </div>
  `
};

/**
 * Example of how to use the interactive component with a leading brand icon and a trailing arrow icon to create labelled link elements. Use this pattern to direct users to external tools or resources, such as Storybook or Figma.
 */
export const RightIconWithLabel = {
  name: 'Interactive with Right Icon with Label',
  render: () => html`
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
  `
};

/**
 * Example of how to embed an icon-only interactive element within a navigation item to trigger expand/collapse behaviour. The chevron icon toggles the visibility of supplementary content and a sub-navigation link beneath the item.
 */
export const NavigationItemWithIconOnly = {
  name: 'Navigation Item with Icon Only Interactive',
  render: () => html`
    <div class="max-w-[391px]">
      <sd-navigation-item vertical>
        <span class="font-bold">Sustainable investing</span>
        <span slot="description">
          Investing helps your money grow over time, opening doors to financial freedom and long-term security. Start
          small, think big, and let your wealth work for you.
        </span>
        <sd-navigation-item vertical indented slot="children" href="javascript:void(0)">
          Sustainability at Union Investment
        </sd-navigation-item>
      </sd-navigation-item>
      <sd-navigation-item vertical chevron href="javascript:void(0)">Investment process</sd-navigation-item>
    </div>
  `
};

/**
 * Example of how to use an icon-only interactive element as a play button overlaid on a video thumbnail. The centered icon clearly signals the media is playable, with an optional caption displayed below the video.
 */
export const VideoWithIconOnly = {
  name: 'Video with Icon Only Interactive in Play Button',
  render: () => html`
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
  `
};

/**
 * Example of how to use an icon-only interactive element as the submit trigger within a search input. The search icon button replaces a labelled button, keeping the input compact while remaining fully accessible.
 */
export const InputWithIconOnly = {
  name: 'Input with Icon Only Interactive',
  render: () => html`
    <div class="max-w-[300px]">
      <sd-input placeholder="Search term">
        <span slot="label" class="sr-only">Search</span>
        <button slot="right" class="sd-interactive sd-interactive--reset flex" title="Search" type="submit">
          <sd-icon name="system/magnifying-glass" label="Search"></sd-icon>
        </button>
      </sd-input>
    </div>
  `
};

/**
 * Example of how to add scroll controls to a tab group when the number of tabs exceeds the available horizontal space. Arrow icons on either side allow users to navigate through the full set of tabs without wrapping or truncation.
 */
export const TabGroupWithIconOnly = {
  name: 'Tab Group with Icon Only Interactive',
  render: () => html`
    <div class="max-w-[410px]">
      <sd-tab-group activation="auto">
        <sd-tab slot="nav" panel="brand-manager">Brand Manager</sd-tab>
        <sd-tab-panel name="brand-manager">
          <h3 class="sd-headline sd-headline--size-2xl">Cohesive Brand Experience</h3>
          <p class="sd-leadtext">
            Brand managers benefit from a design system that ensures consistency, CD compliance, and a consistent user
            experience.
          </p>
        </sd-tab-panel>
        <sd-tab slot="nav" panel="product-team">Product Team</sd-tab>
        <sd-tab-panel name="product-team">
          <h3 class="sd-headline sd-headline--size-2xl">Faster Product Delivery</h3>
          <p class="sd-leadtext">Product teams ship faster with ready-to-use, tested and accessible components.</p>
        </sd-tab-panel>
        <sd-tab slot="nav" panel="developers">Developers</sd-tab>
        <sd-tab-panel name="developers">
          <h3 class="sd-headline sd-headline--size-2xl">Reliable Building Blocks</h3>
          <p class="sd-leadtext">Developers rely on documented components that behave the same across projects.</p>
        </sd-tab-panel>
        <sd-tab slot="nav" panel="designers">Designers</sd-tab>
        <sd-tab-panel name="designers">
          <h3 class="sd-headline sd-headline--size-2xl">One Source of Truth</h3>
          <p class="sd-leadtext">Designers work with the same tokens and components that end up in code.</p>
        </sd-tab-panel>
      </sd-tab-group>
    </div>
  `
};
