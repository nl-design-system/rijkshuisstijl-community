# @rijkshuisstijl-community/navigation-bar-react

## 3.0.0

### Major Changes

- 365bb6b: Rename NavBar component to NavigationBar

### Patch Changes

- ff0a912: Mobiel menu en megamenu hebben in Safari 26 weer de juiste hoogte: ze klappen niet meer in tot een paar pixels en vallen niet buiten het scherm (ook zonder ondersteuning voor `stretch`).
- Updated dependencies [365bb6b]
- Updated dependencies [ff0a912]
- Updated dependencies [eabea01]
  - @rijkshuisstijl-community/navigation-bar-css@3.0.0

## 2.0.1

### Patch Changes

- 9cc6818: security updates
- Updated dependencies [009dd98]
- Updated dependencies [756687a]
- Updated dependencies [9cc6818]
  - @rijkshuisstijl-community/link-react@1.1.4
  - @rijkshuisstijl-community/navigation-bar-css@2.0.1
  - @rijkshuisstijl-community/button-react@2.0.1
  - @rijkshuisstijl-community/icon-react@3.1.4
  - @rijkshuisstijl-community/link-button-react@1.0.4
  - @rijkshuisstijl-community/paragraph-react@2.1.4
  - @rijkshuisstijl-community/separator-react@2.0.2

## 2.0.0

### Major Changes

- ad0ee52: # NavigationBarLink
  
  De link in de NavigationBar is nu een eigen component: `NavigationBarLink`. `NavigationBarItem` gebruikt deze component voor de link.
  
  De prop `items` van `NavigationBar` is nu een `ReactNode` in plaats van een array met objecten. Geef de items mee als `NavigationBarItem`-elementen, net als `endItems`.
  
  Het oude type `NavigationBarLinkProps` heet nu `NavigationBarLinkData`. De naam `NavigationBarLinkProps` hoort nu bij de nieuwe component `NavigationBarLink`.
- 47932f6: # Navigation Bar: samenstelbaar en op basis van de Popover API
  
  De Navigation Bar is opnieuw opgezet. Je stelt de balk nu zelf samen uit losse onderdelen. Het mobiele menu en het megamenu gebruiken de native Popover API. Zo sluiten ze met `Escape`, door ernaast te klikken en als de toetsenbordfocus het paneel verlaat.
  
  ## Nieuwe opbouw
  
  ```tsx
  <NavigationBar aria-label="Hoofdnavigatie">
    <NavigationBarStart>
      <NavigationBarIdentity href="/">Naam</NavigationBarIdentity>
      <NavigationBarItem>
        <NavigationBarLink href="/" >Home</NavbarLink>
      </NavigationBarItem>
      <NavigationBarMegaMenu>
        <NavigationBarMegaMenuTrigger target="onderwerpen">Onderwerpen</NavigationBarMegaMenuTrigger>
        <NavigationBarMegaMenuPanel id="onderwerpen">
          <NavigationBarMegaMenuTagline>…</NavigationBarMegaMenuTagline>
          <NavigationBarMegaMenuSeparator />
          {/* eigen inhoud */}
          <NavigationBarMegaMenuClose target="onderwerpen" />
        </NavigationBarMegaMenuPanel>
      </NavigationBarMegaMenu>
    </NavigationBarStart>
    <NavigationBarEnd>
      <NavigationBarItem>
        <NavigationBarLink href="/contact">Contact</NavigationBarLink>
      </NavigationBarItem>
    </NavigationBarEnd>
  </NavigationBar>
  ```
  
  - `NavigationBarStart` en `NavigationBarEnd` zijn de twee kanten van de balk.
  - Op smalle schermen bundelt `NavigationBar` de items in een menu achter een menuknop. Met `persistOnSmallViewport` blijft een item in de balk staan. `NavigationBarIdentity` is standaard `persistent`, dit kan verborgen worden door `hideOnSmallViewport`.
  - Op smalle schermen staat de inhoud van een `NavigationBarMegaMenuPanel` direct in het menu.
  - `NavigationBarMegaMenuTrigger` en `NavigationBarMegaMenuClose` vinden het paneel via `target`, dat gelijk is aan de `id` van het paneel.
  - `toggleLabel` op `NavigationBar` geeft de menuknop zijn toegankelijke naam (standaard "Menu"). `aria-label` is standaard "Hoofdnavigatie".
  
  ## Page Header
  
  `rhc-page-header` zet `--rhc-navigation-bar-menu-padding-inline` op de kantlijn van de page section. Zo lijnt het mobiele menu van de Navigation Bar daarbinnen uit.
  
  ## Language Navigation
  
  De lijst van de Language Navigation valt niet meer onder gepositioneerde content die erna komt.

