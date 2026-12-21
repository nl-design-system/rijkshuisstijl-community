# @rijkshuisstijl-community/design-tokens

## 18.1.2

### Patch Changes

- 4109f42: De Utrecht tokens teruggezet voor de Utrecht Footer

## 18.1.1

### Patch Changes

- 9cc6818: security updates
- 850272e: Added rhc.backdrop tokens

## 18.1.0

### Minor Changes

- 72dd294: Use `basis.size.*` tokens for component tokens instead of `rhc.size.lint-*`'
- 23479aa: Number-badge: de achtergrondkleur volgt nu het kleurthema (`primary` in plaats van de vaste `core`/lintblauw), zodat de badge per departement meekleurt. Overgenomen van de integratiebranch.
- 528fef5: Added page footer identity tokens
- cf30b5d: Added new Page Header component
- 683f5ae: feat: introduce Basis tokens and point all basis tokens to their Rijkshuisstijl Community counterpart tokens.

### Patch Changes

- 3414d12: Point component tokens to basis tokens instead of `rhc` tokens, wherever the basis token resolves to exactly the same value in every theme, type scale, viewport and color mode. Resolved values do not change; generated CSS now references `--basis-*` custom properties instead of `--rhc-*`.
  
  - border: `rhc.border-width.*` and `rhc.border-radius.*` → `basis.border-width.*` and `basis.border-radius.*`
  - text: `rhc.text.font-family.*`, `font-weight.*`, `font-size.*` and `line-height.*` → `basis.text.*` (fluid font sizes keep working)
  - focus: `rhc.focus.outline-offset` → `basis.focus.outline-offset`
  - color: `rhc.color.foreground.*`, `rhc.color.bg-document`, `rhc.color.border.*` and `rhc.color.transparent` → `basis.color.default.*`, `basis.color.default-inverse.*`, `basis.color.action-1.*` and `basis.color.transparent`
  - size: `rhc.size.page.md` → `basis.page.max-inline-size`, `rhc.size.pointer-target` → `basis.pointer-target.min-block-size` / `min-inline-size`
  - space: `rhc.space.*` → `basis.space.{block,inline,row,column}.*`, chosen by the CSS property that uses it (fluid space keeps working)
- 3194a99: replace hardcoded primary-color/groen colors with rhc.color.groen.600|700
- edab0ef: Use basis design tokens for component color tokens
- 951de8b: fix 164 contrast issues in basis tokens
- 76b8ad7: fix: rename backdrop as utrecht is not part of the metadata tag
- 1093a8f: Replace references to `rhc.size.icon.*` with `basis.size.icon.*` which has the value `rhc.size.icon.*`
- 5621b7c: - rebuild basis tokens based on actual color usage
  - make sure no circular references exist
  - add clear todos to spot where we need to have conversations around which tokens to add or change
  - deprecate common non-basis tokens where possible
- 6bfb620: rebuild all common/primary-color layers to use basis tokens

## 18.0.1

### Patch Changes

- 8629bc4: fix typo in documentation

## 18.0.0

### Major Changes

- cb9bc2c: Added new tokens for section, grid and footer and changed page.size.md to account for padding-inline

  Section tokens:
  - rhc.page-section.padding-inline
    - ook voor viewport sm, md, lg onder -vi-small-, -vi-medium- en -vi-large-
  - rhc.page-section.max-inline-size - set to 90rem, to account for padding-inline.

  Grid tokens:
  - rhc.grid.column-gap
    - ook voor viewport sm, md, lg onder -vi-small-, -vi-medium- en -vi-large-

  Footer tokens:
  - alle utrecht.page-footer.\* weggehaald in ruil voor:
  - rhc.page-footer.compact.tagline.font-size
  - rhc.page-footer.compact.tagline.color
  - rhc.page-footer.compact.tagline.background-color
  - rhc.page-footer.primary.padding-block
  - rhc.page-footer.primary.row-gap
  - rhc.page-footer.secondary.padding-block
  - rhc.page-footer.secondary.row-gap
  - rhc.page-footer.navigation-bar.column-gap
  - rhc.page-footer.navigation-bar.row-gap
  - rhc.page-footer.navigation-bar.link.text-decoration-line
  - rhc.page-footer.navigation-bar.link.min-block-size
  - rhc.page-footer.tagline.font-style
  - rhc.page-footer.tagline.font-size
  - rhc.page-footer.tagline.line-height

### Minor Changes

