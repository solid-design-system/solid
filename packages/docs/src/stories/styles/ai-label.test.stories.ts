import '../../../../components/src/solid-components';
import {
  storybookDefaults,
  storybookHelpers,
  storybookTemplate,
  storybookUtilities
} from '../../../scripts/storybook/helper';

const { argTypes, parameters } = storybookDefaults('sd-ai-label');
const { overrideArgs } = storybookHelpers('sd-ai-label');
const { generateTemplate } = storybookTemplate('sd-ai-label');
const { generateScreenshotStory } = storybookUtilities;

export default {
  title: 'Styles/sd-ai-label/Screenshots: sd-ai-label',
  tags: ['!autodocs'],
  component: 'sd-ai-label',
  parameters: {
    ...parameters,
    controls: { disable: true },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/gQ4sB9WuPj2pXEN3azaJwG/-3288-ai-label?node-id=71158-4118'
    }
  },
  args: overrideArgs([{ type: 'slot', name: 'default', value: '' }]),
  argTypes
};

export const Default = {
  name: 'Default',
  render: (args: any) => {
    return generateTemplate({
      options: {
        templateContent: '<div class="bg-primary-100 p-4"><span class="%CLASSES%">%SLOT%</span></div>'
      },
      args
    });
  }
};

export const VariantAndShade = {
  name: 'Variant × Shade',
  render: (args: any) => {
    return generateTemplate({
      axis: {
        x: [
          {
            type: 'attribute',
            name: 'sd-ai-label--shade',
            values: ['default', 'sd-ai-label--shade-high']
          }
        ],
        y: [
          {
            type: 'attribute',
            name: 'sd-ai-label--variant',
            values: ['default', 'sd-ai-label--variant-primary-800']
          }
        ]
      },
      args,
      options: {
        templateContent: '<span class="%CLASSES%">%SLOT%</span>',
        templateBackgrounds: {
          alternate: 'y',
          colors: ['rgba(var(--sd-color-background-primary-100))', 'rgba(var(--sd-color-background-primary))']
        }
      }
    });
  }
};

export const TypeAndLang = {
  name: 'Type × Lang',
  render: (args: any) => {
    return generateTemplate({
      axis: {
        x: [
          {
            type: 'attribute',
            name: 'sd-ai-label--type',
            values: ['default', 'sd-ai-label--type-modified']
          }
        ],
        y: {
          type: 'template',
          name: 'lang',
          values: ['en', 'de'].map(lang => ({
            title: `lang="${lang}"`,
            value: `<div lang="${lang}" class="bg-primary-100 p-2">%TEMPLATE%</div>`
          }))
        }
      },
      args,
      options: { templateContent: '<span class="%CLASSES%">%SLOT%</span>' }
    });
  }
};

export const OrientationAndPlacement = {
  name: 'Orientation × Placement on Media',
  render: (args: any) => {
    return generateTemplate({
      axis: {
        x: [
          {
            type: 'attribute',
            name: 'sd-ai-label--orientation',
            values: ['default', 'sd-ai-label--orientation-vertical']
          }
        ],
        y: [
          {
            type: 'attribute',
            name: 'sd-ai-label--placement',
            values: ['default', 'sd-ai-label--placement-top']
          }
        ]
      },
      args,
      options: {
        templateContent:
          '<div class="%CLASSES% w-[320px]"><img src="./placeholders/images/generic.jpg" alt="" class="aspect-video object-cover" /></div>'
      }
    });
  }
};

export const Combination = generateScreenshotStory([Default, VariantAndShade, TypeAndLang, OrientationAndPlacement]);
