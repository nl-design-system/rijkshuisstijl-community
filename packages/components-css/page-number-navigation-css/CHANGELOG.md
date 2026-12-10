# @rijkshuisstijl-community/page-number-navigation-css

## 2.0.0

### Major Changes

- 5e7ce59: `@amsterdam/design-system-css` gebumpt van 1.0.1 naar 3.1.0, als voorbereiding op het Modal Dialog-component. De geconsumeerde CSS verandert nauwelijks: `pagination.css` is identiek, alleen `visually-hidden.css` is licht gemoderniseerd.

## 1.1.0

### Minor Changes

- 3845c86: Onderliggende CSS van community-components is nu direct meegebundeld in de `dist` om te voorkomen dat gebruikers half gestylede componenten te zien krijgen.
  Voorheen exporteerden de CSS-packages alleen de Rhc-specifieke klassen. Omdat deze bouwen op community-components, functioneerden ze niet zonder de onderliggende stijlen. De meeste stijlen zijn nu vanuit de `index` naar `@mixin`-structuren verplaatst (met wat tussentijdse boyscouting). Hierdoor worden afhankelijkheden automatisch meegeleverd; zo shipt de Accordion CSS nu bijvoorbeeld ook direct de vereiste Button CSS mee.

## 1.0.0

### Major Changes

- 4ba4cf3: We hebben individuele packages aangemaakt om meer controle te geven over dependency maintenance en versie beheer duidelijker per component te omschrijven.
