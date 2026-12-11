import '../../../../components/src/solid-components';
import { html } from 'lit-html';

export default {
  title: 'Templates/Media',
  tags: ['!dev', 'autodocs'],
  parameters: {
    relatedLinks: ['styles/sd-media', 'styles/sd-copyright', 'styles/sd-ai-label'],
    chromatic: { disableSnapshot: true }
  }
};

/**
 * `Copyright` can be shown at the bottom of the default slot.
 */

export const Copyright = {
  render: () => html`
    <figure class="sd-media p-4">
      <div class="sd-copyright" style="--copyright: '© Union Investment 2025'">
        <img
          src="./placeholders/images/architecture.jpg"
          alt="A generic placeholder jpg"
          class="aspect-video object-cover"
        />
      </div>
    </figure>
  `
};

/**
 * Example of a media with an AI-generated label. Use it when the image is fully or mostly created with AI.
 */

export const AILabel = {
  name: 'AI Label',
  render: () => html`
    <figure class="sd-media p-4">
      <div class="sd-ai-label sd-ai-label--variant-primary-800">
        <img
          src="./placeholders/images/runner-park.jpg"
          alt="AI-generated image of a woman jogging along a gravel path through a green park by a lake, with the towers of Munich's Frauenkirche in the background."
          class="aspect-video object-cover"
        />
      </div>
    </figure>
  `
};

/**
 * Example of a media that shows the AI label and the copyright at the same time. The AI label discloses that the image was modified with AI and the copyright credits the source.
 */
export const AILabelAndCopyright = {
  name: 'AI Label and Copyright',
  render: () => html`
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
          src="./placeholders/images/new-york-night.jpg"
          alt="AI-modified image of the illuminated Brooklyn Bridge and the Manhattan skyline at night, reflected in the East River."
          class="aspect-video object-cover"
        />
        <div
          class="media-attribution absolute bottom-0 left-0 right-0 flex flex-wrap items-center gap-x-3 gap-y-1 px-4 pb-2"
        >
          <span class="sd-ai-label sd-ai-label--variant-primary-800 sd-ai-label--type-modified"></span>
          <span class="sd-copyright" style="--copyright: '© Jan Kowalski'"></span>
        </div>
      </div>
    </figure>
  `
};