- 3845c86: Onderliggende CSS van community-components is nu direct meegebundeld in de `dist` om te voorkomen dat gebruikers half gestylede componenten te zien krijgen.
  Voorheen exporteerden de CSS-packages alleen de Rhc-specifieke klassen. Omdat deze bouwen op community-components, functioneerden ze niet zonder de onderliggende stijlen. De meeste stijlen zijn nu vanuit de `index` naar `@mixin`-structuren verplaatst (met wat tussentijdse boyscouting). Hierdoor worden afhankelijkheden automatisch meegeleverd; zo shipt de Accordion CSS nu bijvoorbeeld ook direct de vereiste Button CSS mee.
- 683939c: Letterspacing toegevoegd voor het logo.
  - Nieuwe `letter-spacing.tight` (-0.4%) en `letter-spacing.normal` (0%) tokens gemaakt in de globale type-scale.
  - De logo `title` gebruikt nu `normal` (0%) en de logo `subtitle` gebruikt `tight` (-0.4%).

  ***

### Patch Changes

- ba8b11e: Republish, the previous release did not include a dist folder

## 17.0.0

### Major Changes

- 30c4a0e: - `rhc.size.pointer-target` aangepast van `3rem` naar `48px` zodat je altijd aan de 44px voldoet, ongeacht de font-size.
  - `rhc.size.icon.md` gelijkgesteld aan de font-size waarde van md.
  - `icon.inset-block-start` zo ingericht dat de positionering van het icoon nu op viewport en type-scale goed werkt.
  - token `rhc.icon.md.inset-block-start.min` hernoemd naar `rhc.icon.inset-block-start.min.md`.
  - token `rhc.icon.md.inset-block-start.max` hernoemd naar `rhc.icon.inset-block-start.max.md`.
  - tokensets `overrides/type-scale/*` verwijderd omdat deze na de hernieuwde implementatie van clamp overbodig zijn geworden.

### Minor Changes

- 4a9b4bd: Border-radius fijner afgestemd op het ontwerp: `rhc.border-radius.sm` van 2.5px naar 2px en `rhc.border-radius.md` van 5px naar 4px. Select en Table gebruiken nu `md` in plaats van `sm`.
- 3d4e7e0: Logo-titel en -subtitle font-size fluid gemaakt (min/max-tokens + interpolatie in `fluid.css` bij de lint-size), zodat de logotekst meeschaalt met het logo-beeld; niet-fluid blijft 0.9rem.
- 1605e66: - Min- en max-font-size tokens toegevoegd voor het logo: `rhc.logo.min.font-size` en `rhc.logo.max.font-size`.
  - Min- en max-size common tokens toegevoegd voor de hoogte van de image: `rhc.size.min.2-lint` en `rhc.size.max.2-lint`.
  - Tokenset `viewport/min` toegevoegd: hiermee wordt `rhc.logo.font-size` bij een min-viewport overschreven naar `rhc.logo.min.font-size` (standaard verwijst deze token naar `rhc.logo.max.font-size`).
  - Font-size en font-weight van de titel in het logo gecorrigeerd.

### Patch Changes

- 4b9bf3a: variant mogelijk zonder organisatie + variant mogelijk met hyperlink
- 738948d: nl-link hover text-decoration-thickness aanpassen naar 0.1875em
- 89b2604: Fix security vulnerabilities identified by pnpm audit by upgrading vitest and @vitest/coverage-v8 from 4.1.8 to 4.1.10.

## 16.1.0

### Minor Changes

- 9cfac08: - Page Number Navigation tokens van Amsterdam bijgewerkt: juiste types toegekend en missende tokens toegevoegd.

## 16.0.1

### Patch Changes

- e41c59f: update dependencies

## 16.0.0

### Major Changes

- 60699ab: Implemented multi-dimensional themes (theme groups)
- daa5c99: Remove `clamp()` font sizes from `rhc-theme`, make fluid font sizes opt-in.

### Minor Changes

- 5c1c404: - `common.border-radius.sm` aangepast van `2.5px` naar `2px`, `common.border-radius.md` van `5px` naar `4px`
  - Styling van form-field inputs aangepast op aankomende Rijkshuisstijl richtlijnen
- d977c11: - Component tokens toegevoegd voor `nl-button`.
  - Extra brand tokens toegevoegd voor `rhc.color.groen.*` en `rhc.color.rood.*` en common tokens voor `rhc.color.positive.*` en `rhc.color.negative.*`, voor het stylen van de hint buttons. Alleen de tokens toegevoegd die daadwerkelijk gebruikt worden, overige stappen worden bewust pas toegevoegd wanneer ze nodig zijn.
  - Common tokens hernoemd voor consistentie met de naamgeving van `rhc.color.core.*` en `rhc.color.primary.*` tokens. De oude tokens zijn deprecated en worden in een toekomstige release verwijderd:
    - `rhc.color.positive.default` → `rhc.color.positive.500`
    - `rhc.color.positive.subtle` → `rhc.color.positive.50`
    - `rhc.color.info.default` → `rhc.color.info.500`
    - `rhc.color.info.subtle` → `rhc.color.info.50`
    - `rhc.color.negative.default` → `rhc.color.negative.500`
    - `rhc.color.negative.subtle` → `rhc.color.negative.50`
    - `rhc.color.warning.default` → `rhc.color.warning.500`
    - `rhc.color.warning.subtle` → `rhc.color.warning.50`
  - Oranje thema bijgewerkt: de Button is nu lintblauw gestyld in plaats van oranje, zodat de Button consistent is met de Rijkshuisstijl richtlijnen.
