# @rijkshuisstijl-community/components-react

## 18.0.2

### Patch Changes

- Updated dependencies [365bb6b]
- Updated dependencies [ff0a912]
  - @rijkshuisstijl-community/navigation-bar-react@3.0.0
  - @rijkshuisstijl-community/rounded-corner-react@1.0.4
  - @rijkshuisstijl-community/page-number-navigation-react@1.0.5
  - @rijkshuisstijl-community/language-navigation-react@2.1.2
  - @rijkshuisstijl-community/page-header-react@1.1.2

## 18.0.1

### Patch Changes

- 009dd98: Changed a linting rule (simple refactor/chore)
- 9cc6818: security updates
- Updated dependencies [009dd98]
- Updated dependencies [9cc6818]
  - @rijkshuisstijl-community/card-as-link-react@1.1.4
  - @rijkshuisstijl-community/data-badge-button-react@1.0.4
  - @rijkshuisstijl-community/dot-badge-react@1.1.3
  - @rijkshuisstijl-community/file-react@1.0.6
  - @rijkshuisstijl-community/link-react@1.1.4
  - @rijkshuisstijl-community/message-list-item-react@0.0.6
  - @rijkshuisstijl-community/navigation-list-item-react@1.0.5
  - @rijkshuisstijl-community/navigation-list-react@1.0.4
  - @rijkshuisstijl-community/number-badge-react@1.0.4
  - @rijkshuisstijl-community/pre-heading-react@1.0.3
  - @rijkshuisstijl-community/skip-link-react@1.0.4
  - @rijkshuisstijl-community/accordion-react@3.1.4
  - @rijkshuisstijl-community/action-group-react@1.1.4
  - @rijkshuisstijl-community/alert-react@3.1.5
  - @rijkshuisstijl-community/article-react@2.1.4
  - @rijkshuisstijl-community/blockquote-react@1.1.4
  - @rijkshuisstijl-community/body-react@1.0.3
  - @rijkshuisstijl-community/breadcrumb-nav-react@0.1.4
  - @rijkshuisstijl-community/button-react@2.0.1
  - @rijkshuisstijl-community/card-react@1.1.4
  - @rijkshuisstijl-community/checkbox-group-react@1.1.4
  - @rijkshuisstijl-community/checkbox-react@1.1.4
  - @rijkshuisstijl-community/code-input-group-react@1.0.4
  - @rijkshuisstijl-community/code-input-react@1.0.4
  - @rijkshuisstijl-community/column-layout-react@1.0.3
  - @rijkshuisstijl-community/data-summary-item-react@1.0.4
  - @rijkshuisstijl-community/data-summary-react@1.0.3
  - @rijkshuisstijl-community/drawer-react@1.0.3
  - @rijkshuisstijl-community/fieldset-react@1.0.3
  - @rijkshuisstijl-community/figure-react@1.1.4
  - @rijkshuisstijl-community/file-input-react@2.0.6
  - @rijkshuisstijl-community/footer-react@0.1.1
  - @rijkshuisstijl-community/heading-group-react@1.0.3
  - @rijkshuisstijl-community/heading-react@1.0.4
  - @rijkshuisstijl-community/hero-react@1.0.4
  - @rijkshuisstijl-community/icon-react@3.1.4
  - @rijkshuisstijl-community/image-react@2.1.3
  - @rijkshuisstijl-community/language-navigation-react@2.1.1
  - @rijkshuisstijl-community/link-button-react@1.0.4
  - @rijkshuisstijl-community/link-list-card-react@1.0.4
  - @rijkshuisstijl-community/link-list-react@1.1.2
  - @rijkshuisstijl-community/listbox-react@1.0.4
  - @rijkshuisstijl-community/logo-react@1.1.2
  - @rijkshuisstijl-community/message-list-react@1.0.4
  - @rijkshuisstijl-community/navigation-bar-react@2.0.1
  - @rijkshuisstijl-community/ordered-list-react@1.0.3
  - @rijkshuisstijl-community/page-body-react@1.0.1
  - @rijkshuisstijl-community/page-content-react@1.0.1
  - @rijkshuisstijl-community/page-header-react@1.1.1
  - @rijkshuisstijl-community/page-layout-react@1.0.1
  - @rijkshuisstijl-community/page-number-navigation-react@1.0.4
  - @rijkshuisstijl-community/paragraph-react@2.1.4
  - @rijkshuisstijl-community/radio-group-react@1.0.2
  - @rijkshuisstijl-community/radio-react@1.0.4
  - @rijkshuisstijl-community/root-react@1.0.3
  - @rijkshuisstijl-community/rounded-corner-react@1.0.4
  - @rijkshuisstijl-community/separator-react@2.0.2
  - @rijkshuisstijl-community/side-nav-item-react@1.0.1
  - @rijkshuisstijl-community/side-nav-link-react@1.0.1
  - @rijkshuisstijl-community/side-nav-list-react@1.0.1
  - @rijkshuisstijl-community/side-nav-react@1.0.4
  - @rijkshuisstijl-community/text-input-react@1.0.4
  - @rijkshuisstijl-community/textarea-react@1.0.4
  - @rijkshuisstijl-community/toggletip-react@1.0.5
  - @rijkshuisstijl-community/unordered-list-item-react@1.0.3
  - @rijkshuisstijl-community/unordered-list-react@1.0.3
  - @rijkshuisstijl-community/visually-hidden-react@1.0.5

