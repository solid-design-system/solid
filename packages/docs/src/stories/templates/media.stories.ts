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
 * `AI Label` can be placed directly on the image to mark it as created or modified with AI.
 */

export const AILabel = {
  name: 'AI Label',
  render: () => html`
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
  `
};

/**
 * `AI Label` and `Copyright` can be shown together at the bottom of the image: the AI label first, followed by the copyright. On narrow widths both wrap onto two lines.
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
  `
};