- 2949170: Add class names to enable fluid design and dark mode:
  - `rhc-theme--fluid`: fluid design tokens for all the things
  - `rhc-theme--fluid-text`: fluid typography tokens
  - `rhc-theme--fluid-space`: fluid space tokens for all the things
  - `rhc-theme--dark-mode`: enable switching to dark mode

  The modifier class names are available for the other theme class names too.

- 102d333: Swap px for rem where sizing should scale with the rest of the tokens.
- 8ba49b2: - Styling van accordion aangepast op aankomende Rijkshuisstijl richtlijnen
  - Styling van Rijkslogo aangepast op aankomende Rijkshuisstijl richtlijnen

### Patch Changes

- c414601: Ensure package is published with provenance
- 02786d9: security patch
- bf5eddc: Just code quality refactorings

## 15.0.0

### Major Changes

- b9b383c: Dot badge, horizontal cards and radio button size are no longer fluid, until we introduce a fluid size scale.
- f61a0a6: Remove `utrecht.body.*` tokens. Migrate to the new Root component to configure these design choices.

### Minor Changes

- 836a616: Add `rhc.color.dark.*` tokens.
- a2cf4b3: - component tokens toegevoegd voor `nl-data-badge`
- fac58ed: Add design tokens for `utrecht.page-footer.content.*`'.

### Patch Changes

- 0c5c27a: Use appropriate `rhc.space` tokens instead of `rhc.size.*lint` tokens.
- 9161104: - Tokensets herverdeeld ter voorbereiding op multidimensionele thema's

## 14.0.0

### Major Changes

- a7f0a97: Thema `Uitvoerend - Lintblauw` verwijderd. Dit thema was identiek geworden aan `Kern - Lintblauw` en is daarom overbodig.

## 13.0.0

### Major Changes

- 94b4015: Rename the following tokens:
  - Rename `rhc.space.0` to `rhc.space.none`
  - Rename `rhc.space.25` to `rhc.space.xs`
  - Rename `rhc.space.50` to `rhc.space.sm`
  - Rename `rhc.space.100` to `rhc.space.md`
  - Rename `rhc.space.150` to `rhc.space.lg`
  - Rename `rhc.space.200` to `rhc.space.xl`
  - Rename `rhc.space.300` to `rhc.space.2xl`
  - Rename `rhc.space.400` to `rhc.space.3xl`
  - Rename `rhc.space.500` to `rhc.space.4xl`
  - Rename `rhc.space.600` to `rhc.space.5xl`

  Remove the `rhc.space.700` token. You can replace it with `rhc.space.600` in most cases.

  Add `rhc.space.2xs`.

  Migrate with the following find/replace actions:
  - Replace `var(--rhc-space-0)` with `var(--rhc-space-none)`
  - Replace `var(--rhc-space-25)` with `var(--rhc-space-xs)`
  - Replace `var(--rhc-space-50)` with `var(--rhc-space-sm)`
  - Replace `var(--rhc-space-100)` with `var(--rhc-space-md)`
  - Replace `var(--rhc-space-150)` with `var(--rhc-space-lg)`
  - Replace `var(--rhc-space-200)` with `var(--rhc-space-xl)`
  - Replace `var(--rhc-space-300)` with `var(--rhc-space-2xl)`
  - Replace `var(--rhc-space-400)` with `var(--rhc-space-3xl)`
  - Replace `var(--rhc-space-500)` with `var(--rhc-space-4xl)`
  - Replace `var(--rhc-space-600)` with `var(--rhc-space-5xl)`

- ef79cfc: - De closed source font override tokenset is verwijderd.
  - De waarde van `rhc.text.font-family.default` is gewijzigd van `'RijksSans', 'Arial', 'Verdana', sans-serif` naar `'RijksSansVF', 'Fira Sans', 'Arial', 'Verdana', sans-serif`.
  - `RijksSansVF` is te downloaden via rijkshuisstijl.nl.
  - Font-weight tokens zijn als strings ingesteld zodat ze overeenkomen met de Figma font-weight namen van RijksSansVF en Fira Sans, Tokens Studio gebruikers zouden hierdoor geen
    errors meer moeten krijgen. Voor code zijn overrides beschikbaar in de tokensets onder type-scale waarbij
    font-weights als numbers worden doorgegeven.

