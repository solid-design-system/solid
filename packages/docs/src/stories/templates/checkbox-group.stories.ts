import '../../../../components/src/solid-components';
import { html } from 'lit-html';

export default {
  tags: ['!dev', 'autodocs'],
  title: 'Templates/Checkbox Group',
  parameters: {
    relatedLinks: ['components/sd-checkbox-group', 'components/sd-checkbox'],
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/YDktJcseQIIQbsuCpoKS4V/Solid-DS-%E2%80%93-Component-Docs?node-id=2216-42386'
    },
    chromatic: { disableSnapshot: true }
  }
};

/**
 * Example of how to use a checkbox group with a parent `select all` checkbox to let users pick multiple options at once. The indeterminate state on the parent indicates a partial selection, as shown with two of three investment preferences checked.
 */

export const Default = {
  name: 'Selectable Checkbox Group',
  render: () => html`
    <div id="selectable-checkbox-group" class="flex flex-col gap-2">
      <sd-checkbox id="select-all" size="lg" indeterminate><strong>Investment preferences</strong></sd-checkbox>
      <sd-checkbox-group size="lg" class="pl-6" aria-labelledby="select-all">
        <sd-checkbox value="sustainable" checked>Sustainable investments</sd-checkbox>
        <sd-checkbox value="high-growth" checked>High-growth opportunities</sd-checkbox>
        <sd-checkbox value="low-risk">Low-risk portfolios</sd-checkbox>
      </sd-checkbox-group>
    </div>
    <script type="module">
      await Promise.all([customElements.whenDefined('sd-checkbox'), customElements.whenDefined('sd-checkbox-group')]);

      const root = document.getElementById('selectable-checkbox-group');
      const selectAll = root.querySelector('#select-all');
      const checkboxes = [...root.querySelectorAll('sd-checkbox-group sd-checkbox')];

      const syncSelectAll = () => {
        const checkedCount = checkboxes.filter(checkbox => checkbox.checked).length;
        selectAll.checked = checkedCount === checkboxes.length;
        selectAll.indeterminate = checkedCount > 0 && checkedCount < checkboxes.length;
      };

      selectAll.addEventListener('sd-change', () => {
        checkboxes.forEach(checkbox => (checkbox.checked = selectAll.checked));
        syncSelectAll();
      });
      checkboxes.forEach(checkbox => checkbox.addEventListener('sd-change', syncSelectAll));
    </script>
  `
};

/**
 * Example of how to display validation errors within a checkbox group when no selection has been made. A group-level error at the bottom prompts the user to select at least one item before proceeding.
 *
 * __Hints:__
 *
 * - Add an * to the label to indicate that the checkbox group is required.
 * - An error message should be displayed if the user attempts to submit the form without selecting any checkboxes.
 *
 * __Accessibility hint:__ Add the `aria-required` attribute and set it to true to indicate that the checkbox group is required.
 */
export const RequiredCheckboxGroup = {
  name: 'Checkbox Group with Error text',
  render: () => html`
    <form id="checkbox-group-form">
      <sd-checkbox-group id="checkbox-group" aria-required="true">
        <label slot="label">Select the ETF updates you’d like to receive: *</label>
        <sd-checkbox value="market-insights">Market insights</sd-checkbox>
        <sd-checkbox value="performance-reports">Performance reports</sd-checkbox>
        <sd-checkbox value="investment-opportunities">Investment opportunities</sd-checkbox>
        <sd-checkbox value="educational-resources">Educational resources</sd-checkbox>
      </sd-checkbox-group>
      <div id="group-invalid-icon-message" class="flex items-center gap-2 mt-2 hidden">
        <sd-icon id="invalid-icon" part="invalid-icon" class="text-error" name="system/warning"></sd-icon>
        <div id="invalid-message" class="text-error text-left" part="invalid-message" aria-live="polite">
          Select a checkbox to proceed.
        </div>
      </div>
      <div class="flex flex-col mt-6 md:flex-row md:justify-end">
        <sd-tooltip id="submit-tooltip" trigger="hover focus" content="Select a checkbox to proceed.">
          <sd-button id="submit-button" class="w-full md:w-auto" type="submit" visually-disabled>Submit</sd-button>
        </sd-tooltip>
      </div>
    </form>
    <script type="module">
      await Promise.all([
        customElements.whenDefined('sd-button'),
        customElements.whenDefined('sd-checkbox'),
        customElements.whenDefined('sd-tooltip')
      ]);

      const form = document.getElementById('checkbox-group-form');
      const checkboxGroup = form.querySelector('#checkbox-group');
      const checkboxes = checkboxGroup.querySelectorAll('sd-checkbox');
      const errorMessage = document.getElementById('group-invalid-icon-message');
      const submitButton = document.getElementById('submit-button');
      const submitTooltip = document.getElementById('submit-tooltip');

      const hasSelection = () => Array.from(checkboxes).some(checkbox => checkbox.checked);

      function handleError() {
        errorMessage.classList.remove('hidden');
        checkboxes.forEach(checkbox => {
          checkbox.setCustomValidity('Select a checkbox to proceed.');
          checkbox.shadowRoot?.querySelector('#invalid-icon-message')?.style.setProperty('display', 'none');
          checkbox.reportValidity();
        });
        checkboxGroup.setAttribute('aria-invalid', 'true');
      }

      function handleSuccess() {
        errorMessage.classList.add('hidden');
        checkboxes.forEach(checkbox => {
          checkbox.setCustomValidity('');
          checkbox.reportValidity();
        });
        checkboxGroup.removeAttribute('aria-invalid');
      }

      function updateSubmitButton() {
        submitButton.visuallyDisabled = !hasSelection();
        submitTooltip.disabled = hasSelection();
      }

      // A visually disabled button swallows its click, so listen in the capture phase to show the error.
      submitButton.addEventListener('click', () => !hasSelection() && handleError(), true);

      form.onsubmit = event => {
        event.preventDefault();
        handleSuccess();
        alert('Login form submitted');
      };

      checkboxes.forEach(checkbox =>
        checkbox.addEventListener('sd-change', () => {
          updateSubmitButton();
          if (hasSelection()) handleSuccess();
        })
      );
    </script>
  `
};