## 18.0.0

### Major Changes

- ad84e31: Button gebruikt nu de NL Design System Button-candidate (`nl-button`) als basis in plaats van de Utrecht Button, met classname `nl-button` en `--nl-button-*` tokens. Nieuwe `purpose` prop (`primary`/`secondary`/`subtle`); `appearance` blijft werken maar is deprecated. De derde kleuroptie (primary in de themakleur, rest lintblauw) volgt met de themakoppeling in een latere release.
  
  Breaking changes:
  
  - `disabled` zet nu `aria-disabled="true"` in plaats van het HTML-attribuut, zodat de button focusbaar blijft; gebruik `htmlDisabled` voor het echte `disabled`-attribuut.
  - Classname van `utrecht-button` naar `nl-button`; theming van `--utrecht-button-*` naar `--nl-button-*`.
  - De `hint` prop gebruikt nu `positive`/`negative` in plaats van de Utrecht-waarden.
  - De Utrecht-re-exports (`ButtonLink`, `PrimaryActionButton`, `SecondaryActionButton`, `SubtleButton`) zijn deprecated.

### Patch Changes

- Updated dependencies [ad84e31]
- Updated dependencies [ad0ee52]
- Updated dependencies [cf30b5d]
- Updated dependencies [08c5118]
- Updated dependencies [c73a5d9]
- Updated dependencies [a66a58e]
- Updated dependencies [47932f6]
- Updated dependencies [cf30b5d]
  - @rijkshuisstijl-community/button-react@2.0.0
  - @rijkshuisstijl-community/file-input-react@2.0.5
  - @rijkshuisstijl-community/file-react@1.0.5
  - @rijkshuisstijl-community/navigation-bar-react@2.0.0
  - @rijkshuisstijl-community/visually-hidden-react@1.0.4
  - @rijkshuisstijl-community/footer-react@0.1.0
  - @rijkshuisstijl-community/language-navigation-react@2.1.0
  - @rijkshuisstijl-community/page-header-react@1.1.0
  - @rijkshuisstijl-community/rounded-corner-react@1.0.3

## 17.0.1

### Patch Changes

- @rijkshuisstijl-community/footer-react@0.0.2
  - @rijkshuisstijl-community/rounded-corner-react@1.0.3

## 17.0.0

### Major Changes

- cb9bc2c: Implement new footer design

### Patch Changes

- @rijkshuisstijl-community/logo-react@1.1.1
- @rijkshuisstijl-community/link-list-react@1.1.1
- @rijkshuisstijl-community/footer-react@0.0.1
- @rijkshuisstijl-community/page-number-navigation-react@1.0.3
- @rijkshuisstijl-community/language-navigation-react@2.0.1
- @rijkshuisstijl-community/data-badge-button-react@1.0.3
- @rijkshuisstijl-community/code-input-group-react@1.0.3
- @rijkshuisstijl-community/navigation-list-react@1.0.3
- @rijkshuisstijl-community/visually-hidden-react@1.0.3
- @rijkshuisstijl-community/breadcrumb-nav-react@0.1.3
- @rijkshuisstijl-community/checkbox-group-react@1.1.3
- @rijkshuisstijl-community/link-list-card-react@1.0.3
- @rijkshuisstijl-community/navigation-bar-react@1.0.4
- @rijkshuisstijl-community/rounded-corner-react@1.0.3
- @rijkshuisstijl-community/action-group-react@1.1.3
- @rijkshuisstijl-community/card-as-link-react@1.1.3
- @rijkshuisstijl-community/message-list-react@1.0.3
- @rijkshuisstijl-community/number-badge-react@1.0.3
- @rijkshuisstijl-community/link-button-react@1.0.3
- @rijkshuisstijl-community/pre-heading-react@1.0.2
- @rijkshuisstijl-community/radio-group-react@1.0.1
- @rijkshuisstijl-community/blockquote-react@1.1.3
- @rijkshuisstijl-community/code-input-react@1.0.3
- @rijkshuisstijl-community/file-input-react@2.0.4
- @rijkshuisstijl-community/text-input-react@1.0.3
- @rijkshuisstijl-community/accordion-react@3.1.3
- @rijkshuisstijl-community/paragraph-react@2.1.3
- @rijkshuisstijl-community/separator-react@2.0.1
- @rijkshuisstijl-community/skip-link-react@1.0.3
- @rijkshuisstijl-community/toggletip-react@1.0.4
- @rijkshuisstijl-community/checkbox-react@1.1.3
- @rijkshuisstijl-community/side-nav-react@1.0.3
- @rijkshuisstijl-community/textarea-react@1.0.3
- @rijkshuisstijl-community/article-react@2.1.3
- @rijkshuisstijl-community/heading-react@1.0.3
- @rijkshuisstijl-community/listbox-react@1.0.3
- @rijkshuisstijl-community/button-react@1.1.4
- @rijkshuisstijl-community/figure-react@1.1.3
- @rijkshuisstijl-community/alert-react@3.1.4
- @rijkshuisstijl-community/radio-react@1.0.3
- @rijkshuisstijl-community/card-react@1.1.3
- @rijkshuisstijl-community/file-react@1.0.4
- @rijkshuisstijl-community/hero-react@1.0.3
- @rijkshuisstijl-community/link-react@1.1.3
- @rijkshuisstijl-community/message-list-item-react@0.0.5
- @rijkshuisstijl-community/navigation-list-item-react@1.0.4
- @rijkshuisstijl-community/data-summary-item-react@1.0.3

