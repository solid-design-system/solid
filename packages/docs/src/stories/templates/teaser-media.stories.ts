import '../../../../components/src/solid-components';
import { html } from 'lit-html';

export default {
  tags: ['!dev', 'autodocs'],
  title: 'Templates/Teaser Media',
  parameters: {
    relatedLinks: ['components/sd-teaser-media', 'styles/sd-copyright', 'styles/sd-ai-label'],
    chromatic: { disableSnapshot: true },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/YDktJcseQIIQbsuCpoKS4V/Component-Docs?node-id=3510-218627&t=lJxrBJPRziV74fnu-4'
    }
  },
  decorators: [
    (story: any) => html`
      <style>
        #anchor--templates-teaser-media--teaser-media-overrides .innerZoomElementWrapper {
          overflow: hidden;
        }
      </style>
      ${story()}
    `
  ] as unknown
};

/**
 * Example of how to use the teaser media component with overlaid text, a date/author line, and a label button on top of a full-bleed image. Three variants are shown — an editorial article teaser, a contact teaser with a CTA button, and a wide-format article teaser — demonstrating the component's flexibility across different content types.
 */

export const TeaserMediaWithLink = {
  name: 'Teaser Media with Link',
  render: () =>
    html` <div class="flex flex-col gap-12">
      <sd-teaser-media variant="gradient-dark">
        <h3 slot="headline" class="sd-headline sd-headline--inverted sd-headline--size-lg">
          Market turnaround in sight
        </h3>
        <div slot="media" class="relative">
          <img
            class="w-full aspect-ratio"
            src="./placeholders/images/coins.jpg"
            alt="Close-up of hands stacking coins into small piles on a table, suggesting financial planning or saving."
          />
        </div>
        <div slot="meta" class="meta-info">
          <span class="sd-meta sd-meta--pipe sd-meta--inverted sd-headline--size-lg">August 2024</span>
          <span class="sd-meta sd-meta--inverted">Olaf Janßen</span>
        </div>
        <div>
          <p class="sd-paragraph sd-paragraph--inverted mb-4 mt-2">
            After a long wait for good news, real estate investors are now seeing the first signs of a recovery on the
            European commercial real estate markets.
          </p>
          <div>
            <sd-button href="#" target="_blank" variant="primary" inverted>View research</sd-button>
          </div>
        </div>
      </sd-teaser-media>
      <sd-teaser-media variant="primary">
        <h3 slot="headline" class="sd-headline sd-headline--inverted sd-headline--size-lg">Your contact person</h3>
        <img
          slot="media"
          class="w-full"
          src="./placeholders/images/collaboration.jpg"
          alt="Two professionals representing accessible customer support."
        />
        <div class="flex flex-col gap-4">
          <p class="sd-paragraph sd-paragraph--inverted sd-headline--size-lg">
            If you have any questions or would like to obtain further information, please find your dedicated contact
            below.
          </p>
          <div>
            <sd-button href="#" target="_blank" variant="cta" inverted>Feel free to contact us</sd-button>
          </div>
        </div>
      </sd-teaser-media>
      <sd-teaser-media variant="neutral-100" class="teaser-neutral-100">
        <h3 slot="headline" class="sd-headline sd-headline--size-lg">USA or Europe? It depends on the mix</h3>
        <img
          slot="media"
          class="w-full aspect-ratio"
          src="./placeholders/images/skyline.jpg"
          alt="A vibrant city skyline at dusk, symbolizing economic growth and investment opportunities in urban hubs."
        />
        <div class="flex flex-col gap-4">
          <p class="sd-paragraph">
            A positive growth environment, the tech boom and government investment incentives show this: The USA is
            ahead of the eurozone in many respects. Moritz Bauer, Head of Investment Strategy at Union Investment,
            explains why investors should nevertheless also keep an eye on European investments.
          </p>
          <div slot="meta" class="meta-info">
            <span class="meta-info-item">12.06.2024</span>
          </div>
          <div>
            <sd-button href="#" target="_blank" variant="primary">Read now</sd-button>
          </div>
        </div>
      </sd-teaser-media>
    </div>`
};

/**
 * Example of how to make the entire teaser card a clickable link, turning the image, headline, and body text into a single tap/click target. Use this for article or content previews where the full card should navigate to the detail page. You can also use additional links to link realted secondary actions.
 * - alignment: Contents can be center aligned if desired.
 * - paddings: Can be changed as desired.
 */
export const TeaserMediaOverrides = {
  render: () =>
    html`<style>
        .media-overrides::part(content) {
          display: flex;
          align-items: center;
        }
      </style>
      <sd-teaser-media variant="gradient-dark" class="media-overrides">
        <h3 slot="headline" class="sd-headline sd-headline--inverted sd-headline--size-lg">Gender</h3>
        <div slot="media" class="relative">
          <img
            class="w-full aspect-ratio"
            src="./placeholders/images/coffeeshop.jpg"
            alt="Diverse group of individuals in a casual meeting setting, emphasizing gender equality and collaboration."
          />
        </div>
        <p class="sd-paragraph sd-paragraph--inverted pt-1">We are actively promoting gender equality.</p>
      </sd-teaser-media> `
};

