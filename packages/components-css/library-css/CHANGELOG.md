# @rijkshuisstijl-community/components-css

## 20.0.0

### Major Changes

- 5e7ce59: `@amsterdam/design-system-css` gebumpt van 1.0.1 naar 3.1.0, als voorbereiding op het Modal Dialog-component. De geconsumeerde CSS verandert nauwelijks: `pagination.css` is identiek, alleen `visually-hidden.css` is licht gemoderniseerd.

### Patch Changes

- Updated dependencies [365bb6b]
- Updated dependencies [ff0a912]
- Updated dependencies [5e7ce59]
- Updated dependencies [eabea01]
- Updated dependencies [365bb6b]
  - @rijkshuisstijl-community/navigation-bar-css@3.0.0
  - @rijkshuisstijl-community/page-number-navigation-css@2.0.0
  - @rijkshuisstijl-community/language-navigation-css@1.2.1
  - @rijkshuisstijl-community/page-header-css@0.1.1

## 19.0.1

### Patch Changes

- 9cc6818: security updates
- Updated dependencies [756687a]
- Updated dependencies [9cc6818]
  - @rijkshuisstijl-community/navigation-bar-css@2.0.1
  - @rijkshuisstijl-community/number-badge-css@1.1.1

## 19.0.0

### Major Changes

- ad84e31: Button gebruikt nu de NL Design System Button-candidate (`nl-button`) als basis in plaats van de Utrecht Button, met classname `nl-button` en `--nl-button-*` tokens. Nieuwe `purpose` prop (`primary`/`secondary`/`subtle`); `appearance` blijft werken maar is deprecated. De derde kleuroptie (primary in de themakleur, rest lintblauw) volgt met de themakoppeling in een latere release.
  
  Breaking changes:
  
  - `disabled` zet nu `aria-disabled="true"` in plaats van het HTML-attribuut, zodat de button focusbaar blijft; gebruik `htmlDisabled` voor het echte `disabled`-attribuut.
  - Classname van `utrecht-button` naar `nl-button`; theming van `--utrecht-button-*` naar `--nl-button-*`.
  - De `hint` prop gebruikt nu `positive`/`negative` in plaats van de Utrecht-waarden.
  - De Utrecht-re-exports (`ButtonLink`, `PrimaryActionButton`, `SecondaryActionButton`, `SubtleButton`) zijn deprecated.

### Minor Changes

- cb17d0a: Added Grid and Section css components into the bundled library
- cf30b5d: Added new Page Header component

### Patch Changes

- Updated dependencies [ad84e31]
- Updated dependencies [77be1eb]
- Updated dependencies [a66a58e]
- Updated dependencies [47932f6]
- Updated dependencies [f2893f4]
- Updated dependencies [cf30b5d]
- Updated dependencies [d214b18]
- Updated dependencies [cf30b5d]
  - @rijkshuisstijl-community/button-css@2.0.0
  - @rijkshuisstijl-community/footer-css@2.1.1
  - @rijkshuisstijl-community/navigation-bar-css@2.0.0
  - @rijkshuisstijl-community/page-header-css@0.1.0
  - @rijkshuisstijl-community/language-navigation-css@1.2.0
  - @rijkshuisstijl-community/visually-hidden-css@1.2.0
  - @rijkshuisstijl-community/data-badge-button-css@1.1.0
  - @rijkshuisstijl-community/file-input-css@1.1.1

## 18.0.2

### Patch Changes

- Updated dependencies [62a5613]
- Updated dependencies [a81a652]
  - @rijkshuisstijl-community/footer-css@2.1.0

## 18.0.1

### Patch Changes

