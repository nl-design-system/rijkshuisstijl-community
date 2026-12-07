'use client'; // TODO: move to lower level at which it is actually needed, instead of wrapping the whole file

import {
  ActionGroup,
  Button,
  Card,
  Heading,
  Icon,
  Link,
  LinkList,
  LinkListLink,
  Paragraph,
  RoundedCorner,
} from '@rijkshuisstijl-community/components-react';
import SharedHeader from '../shared/header';
import SharedMainPageContent from '../shared/main-page-content';
import './index.css';

const headerlikeStyles = {
  fontSize: '1.17em',
  fontWeight: 700,
  marginBlockEnd: '1em',
};

const chevron = <Icon icon="chevron-right" />;

export default function Page() {
  return (
    <>
      <SharedHeader />
      <SharedMainPageContent>
        <RoundedCorner className="rhcnl-hero" position="end-end" size="md">
          <Heading level={1}>Rijkshuisstijl Community</Heading>
        </RoundedCorner>
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-intro__section">
        <div className="rhcnl-intro">
          <div className="rhcnl-intro__description">
            <Paragraph purpose="lead">
              De Rijkshuisstijl Community is een Open Source project van{' '}
              <Link href="https://www.nldesignsystem.nl/componenten/">NL Design System-componenten</Link> voor projecten
              die moeten voldoen aan de Rijkshuisstijl.
            </Paragraph>

            <Paragraph>
              De community bestaat uit organisaties van de centrale overheid van Nederland en leveranciers die zijn
              ingehuurd voor het ontwikkelen van websites en apps. Doe jij ook mee?
            </Paragraph>
            <ActionGroup className="rhcnl-intro__action-group">
              <Button purpose="primary">Storybook</Button>
              <Button purpose="primary">Figma</Button>
              {/* <Card
              heading="Storybook"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/proprietary/storybook/README.md"
              title="Lees hoe je de Storybook van de Rijkshuisstijl Community kunt gebruiken"
            />
            <Card
              heading="Figma"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/proprietary/design-tokens/README.md"
              title="Lees hoe je de Design Tokens van de Rijkshuisstijl Community kunt gebruiken"
            /> */}
            </ActionGroup>
          </div>
          <div className="rhcnl-intro__card-group">
            <Card
              description="Een uitgebreide bibliotheek van herbruikbare componenten. Platform-onafhankelijk met de nieuwe Rijkshuisstijl."
              heading="Efficiënt"
              headingLevel={2}
            />
            <Card
              description="De community deelt regelmatig kennis, ervaring, updates en verbeteringen."
              heading="Breed gedragen"
              headingLevel={2}
            />
          </div>
        </div>
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-section__odd">
        <div className="rhc-templates-spacing-1">
          <Heading level={2}>In de praktijk</Heading>
          <Paragraph>
            Klaar om er direct van start te gaan? Hieronder vind je de README&apos;s van de beschikbare tools en
            frameworks. Voor een dieper begrip en uitgebreide documentatie verwijzen we je graag naar de &quot;lees en
            leer&quot; section.
          </Paragraph>
          <div className="rhc-card-as-link-group rhcnl-praktijk__card-group">
            <Card
              heading="Aan de slag"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md"
              title="Lees hoe je in het algemeen van start gaat met de Rijkshuisstijl Community"
            />

            <Card
              heading="CSS"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md"
              title="Lees hoe je enkel de CSS van de Rijkshuisstijl Community kunt gebruiken"
            />
            <Card
              heading="React"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md"
              title="Lees hoe je de React-componenten van de Rijkshuisstijl Community kunt gebruiken"
            />
            <Card
              heading="Web Components"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/web-components/README.md"
              title="Lees hoe je de Web Components van de Rijkshuisstijl Community kunt gebruiken"
            />
            <Card
              heading="Angular"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-angular/README.md"
              title="Lees hoe je de Angular-componenten van de Rijkshuisstijl Community kunt gebruiken"
            />
            <Card
              heading="Twig"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-twig/README.md"
              title="Lees hoe je de Twig-componenten van de Rijkshuisstijl Community kunt gebruiken"
            />
            <Card
              heading="Design Tokens"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/proprietary/design-tokens/README.md"
              title="Lees hoe je de Design Tokens van de Rijkshuisstijl Community kunt gebruiken"
            />
          </div>
        </div>
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-templates-spacing-1 rhcnl-leer__section">
        <div className="rhc-templates-spacing-1">
          <Heading level={2}>Lees en leer</Heading>
          <div className="rhc-card-as-link-group rhcnl-card-group">
            <Card
              description="Storybook is een overzicht van al onze componenten en templates in verschillende frameworks, handig voor zowel designers als developers om snel te zien hoe iets eruitziet en werkt."
              heading="Rijkshuisstijl Community Storybook"
              headingLevel={3}
              href="https://rijkshuisstijl-community.vercel.app/"
              title="Bekijk de Rijkshuisstijl Community Storybook"
            />
            <Card
              description="Voor het inzichtelijker maken van designkeuzes, gebruiken we GitHub Discussions. Feedback op de hierin voorgestelde keuzes (ook bijv. een korte 'akkoord') is zeer welkom. Het delen van reeds zelfgemaakte designkeuzes wordt ook gewaardeerd."
              heading="Rijkshuisstijl styling implementatie GitHub discussies"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/discussions/1505"
              title="Ga naar de Rijkshuisstijl styling implementatie GitHub discussies"
            />
            <Card
              description="We werken toe naar één centrale JSON met design tokens, waarmee je eenvoudig componenten uit het NL Design System kunt stijlen volgens jouw Rijkshuisstijl-deelidentiteit."
              heading="Design Tokens"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/design-tokens/"
              title="Lees alles over design tokens"
            />
            <Card
              description="Mee designen aan het NL Design System of gebruik maken van bestaande Figma componenten? Als designer vind je hier alle documentatie die je nodig hebt."
              heading="Designer Handboek"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/designer/introductie/"
              title="Lees hoe je mee ontwerpt aan het NL Design System"
            />
            <Card
              description="Mee ontwikkelen aan NL Design System of gebruik maken van bestaande componenten? Als developer vind je hier alle documentatie die je nodig hebt om te beginnen."
              heading="Developer Handboek"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/developer/introductie/"
              title="Lees hoe je mee ontwikkelt aan het de Rijkshuisstijl Community"
            />
            <Card
              description="Een duplicaat van de Voorbeeld bibliotheek van het NL Design System, waarin de design tokens van het RHC-project zijn toegepast. Deze setup maakt het mogelijk om stijlkeuzes te testen en inzichtelijk te maken. Door de design tokens via Token Studio in te laden, kun je tussen thema's schakelen en beoordelen of de stijl aansluit bij jouw organisatie."
              heading="NL Design System Rijkshuisstijl Figma Bibliotheek"
              headingLevel={3}
              href="https://www.figma.com/design/Q5Imc7Xi9KnBQhcYI3Hytj/NL-Design-System---Bibliotheek---Rijkshuisstijl-Community"
              title="Bekijk de NL Design System Rijkshuisstijl Bibliotheek in Figma"
            />
            <Card
              description="Beide bibliotheken zijn gekoppeld aan dit Figma bestand met templates en patronen voor gehele pagina's. Bestaande overheidswebsites zijn nagebouwd met NLDS-componenten en RHC-tokens, om te toetsen of stijl en componenten aansluiten bij de praktijk."
              heading="NL Design System Rijkshuisstijl Figma Templates"
              headingLevel={3}
              href="https://www.figma.com/design/H4hSqpPbvFMLklDZgswwgd/NL-Design-System---Templates---Rijkshuisstijl"
              title="Bekijk de Rijkshuisstijl Templates in Figma"
            />
            <Card
              description="Met deze aanpak maken we de beste en meest bruikbare componenten, patronen en richtlijnen te maken. Elk nieuw onderdeel volgt het estafette model en beweegt zich in een samenwerking tussen het kernteam en de community van begin tot eind door dit model."
              heading="Estafettemodel"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/estafettemodel/"
              title="Lees over het estafettemodel van NL Design System"
            />
          </div>
        </div>
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-templates-spacing-1 rhcnl-section__odd">
        <div className="rhc-templates-spacing-1">
          <Heading level={2}>Kom in contact</Heading>
          <div className="rhc-card-as-link-group rhcnl-card-group__odd">
            <Card
              description="Volg en neem deel aan de slowchat van de huidige sprint op Code for NL Slack in #nl-design-system-developers"
              heading="Slack"
              headingLevel={3}
              href="https://praatmee.codefor.nl/"
              title="Volg en neem deel aan de slowchat van de huidige sprint op Slack"
            />
            <Card
              description="Neem deel aan de Rijkshuisstijl styling discussies"
              heading="GitHub Discussies"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/discussions/1505"
              title="Neem deel aan de Rijkshuisstijl styling discussies"
            />
            <Card
              description="Neem contact op met de contributors op GitHub."
              heading="GitHub Contributors"
              headingLevel={3}
              href="https://github.com/nl-design-system/rijkshuisstijl-community/graphs/contributors"
              title="Neem contact op met de contributors op GitHub"
            />
            <Card
              description="Of neem contact op met het NL Design System kernteam."
              heading="Kernteam"
              headingLevel={3}
              href="https://nldesignsystem.nl/project/kernteam/"
              title="Neem contact op met het NL Design System kernteam"
            />
          </div>
        </div>
      </SharedMainPageContent>
      <footer className="rhc-page-footer rhc-page-section">
        <div className="rhc-page-section__content">
          <div className="rhc-page-footer__primary">
            <div className="rhc-grid">
              <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-12">
                <div className="rhc-page-footer__tagline">Rijkshuisstijl Community Design System</div>
                <div>
                  Gebouwd met <Link href="https://nldesignsystem.nl/">NL Design System</Link>
                </div>
              </div>
              <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
                <div style={headerlikeStyles}>Contact en meedoen</div>
                <LinkList>
                  <LinkListLink href="https://nldesignsystem.nl/slack" icon={chevron}>
                    NL Design System Slack
                  </LinkListLink>
                  <LinkListLink href="https://nldesignsystem.nl/project/kernteam/" icon={chevron}>
                    NL Design System kernteam
                  </LinkListLink>

                  <LinkListLink
                    href="https://github.com/nl-design-system/rijkshuisstijl-community/discussions/1505"
                    icon={chevron}
                  >
                    Styling discussies
                  </LinkListLink>
                  <LinkListLink
                    href="https://github.com/nl-design-system/rijkshuisstijl-community/discussions/1733"
                    icon={chevron}
                  >
                    Implementatiediscussies
                  </LinkListLink>
                  <LinkListLink
                    href="https://github.com/nl-design-system/rijkshuisstijl-community/graphs/contributors"
                    icon={chevron}
                  >
                    Bijdragers
                  </LinkListLink>
                </LinkList>
              </div>
              <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
                <div style={headerlikeStyles}>Technische links</div>
                <LinkList>
                  <LinkListLink
                    href="https://www.figma.com/design/Q5Imc7Xi9KnBQhcYI3Hytj/NL-Design-System---Bibliotheek---Rijkshuisstijl-Community"
                    icon={chevron}
                  >
                    Figma bibliotheek
                  </LinkListLink>
                  <LinkListLink
                    href="https://www.figma.com/design/H4hSqpPbvFMLklDZgswwgd/NL-Design-System---Templates---Rijkshuisstijl"
                    icon={chevron}
                  >
                    Figma templates
                  </LinkListLink>
                  <LinkListLink
                    href="https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/proprietary/design-tokens/README.md"
                    icon={chevron}
                  >
                    Design tokens README
                  </LinkListLink>
                </LinkList>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