## 16.0.0

### Major Changes

- 30f8098: Refactor: Hernoem en verplaats Select CSS component naar Form Field Select.

### Patch Changes

- 38c6e39: Fix: de `/no-side-effects` entrypoints laden geen CSS meer. Componenten importeerden onderliggende componenten via hun standaard entrypoint, waardoor de bijbehorende CSS toch als side effect werd geladen — ook bij gebruik van `/no-side-effects`. Interne imports gebruiken nu `/no-side-effects`; de standaard entrypoints importeren de CSS van onderliggende componenten expliciet, zodat het bestaande gedrag daar ongewijzigd blijft.
- 89b2604: Fix security vulnerabilities identified by pnpm audit by upgrading vitest and @vitest/coverage-v8 from 4.1.8 to 4.1.10.
- Updated dependencies [4b9bf3a]
- Updated dependencies [91d25ee]
- Updated dependencies [b51b81e]
- Updated dependencies [6fbaca3]
- Updated dependencies [218d6aa]
- Updated dependencies [462b16e]
- Updated dependencies [5ac8201]
- Updated dependencies [ff5aa70]
- Updated dependencies [4412b0c]
- Updated dependencies [38c6e39]
- Updated dependencies [abaa13f]
- Updated dependencies [455f91f]
- Updated dependencies [8389be9]
- Updated dependencies [89b2604]
- Updated dependencies [0307ff5]
- Updated dependencies [bcee4ed]
- Updated dependencies [91ee3f8]
  - @rijkshuisstijl-community/logo-react@1.1.0
  - @rijkshuisstijl-community/link-react@1.1.2
  - @rijkshuisstijl-community/side-nav-link-react@1.0.0
  - @rijkshuisstijl-community/page-layout-react@1.0.0
  - @rijkshuisstijl-community/page-body-react@1.0.0
  - @rijkshuisstijl-community/separator-react@2.0.0
  - @rijkshuisstijl-community/page-header-react@1.0.0
  - @rijkshuisstijl-community/language-navigation-react@2.0.0
  - @rijkshuisstijl-community/alert-react@3.1.3
  - @rijkshuisstijl-community/button-react@1.1.3
  - @rijkshuisstijl-community/card-as-link-react@1.1.2
  - @rijkshuisstijl-community/card-react@1.1.2
  - @rijkshuisstijl-community/code-input-group-react@1.0.2
  - @rijkshuisstijl-community/code-input-react@1.0.2
  - @rijkshuisstijl-community/data-summary-item-react@1.0.2
  - @rijkshuisstijl-community/file-input-react@2.0.3
  - @rijkshuisstijl-community/file-react@1.0.3
  - @rijkshuisstijl-community/footer-react@1.0.3
  - @rijkshuisstijl-community/hero-react@1.0.2
  - @rijkshuisstijl-community/link-list-card-react@1.0.2
  - @rijkshuisstijl-community/message-list-item-react@0.0.4
  - @rijkshuisstijl-community/navigation-bar-react@1.0.3
  - @rijkshuisstijl-community/navigation-list-item-react@1.0.3
  - @rijkshuisstijl-community/pre-heading-react@1.0.1
  - @rijkshuisstijl-community/toggletip-react@1.0.3
  - @rijkshuisstijl-community/side-nav-list-react@1.0.0
  - @rijkshuisstijl-community/link-list-react@1.1.0
  - @rijkshuisstijl-community/page-content-react@1.0.0
  - @rijkshuisstijl-community/page-number-navigation-react@1.0.2
  - @rijkshuisstijl-community/unordered-list-item-react@1.0.2
  - @rijkshuisstijl-community/data-badge-button-react@1.0.2
  - @rijkshuisstijl-community/navigation-list-react@1.0.2
  - @rijkshuisstijl-community/visually-hidden-react@1.0.2
  - @rijkshuisstijl-community/breadcrumb-nav-react@0.1.2
  - @rijkshuisstijl-community/checkbox-group-react@1.1.2
  - @rijkshuisstijl-community/rounded-corner-react@1.0.2
  - @rijkshuisstijl-community/unordered-list-react@1.0.2
  - @rijkshuisstijl-community/column-layout-react@1.0.2
  - @rijkshuisstijl-community/heading-group-react@1.0.2
  - @rijkshuisstijl-community/side-nav-item-react@1.0.0
  - @rijkshuisstijl-community/action-group-react@1.1.2
  - @rijkshuisstijl-community/data-summary-react@1.0.2
  - @rijkshuisstijl-community/message-list-react@1.0.2
  - @rijkshuisstijl-community/number-badge-react@1.0.2
  - @rijkshuisstijl-community/ordered-list-react@1.0.2
  - @rijkshuisstijl-community/link-button-react@1.0.2
  - @rijkshuisstijl-community/radio-group-react@1.0.0
  - @rijkshuisstijl-community/blockquote-react@1.1.2
  - @rijkshuisstijl-community/text-input-react@1.0.2
  - @rijkshuisstijl-community/accordion-react@3.1.2
  - @rijkshuisstijl-community/dot-badge-react@1.1.2
  - @rijkshuisstijl-community/paragraph-react@2.1.2
  - @rijkshuisstijl-community/skip-link-react@1.0.2
  - @rijkshuisstijl-community/checkbox-react@1.1.2
  - @rijkshuisstijl-community/fieldset-react@1.0.2
  - @rijkshuisstijl-community/side-nav-react@1.0.2
  - @rijkshuisstijl-community/textarea-react@1.0.2
  - @rijkshuisstijl-community/article-react@2.1.2
  - @rijkshuisstijl-community/heading-react@1.0.2
  - @rijkshuisstijl-community/listbox-react@1.0.2
  - @rijkshuisstijl-community/drawer-react@1.0.2
  - @rijkshuisstijl-community/figure-react@1.1.2
  - @rijkshuisstijl-community/image-react@2.1.2
  - @rijkshuisstijl-community/radio-react@1.0.2
  - @rijkshuisstijl-community/body-react@1.0.2
  - @rijkshuisstijl-community/icon-react@3.1.3
  - @rijkshuisstijl-community/root-react@1.0.2