- ba8b11e: Republish, the previous release did not include a dist folder
- Updated dependencies [6fe22ce]
- Updated dependencies [cb9bc2c]
- Updated dependencies [64b1fa5]
- Updated dependencies [3845c86]
- Updated dependencies [cb9bc2c]
- Updated dependencies [683939c]
  - @rijkshuisstijl-community/logo-css@1.2.0
  - @rijkshuisstijl-community/link-list-css@1.2.0
  - @rijkshuisstijl-community/footer-css@2.0.0
  - @rijkshuisstijl-community/page-number-navigation-css@1.1.0
  - @rijkshuisstijl-community/language-navigation-css@1.1.0
  - @rijkshuisstijl-community/data-badge-button-css@1.1.0
  - @rijkshuisstijl-community/code-input-group-css@1.1.0
  - @rijkshuisstijl-community/navigation-list-css@1.1.0
  - @rijkshuisstijl-community/visually-hidden-css@1.1.0
  - @rijkshuisstijl-community/breadcrumb-nav-css@1.2.0
  - @rijkshuisstijl-community/checkbox-group-css@1.1.0
  - @rijkshuisstijl-community/link-list-card-css@1.1.0
  - @rijkshuisstijl-community/navigation-bar-css@1.1.0
  - @rijkshuisstijl-community/rounded-corner-css@1.1.0
  - @rijkshuisstijl-community/unordered-list-css@1.1.0
  - @rijkshuisstijl-community/action-group-css@1.2.0
  - @rijkshuisstijl-community/card-as-link-css@1.2.0
  - @rijkshuisstijl-community/message-list-css@1.1.0
  - @rijkshuisstijl-community/number-badge-css@1.1.0
  - @rijkshuisstijl-community/ordered-list-css@1.1.0
  - @rijkshuisstijl-community/link-button-css@1.1.0
  - @rijkshuisstijl-community/pre-heading-css@1.1.0
  - @rijkshuisstijl-community/radio-group-css@1.1.0
  - @rijkshuisstijl-community/blockquote-css@1.2.0
  - @rijkshuisstijl-community/code-input-css@1.1.0
  - @rijkshuisstijl-community/file-input-css@1.1.0
  - @rijkshuisstijl-community/text-input-css@1.1.0
  - @rijkshuisstijl-community/accordion-css@2.2.0
  - @rijkshuisstijl-community/paragraph-css@2.2.0
  - @rijkshuisstijl-community/separator-css@2.1.0
  - @rijkshuisstijl-community/skip-link-css@1.1.0
  - @rijkshuisstijl-community/toggletip-css@1.1.0
  - @rijkshuisstijl-community/checkbox-css@1.1.0
  - @rijkshuisstijl-community/side-nav-css@1.1.0
  - @rijkshuisstijl-community/textarea-css@1.1.0
  - @rijkshuisstijl-community/article-css@2.2.0
  - @rijkshuisstijl-community/heading-css@1.1.0
  - @rijkshuisstijl-community/listbox-css@1.1.0
  - @rijkshuisstijl-community/button-css@1.2.0
  - @rijkshuisstijl-community/figure-css@1.2.0
  - @rijkshuisstijl-community/alert-css@4.2.0
  - @rijkshuisstijl-community/radio-css@1.1.0
  - @rijkshuisstijl-community/card-css@1.2.0
  - @rijkshuisstijl-community/file-css@1.1.0
  - @rijkshuisstijl-community/hero-css@1.1.0
  - @rijkshuisstijl-community/link-css@1.2.0

## 18.0.0

### Major Changes

- 30f8098: Refactor: Hernoem en verplaats Select CSS component naar Form Field Select.
- 9b2f197: Verwijder color-sample uit de gedeelde components CSS Package en laad deze direct in rhc-templates en Storybook.

### Patch Changes

- Updated dependencies [4b9bf3a]
- Updated dependencies [89b2604]
- Updated dependencies [462b16e]
- Updated dependencies [4412b0c]
- Updated dependencies [455f91f]
- Updated dependencies [be92256]
- Updated dependencies [89b2604]
- Updated dependencies [1d4ab21]
- Updated dependencies [a851df1]
- Updated dependencies [30c4a0e]
- Updated dependencies [0307ff5]
- Updated dependencies [bcee4ed]
  - @rijkshuisstijl-community/logo-css@1.1.0
  - @rijkshuisstijl-community/language-navigation-css@1.0.2
  - @rijkshuisstijl-community/separator-css@2.0.0
  - @rijkshuisstijl-community/link-list-css@1.1.0
  - @rijkshuisstijl-community/root-css@1.0.0
  - @rijkshuisstijl-community/side-nav-css@1.0.1
  - @rijkshuisstijl-community/button-css@1.1.1
  - @rijkshuisstijl-community/radio-group-css@1.0.0
  - @rijkshuisstijl-community/data-badge-button-css@1.0.0

## 17.1.2

### Patch Changes

- Updated dependencies [8d20001]
  - @rijkshuisstijl-community/pre-heading-css@1.0.0

## 17.1.1

### Patch Changes

- e41c59f: update dependencies
- Updated dependencies [e41c59f]
  - @rijkshuisstijl-community/language-navigation-css@1.0.1
  - @rijkshuisstijl-community/listbox-css@1.0.1
  - @rijkshuisstijl-community/footer-css@1.0.1
  - @rijkshuisstijl-community/file-css@1.0.1

