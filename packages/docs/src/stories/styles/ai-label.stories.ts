import '../../../../components/src/solid-components';
import { html } from 'lit-html';
import { storybookDefaults, storybookTemplate } from '../../../scripts/storybook/helper';

const { argTypes, parameters } = storybookDefaults('sd-ai-label');
const { generateTemplate } = storybookTemplate('sd-ai-label');

/**
 * Used to mark images, videos or text as created or modified with AI.
 */
export default {
  tags: ['!dev', 'autodocs'],
  title: 'Styles/sd-ai-label',
  component: 'sd-ai-label',
  argTypes,
  parameters: {
    ...parameters,
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/gQ4sB9WuPj2pXEN3azaJwG/-3288-ai-label?node-id=71158-4118'
    }
  }
};

export const Default = {
  render: (args: any) => {
    return html`<div class="bg-primary-100 p-4">
      ${generateTemplate({
        args
      })}
    </div>`;
  }
};

/**
 * Use the `sd-ai-label--type-*` class to choose the wording:
 *
 * - generated (default): “AI-generated” (German: “KI-generiert”) for images or videos fully or mostly created with AI
 * - `sd-ai-label--type-modified`: “AI-modified” (German: “KI-modifiziert”) when generative AI added, removed or replaced parts of an existing image or video
 *
 * __Note:__ The text is translated automatically according to the `lang` attribute of the page (or of any parent element), e.g. `<html lang="de">`.
 */
export const Type = {
  render: () => html`
    <div class="flex gap-4 p-4 bg-primary-100" lang="en">
      <span class="sd-ai-label"></span>
      <span class="sd-ai-label sd-ai-label--type-modified"></span>
    </div>
  `
};

/**
 * Use the `sd-ai-label--variant-*` class to match the label to its background, so it blends in rather than stands out:
 *
 * - white (default): light backgrounds or images
 * - `sd-ai-label--variant-primary-800`: dark backgrounds or images
 */
export const Variant = {
  render: () => html`
    <div class="flex flex-wrap gap-12">
      <div class="p-4 bg-primary-100"><span class="sd-ai-label"></span></div>
      <div class="p-4 bg-primary">
        <span class="sd-ai-label sd-ai-label--variant-primary-800"></span>
      </div>
    </div>
  `
};

/**
 * Use the `sd-ai-label--shade-*` class to choose the opacity. Start with subtle and switch to high when the label is not readable on the image:
 *
 * - subtle (default): 56% translucent, blends in with the image
 * - `sd-ai-label--shade-high`: 100% opaque, use when subtle is not readable
 */
export const Shade = {
  render: () => html`
    <div class="flex flex-wrap gap-12">
      <div class="flex gap-4 p-4 bg-primary-100">
        <span class="sd-ai-label"></span>
        <span class="sd-ai-label sd-ai-label--shade-high"></span>
      </div>
      <div class="flex gap-4 p-4 bg-primary">
        <span class="sd-ai-label sd-ai-label--variant-primary-800"></span>
        <span class="sd-ai-label sd-ai-label--variant-primary-800 sd-ai-label--shade-high"></span>
      </div>
    </div>
  `
};

/**
 * Use the `sd-ai-label--orientation-*` classes to set the axis of the label:
 *
 * - horizontal is the default orientation
 * - `sd-ai-label--orientation-vertical`
 */
export const Orientation = {
  render: () =>
    html` <div class="grid grid-cols-2 gap-4">
      <div class="sd-ai-label">
        <img src="./placeholders/images/generic.jpg" alt="" class="aspect-video object-cover" />
      </div>
      <div class="sd-ai-label sd-ai-label--orientation-vertical">
        <img src="./placeholders/images/generic.jpg" alt="" class="aspect-video object-cover" />
      </div>
    </div>`
};

/**
 * Use the `sd-ai-label--placement-*` classes to set the placement of the label:
 *
 * - bottom is the default placement
 * - `sd-ai-label--placement-top`
 */
export const Placement = {
  render: () =>
    html` <div class="grid grid-cols-2 gap-4">
      <div class="sd-ai-label">
        <img src="./placeholders/images/generic.jpg" alt="" class="aspect-video object-cover" />
      </div>
      <div class="sd-ai-label sd-ai-label--placement-top">
        <img src="./placeholders/images/generic.jpg" alt="" class="aspect-video object-cover" />
      </div>
    </div>`
};