## 15.1.2

### Patch Changes

- Updated dependencies [b3db8e1]
- Updated dependencies [8d20001]
  - @rijkshuisstijl-community/icon-react@3.1.2
  - @rijkshuisstijl-community/pre-heading-react@1.0.0
  - @rijkshuisstijl-community/alert-react@3.1.2
  - @rijkshuisstijl-community/button-react@1.1.2
  - @rijkshuisstijl-community/file-react@1.0.2
  - @rijkshuisstijl-community/footer-react@1.0.2
  - @rijkshuisstijl-community/language-navigation-react@1.0.2
  - @rijkshuisstijl-community/message-list-item-react@0.0.3
  - @rijkshuisstijl-community/navigation-bar-react@1.0.2
  - @rijkshuisstijl-community/navigation-list-item-react@1.0.2
  - @rijkshuisstijl-community/toggletip-react@1.0.2
  - @rijkshuisstijl-community/rounded-corner-react@1.0.1
  - @rijkshuisstijl-community/file-input-react@2.0.2

## 15.1.1

### Patch Changes

- e41c59f: update dependencies
- Updated dependencies [e41c59f]
  - @rijkshuisstijl-community/page-number-navigation-react@1.0.1
  - @rijkshuisstijl-community/navigation-list-item-react@1.0.1
  - @rijkshuisstijl-community/language-navigation-react@1.0.1
  - @rijkshuisstijl-community/unordered-list-item-react@1.0.1
  - @rijkshuisstijl-community/data-badge-button-react@1.0.1
  - @rijkshuisstijl-community/data-summary-item-react@1.0.1
  - @rijkshuisstijl-community/message-list-item-react@0.0.2
  - @rijkshuisstijl-community/code-input-group-react@1.0.1
  - @rijkshuisstijl-community/navigation-list-react@1.0.1
  - @rijkshuisstijl-community/visually-hidden-react@1.0.1
  - @rijkshuisstijl-community/breadcrumb-nav-react@0.1.1
  - @rijkshuisstijl-community/checkbox-group-react@1.1.1
  - @rijkshuisstijl-community/link-list-card-react@1.0.1
  - @rijkshuisstijl-community/navigation-bar-react@1.0.1
  - @rijkshuisstijl-community/rounded-corner-react@1.0.1
  - @rijkshuisstijl-community/unordered-list-react@1.0.1
  - @rijkshuisstijl-community/column-layout-react@1.0.1
  - @rijkshuisstijl-community/heading-group-react@1.0.1
  - @rijkshuisstijl-community/action-group-react@1.1.1
  - @rijkshuisstijl-community/card-as-link-react@1.1.1
  - @rijkshuisstijl-community/data-summary-react@1.0.1
  - @rijkshuisstijl-community/message-list-react@1.0.1
  - @rijkshuisstijl-community/number-badge-react@1.0.1
  - @rijkshuisstijl-community/ordered-list-react@1.0.1
  - @rijkshuisstijl-community/link-button-react@1.0.1
  - @rijkshuisstijl-community/blockquote-react@1.1.1
  - @rijkshuisstijl-community/code-input-react@1.0.1
  - @rijkshuisstijl-community/file-input-react@2.0.1
  - @rijkshuisstijl-community/text-input-react@1.0.1
  - @rijkshuisstijl-community/accordion-react@3.1.1
  - @rijkshuisstijl-community/dot-badge-react@1.1.1
  - @rijkshuisstijl-community/link-list-react@1.0.1
  - @rijkshuisstijl-community/paragraph-react@2.1.1
  - @rijkshuisstijl-community/separator-react@1.1.1
  - @rijkshuisstijl-community/skip-link-react@1.0.1
  - @rijkshuisstijl-community/toggletip-react@1.0.1
  - @rijkshuisstijl-community/checkbox-react@1.1.1
  - @rijkshuisstijl-community/fieldset-react@1.0.1
  - @rijkshuisstijl-community/side-nav-react@1.0.1
  - @rijkshuisstijl-community/textarea-react@1.0.1
  - @rijkshuisstijl-community/article-react@2.1.1
  - @rijkshuisstijl-community/heading-react@1.0.1
  - @rijkshuisstijl-community/listbox-react@1.0.1
  - @rijkshuisstijl-community/button-react@1.1.1
  - @rijkshuisstijl-community/drawer-react@1.0.1
  - @rijkshuisstijl-community/figure-react@1.1.1
  - @rijkshuisstijl-community/footer-react@1.0.1
  - @rijkshuisstijl-community/alert-react@3.1.1
  - @rijkshuisstijl-community/image-react@2.1.1
  - @rijkshuisstijl-community/radio-react@1.0.1
  - @rijkshuisstijl-community/body-react@1.0.1
  - @rijkshuisstijl-community/card-react@1.1.1
  - @rijkshuisstijl-community/file-react@1.0.1
  - @rijkshuisstijl-community/hero-react@1.0.1
  - @rijkshuisstijl-community/icon-react@3.1.1
  - @rijkshuisstijl-community/link-react@1.1.1
  - @rijkshuisstijl-community/logo-react@1.0.1
  - @rijkshuisstijl-community/root-react@1.0.1