## 17.1.0

### Minor Changes

- e9dc77c: Refactor: Restructure and cleanup Data Badge Button component CSS

### Patch Changes

- c414601: Ensure package is published with provenance
- Updated dependencies [f6b0afd]
- Updated dependencies [a95bbae]
- Updated dependencies [0b2f076]
- Updated dependencies [751ef52]
- Updated dependencies [4ba4cf3]
- Updated dependencies [8739bb6]
- Updated dependencies [c414601]
- Updated dependencies [83c69fc]
- Updated dependencies [79e611b]
- Updated dependencies [d47e1d2]
- Updated dependencies [06753fc]
- Updated dependencies [6e04b8c]
- Updated dependencies [52eeadc]
- Updated dependencies [9305b36]
- Updated dependencies [d23a29e]
- Updated dependencies [317ebfd]
- Updated dependencies [c37bb2e]
- Updated dependencies [21112d5]
- Updated dependencies [748c6ea]
- Updated dependencies [1958cf3]
- Updated dependencies [0ef5bc4]
- Updated dependencies [9b67b3a]
- Updated dependencies [de35f24]
- Updated dependencies [2abc2f7]
- Updated dependencies [20fecee]
- Updated dependencies [41b86ef]
- Updated dependencies [0dbc2d1]
- Updated dependencies [f766ac0]
- Updated dependencies [e56376c]
- Updated dependencies [83c1415]
- Updated dependencies [6e4ab18]
- Updated dependencies [1ec5593]
- Updated dependencies [41dabdc]
- Updated dependencies [655cc62]
  - @rijkshuisstijl-community/listbox-css@1.0.0
  - @rijkshuisstijl-community/message-list-css@1.0.0
  - @rijkshuisstijl-community/text-input-css@1.0.0
  - @rijkshuisstijl-community/heading-css@1.0.0
  - @rijkshuisstijl-community/page-number-navigation-css@1.0.0
  - @rijkshuisstijl-community/hero-css@1.0.0
  - @rijkshuisstijl-community/breadcrumb-nav-css@1.1.0
  - @rijkshuisstijl-community/checkbox-group-css@1.0.1
  - @rijkshuisstijl-community/action-group-css@1.1.0
  - @rijkshuisstijl-community/card-as-link-css@1.1.0
  - @rijkshuisstijl-community/data-summary-css@1.0.0
  - @rijkshuisstijl-community/blockquote-css@1.1.0
  - @rijkshuisstijl-community/accordion-css@2.1.0
  - @rijkshuisstijl-community/dot-badge-css@1.1.0
  - @rijkshuisstijl-community/paragraph-css@2.1.0
  - @rijkshuisstijl-community/separator-css@1.1.0
  - @rijkshuisstijl-community/checkbox-css@1.0.1
  - @rijkshuisstijl-community/article-css@2.1.0
  - @rijkshuisstijl-community/button-css@1.1.0
  - @rijkshuisstijl-community/figure-css@1.1.0
  - @rijkshuisstijl-community/alert-css@4.1.0
  - @rijkshuisstijl-community/card-css@1.1.0
  - @rijkshuisstijl-community/link-css@1.1.0
  - @rijkshuisstijl-community/ordered-list-css@1.0.0
  - @rijkshuisstijl-community/code-input-group-css@1.0.0
  - @rijkshuisstijl-community/link-list-card-css@1.0.0
  - @rijkshuisstijl-community/file-css@1.0.0
  - @rijkshuisstijl-community/link-button-css@1.0.0
  - @rijkshuisstijl-community/number-badge-css@1.0.0
  - @rijkshuisstijl-community/toggletip-css@1.0.0
  - @rijkshuisstijl-community/link-list-css@1.0.0
  - @rijkshuisstijl-community/file-input-css@1.0.0
  - @rijkshuisstijl-community/logo-css@1.0.0
  - @rijkshuisstijl-community/navigation-list-css@1.0.0
  - @rijkshuisstijl-community/language-navigation-css@1.0.0
  - @rijkshuisstijl-community/data-badge-button-css@1.0.0
  - @rijkshuisstijl-community/unordered-list-css@1.0.0
  - @rijkshuisstijl-community/rounded-corner-css@1.0.0
  - @rijkshuisstijl-community/skip-link-css@1.0.0
  - @rijkshuisstijl-community/navigation-bar-css@1.0.0
  - @rijkshuisstijl-community/code-input-css@1.0.0
  - @rijkshuisstijl-community/textarea-css@1.0.0
  - @rijkshuisstijl-community/footer-css@1.0.0
  - @rijkshuisstijl-community/radio-css@1.0.0
  - @rijkshuisstijl-community/side-nav-css@1.0.0
  - @rijkshuisstijl-community/visually-hidden-css@1.0.0

