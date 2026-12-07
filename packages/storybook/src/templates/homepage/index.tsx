import {
  ButtonLink,
  Card,
  Heading,
  Hero,
  Icon,
  Link,
  LinkList,
  LinkListLink,
  Paragraph,
} from '@rijkshuisstijl-community/components-react';
import SharedHeader from '../shared/header';
import SharedMainPageContent from '../shared/main-page-content';
import './index.css';

const chevron = <Icon icon="chevron-right" />;

const repo = 'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main';

const stacks = [
  { heading: 'Aan de slag', path: '/README.md' },
  { heading: 'CSS', path: '/packages/components-css/library-css/README.md' },
  { heading: 'React', path: '/packages/components-react/library-react/README.md' },
  { heading: 'Web Components', path: '/packages/web-components/README.md' },
  { heading: 'Angular', path: '/packages/components-angular/README.md' },
  { heading: 'Twig', path: '/packages/components-twig/README.md' },
  { heading: 'Design Tokens', path: '/proprietary/design-tokens/README.md' },
];

export default function Page() {
  return (
    <>
      <SharedHeader />
      <SharedMainPageContent>
        <Hero
          imagePresentation
          borderRadiusCorner="end-end"
          className="rhcnl-hero-banner"
          heading="Rijkshuisstijl Community"
          headingLevel={1}
          imageSrc="/placeholder.jpg"
          subHeading="Open Source NL Design System-componenten voor de Rijkshuisstijl"
        />
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-section">
        <div className="rhcnl-intro">
          <div className="rhcnl-intro__description">
            <Paragraph purpose="lead">
              De Rijkshuisstijl Community is een Open Source project van{' '}
              <Link href="https://www.nldesignsystem.nl/componenten/">NL Design System-componenten</Link> voor projecten
              die moeten voldoen aan de Rijkshuisstijl.
            </Paragraph>
            <Paragraph>
              De community bestaat uit organisaties van de centrale overheid van Nederland en leveranciers die zijn
              ingehuurd voor het ontwikkelen van websites en apps. <Link href="#kom-in-contact">Doe jij ook mee?</Link>
            </Paragraph>
            <div className="rhcnl-intro__actions">
              <ButtonLink appearance="primary-action-button" href="https://rijkshuisstijl-community.vercel.app/">
                Bekijk Storybook
              </ButtonLink>
              <ButtonLink
                appearance="secondary-action-button"
                href="https://www.figma.com/design/Q5Imc7Xi9KnBQhcYI3Hytj/NL-Design-System---Bibliotheek---Rijkshuisstijl-Community"
              >
                Open de Figma-bibliotheek
              </ButtonLink>
            </div>
          </div>
          <ul className="rhcnl-intro__usps">
            <li>
              <Heading appearanceLevel={4} level={2}>
                Efficiënt
              </Heading>
              <Paragraph>
                Een uitgebreide bibliotheek van herbruikbare componenten. Platform-onafhankelijk met de nieuwe
                Rijkshuisstijl.
              </Paragraph>
            </li>
            <li>
              <Heading appearanceLevel={4} level={2}>
                Breed gedragen
              </Heading>
              <Paragraph>De community deelt regelmatig kennis, ervaring, updates en verbeteringen.</Paragraph>
            </li>
          </ul>
        </div>
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-section rhcnl-section--odd">
        <div className="rhc-templates-spacing-1">
          <Heading level={2}>In de praktijk</Heading>
          <Paragraph>
            Klaar om direct van start te gaan? Kies je framework en lees de README. Voor achtergrond en uitgebreide
            documentatie, zie <Link href="#lees-en-leer">Lees en leer</Link>.
          </Paragraph>
          <div className="rhc-card-as-link-group">
            {stacks.map(({ heading, path }) => (
              <Card
                heading={heading}
                headingLevel={3}
                href={`${repo}${path}`}
                key={heading}
                title={`Lees hoe je ${heading} van de Rijkshuisstijl Community gebruikt`}
              />
            ))}
          </div>
        </div>
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-section">
        <div className="rhc-templates-spacing-1">
          <Heading id="lees-en-leer" level={2}>
            Lees en leer
          </Heading>
          <div className="rhc-card-as-link-group">
            <Card
              description="Alles wat je als designer nodig hebt om mee te ontwerpen of bestaande Figma-componenten te gebruiken."
              heading="Designer Handboek"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/designer/introductie/"
              title="Lees hoe je mee ontwerpt aan het NL Design System"
            />
            <Card
              description="Alles wat je als developer nodig hebt om mee te bouwen of bestaande componenten te gebruiken."
              heading="Developer Handboek"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/developer/introductie/"
              title="Lees hoe je mee ontwikkelt aan het NL Design System"
            />
            <Card
              description="Hoe je met design tokens NL Design System-componenten stijlt volgens jouw Rijkshuisstijl-deelidentiteit."
              heading="Design Tokens"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/design-tokens/"
              title="Lees alles over design tokens"
            />
            <Card
              description="Bestaande overheidswebsites nagebouwd met NL Design System-componenten en Rijkshuisstijl-tokens."
              heading="Figma Templates"
              headingLevel={3}
              href="https://www.figma.com/design/H4hSqpPbvFMLklDZgswwgd/NL-Design-System---Templates---Rijkshuisstijl"
              title="Bekijk de Rijkshuisstijl Templates in Figma"
            />
            <Card
              description="Hoe elk nieuw onderdeel samen met het kernteam en de community van idee tot component groeit."
              heading="Estafettemodel"
              headingLevel={3}
              href="https://www.nldesignsystem.nl/handboek/estafettemodel/"
              title="Lees over het estafettemodel van NL Design System"
            />
          </div>
        </div>
      </SharedMainPageContent>
      <SharedMainPageContent className="rhcnl-section rhcnl-section--odd">
        <div className="rhc-templates-spacing-1">
          <Heading id="kom-in-contact" level={2}>
            Kom in contact
          </Heading>
          <div className="rhc-card-as-link-group">
            <Card
              description="Volg de slowchat van de huidige sprint in #nl-design-system-developers op Code for NL Slack."
              heading="Slack"
              headingLevel={3}
              href="https://praatmee.codefor.nl/"
              title="Volg en neem deel aan de slowchat van de huidige sprint op Slack"
            />
            <Card
              description="Denk mee over de Rijkshuisstijl-styling. Ook een korte 'akkoord' is welkom."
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
              description="Neem contact op met het NL Design System kernteam."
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
              <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-9">
                <div className="rhc-page-footer__tagline">Rijkshuisstijl Community Design System</div>
                <div>
                  Gebouwd met <Link href="https://nldesignsystem.nl/">NL Design System</Link>
                </div>
              </div>
              <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
                <Heading appearanceLevel={5} level={2}>
                  Technische links
                </Heading>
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
