Use the `sd-ai-label--variant-*` class to match the label to its background, so it blends in rather than stands out:

- white (default): light backgrounds or images
- `sd-ai-label--variant-primary-800`: dark backgrounds or images

```html
<div class="flex flex-wrap gap-12">
  <div class="p-4 bg-primary-100"><span class="sd-ai-label"></span></div>
  <div class="p-4 bg-primary">
    <span class="sd-ai-label sd-ai-label--variant-primary-800"></span>
  </div>
</div>
```