## 17.0.0

### Major Changes

- 9e5760d: Switch from `var(--rhc-size-*lint)` to `var(--rhc-space-*)` for spacing. For users of `@rijkshuisstijl-community/design-tokens` there is no visual change, because the design tokens have the same values.

  This is a breaking change for users that have configured different values for `var(--rhc-size-*lint)` to `var(--rhc-space-*)` in their own theme, and have not configured the component tokens.

  The design for the following components has changed, if you haven't configured the component tokens:
  - The fallback for `var(--rhc-dot-badge-size)` is now `var(--rhc-space-lg)` instead of `var(--rhc-size-quarter-lint)`.

  The design for the following component has changed (because there is no component token):
  - Heading Group gap now is `var(--rhc-space-lg)` instead of `var(--rhc-size-quarter-lint)`.

### Patch Changes

- 3f6f843: Fix logo CSS to avoid "Hockeystick l"
- c189cdf: Use new Utrecht Page Footer CSS that provides `utrecht-page-footer__content`, which replaces `rhc-page-footer__content`.

  Replace `rhc-page-footer__wrapper` new nested `rhc-page-footer-layout` div.

- Updated dependencies [f091fcd]
- Updated dependencies [f694cf6]
- Updated dependencies [4bf9045]
- Updated dependencies [e9dae7c]
- Updated dependencies [40e5ea8]
- Updated dependencies [d7a8f02]
- Updated dependencies [35f5c52]
  - @rijkshuisstijl-community/action-group-css@1.0.0
  - @rijkshuisstijl-community/checkbox-css@1.0.0
  - @rijkshuisstijl-community/checkbox-group-css@1.0.0
  - @rijkshuisstijl-community/blockquote-css@1.0.1
  - @rijkshuisstijl-community/accordion-css@2.0.1
  - @rijkshuisstijl-community/dot-badge-css@1.0.1
  - @rijkshuisstijl-community/paragraph-css@2.0.1
  - @rijkshuisstijl-community/separator-css@1.0.1
  - @rijkshuisstijl-community/article-css@2.0.1
  - @rijkshuisstijl-community/button-css@1.0.1
  - @rijkshuisstijl-community/figure-css@1.0.1
  - @rijkshuisstijl-community/alert-css@4.0.1
  - @rijkshuisstijl-community/link-css@1.0.1
  - @rijkshuisstijl-community/card-as-link-css@1.0.0
  - @rijkshuisstijl-community/breadcrumb-nav-css@1.0.0
  - @rijkshuisstijl-community/card-css@1.0.0

## 16.0.1

### Patch Changes

- Updated dependencies [35e7d11]
  - @rijkshuisstijl-community/link-css@1.0.0

## 16.0.0

### Major Changes

- 71e84f2: `rhc-page-footer__title` is renamed to `rhc-page-footer__tagline`

### Minor Changes

- 364a45e: Add `rhc-side-nav__heading` class name for a screen reader only landmark heading.

### Patch Changes

- 6915216: Update to latest Root component.
- Updated dependencies [9882e13]
- Updated dependencies [5d5eeaf]
- Updated dependencies [609b8bd]
- Updated dependencies [e7dc0ae]
  - @rijkshuisstijl-community/blockquote-css@1.0.0
  - @rijkshuisstijl-community/separator-css@1.0.0
  - @rijkshuisstijl-community/button-css@1.0.0
  - @rijkshuisstijl-community/dot-badge-css@1.0.0

## 15.0.1

### Patch Changes

- 1b78575: Fix `rhc-card` to fit in viewports smaller than 320px
- 1b78575: Fix `rhc-card` not to overflow containers of 320px, to comply with WCAG 1.4.10 Reflow.
- 4330c62: updated dependencies
- Updated dependencies [aff0b4f]
  - @rijkshuisstijl-community/figure-css@1.0.0

## 15.0.0

### Major Changes

- 16d022f: To avoid unwanted side effects different Rijkshuisstijl community css rules have gotten higher specificity and are only applied in combination with a `.rhc-*` class. Affected components were:
  - blockquote
  - footer
  - form field radio option
  - heading
  - link
  - number-badge
  - radio-group
  - skip-link
  - unordered-list

