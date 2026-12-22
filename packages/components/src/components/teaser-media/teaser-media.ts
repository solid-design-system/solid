import { css, html } from 'lit';
import { customElement } from '../../internal/register-custom-element';
import { HasSlotController } from '../../internal/slot';
import { property, query } from 'lit/decorators.js';
import cx from 'classix';
import SolidElement from '../../internal/solid-element';
/**
 * @summary Used as a flexible container with image that groups related items and links them to further content.
 * @documentation https://solid-design-system.fe.union-investment.de/docs/?path=/docs/components-sd-teaser-media--docs
 *
 * @status stable
 * @since 2.4.0
 * *
 * @slot - An optional main content slot.
 * @slot media - An optional media slot.
 * @slot meta - An optional meta slot.
 * @slot expandable - An optional expandable slot, <strong>not</strong> shown on small devices.
 * @slot headline - headline slot.
 *
 * @csspart base - The component's base wrapper.
 * @csspart media - The container that wraps the media.
 * @csspart content - The container that wraps the content.
 * @csspart meta -  The container that wraps the meta.
 * @csspart headline - The container that wraps the headline.
 * @csspart expandable - The container that wraps the expandable.
 * @csspart main - The container that wraps the main content.
 * @csspart toggle - The button that toggles the expandable content.
 *
 * @cssproperty --sd-teaser-media--white--hover-color-background - The background color for white teaser media in hover state.
 * @cssproperty --sd-teaser-media--white-color-background - The default background color for white teaser media.
 * @cssproperty --sd-teaser-media--neutral-100--hover-color-background - The background color for neutral‑100 teaser media in hover state.
 * @cssproperty --sd-teaser-media--neutral-100-color-background - The default background color for neutral‑100 teaser media.
 * @cssproperty --sd-teaser-media--primary-100--hover-color-background - The background color for primary‑100 teaser media in hover state.
 * @cssproperty --sd-teaser-media--primary-100-color-background - The default background color for primary‑100 teaser media.
 * @cssproperty --sd-teaser-media--primary-800--hover-color-background - The background color for primary‑800 teaser media in hover state.
 * @cssproperty --sd-teaser-media--primary-800-color-background - The default background color for primary‑800 teaser media.
 * @cssproperty --sd-teaser-media--primary-color-background - The default background color for primary teaser media.
 * @cssproperty --sd-teaser-media--primary--hover-color-background - The background color for primary teaser media in hover state.
 * @cssproperty --sd-teaser-media-color-icon-fill - The default color for the icon in the toggle button.
 */

@customElement('sd-teaser-media')
export default class SdTeaserMedia extends SolidElement {
  /** Variant of the teaser */
  @property({ type: String, reflect: true }) variant:
    'white' | 'primary-100' | 'primary' | 'primary-800' | 'neutral-100' | 'gradient-dark' | 'gradient-light' = 'white';

  /** Controls whether the expandable content is visible */
  @property({ type: Boolean, reflect: true }) open = false;

  @query('[part="base"]') teaserMedia: HTMLElement;

  private readonly hasSlotController = new HasSlotController(
    this,
    '[default]',
    'media',
    'meta',
    'headline',
    'expandable'
  );

  private onToggleClick() {
    this.open = !this.open;
  }