### Minor Changes

- 94b4015: Add `rhc.space.*`, `rhc.space.min.*` and `rhc.space.max.*` t-shirt sized tokens for a fluid space scale'.
- 05bcafc: Na afstemming met Norday (DPC samenwerking Rijkshuisstijl.nl) zijn de volgende common tokens toegevoegd, in voorbereiding op de herziene richtlijnen van Rijkshuisstijl.nl:
  - `rhc.color.core.*` toegevoegd (`.50` t/m `.500`, `.hover`, `.active`) - voorheen verwees de kernkleur lintblauw direct naar de brand-laag, dit introduceert een common token als tussenlaag.
  - `rhc.color.foreground.on-primary` toegevoegd — maakt het eenvoudiger om van primary kleur te wisselen zonder tekstkleur apart aan te passen.

- f888d72: Add `rhc.size.min.lint` and `rhc.size.max.lint` design tokens for 40px to 48px range.
- 60ff45d: Implement fluid design tokens for `rhc.size.lint` based sizes and spaces.

  Enable the fluid design tokens using any of the following class names:
  - `basis-layout-container--fluid`
  - `basis-layout-container--fluid-space`
  - `rhc-theme--fluid`
  - `rhc-theme--fluid-space`

## 12.2.0

### Minor Changes

- c2775bf: Add `rhc.color.light.*` tokens. They're currently a copy of `rhc.color.*` tokens, but in the future the `.rhc.color.*` tokens will automatically switch between light and dark mode, and these tokens will then exist as foundation for dark mode and for folks who need a fixed color palette.

### Patch Changes

- 4330c62: updated dependencies

## 12.1.0

### Minor Changes

- f744baa: Form token update nav NLDS Figma release 10.0.0, margin-inline-end tokens toegevoegd voor radio en checkbox.
- 589942f: Add design tokens for new components: body, page-body, page-header and root.
- 2eab729: Add fluid design class names: `rhc-theme--fluid`, `rhc-theme--fluid-font-size` and `rhc-theme--fluid-space`.
- 44963ad: Add experimental dark mode class name.
- 6f22760: Add `rhc.size.page.md` token to consistently configure the page width.

### Patch Changes

- 74f5725: Fix `utrecht.page-body` tokens, they were accidentally called `utrecht.body`.
- 8bb5706: - Verwijderd: rhc.line-height.icon.md
  - Toegevoegd: rhc.icon.md.inset-block-start & rhc.icon.lg.inset-block-start

  In Figma kan een fixed height van een instance (component) niet worden aangepast
  met design tokens. Daarom zijn de inset-block-start tokens toegevoegd als
  vervanging van de line-height tokens, zodat de responsive font-size in Figma (fluid in code) werkt.

- 92b5344: Consistently use brand tokens instead of hardcoded colors.
- 6384558: Fixd errors that were repressed before styledictionary package update.
- 4c7e9d3: CSS now uses `oklch()` colors instead of hex-colors.

## 12.0.0

### Major Changes

- dfafe3f: Updated language navigation styling to exclude unused disabled state and give a lighter look to the link button trigger.

### Patch Changes

- 5e0baed: updated hover background color to improve contrast
- fdf0f57: Update build tooling dependencies (Babel, Rollup, Vite, TypeScript, and other devDependencies).
- 87d5172: The cross-contamination issue in CSS files has been resolved for this component.
- fed0988: fix: security patch for @isaacs/brace-expansion

## 11.1.0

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

## 10.0.1

### Patch Changes

- f5942a6: Parent key is verwijderd uit figma.tokens.json. Deze key is nooit in gebruik geweest, dit heeft geen impact.
- e7b3d60: Add section about adding new token sets in documentation
- 5f77bfa: Added transformations on CSS-tokens to allow for calculations with references, power (^) and sanitize any `roundTo` in tokens

## 10.0.0

### Major Changes

