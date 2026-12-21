# @rijkshuisstijl-community/components-twig

## 4.2.2

### Patch Changes

- 1b9d42f: security fix
- Updated dependencies [5e7ce59]
  - @rijkshuisstijl-community/components-css@20.0.0

## 4.2.1

### Patch Changes

- 9cc6818: security updates
- Updated dependencies [9cc6818]
  - @rijkshuisstijl-community/components-css@19.0.1

## 4.2.0

### Minor Changes

- 9d2203e: Added the radio-component for twig

### Patch Changes

- 8780e24: Added new styles to the component to match the react component and changed markup to match accordingly
- cf30b5d: Fix export type
- Updated dependencies [ad84e31]
- Updated dependencies [cb17d0a]
- Updated dependencies [cf30b5d]
  - @rijkshuisstijl-community/components-css@19.0.0

## 4.1.1

### Patch Changes

- @rijkshuisstijl-community/components-css@18.0.2

## 4.1.0

### Minor Changes

- 3845c86: Onderliggende CSS van community-components is nu direct meegebundeld in de `dist` om te voorkomen dat gebruikers half gestylede componenten te zien krijgen.
  Voorheen exporteerden de CSS-packages alleen de Rhc-specifieke klassen. Omdat deze bouwen op community-components, functioneerden ze niet zonder de onderliggende stijlen. De meeste stijlen zijn nu vanuit de `index` naar `@mixin`-structuren verplaatst (met wat tussentijdse boyscouting). Hierdoor worden afhankelijkheden automatisch meegeleverd; zo shipt de Accordion CSS nu bijvoorbeeld ook direct de vereiste Button CSS mee.

### Patch Changes

- Updated dependencies [ba8b11e]
  - @rijkshuisstijl-community/components-css@18.0.1

## 4.0.0

### Major Changes

- 462b16e: De invisible variant is verwijderd uit de Separator component.
- 1d4ab21: Reset margin-inline-start and margin-inline-end. Border-color is aangepast.

### Patch Changes

- 91d25ee: "disabled=false" uit de code gehaald.
- Updated dependencies [30f8098]
- Updated dependencies [9b2f197]
  - @rijkshuisstijl-community/components-css@18.0.0

## 3.2.2

### Patch Changes

- b3db8e1: Icoon chevron-left toegevoegd
  - @rijkshuisstijl-community/components-css@17.1.2

## 3.2.1

### Patch Changes

- Updated dependencies [e41c59f]
  - @rijkshuisstijl-community/components-css@17.1.1

## 3.2.0

### Minor Changes

- c053fef: Added skiplink

### Patch Changes

- c414601: Ensure package is published with provenance
- Updated dependencies [c414601]
- Updated dependencies [e9dc77c]
  - @rijkshuisstijl-community/components-css@17.1.0

## 3.1.7

### Patch Changes

- Updated dependencies [3f6f843]
- Updated dependencies [9e5760d]
- Updated dependencies [c189cdf]
  - @rijkshuisstijl-community/components-css@17.0.0

## 3.1.6

### Patch Changes

- @rijkshuisstijl-community/components-css@16.0.1

## 3.1.5

### Patch Changes

- Updated dependencies [6915216]
- Updated dependencies [364a45e]
- Updated dependencies [71e84f2]
  - @rijkshuisstijl-community/components-css@16.0.0

## 3.1.4

### Patch Changes

- Updated dependencies [1b78575]
- Updated dependencies [1b78575]
- Updated dependencies [4330c62]
  - @rijkshuisstijl-community/components-css@15.0.1

## 3.1.3

### Patch Changes

- Updated dependencies [16d022f]
- Updated dependencies [ecbf5a7]
- Updated dependencies [fb86c54]
  - @rijkshuisstijl-community/components-css@15.0.0

## 3.1.2

### Patch Changes

- Updated dependencies [1ec5646]
  - @rijkshuisstijl-community/components-css@14.1.0

## 3.1.1

### Patch Changes

- Updated dependencies [762aded]
  - @rijkshuisstijl-community/components-css@14.0.0

## 3.1.0

### Minor Changes

- 60bb3e0: Add twig template for blockquote
- ffbf7f3: Added Twig Separator component
- d14e3b6: Added link component in Twig

### Patch Changes

- 01cd333: The cross-contamination issue in CSS files has been resolved for this component.
- fdf0f57: Update build tooling dependencies (Babel, Rollup, Vite, TypeScript, and other devDependencies).
- e967e01: Security patch: update loctus to avoid critical vulnerability
- Updated dependencies [388ace8]
- Updated dependencies [424ddaf]
- Updated dependencies [01cd333]
- Updated dependencies [d4b221f]
- Updated dependencies [af05e3e]
- Updated dependencies [fdf0f57]
- Updated dependencies [b08e677]
- Updated dependencies [8481c2f]
- Updated dependencies [08e66af]
- Updated dependencies [87d5172]
- Updated dependencies [9ea6e7a]
- Updated dependencies [31157dc]
- Updated dependencies [6c2df50]
- Updated dependencies [ed4ef1c]
- Updated dependencies [d9181db]
- Updated dependencies [ec7af44]
- Updated dependencies [9f94a0c]
- Updated dependencies [31c893c]
- Updated dependencies [3d8a0c5]
- Updated dependencies [dfafe3f]
- Updated dependencies [e4b5d06]
- Updated dependencies [d500197]
- Updated dependencies [ae6a76f]
  - @rijkshuisstijl-community/components-css@13.0.0

## 3.0.1

### Patch Changes

- Updated dependencies [0cac53b]
- Updated dependencies [f0a77eb]
  - @rijkshuisstijl-community/components-css@12.0.0

## 3.0.0

### Major Changes