- ecbf5a7: This is only breaking change for projects that use the Rijkshuisstijl Community components, but do not use the `@rijkshuisstijl-community/design-tokens` theme and misteriously do not yet use the common tokens.

  When you use `@rijkshuisstijl-community/design-tokens` in combination with any of the following packages, everything will keep working.
  - `@rijkshuisstijl-community/components-react`
  - `@rijkshuisstijl-community/components-css`
  - `@rijkshuisstijl-community/web-components`

  Since components no longer have hardcoded fallback values for colors or dimensions, you will need to set the following required common design tokens:
  - `rhc.border-radius.*`
  - `rhc.border-width.*`
  - `rhc.border-width.*`
  - `rhc.color.*.*`
  - `rhc.color.wit`
  - `rhc.color.zwart`
  - `rhc.space.*`

### Minor Changes

- fb86c54: Add Utrecht Color Sample component to CSS component library.

### Patch Changes

- Updated dependencies [04d1cf1]
- Updated dependencies [6a2367c]
  - @rijkshuisstijl-community/article-css@2.0.0
  - @rijkshuisstijl-community/paragraph-css@2.0.0

## 14.1.0

### Minor Changes

- 1ec5646: Add Root and Body components to CSS component.

## 14.0.0

### Major Changes

- 762aded: Add `rhc-unordered-list--nested` class to `utrecht-unordered-list--nested` to fix CSS Contamination for Unordered List.

### Patch Changes

- Updated dependencies [d9dd8bf]
  - @rijkshuisstijl-community/accordion-css@2.0.0

## 13.0.0

### Major Changes

- 388ace8: The cross-contamination issue with this component was resolved.
- 08e66af: added license to scss and tsx files
- 9f94a0c: The cross-contamination issue in CSS files has been resolved for checkbox component.
- d500197: The cross-contamination issue with this component was resolved by changing the class name to RHC.

### Minor Changes

- af05e3e: Updated Language navigation selected state to be WCAG complient
- 9ea6e7a: Applied type scale throughout
- 6c2df50: The cross-contamination issue in CSS files has been resolved for this component.
- 31c893c: The cross-contamination issue in CSS files has been resolved for this component.
- dfafe3f: Updated language navigation styling to exclude unused disabled state and give a lighter look to the link button trigger.

### Patch Changes

- 424ddaf: Align separators in breadcrumb
- 01cd333: The cross-contamination issue in CSS files has been resolved for this component.
- d4b221f: The cross-contamination issue in CSS files has been resolved for this component.
- fdf0f57: Update build tooling dependencies (Babel, Rollup, Vite, TypeScript, and other devDependencies).
- b08e677: The cross-contamination issue in CSS files has been resolved for this component.
- 8481c2f: The cross-contamination issue in CSS files has been resolved for this component.
- 87d5172: The cross-contamination issue in CSS files has been resolved for this component.
- 31157dc: The cross-contamination issue in CSS files has been resolved for this component.
- ed4ef1c: The cross-contamination issue with this component was resolved.
- d9181db: The cross-contamination issue in CSS files has been resolved for this component.
- ec7af44: The cross-contamination issue with this component was resolved.
- 3d8a0c5: The cross-contamination issue in CSS files has been resolved for this component.
- e4b5d06: The cross-contamination issue in CSS files has been resolved for this component.
- ae6a76f: The cross-contamination issue in CSS files has been resolved for this component.
- Updated dependencies [f57d51a]
- Updated dependencies [fdf0f57]
  - @rijkshuisstijl-community/alert-css@4.0.0

## 12.0.0

### Major Changes

- 0cac53b: removed unused button group class.

### Minor Changes

- f0a77eb: Added the following components:
  - link button (button styled as a link) (utrecht)
  - listbox (utrecht)
  - language navigation

  Tokens have been added for each of these components.
  The listbox and link button are reexported from utrecht with tokens styling from RHC.
  The Language Navigation is a new component built in the community

## 11.0.0

### Major Changes