- 093f3af: Update token format version to W3C DCTG, read more at https://docs.tokens.studio/convert-to-dtcg-format.
- 462686a: De brand en common tokens van RHC zijn naast de basis tokens gelegd. Hieruit zijn aantal naamwijzigen gekomen om de tokens beter aan te laten sluiten. Maak je direct gebruik van common tokens? Dan is dit een breaking change.

  Subdued is gewijzigd in subtle:
  - naam `rhc.color.foreground.subdued` gewijzigd naar `rhc.color.foreground.subtle`
  - naam `rhc.color.border.subdued` gewijzigd naar `rhc.color.border.subtle`

  Naamgeving feedback kleuren zijn aangepast:
  - naam `rhc.color.feedback.success.default` gewijzigd naar `rhc.color.positive.default`
  - naam `rhc.color.feedback.success.subdued` gewijzigd naar `rhc.color.positive.subtle`
  - naam `rhc.color.feedback.info.default` gewijzigd naar `rhc.color.info.default`
  - naam `rhc.color.feedback.info.subdued` gewijzigd naar `rhc.color.info.subtle`
  - naam `rhc.color.feedback.error.default` gewijzigd naar `rhc.color.negative.default`
  - naam `rhc.color.feedback.error.subdued` gewijzigd naar `rhc.color.negative.subtle`
  - naam `rhc.color.feedback.warning.default` gewijzigd naar `rhc.color.warning.default`
  - naam `rhc.color.feedback.warning.subdued` gewijzigd naar `rhc.color.warning.subtle`

  Groepering 'text' is toegevoegd aan de font tokens:
  - naam `rhc.font-weight.extra-bold` gewijzigd naar `rhc.text.font-weight.extra-bold`
  - naam `rhc.font-weight.bold` gewijzigd naar `rhc.text.font-weight.bold`
  - naam `rhc.font-weight.semi-bold` gewijzigd naar `rhc.text.font-weight.semi-bold`
  - naam `rhc.font-weight.regular` gewijzigd naar `rhc.text.font-weight.regular`
  - naam `rhc.font-weight.light` gewijzigd naar `rhc.text.font-weight.light`
  - naam `rhc.font-weight.default` gewijzigd naar `rhc.text.font-weight.default`
  - naam `rhc.font-weight.strong` gewijzigd naar `rhc.text.font-weight.strong`
  - naam `rhc.font-weight.thin` gewijzigd naar `rhc.text.font-weight.thin`
  - naam `rhc.line-height.sm` gewijzigd naar `rhc.text.line-height.sm`
  - naam `rhc.line-height.md` & `rhc.line-height.body` gewijzigd naar `rhc.text.line-height.md`
  - naam `rhc.font-family.primary` gewijzigd naar `rhc.text.font-family.default`
  - naam `rhc.font-family.secondary` gewijzigd naar `rhc.text.font-family.serif`

  Font-size schaal is gewijzigd:
  - naam `rhc.font-size.heading.level-5` & `rhc.font-size.body.default` gewijzigd naar `rhc.text.font-size.md`
  - naam `rhc.font-size.heading.level-4` & `rhc.font-size.body.intro` gewijzigd naar `rhc.text.font-size.lg`
  - naam `rhc.font-size.heading.level-3` gewijzigd naar `rhc.text.font-size.xl`
  - naam `rhc.font-size.heading.level-2` gewijzigd naar `rhc.text.font-size.2xl`
  - naam `rhc.font-size.heading.level-1` gewijzigd naar `rhc.text.font-size.3xl`

  responsive schaal is gewijzigd:
  - naam `rhc.font-size.xs.desktop` gewijzigd naar `rhc.text.font-size.max.md`
  - naam `rhc.font-size.xs.mobile` gewijzigd naar `rhc.text.font-size.min.md`
  - naam `rhc.font-size.sm.desktop` gewijzigd naar `rhc.text.font-size.max.lg`
  - naam `rhc.font-size.sm.mobile` gewijzigd naar `rhc.text.font-size.min.lg`
  - naam `rhc.font-size.md.desktop` gewijzigd naar `rhc.text.font-size.max.xl`
  - naam `rhc.font-size.md.mobile` gewijzigd naar `rhc.text.font-size.min.xl`
  - naam `rhc.font-size.lg.desktop` gewijzigd naar `rhc.text.font-size.max.2xl`
  - naam `rhc.font-size.lg.mobile` gewijzigd naar `rhc.text.font-size.min.2xl`
  - naam `rhc.font-size.xl.desktop` gewijzigd naar `rhc.text.font-size.max.3xl`
  - naam `rhc.font-size.xl.mobile` gewijzigd naar `rhc.text.font-size.min.3xl`

  Andere naam-wijzigingen:
  - naam `rhc.color.canvas` gewijzigd naar `rhc.color.bg-document`
  - naam `rhc.size.target` gewijzigd naar `rhc.size.pointer-target`

  Toegevoegde tokens:
  - `rhc.text.font-family.sans`

  Verwijderde tokens:
  - `rhc.font-size.xs.tablet`
  - `rhc.font-size.sm.tablet`
  - `rhc.font-size.md.tablet`
  - `rhc.font-size.lg.tablet`
  - `rhc.font-size.xl.tablet`

