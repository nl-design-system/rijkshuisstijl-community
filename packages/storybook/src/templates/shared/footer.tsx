import '@rijkshuisstijl-community/footer-css/dist/index.css';
import { Heading, Icon, Link, LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';

const technicalLinks = [
  {
    href: 'https://rijkshuisstijl-community.vercel.app/',
    label: 'Storybook',
  },
  {
    href: 'https://www.figma.com/design/Q5Imc7Xi9KnBQhcYI3Hytj/NL-Design-System---Bibliotheek---Rijkshuisstijl-Community',
    label: 'Figma bibliotheek',
  },
  {
    href: 'https://www.figma.com/design/H4hSqpPbvFMLklDZgswwgd/NL-Design-System---Templates---Rijkshuisstijl',
    label: 'Figma templates',
  },
  {
    href: 'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/proprietary/design-tokens/README.md',
    label: 'Design tokens README',
  },
  {
    href: 'https://github.com/nl-design-system/rijkshuisstijl-community',
    label: 'GitHub repository',
  },
];

const contactLinks = [
  {
    label: 'NL Design System Slack',
    href: 'https://nldesignsystem.nl/slack',
  },
  {
    label: 'NL Design System kernteam',
    href: 'https://nldesignsystem.nl/project/kernteam/',
  },
  {
    label: 'Styling discussies',
    href: 'https://github.com/nl-design-system/rijkshuisstijl-community/discussions/1505',
  },
  {
    label: 'Implementatie discussies',
    href: 'https://github.com/nl-design-system/rijkshuisstijl-community/discussions/1733',
  },
  {
    label: 'Bijdragers',
    href: 'https://github.com/nl-design-system/rijkshuisstijl-community/graphs/contributors',
  },
];

const SharedFooter = () => (
  <footer className="rhc-page-footer rhc-page-section">
    <div className="rhc-page-section__content">
      <div className="rhc-page-footer__primary">
        <div className="rhc-grid">
          <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-6">
            <div className="rhc-page-footer__tagline">Rijkshuisstijl Community Design System</div>
            <div>
              Gebouwd met <Link href="https://nldesignsystem.nl/">NL Design System</Link>
            </div>
          </div>
          <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
            <Heading appearanceLevel={5} level={2}>
              Contact
            </Heading>
            <LinkList>
              {contactLinks.map(({ href, label }) => (
                <LinkListLink href={href} icon={<Icon icon="chevron-right" />} key={href}>
                  {label}
                </LinkListLink>
              ))}
            </LinkList>
          </div>
          <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
            <Heading appearanceLevel={5} level={2}>
              Technische links
            </Heading>
            <LinkList>
              {technicalLinks.map(({ href, label }) => (
                <LinkListLink href={href} icon={<Icon icon="chevron-right" />} key={href}>
                  {label}
                </LinkListLink>
              ))}
            </LinkList>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default SharedFooter;
