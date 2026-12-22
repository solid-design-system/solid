# @solid-design-system/styles

## 7.7.0-next.1

### Minor Changes

- Added PSD theme: _[`#3470`](https://github.com/solid-design-system/solid/pull/3470) [`32d0d6d`](https://github.com/solid-design-system/solid/commit/32d0d6da07de1cb22e0ac8c18ba56e851a3a73fa) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

  ```
  - `sd-footnotes`: new `--sd-footnotes--inverted-color-text` CSS property
  - `sd-interactive`: new `--sd-interactive--inverted--hover-color-text` and `--sd-interactive--inverted--active-color-text` CSS properties
  - `sd-media`: new `--sd-media--description--inverted-color-text` CSS property
  - `sd-meta`: new `--sd-meta--light--inverted-color-text` CSS property
  ```

## 7.6.2-next.0

## 7.6.1

## 7.6.0

## 7.5.3

## 7.5.2

## 7.5.1

## 7.5.0

### Minor Changes

- Added `sd-interactive--variant-secondary` to `sd-interactive`. Updated the sd-dialog, sd-drawer and sd-notification to use this variable. _[`#3327`](https://github.com/solid-design-system/solid/pull/3327) [`59d6c7d`](https://github.com/solid-design-system/solid/commit/59d6c7de9af1384a8f11200503b50f1c6b8f2a33) [@balco0110](https://github.com/balco0110)_

### Patch Changes

- Removed unnecessary style classes from the `sd-prose` docs. _[`#3350`](https://github.com/solid-design-system/solid/pull/3350) [`28c3a43`](https://github.com/solid-design-system/solid/commit/28c3a43788236e36923935a307836b0e2ee9e681) [@rahulsuvarna18](https://github.com/rahulsuvarna18)_

## 7.4.3

### Patch Changes

- Updated dependencies. See details in the Pull request. _[`#3352`](https://github.com/solid-design-system/solid/pull/3352) [`ae74189`](https://github.com/solid-design-system/solid/commit/ae7418912567d35f031b0540d0b12d8ef942cbd6) [@balco0110](https://github.com/balco0110)_

## 7.4.2

## 7.4.1

## 7.4.0

### Minor Changes

- Added a neutral variant and medium and small sizes to sd-status-badge. _[`#3328`](https://github.com/solid-design-system/solid/pull/3328) [`78a0fbc`](https://github.com/solid-design-system/solid/commit/78a0fbc3772273812ac929cda3748438b857d1de) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

## 7.3.0

## 7.2.0

## 7.1.1

## 7.1.0

## 7.0.3

## 7.0.2

## 7.0.1

## 7.0.0

### Major Changes

- Added fallback values from the `ui-light` theme to styles so applications can work without installing a theme. _[`#3240`](https://github.com/solid-design-system/solid/pull/3240) [`d645fd7`](https://github.com/solid-design-system/solid/commit/d645fd7f6c3fe24dda2644b79dd88c4222baddb5) [@martascorreia](https://github.com/martascorreia)_
- Consolidated `sd-chip` and `sd-flag` (checkout the [migration guide](./?path=/docs/packages-styles-migration-from-v6--docs) for details): _[`#3267`](https://github.com/solid-design-system/solid/pull/3267) [`12db708`](https://github.com/solid-design-system/solid/commit/12db708ea227bc2ce2a7835d12190ee1ae40f891) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

  - Removed the `sd-flag` style and consolidated it into `sd-chip`.
  - Added `sd-chip--color-{primary,neutral,white}`, `sd-chip--shade-{subtle,low,medium,high}`, `sd-chip--size-{sm,lg}`, `sd-chip--outline` and `sd-chip--sharp` classes.
  - Removed `sd-chip--primary-200/300/500` and `sd-chip--white` variants.

### Patch Changes

- Fix versioned icons to work with next versions. _[`#3186`](https://github.com/solid-design-system/solid/pull/3186) [`30af3ad`](https://github.com/solid-design-system/solid/commit/30af3ad6d2e8daebeaa9d6a863fdd5794a015da9) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

## 6.30.0

## 6.29.1

## 6.29.0

## 6.28.2

### Patch Changes

- Updated dependencies. See details in the Pull Request _[`#3163`](https://github.com/solid-design-system/solid/pull/3163) [`91ff1c8`](https://github.com/solid-design-system/solid/commit/91ff1c81831fb3522c534306a61b8a5be3562f64) [@rahulsuvarna18](https://github.com/rahulsuvarna18)_

## 6.28.1

## 6.28.0

## 6.27.2

## 6.27.1

## 6.27.0

## 6.26.0

## 6.25.2

## 6.25.1

## 6.25.0

## 6.24.2

## 6.24.1

## 6.24.0

## 6.23.0

## 6.22.2

### Patch Changes

- Fix `sd-headline` and `sd-icon` vertical alignment. _[`#3092`](https://github.com/solid-design-system/solid/pull/3092) [`33ac5c0`](https://github.com/solid-design-system/solid/commit/33ac5c0e24b4b1a6169a0b7fc15cfae1e7f7e75b) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

## 6.22.1

## 6.22.0

## 6.21.2

## 6.21.1

### Patch Changes

- _[`#3060`](https://github.com/solid-design-system/solid/pull/3060) [`0150aa7`](https://github.com/solid-design-system/solid/commit/0150aa789d04101ab8673ed126079f1a42d0f652) [@martascorreia](https://github.com/martascorreia)_

## 6.21.0

### Minor Changes

- Added `sd-container--variant-primary-800` variant to `sd-container`. _[`#3054`](https://github.com/solid-design-system/solid/pull/3054) [`bb9e339`](https://github.com/solid-design-system/solid/commit/bb9e339a217102acb411c05e11c169e6f8b1635e) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

  New token `sd-container--primary-800-color-background` allows you to change `sd-container--variant-primary-800` background color.

## 6.20.1

## 6.20.0

## 6.19.1

## 6.19.0

### Minor Changes

- Add BBBank theme. _[`#2994`](https://github.com/solid-design-system/solid/pull/2994) [`44ec315`](https://github.com/solid-design-system/solid/commit/44ec315cea54149c08783c069a05fdc4c93ed4fd) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_
  - New token `--sd-form-control--disabled-color-text` in `sd-interactive` allows you to change the text color when disabled.

## 6.18.2

### Patch Changes

- Dependencies updated. For further details, please refer to the associated Pull Request _[`#3039`](https://github.com/solid-design-system/solid/pull/3039) [`693bce5`](https://github.com/solid-design-system/solid/commit/693bce5a3a3973130ccfde7def824d539f1b62e4) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

## 6.18.1

## 6.18.0

## 6.17.1

## 6.17.0

## 6.16.5

## 6.16.4

### Patch Changes

- Fixed `sd-icon` not being versioned when used as a descendant selector inside style components (e.g. `sd-status-badge`). _[`#2945`](https://github.com/solid-design-system/solid/pull/2945) [`d379fed`](https://github.com/solid-design-system/solid/commit/d379fed7f415b0ab9a0ed7ac3ef5e51afa26b2b4) [@mariohamann](https://github.com/mariohamann)_

## 6.16.3

### Patch Changes

- Updated dependencies. See details in the Pull Request _[`#2912`](https://github.com/solid-design-system/solid/pull/2912) [`2f04cb8`](https://github.com/solid-design-system/solid/commit/2f04cb83148274dce3979751b3ef9ca7adc87707) [@rahulsuvarna18](https://github.com/rahulsuvarna18)_

## 6.16.2

## 6.16.1

## 6.16.0

## 6.15.1

## 6.15.0

## 6.14.1

## 6.14.0

### Patch Changes

- Fixes and improvements for multi-theming: _[`#2751`](https://github.com/solid-design-system/solid/pull/2751) [`ec67aa4`](https://github.com/solid-design-system/solid/commit/ec67aa41e64a0eaa44063922272a900d93d33f73) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_
  - `sd-container`: fixed the triangle variable for multi-theming
  - `sd-copyright`: fixed shadow styling
  - `sd-footnotes`: fixed text colors
  - Add `css properties` section to docs table
  - Add `deprecated` attribute to indicate deprecated css variables

## 6.13.1

## 6.13.0

## 6.12.1

## 6.12.0

## 6.11.0

## 6.10.0

## 6.9.2

## 6.9.1

## 6.9.0

## 6.8.0

## 6.7.1

## 6.7.0

## 6.6.0

## 6.5.2

## 6.5.1

## 6.5.0

## 6.4.2

## 6.4.1

## 6.4.0

## 6.3.0

## 6.2.1

## 6.2.0

## 6.1.0

## 6.0.1

## 6.0.0

### Major Changes

- Introduce multi-theming with new CSS variables _[`#2570`](https://github.com/solid-design-system/solid/pull/2570) [`a51e702`](https://github.com/solid-design-system/solid/commit/a51e70205b44f03ea0c0af5c25d71520befb073e) [@paulovareiro29](https://github.com/paulovareiro29)_

### Minor Changes

- Added more semantic tokens to the following components: _[`#2570`](https://github.com/solid-design-system/solid/pull/2570) [`a51e702`](https://github.com/solid-design-system/solid/commit/a51e70205b44f03ea0c0af5c25d71520befb073e) [@paulovareiro29](https://github.com/paulovareiro29)_
  - sd-accordion
  - sd-audio
  - sd-badge
  - sd-brandshape
  - sd-breadcrumb
  - sd-button
  - sd-carousel
  - sd-checkbox
  - sd-chip
  - sd-combobox
  - sd-container
  - sd-date-picker
  - sd-divider
  - sd-flag
  - sd-footnotes
  - sd-header
  - sd-input
  - sd-interactive
  - sd-loader
  - sd-map-marker
  - sd-menu-item
  - sd-navigation-item
  - sd-notification
  - sd-quick-fact
  - sd-radio
  - sd-radio-button
  - sd-radio-group
  - sd-range-tick
  - sd-select
  - sd-step
  - sd-switch
  - sd-tab
  - sd-tag
  - sd-teaser
  - sd-teaser-media
  - sd-textarea
  - sd-tooltip
  - sd-video

### Patch Changes

- Internal: version bump to align with main (no user-facing changes). _[`#2570`](https://github.com/solid-design-system/solid/pull/2570) [`a51e702`](https://github.com/solid-design-system/solid/commit/a51e70205b44f03ea0c0af5c25d71520befb073e) [@paulovareiro29](https://github.com/paulovareiro29)_
- Fixed styles build output to correctly resolve imports. _[`#2570`](https://github.com/solid-design-system/solid/pull/2570) [`a51e702`](https://github.com/solid-design-system/solid/commit/a51e70205b44f03ea0c0af5c25d71520befb073e) [@paulovareiro29](https://github.com/paulovareiro29)_
- - Add `kid-starter` theme. _[`#2570`](https://github.com/solid-design-system/solid/pull/2570) [`a51e702`](https://github.com/solid-design-system/solid/commit/a51e70205b44f03ea0c0af5c25d71520befb073e) [@paulovareiro29](https://github.com/paulovareiro29)_
- Sync packages versions. _[`#2570`](https://github.com/solid-design-system/solid/pull/2570) [`a51e702`](https://github.com/solid-design-system/solid/commit/a51e70205b44f03ea0c0af5c25d71520befb073e) [@paulovareiro29](https://github.com/paulovareiro29)_

## 6.0.0-next.24

## 6.0.0-next.23

## 6.0.0-next.22

## 6.0.0-next.21

## 6.0.0-next.20

## 6.0.0-next.19

## 6.0.0-next.18

## 6.0.0-next.17

## 6.0.0-next.16

### Patch Changes

- Add `kid-starter` theme. _[`#2663`](https://github.com/solid-design-system/solid/pull/2663) [`575bcf1`](https://github.com/solid-design-system/solid/commit/575bcf1ae1ce4bf0ee1773be5519ae07c5c8981a) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_

## 6.0.0-next.15

### Patch Changes

- Internal: version bump to align with main (no user-facing changes). _[`#2656`](https://github.com/solid-design-system/solid/pull/2656) [`34dbd53`](https://github.com/solid-design-system/solid/commit/34dbd5304ad4bd6486068c40e307742841c25f4d) [@paulovareiro29](https://github.com/paulovareiro29)_

## 6.0.0-next.14

## 6.0.0-next.13

### Minor Changes

- Added more semantic tokens to the following components: _[`#2646`](https://github.com/solid-design-system/solid/pull/2646) [`24e0bff`](https://github.com/solid-design-system/solid/commit/24e0bffe2a91c5ddbd39cef6c7a3bb46df89f472) [@paulovareiro29](https://github.com/paulovareiro29)_
  - sd-accordion
  - sd-audio
  - sd-badge
  - sd-brandshape
  - sd-breadcrumb
  - sd-button
  - sd-carousel
  - sd-checkbox
  - sd-chip
  - sd-combobox
  - sd-container
  - sd-date-picker
  - sd-divider
  - sd-flag
  - sd-footnotes
  - sd-header
  - sd-input
  - sd-interactive
  - sd-loader
  - sd-map-marker
  - sd-menu-item
  - sd-navigation-item
  - sd-notification
  - sd-quick-fact
  - sd-radio
  - sd-radio-button
  - sd-radio-group
  - sd-range-tick
  - sd-select
  - sd-step
  - sd-switch
  - sd-tab
  - sd-tag
  - sd-teaser
  - sd-teaser-media
  - sd-textarea
  - sd-tooltip
  - sd-video

## 6.0.0-next.12

## 6.0.0-next.11

## 6.0.0-next.10

## 6.0.0-next.9

## 6.0.0-next.8

### Patch Changes

- Sync packages versions. _[`#2618`](https://github.com/solid-design-system/solid/pull/2618) [`c87b6ef`](https://github.com/solid-design-system/solid/commit/c87b6ef3c8db38b6add6cb87a712a50bc2068935) [@paulovareiro29](https://github.com/paulovareiro29)_

## 2.0.0-next.1

### Patch Changes

- Fixed styles build output to correctly resolve imports. _[`#2601`](https://github.com/solid-design-system/solid/pull/2601) [`be010da`](https://github.com/solid-design-system/solid/commit/be010daa4b1d5ed2e87b1910643bf01dae8071d7) [@paulovareiro29](https://github.com/paulovareiro29)_

## 2.0.0-next.0

### Major Changes

- Introduce multi-theming with new CSS variables _[`#2565`](https://github.com/solid-design-system/solid/pull/2565) [`602f0d3`](https://github.com/solid-design-system/solid/commit/602f0d38371c8f797662997071feb8173113e896) [@github-actions](https://github.com/apps/github-actions)_

## 1.5.6

### Patch Changes

- Replace counters() with counter() inside ordered lists: _[`#2623`](https://github.com/solid-design-system/solid/pull/2623) [`d5dd9c0`](https://github.com/solid-design-system/solid/commit/d5dd9c001ff94fa1841ae40633af04fdb29f3f4a) [@Vahid1919](https://github.com/Vahid1919)_
  - counter() is sufficient here since we are already incrementing each level's counter separately.
  - Fixes an issue where nested ordered lists would sometimes not display correct numbering in some browsers.

## 1.5.5

### Patch Changes

- Update pnpm to 10.17 _[`#2522`](https://github.com/solid-design-system/solid/pull/2522) [`7cc6bb7`](https://github.com/solid-design-system/solid/commit/7cc6bb7bdfc9ccb26c2ecfa58b27021d15379312) [@auroraVasconcelos](https://github.com/auroraVasconcelos)_
  - Add minimumReleaseAge to 5 days
  - Update all actions to ensure that they're using the correct version

## 1.5.4

### Patch Changes

- Added support for `<a>` inside `sd-footnotes--marker`. _[`#2421`](https://github.com/solid-design-system/solid/pull/2421) [`515a2b1`](https://github.com/solid-design-system/solid/commit/515a2b1168af2cc7c91469942220f7e520637bb3) [@paulovareiro29](https://github.com/paulovareiro29)_

## 1.5.3

### Patch Changes

- Fixed small visual issues with `sd-pagination` using buttons. _[`#2376`](https://github.com/solid-design-system/solid/pull/2376) [`ef0096e`](https://github.com/solid-design-system/solid/commit/ef0096ea8f2118a41faca0c6055ad017af0fea4e) [@paulovareiro29](https://github.com/paulovareiro29)_

## 1.5.2

### Patch Changes

- Fixed `sd-interactive` disabled color to align with design. _[`#2361`](https://github.com/solid-design-system/solid/pull/2361) [`9e512b6`](https://github.com/solid-design-system/solid/commit/9e512b646d0959585d4d294658c880125cfeeafc) [@paulovareiro29](https://github.com/paulovareiro29)_

## 1.5.1

### Patch Changes

- Reset button default styles from `sd-pagination`. _[`#2363`](https://github.com/solid-design-system/solid/pull/2363) [`b5c9913`](https://github.com/solid-design-system/solid/commit/b5c9913d112b54498c0379ecb081ee1f1f5e82d0) [@smfonseca](https://github.com/smfonseca)_

## 1.5.0

### Minor Changes

- Extended `sd-pagination` style component to support the use of the `button` element. _[`#2352`](https://github.com/solid-design-system/solid/pull/2352) [`1e0338c`](https://github.com/solid-design-system/solid/commit/1e0338c1e125b0d5625d7411f81ca345c2161bd6) [@smfonseca](https://github.com/smfonseca)_
  - Included screenshot tests for new functionality.

## 1.4.1

### Patch Changes

- Fixed issue with package version to correctly publish package in NPM. _[`#2258`](https://github.com/solid-design-system/solid/pull/2258) [`afd4811`](https://github.com/solid-design-system/solid/commit/afd481190d771171b1872798e9d00cf0919ee80a) [@smfonseca](https://github.com/smfonseca)_

## 1.4.0

### Minor Changes

> **Note:** This version is currently unpublished on NPM and cannot be used. All changes introduced here, are available on version 1.4.1

- Adjusted `sd-interactive` transition duration values. _[`#2217`](https://github.com/solid-design-system/solid/pull/2217) [`ac48614`](https://github.com/solid-design-system/solid/commit/ac486145c19c83f646ad16a9dddde35a6e90a6eb) [@paulovareiro29](https://github.com/paulovareiro29)_

## 1.3.3

### Patch Changes

- Fix styles on `sd-pagination` arrow icons when using versioned `sd-icon` component. _[`#2251`](https://github.com/solid-design-system/solid/pull/2251) [`f086b08`](https://github.com/solid-design-system/solid/commit/f086b084171a2bb300f0607e93a334f6d843ec92) [@paulovareiro29](https://github.com/paulovareiro29)_

## 1.3.2

### Patch Changes

- Make `sd-list` accessible and make it behave closer to design _[`#2114`](https://github.com/solid-design-system/solid/pull/2114) [`8c51bc0`](https://github.com/solid-design-system/solid/commit/8c51bc031f403f6b73692c3ea1bc949c5bcf5b3a) [@mariohamann](https://github.com/mariohamann)_

## 1.3.1

### Patch Changes

- Fix `sd-copyright` default shadow. _[`#2025`](https://github.com/solid-design-system/solid/pull/2025) [`28525de`](https://github.com/solid-design-system/solid/commit/28525de175bca22592ade10cca8e6717c37b1080) [@smfonseca](https://github.com/smfonseca)_
  - Added missing variables that prevented the `filter` css effect from rendering the correct shadow.

## 1.3.0

### Minor Changes

- The `sd-pagination` has arrived! 🎉 _[`#1916`](https://github.com/solid-design-system/solid/pull/1916) [`8e97181`](https://github.com/solid-design-system/solid/commit/8e97181cbc913d47fbadc1997cfe75bcaa7a9245) [@paulovareiro29](https://github.com/paulovareiro29)_

  This style can be used to split large content into several pages.

## 1.2.0

### Minor Changes

- Implement bidirectional navigation between footnotes and references. _[`#1813`](https://github.com/solid-design-system/solid/pull/1813) [`a338a64`](https://github.com/solid-design-system/solid/commit/a338a643bd09aa2829bcb5671eb40db9b8c57832) [@paulovareiro29](https://github.com/paulovareiro29)_

## 1.1.0

### Minor Changes

- Add new `sd-status-badge` style component. _[`#1820`](https://github.com/solid-design-system/solid/pull/1820) [`617d02d`](https://github.com/solid-design-system/solid/commit/617d02d91e0eb3d27f9769e0e72fd76b985d6b33) [@smfonseca](https://github.com/smfonseca)_

  This component can be used with the following variants:
  - `sd-status-badge--success`
  - `sd-status-badge--warning`
  - `sd-status-badge--error`
  - `sd-status-badge--info`

  The icons used together with this style component should come exclusively from the `sd-status-assets` library.

## 1.0.1

### Patch Changes

- Update dependencies _[`#1787`](https://github.com/solid-design-system/solid/pull/1787) [`c70915b`](https://github.com/solid-design-system/solid/commit/c70915be2135d93f17e9150ea6fcef95f90dd081) [@paulovareiro29](https://github.com/paulovareiro29)_

## 1.0.0

### Major Changes

- Init styles package _[`#1785`](https://github.com/solid-design-system/solid/pull/1785) [`6b9a71e`](https://github.com/solid-design-system/solid/commit/6b9a71e690ad75f492b371411b3583b8aebeab65) [@mariohamann](https://github.com/mariohamann)_

### Patch Changes

- This version is exactly the same as `1.0.0-next.0`, but this bump was required to be able to correctly publish the package into npm registry. _[`#1750`](https://github.com/solid-design-system/solid/pull/1750) [`c6ab1b4`](https://github.com/solid-design-system/solid/commit/c6ab1b406ef1e9478326930c9195c50c10679e31) [@smfonseca](https://github.com/smfonseca)_

## 1.0.0-next.1

### Patch Changes

- This version is exactly the same as `1.0.0-next.0`, but this bump was required to be able to correctly publish the package into npm registry. _[`#1750`](https://github.com/solid-design-system/solid/pull/1750) [`c6ab1b4`](https://github.com/solid-design-system/solid/commit/c6ab1b406ef1e9478326930c9195c50c10679e31) [@smfonseca](https://github.com/smfonseca)_

## 1.0.0-next.0

### Major Changes

- Init styles package _[`6b9a71e`](https://github.com/solid-design-system/solid/commit/6b9a71e690ad75f492b371411b3583b8aebeab65) [@mariohamann](https://github.com/mariohamann)_
