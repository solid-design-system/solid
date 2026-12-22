---
'@solid-design-system/components': minor
---

Added PSD theme:

  - `sd-audio`: new `--sd-audio--play-button-border-radius` CSS property
  - `sd-video`: new `--sd-video--play-button-border-radius` CSS property
  - `sd-link`: new `--sd-link--inverted--hover-color-text` and `--sd-link--inverted--active-color-text` CSS properties
  - `sd-teaser-media`: new `--sd-teaser-media--primary-color-background` and `--sd-teaser-media--primary--hover-color-background` CSS properties
  - `sd-radio-button` : new `--sd-radio-button-group-color-border` CSS property
  - `sd-icon`: `sd-multi-theming` and internal icons resolve to the PSD icon set when the PSD theme is active
- Updated `sd-button` colors:
  - `cta`: adjusted the default and hover background colors
  - `secondary` inverted: the active border color now follows the theme
- Minor fixes and improvements:
  - `sd-dropdown`: Reduced the border radius across all themes
  - `sd-step`: Aligned the border color with the Figma specifications across all themes
- Deprecated CSS properties:
  - `sd-badge`: `--sd-badge--green-color--inverted-background` and `--sd-badge--green-color--inverted-text` are deprecated. Use `--sd-badge--green--inverted-color-background` and `--sd-badge--green--inverted-color-text` instead. The deprecated properties keep working until the next major version.
