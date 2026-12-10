## Overview

`sd-ai-label` – Used to mark images, videos or text as created or modified with AI. Non-interactive label placed directly on the AI content.

## API

### Examples

Use the styles tool (with `style` + `example` args) to retrieve the HTML for any of these examples:

- sd-ai-label/type
- sd-ai-label/variant
- sd-ai-label/shade

## Guidelines

### Use Cases

- Mark images or videos that were fully generated with AI, e.g. inside sd-media, sd-teaser-media or sd-video.
- Mark existing images or videos where generative AI added, removed or replaced parts, with “&--type” set to modified.
- Mark AI-generated text, such as automated news summaries, that has not been editorially reviewed.

### Rules

### Type

- Use “&--type” to choose the wording, following the EU AI Act Art. 50 labelling rules:
- generated (default): “AI-generated” (German: “KI-generiert”) for images or videos fully or mostly created with AI, e.g. an AI-generated person or scene.
- modified: “AI-modified” (German: “KI-modifiziert”) when an existing image or video stays the recognisable base, but generative AI added, removed or replaced a person, object or background, or changed what the content shows.
- Technical edits need no label: exposure, colour correction, sharpening, denoising, upscaling, cropping or perspective correction without a change in meaning, and minor retouching. What counts is the effect of the change.
- The label language follows the language set in the portal that uses the AI label: German portals show “KI-generiert” / “KI-modifiziert”, English portals “AI-generated” / “AI-modified”.

### Variant and Shade

- Match the “&--variant” to the background so the label blends in rather than stands out: white on light backgrounds or images, primary-800 on dark backgrounds or images.
- Start with the “&--shade” subtle (56% translucent, default) so the label blends in with the image. Switch to high (100% opaque) when the label is not readable, e.g. on busy or low-contrast images. The label text must always meet the WCAG 2.2 AA contrast of 4.5:1.

### Placement

- Place the label directly on the AI content so it is visible as soon as the content is shown. A note only in the legal notice, in metadata or in a general disclaimer elsewhere is not enough.
- Don’t let the label cover important image content.
- If the media also needs a copyright notice (e.g. an AI-modified photo), show both - the AI label and sd-copyright don’t replace each other.
- Don’t cover the label with overlays, controls or other elements, and keep it visible for as long as the content is shown.
- Use only as a non-interactive element.

### Accessibility

- Since AI labels are non-interactive, ensure they are marked in a way that prevents them from receiving focus.
- Don’t hide the label from screen readers - the AI disclosure must be available to all users. Also mention it in the alt text or ARIA label (e.g. “AI-generated image of …” or “AI-modified image of …”).
- Keep the label as real text - never burn it into the image file or replace it with an icon only, so screen readers can read it and it scales with zoom.

### Related Templates

- media--docs
- media--docs
- teaser-media--docs
- teaser-media--docs

Use the templates tool (with `template` arg) to retrieve the full code for any of these templates.
