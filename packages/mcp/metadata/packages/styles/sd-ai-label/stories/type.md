Used to mark images, videos or text as created or modified with AI.
/
export default {
tags: ['!dev', 'autodocs'],
title: 'Styles/sd-ai-label',
component: 'sd-ai-label',
argTypes,
parameters: {
...parameters,
design: {
type: 'figma',
url: 'https://www.figma.com/design/gQ4sB9WuPj2pXEN3azaJwG/-3288-ai-label?node-id=71158-4118'
}
}
};
export const Default = {
render: (args: any) => {
return html`<div class="bg-primary-100 p-4">
${generateTemplate({
args
})}
</div>`;
}
};
/**
Use the `sd-ai-label--type-*` class to choose the wording:
- generated (default): “AI-generated” (German: “KI-generiert”) for images or videos fully or mostly created with AI
- `sd-ai-label--type-modified`: “AI-modified” (German: “KI-modifiziert”) when generative AI added, removed or replaced parts of an existing image or video
__Note:__ The text is translated automatically according to the `lang` attribute of the page (or of any parent element), e.g. `<html lang="de">`.

```html
<div class="flex gap-4 p-4 bg-primary-100" lang="en">
  <span class="sd-ai-label"></span>
  <span class="sd-ai-label sd-ai-label--type-modified"></span>
</div>
```
