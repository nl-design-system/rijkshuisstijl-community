import '@rijkshuisstijl-community/footer-css/dist/index.css';
import { Heading, Icon, Link, LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';

const technicalLinks = [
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
];

const SharedFooter = () => (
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