## 15.1.0

### Minor Changes

- c9e30de: Added an option to import the components separate from the css.

### Patch Changes

- c414601: Ensure package is published with provenance
- 02786d9: security patch
- Updated dependencies [f6b0afd]
- Updated dependencies [a95bbae]
- Updated dependencies [751ef52]
- Updated dependencies [4ba4cf3]
- Updated dependencies [c9f1aef]
- Updated dependencies [8739bb6]
- Updated dependencies [c414601]
- Updated dependencies [fd8ec62]
- Updated dependencies [83c69fc]
- Updated dependencies [79e611b]
- Updated dependencies [786a5e5]
- Updated dependencies [02786d9]
- Updated dependencies [d47e1d2]
- Updated dependencies [06753fc]
- Updated dependencies [6e04b8c]
- Updated dependencies [52eeadc]
- Updated dependencies [fcecdbc]
- Updated dependencies [9305b36]
- Updated dependencies [d23a29e]
- Updated dependencies [317ebfd]
- Updated dependencies [c37bb2e]
- Updated dependencies [f756388]
- Updated dependencies [21112d5]
- Updated dependencies [748c6ea]
- Updated dependencies [1958cf3]
- Updated dependencies [0ef5bc4]
- Updated dependencies [9b67b3a]
- Updated dependencies [de35f24]
- Updated dependencies [2abc2f7]
- Updated dependencies [20fecee]
- Updated dependencies [6fd5cb1]
- Updated dependencies [41b86ef]
- Updated dependencies [0dbc2d1]
- Updated dependencies [f766ac0]
- Updated dependencies [c9e30de]
- Updated dependencies [e56376c]
- Updated dependencies [83c1415]
- Updated dependencies [6e4ab18]
- Updated dependencies [1ec5593]
- Updated dependencies [90fe910]
- Updated dependencies [41dabdc]
- Updated dependencies [655cc62]
  - @rijkshuisstijl-community/listbox-react@1.0.0
  - @rijkshuisstijl-community/message-list-react@1.0.0
  - @rijkshuisstijl-community/heading-react@1.0.0
  - @rijkshuisstijl-community/heading-group-react@1.0.0
  - @rijkshuisstijl-community/page-number-navigation-react@1.0.0
  - @rijkshuisstijl-community/textarea-react@1.0.0
  - @rijkshuisstijl-community/hero-react@1.0.0
  - @rijkshuisstijl-community/data-summary-item-react@1.0.0
  - @rijkshuisstijl-community/breadcrumb-nav-react@0.1.0
  - @rijkshuisstijl-community/checkbox-group-react@1.1.0
  - @rijkshuisstijl-community/action-group-react@1.1.0
  - @rijkshuisstijl-community/card-as-link-react@1.1.0
  - @rijkshuisstijl-community/data-summary-react@1.0.0
  - @rijkshuisstijl-community/blockquote-react@1.1.0
  - @rijkshuisstijl-community/accordion-react@3.1.0
  - @rijkshuisstijl-community/dot-badge-react@1.1.0
  - @rijkshuisstijl-community/paragraph-react@2.1.0
  - @rijkshuisstijl-community/separator-react@1.1.0
  - @rijkshuisstijl-community/checkbox-react@1.1.0
  - @rijkshuisstijl-community/article-react@2.1.0
  - @rijkshuisstijl-community/button-react@1.1.0
  - @rijkshuisstijl-community/figure-react@1.1.0
  - @rijkshuisstijl-community/alert-react@3.1.0
  - @rijkshuisstijl-community/image-react@2.1.0
  - @rijkshuisstijl-community/card-react@1.1.0
  - @rijkshuisstijl-community/icon-react@3.1.0
  - @rijkshuisstijl-community/link-react@1.1.0
  - @rijkshuisstijl-community/body-react@1.0.0
  - @rijkshuisstijl-community/text-input-react@1.0.0
  - @rijkshuisstijl-community/ordered-list-react@1.0.0
  - @rijkshuisstijl-community/column-layout-react@1.0.0
  - @rijkshuisstijl-community/data-badge-button-react@1.0.0
  - @rijkshuisstijl-community/code-input-group-react@1.0.0
  - @rijkshuisstijl-community/visually-hidden-react@1.0.0
  - @rijkshuisstijl-community/rounded-corner-react@1.0.0
  - @rijkshuisstijl-community/link-button-react@1.0.0
  - @rijkshuisstijl-community/code-input-react@1.0.0
  - @rijkshuisstijl-community/file-input-react@2.0.0
  - @rijkshuisstijl-community/skip-link-react@1.0.0
  - @rijkshuisstijl-community/toggletip-react@1.0.0
  - @rijkshuisstijl-community/fieldset-react@1.0.0
  - @rijkshuisstijl-community/side-nav-react@1.0.0
  - @rijkshuisstijl-community/drawer-react@1.0.0
  - @rijkshuisstijl-community/footer-react@1.0.0
  - @rijkshuisstijl-community/radio-react@1.0.0
  - @rijkshuisstijl-community/file-react@1.0.0
  - @rijkshuisstijl-community/logo-react@1.0.0
  - @rijkshuisstijl-community/root-react@1.0.0
  - @rijkshuisstijl-community/link-list-card-react@1.0.0
  - @rijkshuisstijl-community/number-badge-react@1.0.0
  - @rijkshuisstijl-community/link-list-react@1.0.0
  - @rijkshuisstijl-community/navigation-list-react@1.0.0
  - @rijkshuisstijl-community/navigation-list-item-react@1.0.0
  - @rijkshuisstijl-community/language-navigation-react@1.0.0
  - @rijkshuisstijl-community/unordered-list-item-react@1.0.0
  - @rijkshuisstijl-community/unordered-list-react@1.0.0
  - @rijkshuisstijl-community/navigation-bar-react@1.0.0
  - @rijkshuisstijl-community/message-list-item-react@0.0.1

