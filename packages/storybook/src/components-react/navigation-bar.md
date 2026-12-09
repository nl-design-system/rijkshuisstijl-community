<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Nav Bar component

De Navigation Bar is de hoofdnavigatie van een pagina. De onderdelen, zoals `NavigationBarStart`, `NavigationBarItem` en `NavigationBarMegaMenu`, zijn losse exports. Zo werken ze zowel in client components als in React Server Components. De balk heeft twee kanten, `NavigationBarStart` en `NavigationBarEnd`. Wat je daarin plaatst bepaal je zelf.

## Anatomie

```tsx
<NavigationBar>
  <NavigationBarStart>
    <NavigationBarIdentity />
    <NavigationBarItem>
      <NavigationBarLink href="/">Home</NavigationBarLink>
    </NavigationBarItem>
    <NavigationBarMegaMenu>
      <NavigationBarMegaMenuTrigger target="onderwerpen">Kies een onderwerp of dienst</NavigationBarMegaMenuTrigger>
      <NavigationBarMegaMenuPanel id="onderwerpen">
        <NavigationBarMegaMenuTagline />
        <NavigationBarMegaMenuSeparator />
        <NavigationBarMegaMenuClose target="onderwerpen" />
      </NavigationBarMegaMenuPanel>
    </NavigationBarMegaMenu>
  </NavigationBarStart>
  <NavigationBarEnd>
    <NavigationBarItem>
      <NavigationBarLink href="/inloggen">Inloggen</NavigationBarLink>
    </NavigationBarItem>
  </NavigationBarEnd>
</NavigationBar>
```

- **`NavigationBarStart`**: items aan het begin van de balk.
- **`NavigationBarEnd`**: items aan het einde van de balk, bijvoorbeeld zoeken, inloggen of taalkeuze.
- **`NavigationBarIdentity`**: de naam of titel van de site, meestal als eerste item in `NavigationBarStart`.
- **`NavigationBarItem`**: een li die ook de inhoud kan behouden op de navigation-bar op mobiel ipv in het menu.
- **`NavigationBarLink`**: een link.
- **`NavigationBarMegaMenu`**: een item met een `NavigationBarMegaMenuTrigger` die een `NavigationBarMegaMenuPanel` opent. Een `NavigationBarMegaMenuClose` in het paneel sluit het weer.
- **Menuknop**: op smalle schermen klappen de items in achter een menuknop. Die voegt `NavigationBar` zelf toe.

`NavigationBarStart` en `NavigationBarEnd` renderen een `<ul>`; de items renderen een `<li>`. Een eigen item, zoals de `LanguageNavigation`, zet je daarom in een `<NavigationBarItem>`.

### Smalle schermen

Op smalle schermen toont de balk alleen de identity en de menuknop. De menuknop opent een paneel met alle andere items. De inhoud van een `NavigationBarMegaMenu` staat daar direct in het paneel; de knop van het megamenu wordt dan niet getoond.

Wil je een item ook op smalle schermen in de balk houden, geef het dan de prop `persistOnSmallViewport`. `NavigationBarIdentity` is standaard `persistent`, dit kan verborgen worden door `hideOnSmallViewport`.

Het menu en het megamenu gebruiken de native Popover API. Ze sluiten via de `Escape`-toets of door ernaast te klikken, en de focus gaat terug naar de knop. Daarnaast sluiten ze als de toetsenbordfocus het paneel verlaat, zodat de focus nooit achter een open paneel verdwijnt.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import {
  NavigationBar,
  NavigationBarStart,
  NavigationBarItem,
  NavigationBarLink,
} from '@rijkshuisstijl-community/components-react';

<NavigationBar>
  <NavigationBarStart>
    <NavigationBarItem>
      <NavigationBarLink href="/">Home</NavigationBarLink>
    </NavigationBarItem>
    <NavigationBarItem>
      <NavigationBarLink href="/nieuws">Nieuws</NavigationBarLink>
    </NavigationBarItem>
    <NavigationBarItem>
      <NavigationBarLink href="/contact">Contact</NavigationBarLink>
    </NavigationBarItem>
  </NavigationBarStart>