- b04f679: Thema's bijgewerkt
  - `body` en `root` zijn enabled.
  - Hover & active kleuren van buttons aangepast van lint-blauw naar de thema kleuren
  - Alle uitvoerende thema's hebben nu RijksSans als default font.
  - Thema's hernoemd volgens de naming convention `{type organisatie} - {naam primaire kleur}` bijvoorbeeld:
    - Kern - Lintblauw
    - Uitvoerend - Groen
    - Uitvoerend - Oranje
  - Verwijderd, deze thema’s waren voorbeelden en worden naar verwachting niet gebruikt:
    - Uitvoerend - violet
    - Uitvoerend - violet - oud
    - Uitvoerend - mintgroen
  - Nieuwe toevoeging:
    - Uitvoerend - Robijn Rood

  Overwrites tokensets bijgewerkt en opgeschoond
  - `type-scale` toegevoegd.
  - Accent kleuren verwijderd.
  - Oude rijkshuisstijl verwijderd.
  - Afwijkende button verwijderd.
  - Volgorde van de tokensets aangepast.

  Nieuwe token toegevoegd
  - Token `rhc.color.primary.active` is toegevoegd aan de common tokens.

- cd14679: De brand en common tokens van RHC zijn naast de basis tokens gelegd. Hieruit zijn aantal naamwijzigen gekomen om de tokens beter aan te laten sluiten. Maak je direct gebruik van common tokens? Dan is dit een breaking change.
  - `rhc.color.none` gewijzigd naar `rhc.color.transparant`
  - `rhc.color.focus.outline` gewijzigd naar `rhc.focus.outline-color`
  - `rhc.focus.inverse.outline-color` is toegevoegd
  - `rhc.size.icon.functional` gewijzigd naar `rhc.size.icon.md`
  - `rhc.border-radius.circle` gewijzigd naar `rhc.border-radius.round`
  - `rhc.border-width.default` gewijzigd naar `rhc.border-width.sm`
  - `rhc.border-width.m` gewijzigd naar `rhc.border-width.md`

- afe2d9c: **Token-structuur opgeschoond en hernoemd**
  - `utrecht/*` tokens hernoemd naar `component/*` of verplaatst naar `common/vendor`.
  - `component/rhc-icon-only` tokens verplaatst naar `components/button`.
  - Alle `*/font` mappen hernoemd naar `*/text`.
  - `overwrites/*` hernoemd naar `overrides/*`.
  - Verwijderd:
    - `utrecht/root`,
    - `utrecht/body`,
    - `components/form-field-label/todo`,
    - `overwrites/footer/*`,
    - `overwrites/nav-bar/*`.
  - Hernoemd:
    - `components/pagination/ams` → `components/page-number-navigation`,
    - `components/footer` → `components/page-footer`.

  **Accent-tokens verwijderd**
  Accent-tokens verwijderd omdat ze niet in gebruik zijn en de waardes organisatie specifiek:
  - `rhc.color.accent-1`,
  - `rhc.color.accent-2`.

  **Thema's aangepast**
  - Thema `KOOP` hernoemd naar `Uitvoerend – Lintblauw` voor meer generieke naamgeving.
  - Thema `Uitvoerend - Oranje` non-primary button uitvoering aangepast voor toegankelijkheid.

- 5b7a72c: Updated rounded corner common tokens to the following values:
  --rhc-rounded-corner-overflow
  --rhc-rounded-corner-sm-border-radius
  --rhc-rounded-corner-md-border-radius
  --rhc-rounded-corner-lg-border-radius
- afe2d9c: Koop thema hernoemd naar Uitvoerend lintblauw. Let op dat je de volgende import wijzeging moet doorvoeren als je de koop thema gebruikte:
  van: `@import "@rijkshuisstijl-community/design-tokens/dist/koop/index.css";`
  naar: `@import "@rijkshuisstijl-community/design-tokens/dist/uitvoerend-lintblauw/index.css";`

### Minor Changes

- 80fea49: - De volgende token is toegevoegd: `utrecht.icon.baseline.inset-block-start`
  - Design token utrecht.link-list.font-weight hernoemd naar utrecht.link-list.link.font-weight
- 3d1fbeb: standaard theme is nu hetzelfde als kern - lintblauw

### Patch Changes

- cd80794: Updated readme's to install dependencies for build instead of dev.
- 9a27826: radio button removed deprecated tokens
- 2062466: textarea tokens; deprecated verwijderd
- e536c65: A token classified as deprecated was not deprecated (field field) - still in use by form-field-radio-option
- 2f3f91c: figure; token en css cleanup
- 5961ac6: checkbox; check on deprecated tokens
- 17fe29e: select; removed deprecated tokens
- bbba719: added tokens for utrecht/root&body to support root font

## 9.0.0

### Major Changes

- 91a9ca7: Invalid FormFields now have a red border to the left of the FormField
- e486b7a: Koop specifieke link overwrite verwijderd zodat het gelijk loopt met het generieke thema.

### Patch Changes