- 378973a: Added licenses to Blockquote source code
- 251c67c: Added licensing information to Action group source files
- 13de6a7: Voor de Navigation List component zijn de design tokens gewijzigd en verwerkt in de CSS:
  - `rhc.navigation-list.icon.background-color` hernoemd naar `rhc.navigation-list.item.icon-start.background-color`.
  - `rhc.navigation-list.icon.border-radius` hernoemd naar `rhc.navigation-list.item.icon-start.border-radius`.
  - `rhc.navigation-list.icon.color` hernoemd naar `rhc.navigation-list.item.icon-start.color`.
  - `rhc.navigation-list.item.content.font-size` hernoemd naar `rhc.navigation-list.item.description.font-size`.
  - `rhc.navigation-list.item.heading.color` hernoemd naar `rhc.navigation-list.item.label.color`.
  - `rhc.navigation-list.item.icon.padding-block` hernoemd naar `rhc.navigation-list.item.icon-start.padding-block`.
  - `rhc.navigation-list.item.icon.padding-inline` hernoemd naar `rhc.navigation-list.item.icon-start.padding-inline`.
  - `rhc.navigation-list.item.icon.size` hernoemd naar `rhc.navigation-list.item.icon-start.size`.
  - `rhc.navigation-list.item.color` is verwijderd en `rhc.navigation-list.item.description.color` is toegevoegd zodat de color netjes op de description word ingesteld en niet elders overschreven word.
  - `rhc.navigation-list.item.description.line-height` is toegevoegd omdat we over het algemeen line-height instelbaar maken waar font-size instelbaar is.
  - `rhc.navigation-list.item.icon-end.color` is toegevoegd zodat icon color van end-icon niet meer via common token is gezet.

## 10.0.0

### Major Changes

- abbe2ef: Added EUPL-1.2 license to Alert component

## 9.0.0

### Major Changes

- 462686a: In de `@rijkshuisstijl-community/design-tokens` package zijn de brand en common tokens van RHC zijn naast de basis tokens gelegd. Hieruit zijn aantal naamwijzigen gekomen om de tokens beter aan te laten sluiten. Een aantal componenten maken direct gebruik van common tokens, voor deze componenten is dit een breaking change:
  - Article
  - Card as Link
  - Card
  - Figure
  - File Input
  - Footer
  - Form Field
  - Form
  - Link List
  - Message List
  - Navbar
  - Navigation List
  - Radio Group
  - Table

  Dit betreft de volgende token wijzigingen.

  Subdued is gewijzigd in subtle:
  - naam `--rhc-color-foreground-subdued` gewijzigd naar `--rhc-color-foreground-subtle`

  Groepering 'text' is toegevoegd aan de font tokens:
  - naam `--rhc-font-weight-bold` gewijzigd naar `--rhc-text-font-weight-bold`
  - naam `--rhc-font-weight-regular` gewijzigd naar `--rhc-text-font-weight-regular`
  - naam `--rhc-line-height-md` & `--rhc-line-height-body` gewijzigd naar `--rhc-text-line-height-md`
  - naam `--rhc-font-family-primary` gewijzigd naar `--rhc-text-font-family-default`
  - naam `--rhc-font-family-secondary` gewijzigd naar `--rhc-text-font-family-serif`

  Font-size schaal is gewijzigd:
  - naam `--rhc-font-size-heading-level-5` & `--rhc-font-size-body-default` gewijzigd naar `--rhc-text-font-size-md`
  - naam `--rhc-font-size-heading-level-4` & `--rhc-font-size-body-intro` gewijzigd naar `--rhc-text-font-size-lg`

  responsive schaal is gewijzigd:
  - naam `--rhc-font-size-xs-desktop` gewijzigd naar `--rhc-text-font-size-max-md`
  - naam `--rhc-font-size-xs-mobile` gewijzigd naar `--rhc-text-font-size-min-md`
  - naam `--rhc-font-size-sm-desktop` gewijzigd naar `--rhc-text-font-size-max-lg`
  - naam `--rhc-font-size-md-desktop` gewijzigd naar `--rhc-text-font-size-max-xl`

  Andere naam-wijzigingen:
  - naam `--rhc-color-canvas` gewijzigd naar `--rhc-color-bg-document`
  - naam `--rhc-size-target` gewijzigd naar `--rhc-size-pointer-target`

  Bekijk de changelog van `@rijkshuisstijl-community/design-tokens` voor de volledige lijst van gewijzigde tokens.

### Minor Changes

- 093f3af: Update Message List to make use of existing `--rhc-message-list-item-icon-size` token instead of faulty non-existing `--rhc-message-list-item-icon-font-size` token.
  Update Utrecht Form Field Description to set value for `--utrecht-form-field-description-margin-block-start`.
- 5b7a72c: Added a rounded corner utility component in CSS and React

### Patch Changes

- cd80794: Updated readme's to install dependencies for build instead of dev.
- 2062466: textarea tokens; deprecated verwijderd
- 2f3f91c: figure; token en css cleanup
- 5961ac6: checkbox-group; now has its own component folder

## 8.0.1

### Patch Changes