## 15.0.2

### Patch Changes

- c189cdf: Use new Utrecht Page Footer CSS that provides `utrecht-page-footer__content`, which replaces `rhc-page-footer__content`.

  Replace `rhc-page-footer__wrapper` new nested `rhc-page-footer-layout` div.

- Updated dependencies [f091fcd]
- Updated dependencies [f694cf6]
- Updated dependencies [4bf9045]
- Updated dependencies [e9dae7c]
- Updated dependencies [40e5ea8]
- Updated dependencies [d7a8f02]
- Updated dependencies [35f5c52]
  - @rijkshuisstijl-community/action-group-react@1.0.0
  - @rijkshuisstijl-community/checkbox-react@1.0.0
  - @rijkshuisstijl-community/checkbox-group-react@1.0.0
  - @rijkshuisstijl-community/blockquote-react@1.0.1
  - @rijkshuisstijl-community/accordion-react@3.0.3
  - @rijkshuisstijl-community/dot-badge-react@1.0.1
  - @rijkshuisstijl-community/paragraph-react@2.0.2
  - @rijkshuisstijl-community/separator-react@1.0.1
  - @rijkshuisstijl-community/article-react@2.0.2
  - @rijkshuisstijl-community/button-react@1.0.1
  - @rijkshuisstijl-community/figure-react@1.0.1
  - @rijkshuisstijl-community/alert-react@3.0.3
  - @rijkshuisstijl-community/image-react@2.0.2
  - @rijkshuisstijl-community/icon-react@3.0.3
  - @rijkshuisstijl-community/link-react@1.0.1
  - @rijkshuisstijl-community/card-as-link-react@1.0.0
  - @rijkshuisstijl-community/breadcrumb-nav-react@0.0.1
  - @rijkshuisstijl-community/card-react@1.0.0

## 15.0.1

### Patch Changes

- Updated dependencies [35e7d11]
  - @rijkshuisstijl-community/link-react@1.0.0

## 15.0.0

### Major Changes

- 71e84f2: `<Footer>` property `heading` is now renamed to `tagline`, and `heading` property now is for landmark name.

### Minor Changes

- 2ec3235: Add `heading` and `headingId` properties to `<SideNav>` for the navigation landmark heading.

### Patch Changes

- 6915216: Update to latest Root component.
- a2bbb05: Remove unused breakpoint from `rhc-navigation-list__item__description`.
- 6ef869c: Fix `SideNav` component to use correct landmark: `navigation`.
- Updated dependencies [9882e13]
- Updated dependencies [5d5eeaf]
- Updated dependencies [609b8bd]
- Updated dependencies [e7dc0ae]
  - @rijkshuisstijl-community/blockquote-react@1.0.0
  - @rijkshuisstijl-community/separator-react@1.0.0
  - @rijkshuisstijl-community/button-react@1.0.0
  - @rijkshuisstijl-community/dot-badge-react@1.0.0

## 14.0.1

### Patch Changes

- 4127bdc: updated dependencies
- 4330c62: updated dependencies
- Updated dependencies [aff0b4f]
- Updated dependencies [4127bdc]
- Updated dependencies [4330c62]
  - @rijkshuisstijl-community/figure-react@1.0.0
  - @rijkshuisstijl-community/accordion-react@3.0.2
  - @rijkshuisstijl-community/paragraph-react@2.0.1
  - @rijkshuisstijl-community/article-react@2.0.1
  - @rijkshuisstijl-community/alert-react@3.0.2
  - @rijkshuisstijl-community/image-react@2.0.1
  - @rijkshuisstijl-community/icon-react@3.0.2