- 10ec55a: Release package with npm provenance.
- 9c88f77: Cleaned up token naming convention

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

### Minor Changes

- e8dc080: Added a token to control the navbar fontsize and set the default to 20px

### Patch Changes

- 1512988: Removed deprecated tokens for Form Field Description
- 063f846: Backdrop verwijderd als common token (incl. brandtoken ‘transparant 30’). Een backdrop is een component en daarom geen geldig common token.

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

### Patch Changes

- 9b9a2a0: Remove deprecated tokens for Number Badge.

## 5.1.0

### Minor Changes

- 35dcda9: Add PageNumberNavigation component in rhc storybook

## 5.0.0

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

- f24efc1: Clear deprecated tokens for Breadcrumb

### Minor Changes

- 93b9259: Add new Card component for flexible card display

  **WHAT**: Added a new `Card` component alongside the existing `CardAsLink` component
  **WHY**: The existing `CardAsLink` was too restrictive for cases where cards don't need to be clickable links
  **HOW**: Import and use the new `Card` component for non-interactive card displays

### Patch Changes

- 2828f3e: chore: Remove unused deprecated paragraph token
- cd3758e: Cleaned up deprecated tokens for ordered list to be more in line with the base component used in Utrecht.
  Tokens that wont be applied to ordered list anymore:
  --utrecht-ordered-list-color
  --utrecht-ordered-list-font-weight
  --utrecht-ordered-list-margin-inline-start
- bf73b50: Fix hot reloading voor local development.
- 6b3a5aa: Remove fixed width from Card As Link component to delegate sizing to layout
- fe88675: Update heading dependency and removed unused tokens
- acca7a7: Removed unused deprecated tokens
- 04a4ec5: updated design tokens to be set on the common layer instead of component layer

## 4.1.0

### Minor Changes

- 08d4354: add expandable checkbox group

## 4.0.1

### Patch Changes

- 808f3c7: - Accordion token update
  - Accordion stijling gelijk getrokken met Figma design, blauwe border om de section.
- b54d387: - Alert component token update, nav nieuwe Figma
  - Blockquote component token update, nav nieuwe Figma
  - NumberBadge component tokens update, nav nieuwe Figma
  - Figure component token update, nav nieuwe Figma
- 36ab047: Fix: update forgotten tokenset applications
- a77a809: Removed unused tokens.
- 2ea003d: Tokenupdate nav nieuwe Figma van diverse formelementen: Checkbox, Form Field, Form field Description, Form Field Error Message, Form Field Label, Radio Butoon, Select, Text Area, Text Input

## 4.0.0

### Major Changes

- 84a8fc6: - Brand & common token update, type spacing, sizing, borderWidth, borderRadius omgezet naar dimension om toe te werken naar token formats W3C DTCG
  - Legacy token foreground.onEmphesis verwijderd
  - Ongebruikte component tokensets verwijderd, a la: Avatar, Backdrop, Drawer, Modal Dialog, Page Number Naviation, Tasklist, Toolbar Button

### Minor Changes

- f8f4bab: - Add design tokens for `data-badge-button`
- 860e977: - Thema van KOOP aangevuld met afwijkende link-stijling
- 790ead0: Rename "Card" component to "Card as Link" component, to match definition of NL Design System "Card as Link" and in preparation of incoming "Card (not as Link)" component.
- 4c1b34a: - Thema toegevoegd voor KOOP

### Patch Changes

