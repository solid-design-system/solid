import '../../../../components/src/solid-components';
import { getThemeAttributes } from '../../../.storybook/addons/theme-generator/theme-attributes';
import { html } from 'lit-html';

export default {
  tags: ['!dev', 'autodocs'],
  title: 'Templates/Badge',
  parameters: {
    relatedLinks: [
      'components/sd-badge',
      'styles/sd-status-badge',
      'components/sd-button',
      'components/sd-navigation-item'
    ],
    chromatic: { disableSnapshot: true },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/YDktJcseQIIQbsuCpoKS4V/Component-Docs?node-id=3783-5107&t=JCsisVFNkWSlhSSN-4'
    }
  }
};

/**
 * Example of how to combine buttons and icon buttons with badges to display notification counts or status indicators.
 */
export const ButtonWithBadge = {
  name: 'Button with Badge',
  render: () => html`
    <div class="flex flex-col">
      <section class="flex p-8 gap-10 items-center">
        <sd-button role="status">
          <sd-badge>10</sd-badge>
          Requests
        </sd-button>
        <sd-button variant="secondary" role="status">
          <sd-icon name="system/rss" slot="icon-left"></sd-icon>
          <sd-badge>+99</sd-badge>
          News
        </sd-button>
        <sd-button variant="secondary" size="md">
          <sd-icon name="system/phone"></sd-icon>
          <sd-badge variant="red" size="md" role="status">
            4
            <span class="sr-only">Calls</span>
          </sd-badge>
        </sd-button>
        <sd-button variant="tertiary" size="md">
          <sd-icon name="system/bell"></sd-icon>
          <sd-badge class="mt-2.5 mr-2.5" variant="green" size="md" role="status">
            5
            <span class="sr-only">Notifications</span>
          </sd-badge>
        </sd-button>
        <sd-button variant="tertiary" size="md">
          <sd-icon name="system/user"></sd-icon>
          <sd-badge class="mt-[0.75rem] mr-[0.75rem]" size="sm" role="status"> User Notifications Available </sd-badge>
        </sd-button>
      </section>
      <section class="flex p-8 gap-10 bg-primary items-center">
        <sd-button inverted role="status">
          <sd-badge inverted>10</sd-badge>
          Requests
        </sd-button>
        <sd-button inverted variant="secondary" size="md" role="status">
          <sd-icon name="system/rss" slot="icon-left"></sd-icon>
          <sd-badge inverted>+99</sd-badge>
          News
        </sd-button>
        <sd-button inverted variant="secondary" size="md">
          <sd-icon name="system/phone"></sd-icon>
          <sd-badge inverted variant="red" size="md" role="status">
            4
            <span class="sr-only">Calls</span>
          </sd-badge>
        </sd-button>
        <sd-button inverted variant="tertiary" size="md">
          <sd-icon name="system/bell"></sd-icon>
          <sd-badge inverted class="mt-2.5 mr-2.5" variant="green" size="md" role="status">
            5
            <span class="sr-only">Notifications</span>
          </sd-badge>
        </sd-button>
        <sd-button inverted variant="tertiary" size="md">
          <sd-icon name="system/user"></sd-icon>
          <sd-badge inverted class="mt-[0.75rem] mr-[0.75rem]" size="sm" role="status">
            User Notifications Available
          </sd-badge>
        </sd-button>
      </section>
    </div>
  `
};

/**
 * Example of how to attach a badge to a navigation item to surface unread counts or alerts directly in the header. The template shows a bell icon with an overflow count (+99) placed within a minimal navigation bar.
 */

export const NavigationItemWithBadge = {
  name: 'Navigation Item with Badge',

  render: () => {
    const currentTheme = getThemeAttributes();

    return html`
      <style>
        #anchor--templates-badge--navigation-item-with-badge .innerZoomElementWrapper {
          height: 100px;
        }
      </style>

      <div class="w-[375px] max-w-full border border-neutral-400 pb-24">
        <sd-header shadow>
          <div class="flex justify-between items-center">
            <a class="flex flex-shrink" href="#">
              <img class="h-8 w-auto object-contain" src=${currentTheme.logoLg} alt=${currentTheme.logoAlt} />
            </a>
            <div class="flex">
              <sd-navigation-item>
                <span class="relative inline-flex">
                  <sd-icon name="system/bell" class="text-xl" label="Open Notifications"></sd-icon>
                  <sd-badge class="absolute -top-2 left-[calc(100%-0.5rem)]" size="md">
                    +99
                    <span class="sr-only">Notifications</span>
                  </sd-badge>
                </span>
              </sd-navigation-item>

              <sd-navigation-item>
                <sd-icon name="system/menu" class="text-xl" label="Open menu"></sd-icon>
              </sd-navigation-item>
            </div>
          </div>
        </sd-header>
      </div>
    `;
  }
};

/**
 * Example of how a badge count updates dynamically in response to user interaction. Clicking the Increment button increases the count on the bell icon, demonstrating how badges can reflect real-time state changes in code.
 */

export const InteractiveIncrement = {
  name: 'Interactive Increment',
  render: () =>
    html` <section class="flex gap-12 items-center">
        <sd-button variant="tertiary" size="md">
          <sd-icon name="system/bell"></sd-icon>
          <sd-badge class="mt-2.5 mr-2.5" variant="green" size="md" role="status">
            <span id="interactive-badge-count">5</span>
            <span class="sr-only">Notifications</span>
          </sd-badge>
        </sd-button>

        <sd-button id="interactive-badge-button"> Increment </sd-button>
      </section>
      <script type="module">
        await Promise.all([
          customElements.whenDefined('sd-icon'),
          customElements.whenDefined('sd-badge'),
          customElements.whenDefined('sd-button')
        ]).then(() => {
          const button = document.querySelector('#interactive-badge-button');
          const countElement = document.querySelector('#interactive-badge-count');

          const state = { count: 5, limit: 10 };

          const update = () => {
            const label = state.count > state.limit ? '+' + state.limit : state.count;
            countElement.innerHTML = label;
          };

          update();
          button.addEventListener('click', () => {
            state.count += 1;
            update();
          });
        });
      </script>`
};