- ae57d51: refactor utrechtcomponent library css vervangen met utrecht components
- 10ec55a: Release package with npm provenance.

## 8.0.0

### Major Changes

- b012c3e: Cleaned up the blockquote component and separated out the rounded corner from the component.
  The following tokens have been removed:
  - --utrecht-blockquote-border-block-end-width
  - --utrecht-blockquote-border-block-start-width
  - --utrecht-blockquote-border-end-end-radius
  - --utrecht-blockquote-border-end-start-radius
  - --utrecht-blockquote-border-inline-end-width
  - --utrecht-blockquote-border-start-end-radius
  - --utrecht-blockquote-border-start-start-radius
  - --utrecht-blockquote-caption-color
  - --utrecht-blockquote-caption-font-family
  - --utrecht-blockquote-caption-font-size
  - --utrecht-blockquote-caption-font-weight
  - --utrecht-blockquote-caption-line-height
  - --utrecht-blockquote-caption-padding-block-start
  - --utrecht-blockquote-content-font-family
  - --utrecht-blockquote-content-font-weight
  - --utrecht-blockquote-content-line-height

  Blue border variation:
  - --utrecht-blockquote-blue-corner-border-variation-border-block-end-width
  - --utrecht-blockquote-blue-corner-border-variation-border-color
  - --utrecht-blockquote-blue-corner-border-variation-border-end-end-radius
  - --utrecht-blockquote-blue-corner-border-variation-border-inline-end-width

  Pink background variation:
  - --utrecht-blockquote-pink-background-variation-background-color
  - --utrecht-blockquote-pink-background-variation-border-end-start-radius
  - --utrecht-blockquote-pink-background-variation-padding

  Pink corner border variation:
  - --utrecht-blockquote-pink-corner-border-variation-border-block-start-width
  - --utrecht-blockquote-pink-corner-border-variation-border-color
  - --utrecht-blockquote-pink-corner-border-variation-border-inline-start-width
  - --utrecht-blockquote-pink-corner-border-variation-border-start-start-radius
  - --utrecht-blockquote-pink-corner-border-variation-padding

  Pink left border variation:
  - --utrecht-blockquote-pink-left-border-variation-border-color
  - --utrecht-blockquote-pink-left-border-variation-border-inline-start-width
  - --utrecht-blockquote-pink-left-border-variation-padding-block-end
  - --utrecht-blockquote-pink-left-border-variation-padding-block-start
  - --utrecht-blockquote-pink-left-border-variation-padding-inline-end
  - --utrecht-blockquote-pink-left-border-variation-padding-inline-start

  The following tokens have been renamed:
  - --utrecht-blockquote-margin-block-end
  - --utrecht-blockquote-margin-block-start
  - --utrecht-blockquote-margin-inline-end
  - --utrecht-blockquote-margin-inline-start

  to:
  - --rhc-blockquote-margin-block-end
  - --rhc-blockquote-margin-block-start
  - --rhc-blockquote-margin-inline-end
  - --rhc-blockquote-margin-inline-start

- aadf35e: Removed the icon from form field error message

### Patch Changes

- e8dc080: Added a token to control the navigation-bar fontsize and set the default to 20px

## 7.0.0

### Major Changes

- 8e189de: Updated Action Group to new version from Utrecht
  - added column-stretch option for direction prop

### Minor Changes

- 884d990: Added Utrecht Drawer and fixed an A11y test bug: "Scrollable region must have keyboard access"

## 6.0.0

### Major Changes

- 8e508f9: Removed the following tokens:
  Used but unnecessary:
  --utrecht-alert-heading-line-height
  --utrecht-alert-message-line-height

  Unused:
  --utrecht-alert-heading-font-family
  --utrecht-alert-heading-font-size
  --utrecht-alert-heading-font-weight

  Reworked the Alert react component to allow users to add content like heading and paragraph in the children instead of duplicating heading props in the alert directly.
  Added icon overwrite support in case you want a different icon on a specific alert type.

- 29bfdd5: Removed deprecated tokens for Accordion
- 965c2a4: Removed deprecated tokens and much custom code for SkipLink
  - Kept only the box-shadow properties and moved those to rhc-\* namespace
  - Removed visibleOnFocus prop and class, assuming this is always the behaviour
  - Also cleaned the storybook, with just a default, rtl, and focused state
  - Added links in storybook

## 5.1.0

### Minor Changes

- 35dcda9: Add PageNumberNavigation component in rhc storybook

## 5.0.0

### Major Changes