## 14.0.0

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

- 70b6098: fixed ssr rendering issues

  Due to how nextjs scans external dependencies for client components the language navigation needs to export each sub component separately and not as a single object with sub components as properties.
  The following code snippet shows the old way of exporting the language navigation component and the new way of exporting it.

  ```tsx
  // old way
  <LanguageNavigation.Root>
    <LanguageNavigation.Item>...</LanguageNavigation.Item>
  </LanguageNavigation.Root>
  ```

  ```tsx
  // new way
  <LanguageNavigationRoot>
    <LanguageNavigationItem>...</LanguageNavigationItem>
  </LanguageNavigationRoot>
  ```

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

- d7df6f2: Update to new Utrecht Page Header component, with `__content` div.

### Patch Changes

- c5985e2: Add further documentation for test environment errors
- Updated dependencies [a6025a3]
- Updated dependencies [c5985e2]
- Updated dependencies [04d1cf1]
- Updated dependencies [6a2367c]
  - @rijkshuisstijl-community/image-react@2.0.0
  - @rijkshuisstijl-community/accordion-react@3.0.1
  - @rijkshuisstijl-community/alert-react@3.0.1
  - @rijkshuisstijl-community/icon-react@3.0.1
  - @rijkshuisstijl-community/article-react@2.0.0
  - @rijkshuisstijl-community/paragraph-react@2.0.0

## 13.1.0

### Minor Changes

- 8e7f161: Add Root, Body, Page Body and Page Layout components.

### Patch Changes

- Updated dependencies [3abfdb7]
  - @rijkshuisstijl-community/accordion-react@3.0.0
  - @rijkshuisstijl-community/alert-react@3.0.0
  - @rijkshuisstijl-community/icon-react@3.0.0

## 13.0.0

### Major Changes

- 762aded: Add `rhc-unordered-list--nested` class to `utrecht-unordered-list--nested` to fix CSS Contamination for Unordered List.

### Patch Changes

- Updated dependencies [d9dd8bf]
  - @rijkshuisstijl-community/accordion-react@2.0.0

## 12.0.0

### Major Changes

- 388ace8: The cross-contamination issue with this component was resolved.
- 08e66af: added license to scss and tsx files
- 9f94a0c: The cross-contamination issue in CSS files has been resolved for checkbox component.
- d500197: The cross-contamination issue with this component was resolved by changing the class name to RHC.

### Minor Changes

- 6c2df50: The cross-contamination issue in CSS files has been resolved for this component.
- 7e833f3: Call onValueChanged callback in FileInput during deletion of files for consistency
- 31c893c: The cross-contamination issue in CSS files has been resolved for this component.

### Patch Changes

- 9b14f14: Updated language navigation html structure & aria roles for improved accessability
- 01cd333: The cross-contamination issue in CSS files has been resolved for this component.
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
  - @rijkshuisstijl-community/alert-react@2.0.0
  - @rijkshuisstijl-community/icon-react@2.0.0

## 11.0.0

### Major Changes

- 337d2e8: Added licenses to the breadcrumb navigation source code.

### Minor Changes

- f0a77eb: Added the following components:
  - link button (button styled as a link) (utrecht)
  - listbox (utrecht)
  - language navigation

  Tokens have been added for each of these components.
  The listbox and link button are reexported from utrecht with tokens styling from RHC.
  The Language Navigation is a new component built in the community

## 10.0.0

### Major Changes

- bd3dd48: Added EUPL license to Accordion and Alert source code
- 378973a: Added licenses to Blockquote source code
- 251c67c: Added licensing information to Action group source files

### Minor Changes

- 4a60cd0: Added `iconEnd` property to `NavigationListItem` component. The icon end used to be `chevron-end` and not customizable. Now it is optionally customizable. The default value is `chevron-end`. With this, it is not a breaking change and does not affect existing usage of the component.

## 9.0.0

### Major Changes

- abbe2ef: Added EUPL-1.2 license to Alert component

### Patch Changes

- 12110ca: Upgrade React (fixes CVE-2025-55182, see https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components)
- d474092: Updates `@testing-library/jest-dom` from 5.17.0 to 6.9.1.
  Removes `@types/testing-library__jest-dom` because v6 now ships its own TypeScript types internally. No code changes required; tests and type checks continue to work the same.