/**
 * Example of how to make the entire teaser card a clickable link, turning the image, headline, and body text into a single tap/click target. Use this for article or content previews where the full card should navigate to the detail page. You can also use additional links to link realted secondary actions.
 */

export const TeaserMediaExpandable = {
  name: 'Teaser Media Expandable',
  render: () => html`
    <style>
      .media-overrides::part(content) {
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
    </style>
    <div class="flex flex-row gap-2 media-overrides">
      <sd-teaser-media variant="gradient-dark" class="media-overrides">
        <h3 slot="headline">Retirement planning</h3>
        <img
          slot="media"
          src="./placeholders/images/senior-coffee.jpg"
          class="aspect-4/5 object-cover self-stretch h-80"
          alt=""
        />
        <div slot="expandable">
          <p class="sd-paragraph sd-paragraph--inverted text-center">
            Start today. We take proactive action to strengthen your finances in retirement.
          </p>
        </div>
      </sd-teaser-media>
      <sd-teaser-media variant="gradient-dark" class="media-overrides">
        <h3 slot="headline">Save</h3>
        <img
          slot="media"
          src="./placeholders/images/couple-moving-03.jpg"
          class="aspect-4/5 object-cover self-stretch h-80"
          alt=""
        />
        <div slot="expandable">
          <p class="sd-paragraph sd-paragraph--inverted text-center">
            We build smart saving habits that secure your financial future.
          </p>
        </div>
      </sd-teaser-media>
      <sd-teaser-media variant="gradient-dark" class="media-overrides">
        <h3 slot="headline">Invest</h3>
        <img
          slot="media"
          src="./placeholders/images/calculator-work.jpg"
          class="aspect-4/5 object-cover self-stretch h-80"
          alt=""
        />
        <div slot="expandable">
          <p class="sd-paragraph sd-paragraph--inverted text-center">
            We align your investments with the lifestyle you want after work.
          </p>
        </div>
      </sd-teaser-media>
    </div>
  `
};

/**
 * Example of a teaser media with an AI-generated label. Use it when the image is fully or mostly created with AI.
 */
export const TeaserMediaWithAiGeneratedLabel = {
  name: 'Teaser Media with AI-generated Label',
  render: () => html`
    <sd-teaser-media variant="gradient-dark">
      <h3 slot="headline" class="sd-headline sd-headline--inverted sd-headline--size-lg">
        Healthy banking for a greener future
      </h3>
      <img
        slot="media"
        class="w-full aspect-video object-cover"
        src="./placeholders/images/runner-park.jpg"
        alt="AI-generated image of a woman jogging along a gravel path through a green park by a lake, with the towers of Munich's Frauenkirche in the background."
      />
      <div class="flex flex-col gap-4">
        <p class="sd-paragraph sd-paragraph--inverted pt-1">
          Banks are increasingly linking lending to environmental and health goals. Discover how sustainable finance is
          transforming the industry.
        </p>
        <div><span class="sd-ai-label sd-ai-label--variant-primary-800"></span></div>
      </div>
    </sd-teaser-media>
  `
};

/**
 * Example of a teaser media that shows the AI label and the copyright at the same time. The AI label discloses that the image was modified with AI and the copyright credits the source.
 */
export const TeaserMediaWithAiModifiedLabelAndCopyright = {
  name: 'Teaser Media with AI-modified Label and Copyright',
  render: () => html`
    <style>
      .teaser-attribution .sd-copyright::after {
        position: static;
        padding: 0;
        width: auto;
      }
    </style>
    <sd-teaser-media variant="gradient-dark">
      <h3 slot="headline" class="sd-headline sd-headline--inverted sd-headline--size-lg">
        New York: new momentum for the office market
      </h3>
      <img
        slot="media"
        class="w-full aspect-video object-cover"
        src="./placeholders/images/new-york-night.jpg"
        alt="AI-modified image of the illuminated Brooklyn Bridge and the Manhattan skyline at night, reflected in the East River."
      />
      <div class="flex flex-col gap-4">
        <p class="sd-paragraph sd-paragraph--inverted pt-1">
          The skyline stays the same, the outlook brightens: demand for modern office space is picking up again.
        </p>
        <div class="teaser-attribution flex flex-wrap items-center gap-x-4 gap-y-1">
          <span class="sd-ai-label sd-ai-label--variant-primary-800 sd-ai-label--type-modified"></span>
          <span class="sd-copyright" style="--copyright: '© Jan Kowalski'"></span>
        </div>
      </div>
    </sd-teaser-media>
  `
};