- cd3758e: Cleaned up deprecated tokens for ordered list to be more in line with the base component used in Utrecht.
  Tokens that wont be applied to ordered list anymore:
  --utrecht-ordered-list-color
  --utrecht-ordered-list-font-weight
  --utrecht-ordered-list-margin-inline-start
- 022af85: --utrecht-ordered-list-font-size was used to determine the ordered list line height. This has now been changed to --utrecht-ordered-list-line-height.
- 0057047: chore: remove unused and deprecated Link tokens
  - Use NL link component as cleanly as possible.
  - Do not support NL `disabled` prop/state for Link.
  - Add support for Icon in Link.
  - Replace "utrecht" with "rhc" in markdown documentation for Link.

- f89c576: Removed the following tokens for unordered list as these are inherited from the document:
  --utrecht-unordered-list-color
  --utrecht-unordered-list-marker-border-color
  --utrecht-unordered-list-font-weight
  --utrecht-unordered-list-font-family

  Added the following token to control nested lists
  --rhc-unordered-list-nested-margin-inline-start

  Nested lists now have the same marker as root lists to have less going on

- f24efc1: Clear deprecated tokens for Breadcrumb

### Minor Changes

- 93b9259: Add new Card component for flexible card display

  **WHAT**: Added a new `Card` component alongside the existing `CardAsLink` component
  **WHY**: The existing `CardAsLink` was too restrictive for cases where cards don't need to be clickable links
  **HOW**: Import and use the new `Card` component for non-interactive card displays

### Patch Changes

- bf73b50: Fix hot reloading voor local development.
- 6b3a5aa: Remove fixed width from Card As Link component to delegate sizing to layout
- 39e082e: Added bottom border for nav bar
- 3d9999c: Update patch & minor dependencies
- acca7a7: Removed unused deprecated tokens

## 4.0.0

### Major Changes

- 923d857: Alleen NL link gebruiken
  - Zorgen dat RHC link alleen NL link gebruikt
    - NL link's `disabled` prop niet toestaan (altijd op `false` zetten) (angular versie ondersteunde dit toch al niet)
  - Documentatie aan Angular readme.md toegevoegd
  - Prop `inline` toegevoegd, die de standaard `display: inline-flex` terugzet naar `display: inline`
    - Storybookvoorbeeld toegevoegd
  - Ongebruike classname `.nl-link--visted` gefixt naar `.nl-link--visited`

### Minor Changes

- 08d4354: add expandable checkbox group

## 3.1.0

### Minor Changes

- a1502a5: Update Utrecht dependencies

### Patch Changes

- 9e83410: Added "how to switch theme" instructions in the README.

## 3.0.0

### Major Changes

- f4a37da: Alert text color now follows design

### Minor Changes

- f8f4bab: - Add DataDadgeButton
- 790ead0: Rename "Card" component to "Card as Link" component, to match definition of NL Design System "Card as Link" and in preparation of incoming "Card (not as Link)" component.

### Patch Changes

- 9916255: Improve UX by always reserving space for optional action in Data Summary component.

## 2.0.0

### Major Changes

- c7034fd: Add Data Summary CSS component.

### Minor Changes

- 280d76c: - Update Link dependency @nl-design-system-candidate/link-css van 1.0.1 naar 2.0.0.
  - Fix alignment van Link children middels `align-items: baseline`.

## 1.2.0

### Minor Changes

- 093b285: Added LinkList and LinkListLink components in Angular
- 893b3e3: Consider styling for Paragraph component in Footer.
- 8395a93: Update dependencies.

### Patch Changes

- 99dd213: Package Updates

## 1.1.0

### Minor Changes

- 292ceb3: Adjusted DOM order of `card` component to improve screen reader accessibility per WCAG guidelines, placing headings before images. Visual layout preserved using flex order.

### Patch Changes

- b505c9b: Update README to fix broken relative links to files in the repository.
- 9eeb7b7: Dependency updates (week 12)
- 5cf3cd0: Fixed the alignment of the pre-footer element to the center.

## 1.0.3

### Patch Changes

- 90f6b1d: Dependency updates (week 11)
- 145d80d: The Link React component has been imported from the Candidate repository, upgrading its status from 'community' to 'candidate'.

## 1.0.2

### Patch Changes

- 1dc03fb: Wekelijkse package updates voor Rijkshuisstijl-componenten en design tokens (week 10)
- b9a4945: Added implementation documentation to package README.

## 1.0.1

### Patch Changes

- 723c927: Update the packages and libraries.

## 1.0.0

### Patch Changes

- ed83ac9: First full release