- 3d2da94: Upgrade React to 19.2.3 (to fix https://react.dev/blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components)

## 8.0.0

### Major Changes

- 2f3f91c: figure; removed old way of border radius, now use RoundedCorner element

### Minor Changes

- 5b7a72c: Added a rounded corner utility component in CSS and React
- cd80794: Update dependencies to include Utrecht component types so these do not need to be installed seperatly.

### Patch Changes

- cd80794: Updated readme's to install dependencies for build instead of dev.
- 5c7a89c: Updated rounded corner overwrite tokens props to automatically infer associated tokens instead of hardcoding them

## 7.1.0

### Minor Changes

- 91a9ca7: FormFieldCheckboxOption & FormFieldRadio now have an `inputInvalid` prop
- c35bd3f: Added missing required prop type on FormFieldSelect
  Removed unused prop on accordion web component.

### Patch Changes

- 10ec55a: Release package with npm provenance.
- 762e2ae: The ref property for the FileInput component has been changed from required to optional.

## 7.0.0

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

- 95ec931: Improved developer experience for this monorepo

## 6.0.1

### Patch Changes

- c832e55: In development environments the package.json was referencing non existing files.

## 6.0.0

### Major Changes

- 8e189de: Updated Action Group to new version from Utrecht
  - added column-stretch option for direction prop

### Minor Changes

- 884d990: Added Utrecht Drawer and fixed an A11y test bug: "Scrollable region must have keyboard access"

## 5.0.0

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

### Patch Changes

- d2c235c: Uitloggen icoon toegevoegd

## 4.1.0

### Minor Changes

- 35dcda9: Add PageNumberNavigation component in rhc storybook

## 4.0.0

### Major Changes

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

### Minor Changes

- 93b9259: Add new Card component for flexible card display

  **WHAT**: Added a new `Card` component alongside the existing `CardAsLink` component
  **WHY**: The existing `CardAsLink` was too restrictive for cases where cards don't need to be clickable links
  **HOW**: Import and use the new `Card` component for non-interactive card displays

### Patch Changes

- bf73b50: Fix hot reloading voor local development.
- fe88675: Update heading dependency and removed unused tokens
- 3d9999c: Update patch & minor dependencies
- 834dbde: Reverted breaking changes to angular storybook and add controls to stories

## 3.0.0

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

### Patch Changes

- fa98d0f: updated nav bar component to filter through any extra props provided and updated example website

## 2.1.0

### Minor Changes

- a1502a5: Update Utrecht dependencies

### Patch Changes

- 9e83410: Added "how to switch theme" instructions in the README.

## 2.0.0

### Major Changes

- 67ea521: - Expliciet defaultIconSet en flagIconSet exporteren in index.
  - Expliciet README, CHANGELOG en de ESM, CJS en TypeScript types definieren in `exports` van de package.json voor compatibiliteit met bundlers en tooling.

### Minor Changes

- f8f4bab: - Add DataDadgeButton
- 307a802: Added `DataSummary` component
- 790ead0: Rename "Card" component to "Card as Link" component, to match definition of NL Design System "Card as Link" and in preparation of incoming "Card (not as Link)" component.

### Patch Changes

- 3cc887a: Refactor Alert

## 1.2.0

### Minor Changes

- 0697b02: Allow empty alt attribute on Image component if presentation boolean is true
- 893b3e3: - Add optional `target` property to accompany `href` property in Card component.
  - Set `href` value of "Scroll back to top" in Footer component to `#main`.
  - When scrolling back to top in Footer component, set focus to link's `href` value, instead of keeping focus in the Footer.
  - Add optional `target` property to accompany `href` property in NavBar component.
- 8395a93: Update dependencies.

### Patch Changes

- 99dd213: Package Updates

## 1.1.0

### Minor Changes

- 292ceb3: Adjusted DOM order of `card` component to improve screen reader accessibility per WCAG guidelines, placing headings before images. Visual layout preserved using flex order.

### Patch Changes

- bb22959: Refined link list component, added docs and unit tests
- d33a0cf: Exported the Fieldset component from RHC, added Storybook stories, and documented best practices.
- d9043b4: Refined link-list-card component, added docs and unit tests
- bb41c62: Refined image component: image will not render if alt attribute is not added. Added docs to the component
- cc11bef: Exported the Figure component from RHC, added border-radius functionality, and documented best practices.
- 259bc52: Fixed ref issues in the file input component since updating to React 19. Re-added useRef.
- b505c9b: Update README to fix broken relative links to files in the repository.
- 9eeb7b7: Dependency updates (week 12)
- 9a2b88f: Updated Checkbox Group docs and added an example to the Collage template.

## 1.0.4

### Patch Changes

- 90f6b1d: Dependency updates (week 11)
- e4b0c15: Fixed image no longer being optional in default card variant and fixed wrong heading and metadata colors
- 76554a8: Added FormField Unit Tests
- 145d80d: The Link React component has been imported from the Candidate repository, upgrading its status from 'community' to 'candidate'.

## 1.0.3

### Patch Changes

- 63ef863: Refactored DataList to Form Summary.
  De reden is dat NL Design System de component Form Summary noemt ipv DataList en hierbij verwijst naar Utrecht's data-list. RHC blijft dit component gewoon importeren vanuit Utrecht maar vanaf nu export onder de naam Form Summary.
- 41ddbbb: Removed unused packages
- 4c2ca4b: Improved checkbox docs by importing the related docs from Utrecht and translating them to Dutch

## 1.0.2

### Patch Changes

- 1dc03fb: Wekelijkse package updates voor Rijkshuisstijl-componenten en design tokens (week 10)
- b9a4945: Moved implementation documentation from repository README to package README.

## 1.0.1

### Patch Changes

- 723c927: Update the packages and libraries.
- 66667f8: Link in card-footer should be wrapped in div instead of being preceded by empty div

## 1.0.0

### Patch Changes

- ed83ac9: First full release
- 0715283: Bug fix where the card footer render even if no `linkLable` or `button` props provided and fix `metaData` props in
  storybook to match the card component props `metadata`
