Use the `useTags` attribute to display selected options as tags using the `sd-tag` component. The `floating-label` variant should always be combined with `sm` tags.
**Hint:** It requires the `multiple` attribute to be set.

```html
<div class="max-w-[400px] h-[500px]">
  <sd-select size="lg" label="Label" placement="bottom" multiple="" value="option-1 option-2" useTags>
    <sd-option value="option-1">Option 1</sd-option>
    <sd-option value="option-2">Option 2</sd-option>
    <sd-option value="option-3">Option 3</sd-option>
    <sd-option value="option-4">Option 4</sd-option>
    <sd-option value="option-5">Option 5</sd-option>
  </sd-select>
</div>
```
