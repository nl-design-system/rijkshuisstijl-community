# @rijkshuisstijl-community/navigation-bar-css

## 3.0.0

### Major Changes

- 365bb6b: Rename NavBar component to NavigationBar

### Patch Changes

- ff0a912: Mobiel menu en megamenu hebben in Safari 26 weer de juiste hoogte: ze klappen niet meer in tot een paar pixels en vallen niet buiten het scherm (ook zonder ondersteuning voor `stretch`).
- eabea01: Buttons in the navigation bar (the menu toggle, the mega menu trigger and the language navigation trigger) no longer get rounded corners from the Link Button, so their hover background and focus ring match the links in the navigation bar. The language navigation trigger now also uses the navigation bar hover text color, like the other items.

## 2.0.1

### Patch Changes

- 756687a: Navigation Bar - Maga menu tagline: line-height op mobile is aangepast

## 2.0.0

### Major Changes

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
- f2893f4: Language navigation, hard coded font-size verwijderd.
  Onnodige inline-size van Language Navigation en Navigation-Bar verwijderd.
- Updated dependencies [cf30b5d]
  - @rijkshuisstijl-community/visually-hidden-css@1.2.0

## 1.1.0

### Minor Changes

- 3845c86: Onderliggende CSS van community-components is nu direct meegebundeld in de `dist` om te voorkomen dat gebruikers half gestylede componenten te zien krijgen.
  Voorheen exporteerden de CSS-packages alleen de Rhc-specifieke klassen. Omdat deze bouwen op community-components, functioneerden ze niet zonder de onderliggende stijlen. De meeste stijlen zijn nu vanuit de `index` naar `@mixin`-structuren verplaatst (met wat tussentijdse boyscouting). Hierdoor worden afhankelijkheden automatisch meegeleverd; zo shipt de Accordion CSS nu bijvoorbeeld ook direct de vereiste Button CSS mee.

### Patch Changes

- Updated dependencies [3845c86]
  - @rijkshuisstijl-community/heading-css@1.1.0
  - @rijkshuisstijl-community/link-css@1.2.0

## 1.0.0

### Major Changes

- 41b86ef: We hebben individuele packages aangemaakt om meer controle te geven over dependency maintenance en versie beheer duidelijker per component te omschrijven.
