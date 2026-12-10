Use the `sd-ai-label--shade-*` class to choose the opacity. Start with subtle and switch to high when the label is not readable on the image:

- subtle (default): 56% translucent, blends in with the image
- `sd-ai-label--shade-high`: 100% opaque, use when subtle is not readable

```html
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
```