- bd3dd48: Added EUPL license to Accordion and Alert source code

### Patch Changes

- Updated dependencies [378973a]
- Updated dependencies [251c67c]
- Updated dependencies [13de6a7]
  - @rijkshuisstijl-community/components-css@11.0.0

## 2.0.5

### Patch Changes

- Updated dependencies [abbe2ef]
  - @rijkshuisstijl-community/components-css@10.0.0

## 2.0.4

### Patch Changes

- cd80794: Updated readme's to install dependencies for build instead of dev.
- Updated dependencies [cd80794]
- Updated dependencies [2062466]
- Updated dependencies [093f3af]
- Updated dependencies [2f3f91c]
- Updated dependencies [5b7a72c]
- Updated dependencies [5961ac6]
- Updated dependencies [462686a]
  - @rijkshuisstijl-community/components-css@9.0.0

## 2.0.3

### Patch Changes

- 10ec55a: Release package with npm provenance.
- Updated dependencies [ae57d51]
- Updated dependencies [10ec55a]
  - @rijkshuisstijl-community/components-css@8.0.1

## 2.0.2

### Patch Changes

- Updated dependencies [b012c3e]
- Updated dependencies [e8dc080]
- Updated dependencies [aadf35e]
  - @rijkshuisstijl-community/components-css@8.0.0

## 2.0.1

### Patch Changes

- Updated dependencies [8e189de]
- Updated dependencies [884d990]
  - @rijkshuisstijl-community/components-css@7.0.0

## 2.0.0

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

### Patch Changes

- d2c235c: Uitloggen icoon toegevoegd
- Updated dependencies [8e508f9]
- Updated dependencies [29bfdd5]
- Updated dependencies [965c2a4]
  - @rijkshuisstijl-community/components-css@6.0.0

## 1.3.9

### Patch Changes

- Updated dependencies [35dcda9]
  - @rijkshuisstijl-community/components-css@5.1.0

## 1.3.8

### Patch Changes

- 3d9999c: Update patch & minor dependencies
- Updated dependencies [cd3758e]
- Updated dependencies [bf73b50]
- Updated dependencies [6b3a5aa]
- Updated dependencies [39e082e]
- Updated dependencies [93b9259]
- Updated dependencies [3d9999c]
- Updated dependencies [022af85]
- Updated dependencies [0057047]
- Updated dependencies [f89c576]
- Updated dependencies [acca7a7]
- Updated dependencies [f24efc1]
  - @rijkshuisstijl-community/components-css@5.0.0

## 1.3.7

### Patch Changes

- Updated dependencies [08d4354]
- Updated dependencies [923d857]
  - @rijkshuisstijl-community/components-css@4.0.0

## 1.3.6

### Patch Changes

- 9e83410: Fixed Twig peer dependency on React to run Chromatic snapshots locally.
- Updated dependencies [9e83410]
- Updated dependencies [a1502a5]
  - @rijkshuisstijl-community/components-css@3.1.0

## 1.3.5

### Patch Changes

- d20a098: Voeg `react` als peer dependency toe aan `components-twig` om Storybook builds succesvol te laten verlopen in Chromatic.
- Updated dependencies [f4a37da]
- Updated dependencies [f8f4bab]
- Updated dependencies [9916255]
- Updated dependencies [790ead0]
  - @rijkshuisstijl-community/components-css@3.0.0

## 1.3.4

### Patch Changes

- Updated dependencies [280d76c]
- Updated dependencies [c7034fd]
  - @rijkshuisstijl-community/components-css@2.0.0

## 1.3.3

### Patch Changes

- 99dd213: Package Updates
- Updated dependencies [99dd213]
- Updated dependencies [093b285]
- Updated dependencies [893b3e3]
- Updated dependencies [8395a93]
  - @rijkshuisstijl-community/components-css@1.2.0

## 1.3.2

### Patch Changes

- b505c9b: Update README to fix broken relative links to files in the repository.
- b505c9b: Update README on installing and importing styling when applying theme.
- 9eeb7b7: Dependency updates (week 12)
- Updated dependencies [292ceb3]
- Updated dependencies [b505c9b]
- Updated dependencies [9eeb7b7]
- Updated dependencies [5cf3cd0]
  - @rijkshuisstijl-community/components-css@1.1.0

## 1.3.1

### Patch Changes

- Updated dependencies [90f6b1d]
- Updated dependencies [145d80d]
  - @rijkshuisstijl-community/components-css@1.0.3

## 1.3.0

### Minor Changes

- 9c4303a: Create image component in Twig

## 1.2.0

### Minor Changes

- f08e050: Added "Alert" component in Twig.

## 1.1.2

### Patch Changes

- 1dc03fb: Wekelijkse package updates voor Rijkshuisstijl-componenten en design tokens (week 10)
- b9a4945: Added implementation documentation to package README.
- f398137: - Add Paragraph Twig template
- Updated dependencies [1dc03fb]
- Updated dependencies [b9a4945]
  - @rijkshuisstijl-community/components-css@1.0.2

## 1.1.1

### Patch Changes

- bf359ed: Added nl-heading and nl-heading--level-\* classes to heading
- bf359ed: Split attribute logic for svg attributes on icon between component and parent
  Use drupal attribute to set classes and attributes in icon

## 1.1.0

### Minor Changes

- 253c3a9: Add support for Twig namespaces.

### Patch Changes

- Updated dependencies [723c927]
  - @rijkshuisstijl-community/components-css@1.0.1

## 1.0.0

### Major Changes

- c91761d: Provide components-twig package which builds twig files and typescript

## 0.0.2

### Patch Changes

- ed83ac9: First full release
- Updated dependencies [ed83ac9]
  - @rijkshuisstijl-community/components-css@1.0.0