</NavigationBar>;
```

### Uitgebreid voorbeeld

Gebruik `NavigationBarIdentity` voor de sitenaam, `currentPage` voor de huidige pagina, en `NavigationBarEnd` voor extra items zoals zoeken of inloggen.

```tsx
import {
  Icon,
  NavigationBar,
  NavigationBarIdentity,
  NavigationBarItem,
  NavigationBarLink,
} from '@rijkshuisstijl-community/components-react';

<NavigationBar aria-label="Dataregister">
  <NavigationBarStart>
    <NavigationBarIdentity href="/">Dataregister</NavigationBarIdentity>
    <NavigationBarItem>
      <NavigationBarLink href="/">Home</NavigationBarLink>
    </NavigationBarItem>
    <NavigationBarItem>
      <NavigationBarLink href="/nieuws">Nieuws</NavigationBarLink>
    </NavigationBarItem>
  </NavigationBarStart>
  <NavigationBarEnd>
    <NavigationBarItem>
      <NavigationBarLink href="/zoeken" icon={<Icon icon="zoek" />}>
        Zoeken
      </NavigationBarLink>
    </NavigationBarItem>
  </NavigationBarEnd>
</NavigationBar>;
```

Gebruik een duidelijke `aria-label` die past bij de inhoud van elke balk, zeker als er meerdere balken op een pagina staan.

### Megamenu

Plaats een `NavigationBarMegaMenu` in `NavigationBarStart` of `NavigationBarEnd`, met daarin een `NavigationBarMegaMenuTrigger` en een `NavigationBarMegaMenuPanel`. Op brede schermen opent de Trigger het paneel onder de balk; op smalle schermen zijn de Trigger en de `NavigationBarMegaMenuClose` verborgen en staat de inhoud van het paneel direct in het menu van de balk.

De onderdelen gebruiken de native Popover API en vinden elkaar via een id, net als `popovertarget` in HTML. Geef het `NavigationBarMegaMenuPanel` een unieke `id` en geef dezelfde waarde als `target` aan de `NavigationBarMegaMenuTrigger` en de `NavigationBarMegaMenuClose`. Waar je de `NavigationBarMegaMenuClose` in het paneel plaatst bepaal je zelf.

De inhoud van het menu bepaal je zelf. `NavigationBarMegaMenuTagline` en `NavigationBarMegaMenuSeparator` zijn er voor de introductietekst, maar de kolommen en links styling je zelf, bijvoorbeeld met `rhc-grid` en `LinkList`:

```tsx
import { Heading, LinkList, LinkListLink, NavigationBar } from '@rijkshuisstijl-community/components-react';

