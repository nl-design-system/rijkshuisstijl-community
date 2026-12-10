# @rijkshuisstijl-community/page-header-css

## 0.1.1

### Patch Changes

- 365bb6b: Rename NavBar component to NavigationBar

## 0.1.0

### Minor Changes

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
- cf30b5d: Added new Page Header component
- d214b18: rhc-page-header background now listens to the --rhc-basis-color-default-bg-document token
