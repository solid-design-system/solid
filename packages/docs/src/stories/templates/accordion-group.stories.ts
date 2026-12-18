import '../../../../components/src/solid-components';
import { html } from 'lit-html';

/**
 * Example of how to use an accordion group to organize related content sections under expandable headers. Each `sd-accordion` can contain rich content such as charts, image grids, or body text. Three samples are shown with `white`, `neutral-100` and `primary-100` backgrounds.
 */

export default {
  tags: ['!dev', 'autodocs'],
  title: 'Templates/Accordion Group',
  parameters: {
    relatedLinks: ['components/sd-accordion', 'components/sd-accordion-group'],
    chromatic: { disableSnapshot: true },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/eV163vctp2IEvjoHYKbOYo/templates?node-id=2100-3036'
    }
  }
};

/**
 * Example of how to use an `sd-accordion-group` on a white background.
 */
export const Default = {
  name: 'Accordion Group with White Background',
  render: () => html`
    <div class="bg-white border border-neutral-400 p-8">
      <sd-accordion-group>
        <sd-accordion summary="Shareholder structure" open>
          <figure class="sd-media">
            <img
              class="w-full aspect-ratio"
              src="./images/accordion-shareholder-structure.jpg"
              alt="Donut chart of the shareholder structure: DZ BANK AG holds 72.34%, VR GbR 24.35% and German local cooperative banks 3.41%."
            />
            <figcaption>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula</figcaption>
          </figure>
          <p class="sd-paragraph mt-4">
            Union Investment is the dedicated asset manager within the German cooperative financial network. All
            shareholders are also part of the network, which ensures a stable and long-term ownership structure. This
            allows us to maintain a sustainable business model and develop strong, long-term client relationships.
          </p>
        </sd-accordion>
        <sd-accordion summary="Cooperative financial network">
          <h3 class="sd-headline sd-headline--size-xl mb-4">
            Union Investment is the asset manager within the German cooperative financial Network.
          </h3>
          <figure class="sd-media">
            <img
              class="w-full aspect-ratio"
              src="./images/accordion-cooperative-network.jpg"
              alt="Logos of the German cooperative financial network, including Union Investment, R+V, easyCredit, DZ BANK, DZ HYP and Volksbanken Raiffeisenbanken."
            />
          </figure>
        </sd-accordion>
        <sd-accordion summary="Investment philosophy">
          <div class="sd-prose">
            <p>
              Our investment philosophy is based on our belief that markets are inefficient. Long-term outperformance
              is, therefore, best achieved through a combination of fundamental research, actively managed security
              selection and robust risk management. This conviction lies at the heart of all our investment solutions.
              We offer a transparent investment process, which allows clients to keep track of our investment decisions.
            </p>
            <p>
              We take an integrated approach to portfolio management, with every portfolio manager also acting as a
              senior research specialist. This structure enhances the team's commitment to the process and helps to
              ensure accountability for investment performance.
            </p>
          </div>
        </sd-accordion>
      </sd-accordion-group>
    </div>
  `
};

/**
 * Example of how to use an `sd-accordion-group` on a neutral-100 background.
 */
export const NeutralBackground = {
  name: 'Accordion Group with Neutral-100 Background',
  render: () => html`
    <div class="bg-neutral-100 p-8">
      <sd-accordion-group>
        <sd-accordion summary="Shareholder structure">
          <figure class="sd-media">
            <img
              class="w-full aspect-ratio"
              src="./images/accordion-shareholder-structure.jpg"
              alt="Donut chart of the shareholder structure: DZ BANK AG holds 72.34%, VR GbR 24.35% and German local cooperative banks 3.41%."
            />
            <figcaption>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula</figcaption>
          </figure>
          <p class="sd-paragraph mt-4">
            Union Investment is the dedicated asset manager within the German cooperative financial network. All
            shareholders are also part of the network, which ensures a stable and long-term ownership structure. This
            allows us to maintain a sustainable business model and develop strong, long-term client relationships.
          </p>
        </sd-accordion>
        <sd-accordion summary="Cooperative financial network" open>
          <h3 class="sd-headline sd-headline--size-xl mb-4">
            Union Investment is the asset manager within the German cooperative financial Network.
          </h3>
          <figure class="sd-media">
            <img
              class="w-full aspect-ratio"
              src="./images/accordion-cooperative-network.jpg"
              alt="Logos of the German cooperative financial network, including Union Investment, R+V, easyCredit, DZ BANK, DZ HYP and Volksbanken Raiffeisenbanken."
            />
          </figure>
        </sd-accordion>
        <sd-accordion summary="Investment philosophy">
          <div class="sd-prose">
            <p>
              Our investment philosophy is based on our belief that markets are inefficient. Long-term outperformance
              is, therefore, best achieved through a combination of fundamental research, actively managed security
              selection and robust risk management. This conviction lies at the heart of all our investment solutions.
              We offer a transparent investment process, which allows clients to keep track of our investment decisions.
            </p>
            <p>
              We take an integrated approach to portfolio management, with every portfolio manager also acting as a
              senior research specialist. This structure enhances the team's commitment to the process and helps to
              ensure accountability for investment performance.
            </p>
          </div>
        </sd-accordion>
      </sd-accordion-group>
    </div>
  `
};

/**
 * Example of how to use an `sd-accordion-group` on a primary-100 background.
 */
export const PrimaryBackground = {
  name: 'Accordion Group with Primary-100 Background',
  render: () => html`
    <div class="bg-primary-100 p-8">
      <sd-accordion-group>
        <sd-accordion summary="Shareholder structure">
          <figure class="sd-media">
            <img
              class="w-full aspect-ratio"
              src="./images/accordion-shareholder-structure.jpg"
              alt="Donut chart of the shareholder structure: DZ BANK AG holds 72.34%, VR GbR 24.35% and German local cooperative banks 3.41%."
            />
            <figcaption>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula</figcaption>
          </figure>
          <p class="sd-paragraph mt-4">
            Union Investment is the dedicated asset manager within the German cooperative financial network. All
            shareholders are also part of the network, which ensures a stable and long-term ownership structure. This
            allows us to maintain a sustainable business model and develop strong, long-term client relationships.
          </p>
        </sd-accordion>
        <sd-accordion summary="Cooperative financial network">
          <h3 class="sd-headline sd-headline--size-xl mb-4">
            Union Investment is the asset manager within the German cooperative financial Network.
          </h3>
          <figure class="sd-media">
            <img
              class="w-full aspect-ratio"
              src="./images/accordion-cooperative-network.jpg"
              alt="Logos of the German cooperative financial network, including Union Investment, R+V, easyCredit, DZ BANK, DZ HYP and Volksbanken Raiffeisenbanken."
            />
          </figure>
        </sd-accordion>
        <sd-accordion summary="Investment philosophy" open>
          <div class="sd-prose">
            <p>
              Our investment philosophy is based on our belief that markets are inefficient. Long-term outperformance
              is, therefore, best achieved through a combination of fundamental research, actively managed security
              selection and robust risk management. This conviction lies at the heart of all our investment solutions.
              We offer a transparent investment process, which allows clients to keep track of our investment decisions.
            </p>
            <p>
              We take an integrated approach to portfolio management, with every portfolio manager also acting as a
              senior research specialist. This structure enhances the team's commitment to the process and helps to
              ensure accountability for investment performance.
            </p>
          </div>
        </sd-accordion>
      </sd-accordion-group>
    </div>
  `
};