<NavigationBar aria-label="Overheid.nl">
  <NavigationBarStart>
    <NavigationBarIdentity primary href="/">
      Overheid.nl
    </NavigationBarIdentity>
    <NavigationBarMegaMenu>
      <NavigationBarMegaMenuTrigger target="onderwerpen">Kies een onderwerp of dienst</NavigationBarMegaMenuTrigger>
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
</NavigationBar>;
```

## API Referentie

### NavigationBar

| Prop          | Type      | Default            | Beschrijving                                           |
| ------------- | --------- | ------------------ | ------------------------------------------------------ |
| `children`    | ReactNode | -                  | `NavigationBarStart` en/of `NavigationBarEnd`.         |
| `aria-label`  | string    | `"Hoofdnavigatie"` | Toegankelijke naam van de navigatie.                   |
| `toggleLabel` | string    | `"Menu"`           | Toegankelijke naam van de menuknop op smalle schermen. |
| `className`   | string    | -                  | Extra CSS class names.                                 |

### NavigationBarStart / NavigationBarEnd

Renderen een `<ul>` en accepteren alle attributen van een `<ul>`.

| Prop        | Type      | Default | Beschrijving                                                                         |
| ----------- | --------- | ------- | ------------------------------------------------------------------------------------ |
| `children`  | ReactNode | -       | `NavigationBarIdentity`, `NavigationBarItem`, `NavigationBarMegaMenu` of een `<li>`. |
| `className` | string    | -       | Extra CSS class names.                                                               |

### NavigationBarItem

| Prop                     | Type    | Default | Beschrijving                                    |
| ------------------------ | ------- | ------- | ----------------------------------------------- |
| `persistOnSmallViewport` | boolean | `false` | Blijft op smalle schermen zichtbaar in de balk. |

### NavigationBarLink

| Prop        | Type         | Default   | Beschrijving                                               |
| ----------- | ------------ | --------- | ---------------------------------------------------------- |
| `href`      | string       | verplicht | De url van de link.                                        |
| `children`  | ReactNode    | verplicht | De tekst van de link.                                      |
| `current`   | boolean      | `false`   | Markeert de huidige pagina met `aria-current="page"`.      |
| `icon`      | ReactElement | -         | Icoon voor de tekst.                                       |
| `iconEnd`   | ReactElement | -         | Icoon na de tekst.                                         |
| `iconOnly`  | boolean      | `false`   | Toont alleen het icoon; de tekst blijft voor schermlezers. |
| `className` | string       | -         | Extra CSS class names.                                     |
| `target`    | string       | -         | Waar de link opent, bijvoorbeeld `_blank`.                 |

### NavigationBarIdentity

| Prop                  | Type      | Default   | Beschrijving                            |
| --------------------- | --------- | --------- | --------------------------------------- |
| `href`                | string    | verplicht | De URL waar de identity naartoe linkt.  |
| `children`            | ReactNode | verplicht | De naam of titel van de site.           |
| `className`           | string    | -         | Extra CSS class names.                  |
| `primary`             | boolean   | -         | Primary variant voor de hoofd navigatie |
| `hideOnSmallViewport` | boolean   | `false`   | Wordt verborgen op smalle schermen.     |

### NavigationBarMegaMenu

Rendert een `<li>` en accepteert alle attributen van een `<li>`. Bevat de `Trigger` en het `Panel`.

### NavigationBarMegaMenuTrigger

| Prop       | Type      | Default   | Beschrijving                                                        |
| ---------- | --------- | --------- | ------------------------------------------------------------------- |
| `target`   | string    | verplicht | De `id` van het `NavigationBarMegaMenuPanel` dat opent.             |
| `children` | ReactNode | -         | Tekst van de menuknop, bijvoorbeeld "Kies een onderwerp of dienst". |

### NavigationBarMegaMenuPanel

| Prop       | Type      | Default   | Beschrijving                                               |
| ---------- | --------- | --------- | ---------------------------------------------------------- |
| `id`       | string    | verplicht | Uniek id, waarnaar `target` van Trigger en Close verwijst. |
| `children` | ReactNode | -         | De inhoud van het megamenu.                                |

### NavigationBarMegaMenuClose

Een subtle `Button` die het paneel sluit. Alleen zichtbaar op brede schermen.

| Prop       | Type      | Default           | Beschrijving                                            |
| ---------- | --------- | ----------------- | ------------------------------------------------------- |
| `target`   | string    | verplicht         | De `id` van het `NavigationBarMegaMenuPanel` dat sluit. |
| `children` | ReactNode | kruis + "Sluiten" | Inhoud van de knop.                                     |

### NavigationBarMegaMenuTagline

Optionele introductietekst boven de inhoud van het megamenu.

| Prop        | Type      | Default | Beschrijving           |
| ----------- | --------- | ------- | ---------------------- |
| `children`  | ReactNode | -       | De introductietekst.   |
| `className` | string    | -       | Extra CSS class names. |

### NavigationBarMegaMenuSeparator

Scheidingslijn, bijvoorbeeld tussen de `NavigationBarMegaMenuTagline` en de rest van de inhoud.

| Prop        | Type   | Default | Beschrijving           |
| ----------- | ------ | ------- | ---------------------- |
| `className` | string | -       | Extra CSS class names. |
