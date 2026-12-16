<!-- @license CC0-1.0 -->

# Omschrijving

Dit is het Page Section CSS-component van het Rijkshuisstijl Community Design System[<https://github.com/nl-design-system/rijkshuisstijl-community/>]. Zie ook de volgende links:

- README.md voor alle CSS-componenten
  [<https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md>]

Page-Section is een simpel layout component (horizontale row) die nodig is om samen met de Page-header en Page-footer een volledige Pagina te kunnen maken. Een Page-section kan meerdere keren gebruikt worden op een pagina.

De "padding-inline" (links/recht) is dezelfde waarde als bij de Page-header en Page-footer. De "padding-block" (boven/onder) kan per section variëren afhankelijk wat er boven of onder staat of wat een vormgever voor ruimte wil creëren.

De background color zal standaard die van de pagina zijn maar kan per Page-section worden overschreven met de "background-color" token. Hierdoor kan je bijvoorbeeld een Odd en Even ritme creëren in je pagina lay-out.

In de Page-section zit een Content container in Figma is dat een slot en kan je hier bv een ams-grid in plaatsen.

De content container heeft een max inline-size van 1440px en is ook via een token aan te passen

## Installatie

```bash
pnpm add @rijkshuisstijl-community/page-section-css
```

## Gebruik

//link gaat hier wijzigen naar docuumentation/page-opzet(als die klaar is)
Op de Storybook voor Page Section CSS [<https://rijkshuisstijl-community.vercel.app/?path=/docs/css-rounded-corner--docs>] staan voorbeelden voor het gebruik van dit component.