  render() {
    const slots = {
      'teaser-has-default': this.hasSlotController.test('[default]'),
      'teaser-has-media': this.hasSlotController.test('media'),
      'teaser-has-meta': this.hasSlotController.test('meta'),
      'teaser-has-headline': this.hasSlotController.test('headline'),
      'teaser-has-expandable': this.hasSlotController.test('expandable')
    };

    return html`
      <div class="relative flex flex-col group" part="base">
        <div class="absolute flex flex-col justify-end h-full w-full pb-4">
          <div
            class=${cx(
              'flex-1',
              this.variant === 'gradient-light' && 'bg-gradient-to-t from-white/60 to-white/0',
              this.variant === 'gradient-dark' && 'bg-gradient-to-t from-primary-800/60 to-primary-800/0'
            )}
          ></div>
          <div
            class=${cx('relative', ['primary', 'primary-800', 'gradient-dark'].includes(this.variant) && 'text-white')}
          >
            <div
              class=${cx(
                'absolute inset-0 pointer-events-none',
                {
                  white:
                    'sd-teaser-media--white-color-background group-hover:sd-teaser-media--white--hover-color-background ',
                  'neutral-100':
                    'sd-teaser-media--neutral-100-color-background group-hover:sd-teaser-media--neutral-100--hover-color-background',
                  primary:
                    'sd-teaser-media--primary-color-background text-white group-hover:sd-teaser-media--primary--hover-color-background',
                  'primary-100':
                    'sd-teaser-media--primary-100-color-background group-hover:sd-teaser-media--primary-100--hover-color-background',
                  'primary-800':
                    'sd-teaser-media--primary-800-color-background text-white group-hover:sd-teaser-media--primary-800--hover-color-background',
                  'gradient-light': 'bg-gradient-to-t from-white/75 to-white/60',
                  'gradient-dark': 'bg-gradient-to-t from-primary-800/75 to-primary-800/60'
                }[this.variant]
              )}
            ></div>
            <div class="relative flex flex-col text-left p-4" part="content">
              <div class="flex flex-col">
                <div part="headline" class="text-lg font-bold m-0 order-2">
                  <slot name="headline"> Always insert one semantically correct heading element here </slot>
                </div>
                <div part="meta" class=${cx('gap-2 mb-2 order-1', !slots['teaser-has-meta'] && 'hidden')}>
                  <slot name="meta"></slot>
                </div>
              </div>
              <div part="main" class=${cx(!slots['teaser-has-default'] && 'hidden')}>
                <slot></slot>
              </div>

              <div
                class=${cx(
                  'mt-3 transition-opacity duration-300',
                  !this.open && 'hidden',
                  this.open ? 'opacity-100' : 'opacity-0'
                )}
                part="expandable"
                aria-hidden="true"
              >
                <slot name="expandable"></slot>
              </div>
              ${
                slots['teaser-has-expandable']
                  ? html`
                      <button
                        part="toggle"
                        class=${cx(
                          'mt-2',
                          ['primary', 'primary-800', 'gradient-dark'].includes(this.variant)
                            ? 'text-white'
                            : 'sd-teaser-media-color-icon-fill'
                        )}
                        @click=${this.onToggleClick}
                        aria-expanded=${this.open}
                        aria-label=${this.open ? 'Collapse content' : 'Expand content'}
                      >
                        <div class="h-full justify-start flex items-start">
                          <sd-icon
                            class=${cx('w-6 h-6 transition-transform', this.open && 'rotate-180')}
                            library="_internal"
                            name="chevron-bottom"
                          ></sd-icon>
                        </div>
                      </button>
                    `
                  : null
              }
            </div>
          </div>
        </div>

        <div class=${cx('mb-4 -z-10', !slots['teaser-has-media'] && 'hidden')} part="media">
          <slot name="media"></slot>
        </div>
      </div>
    `;
  }

  static styles = [
    ...SolidElement.styles,
    css`
      :host {
        @apply block;
      }

      ::slotted(*) {
        @apply m-0;
      }

      :host([variant='white']) .background:focus-within {
        @apply bg-white/90;
      }

      :host([variant='neutral-100']) .background:focus-within {
        @apply bg-neutral-100/90;
      }

      :host([variant='primary']) .background:focus-within {
        @apply bg-primary/90;
      }

      :host([variant='primary-100']) .background:focus-within {
        @apply bg-primary-100/90;
      }

      /**
       * Dev-note: In some components, css properties need to be assigned
       * to specific variables so we keep consistency as in Figma.
       * 
       * For more details, see the 'Consistency with Figma' section in the **CONTRIBUTING.md**.
       */
      :host([variant='gradient-light']) .bg-gradient-to-t {
        --sd-color-background-white: var(--sd-informational-gradient--white-color-background, var(--sd-color-white));
      }

      :host([variant='gradient-dark']) .bg-gradient-to-t {
        --sd-color-background-primary-800: var(
          --sd-informational-gradient--primary-800-color-background,
          var(--sd-color-primary-800)
        );
      }

      [part='toggle'] {
        @apply w-fit;
        @apply outline-transparent;
      }

      :host([variant='primary']) [part='toggle']:focus-visible,
      :host([variant='gradient-dark']) [part='toggle']:focus-visible {
        outline-color: rgba(var(--sd-color-text-white));
      }
    `
  ];
}