- 73c28a1: - token update link
  - styling update link naar aanleiding van [de stijldiscussie](https://github.com/nl-design-system/rijkshuisstijl-community/discussions/1613)
  - token update link-list
  - token update + style wijziging skip-link
  - token update breadcrumb
- 6cbbac6: - Token update paragraph
  - Token update heading
  - Token update pre-heading
  - Token update heading-group
  - Token update ordered list
  - Token update unordered list
- 83f2985: Vervang niet bestaand Design Token type "borderStyle" met "other".
- 860e977: Link tokens bijgewerkt:
  - `nl.link.text-decoration-color` verwijderd zodat de underline meekleurt met de state kleur
  - `nl.link.hover.text-decoration` hernoemd naar `nl.link.hover.text-decoration-line` zodat de underline bij hover verdwijnt

- b29ea7b: - H6 design tokens toegevoegd
- 2f21f2c: - token update button
  - token update action-group
  - basis tokens toegevoegd, dit is alleen voor stijling binnen Figma
- 02ca6dc: - line-height van H4 en H5 aangepast van 125% naar 150% voor betere leesbaarheid
  - Tokenschrijfwijze voor nl-headings gewijzigd van . naar - (bijv. nl.heading-level-x → nl.heading.level-x)

## 3.0.0

### Major Changes

- 04beca8: Breaking changes: toevoeging en aanpassing van font-weight tokens op de common laag.
  - De paragraph font tokens op de common-laag zijn hernoemd naar `body`, zodat ze breder toepasbaar zijn.
  - De token `rhc.paragraph.small` is verwijderd.
  - Verwijzingen naar `rhc.paragraph.small` zijn vervangen door `rhc.body.default`, wat betekent dat de `font-size` van componenten als `counterbadge`, `navigation-list` en `message-list` is gewijzigd van 18px naar 20px.
  - `rhc.font-family.primary` value is aangepast, het font RijksoverheidSansWeb is eruit gehaald omdat dit een closed-source font is en wij Fira Sans gebruiken ter illustratie.
  - `rhc.alert.color` value aangepast van `rhc.foreground.default` naar `rhc.foreground.on-light-color`

  #### Wat betekent dit voor jou?

  Gebruik je `rhc.paragraph.small` of een van de hernoemde paragraph-tokens direct in je code? Dan moet je deze vervangen door de nieuwe `rhc.body.*` tokens.

  Gebruik je alleen de componenten uit de component library, zonder custom tokens toe te passen? Dan hoef je niets aan te passen, maar let op: de `font-size` van sommige onderdelen is iets groter geworden.

### Minor Changes

- 14334a4: Tokenset `components/summary-list` hernoemd naar `component/data-summary`.
- 76ebb9f: - Heading kleur aangepast van primary naar lintblauw.
  - Nieuwe overwrites toegevoegd voor footer- en navbar-stijlen, met de volgende opties:
    - Full color met lintblauwe achtergrond
    - Full color met primary achtergrond
    - Witte achtergrond met border in primary kleur
    - Witte achtergrond met border in lintblauwe kleur
- 04beca8: - Toegevoegd: `rhc.font-weight.default` en `rhc.font-weight.strong` op de common-laag, zodat deelidentiteiten eenvoudiger hun font-weight kunnen instellen.
  - Toegevoegd: tokenset met overwrites voor `rhc.font-family.primary` en `rhc.font-weight.semibold` om eenvoudig te kunnen wisselen van Fira Sans naar Rijks Sans.
  - Aangepast: `rhc.font-weight.semibold` gewijzigd van 550 naar 600, zodat deze correct werkt met Fira Sans in Figma.
  - Aangepast: paragraph-font-tokens op de common-laag hernoemd naar `body`, zodat ze breder toepasbaar zijn in componenten en content.
- c7034fd: Add "border-block-end-style" token to "data-summary" component.

### Patch Changes

- 724897b: Voeg tokenset toe voor `cursor` op de Button component.

## 2.0.0

### Major Changes

- 158d711: Added 'Uitvoerend - Paars' Theme
  Deprecated @rijkshuisstijl-community/mijnoverheid-design-tokens
  Deprecated @rijkshuisstijl-community/logius-design-tokens
  Deprecated @rijkshuisstijl-community/digid-design-tokens
  Deprecated @rijkshuisstijl-community/rivm-design-tokens
  These themes are now found in: @rijkshuisstijl-community/design-tokens
- 5209b0c: ### Nieuwe tokens
  - `rhc.color.foreground.on-light-color` toegevoegd
  - Rounded corner tokens toegevoegd
  - Nieuwe tokenset `components/blockquote` toegevoegd

  ### Hernoemingen en refactor
  - `rhc.color.foregrond.onEmphisis` hernoemd naar `rhc.color.foreground.on-dark-color`. (oude naam blijft tijdelijk beschikbaar om bugs te voorkomen)
  - `rhc.border-radius.keep` vervangen door de nieuwe rounded corner tokens
  - Tokenset `common/keep` hernoemd naar `common/keep-oud`
  - Tokenset `components/blockquote` verplaatst naar `components/blockquote-oud` (legacy totdat het component is geüpdatet)

  ### Overige
  - Stijl en design tokens voor het `blockquote` component geüpdatet

## 1.2.0

### Minor Changes

- 86c37f5: - Overwrites toegevoegd om thema’s te kunnen variëren. Toegevoegd is: responsiveness, extra primaire kleuren en de optie om niet af te wijken van de Rijkshuisstijl voorbeelden.
  - Default button stijling aangepast.

## 1.1.0

### Minor Changes

- e533251: Split up NL and Utrecht components into separate component properties for easier toggling in Token Studio

### Patch Changes

- 5925dd1: Added fallback so that the design tokens are usable with Utrecht based components

## 1.0.1

### Patch Changes

- b1da3ab: Dual focus outline, zwart met witte offset.
- 1dc03fb: Wekelijkse package updates voor Rijkshuisstijl-componenten en design tokens (week 10)

## 1.0.0

### Patch Changes

- ed83ac9: First full release
