<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Header component

Consistente plek bovenaan elke pagina, vaak met een logo, navigation bar en zoekfunctie, taal switch.

De component zelf voegt geen logo of navigatie toe: je geeft de inhoud mee als children, meestal een Logo en een of twee NavigationBar's.

## Anatomie

De Page Header bestaat uit de volgende onderdelen:

- **Header**: de `<header>` met de rhc-page-header-class, als buitenste wrapper.
- **Children**: de inhoud die je zelf meegeeft, bijvoorbeeld een `Logo` en een of meerdere `NavigationBar`'s.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Logo, NavigationBar, PageHeader } from '@rijkshuisstijl-community/components-react';

<PageHeader>
  <div className="rhc-page-section">
    <div className="rhc-page-section__content">
      <Logo organisation="Organisatie" subtitle="Wat wij doen" />
      <NavigationBar aria-label="Dataregister">
        <NavigationBarStart>
          <NavigationBarIdentity primary href="/">
            Dataregister
          </NavigationBarIdentity>
          <NavigationBarItem>
            <NavigationBarLink href="/">Home</NavigationBarLink>
          </NavigationBarItem>
          <NavigationBarItem>
            <NavigationBarLink href="/">Contact</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarStart>
      </NavigationBar>
    </div>
  </div>
</PageHeader>;
```

### Uitgebreid voorbeeld

Voor een pagina met een megamenu en een tweede navigatiebalk geef je meerdere `NavigationBar`'s mee als `children`.

```tsx
import {
  Heading,
  Icon,
  LinkList,
  LinkListLink,
  Logo,
  NavigationBar,
  PageHeader,
} from '@rijkshuisstijl-community/components-react';

<PageHeader>
  <div className="rhc-page-section">
    <div className="rhc-page-section__content">
      <Logo organisation="Organisatie" subtitle="Wat wij doen">
        <Icon className="dutch-map" icon="nederland-map" />
      </Logo>
      <NavigationBar aria-label="Overheid.nl">
        <NavigationBarStart>
          <NavigationBarIdentity primary href="/">
            Overheid.nl
          </NavigationBarIdentity>
          <NavigationBarMegaMenu>
            <NavigationBarMegaMenuTrigger target="onderwerpen">Menu</NavigationBarMegaMenuTrigger>
            <NavigationBarMegaMenuPanel id="onderwerpen">
              <NavigationBarMegaMenuTagline>
                Ingang naar informatie en diensten van alle overheden
              </NavigationBarMegaMenuTagline>
              <NavigationBarMegaMenuSeparator />
              <div className="rhc-grid">
                <div className="rhc-grid__cell rhc-grid__cell-d-3">
                  <Heading appearanceLevel={5} level={3}>
                    Diensten van de overheid
                  </Heading>
                  <LinkList>
                    <LinkListLink href="/">Dienstenoverzicht</LinkListLink>
                  </LinkList>
                </div>
              </div>

              <NavigationBarMegaMenuClose target="onderwerpen" />
            </NavigationBarMegaMenuPanel>
          </NavigationBarMegaMenu>
        </NavigationBarStart>
      </NavigationBar>
      <NavigationBar aria-label="Dataregister">
        <NavigationBarStart>
          <NavigationBarIdentity href="/">Dataregister</NavigationBarIdentity>
          <NavigationBarItem>
            <NavigationBarLink href="/">Data</NavigationBarLink>
          </NavigationBarItem>
          <NavigationBarItem>
            <NavigationBarLink href="/">Impact</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarStart>
      </NavigationBar>
    </div>
  </div>
</PageHeader>;
```

Zie SharedHeaderOverheidNl in het `overheid-nl`-template voor een volledig voorbeeld.

## API Referentie

### PageHeader

| Prop        | Type      | Default   | Beschrijving             |
| ----------- | --------- | --------- | ------------------------ |
| `children`  | ReactNode | verplicht | De inhoud van de header. |
| `className` | string    | -         | Extra CSS class names    |
