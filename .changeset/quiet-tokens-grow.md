---
'@solid-design-system/tokens': minor
---

Added PSD theme:

  - `--sd-audio--play-button-border-radius`
  - `--sd-footnotes--inverted-color-text`
  - `--sd-interactive--inverted--hover-color-text`, `--sd-interactive--inverted--active-color-text`
  - `--sd-link--inverted--hover-color-text`, `--sd-link--inverted--active-color-text`
  - `--sd-media--description--inverted-color-text`
  - `--sd-meta--light--inverted-color-text`
  - `--sd-teaser-media--primary-color-background`, `--sd-teaser-media--primary--hover-color-background`
  - `--sd-video--play-button-border-radius`
  - `--sd-radio-button-group-color-border`
- Fixed theme-specific design token values and component styles to ensure visual consistency across brands:
  - VB, BBBank, SP:
    - Fixed the CTA button background
    - Fixed inverted link, interactive, footnote, media, and meta text colors
  - UI Dark:
    - Fixed `--sd-color-accent-550` value to `54 123 40`
    - Fixed the inverted carousel pager dot hover and checked radio hover colors
    - Fixed the map marker background from `accent-550` to `accent-500`
  - BBBank:
    - Fixed the secondary interactive text color
    - Reduced the step circle border width from `spacing-0.5` to `spacing-0.25`
  - BBBank and SP: Adjusted the audio and video play button border radius, ensuring square play buttons
- Deprecated variables:
  - `--sd-badge--green-color--inverted-background`: use `--sd-badge--green--inverted-color-background` instead
  - `--sd-badge--green-color--inverted-text`: use `--sd-badge--green--inverted-color-text` instead