### Minor Changes

- cf30b5d: Added new Page Header component

### Patch Changes

- a66a58e: The navigation bar menu and mega menu now have a fallback for browsers without CSS anchor positioning. The popovers are then positioned with `--rhc-nav-bar-fallback-*` custom properties, which the React components set from the position of the bar when a popover opens.
- Updated dependencies [ad84e31]
- Updated dependencies [a66a58e]
- Updated dependencies [47932f6]
- Updated dependencies [f2893f4]
- Updated dependencies [cf30b5d]
  - @rijkshuisstijl-community/button-react@2.0.0
  - @rijkshuisstijl-community/navigation-bar-css@2.0.0

## 1.0.4

### Patch Changes

- Updated dependencies [3845c86]
  - @rijkshuisstijl-community/navigation-bar-css@1.1.0
  - @rijkshuisstijl-community/link-list-react@1.1.1
  - @rijkshuisstijl-community/heading-react@1.0.3
  - @rijkshuisstijl-community/link-react@1.1.3

## 1.0.3

### Patch Changes

- 38c6e39: Fix: de `/no-side-effects` entrypoints laden geen CSS meer. Componenten importeerden onderliggende componenten via hun standaard entrypoint, waardoor de bijbehorende CSS toch als side effect werd geladen — ook bij gebruik van `/no-side-effects`. Interne imports gebruiken nu `/no-side-effects`; de standaard entrypoints importeren de CSS van onderliggende componenten expliciet, zodat het bestaande gedrag daar ongewijzigd blijft.
- 89b2604: Fix security vulnerabilities identified by pnpm audit by upgrading vitest and @vitest/coverage-v8 from 4.1.8 to 4.1.10.
- Updated dependencies [91d25ee]
- Updated dependencies [455f91f]
- Updated dependencies [89b2604]
  - @rijkshuisstijl-community/link-react@1.1.2
  - @rijkshuisstijl-community/link-list-react@1.1.0
  - @rijkshuisstijl-community/column-layout-react@1.0.2
  - @rijkshuisstijl-community/heading-react@1.0.2
  - @rijkshuisstijl-community/icon-react@3.1.3

## 1.0.2

### Patch Changes

- Updated dependencies [b3db8e1]
  - @rijkshuisstijl-community/icon-react@3.1.2

## 1.0.1

### Patch Changes

- e41c59f: update dependencies
- Updated dependencies [e41c59f]
  - @rijkshuisstijl-community/column-layout-react@1.0.1
  - @rijkshuisstijl-community/link-list-react@1.0.1
  - @rijkshuisstijl-community/heading-react@1.0.1
  - @rijkshuisstijl-community/icon-react@3.1.1
  - @rijkshuisstijl-community/link-react@1.1.1

## 1.0.0

### Major Changes

- 41b86ef: We hebben individuele packages aangemaakt om meer controle te geven over dependency maintenance en versie beheer duidelijker per component te omschrijven.

### Patch Changes

- Updated dependencies [751ef52]
- Updated dependencies [c414601]
- Updated dependencies [786a5e5]
- Updated dependencies [02786d9]
- Updated dependencies [317ebfd]
- Updated dependencies [de35f24]
- Updated dependencies [41b86ef]
- Updated dependencies [c9e30de]
  - @rijkshuisstijl-community/heading-react@1.0.0
  - @rijkshuisstijl-community/icon-react@3.1.0
  - @rijkshuisstijl-community/link-react@1.1.0
  - @rijkshuisstijl-community/column-layout-react@1.0.0
  - @rijkshuisstijl-community/link-list-react@1.0.0
  - @rijkshuisstijl-community/navigation-bar-css@1.0.0
