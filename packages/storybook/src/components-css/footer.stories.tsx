import '@rijkshuisstijl-community/footer-css/dist/index.css';
import '@rijkshuisstijl-community/page-section-css/dist/index.css';
import '@rijkshuisstijl-community/grid-css/dist/index.css';
import { Heading, Icon, Link, LinkList, LinkListLink, Separator } from '@rijkshuisstijl-community/components-react';
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import { Meta, StoryObj } from '@storybook/react-vite';
import readme from './footer.md?raw';

const headerLikeStyles = {
  fontSize: 'var(--rhc-text-font-size-xl)',
  lineHeight: 'var(--rhc-text-line-height-md)',
  marginTop: 0,
  marginBottom: '8px',
};

const linkList1 = ['Contact', 'Veelgestelde vragen', 'Over deze site', 'Werken bij'];
const linkList2 = ['Wetten', 'Verdragen', 'Lokale regelgeving', 'Officiële bekendmakingen', 'Tuchtrecht'];
const linkList3 = ['MijnOverheid', 'Rijksoverheid.nl', 'Ondernemersplein', 'NederlandWereldwijd'];

const LinkListMaker = ({ list }: { list: Array<string> }) => (
  <LinkList>
    {list.map((entry) => (
      <LinkListLink href="#" icon={<Icon icon="chevron-right" />} key={entry}>
        {entry}
      </LinkListLink>
    ))}
  </LinkList>
);

const FooterLinks4 = () => (
  <>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <Heading appearanceLevel={5} level={2}>
        Rijksoverheid.nl
      </Heading>
      <LinkListMaker list={linkList1} />
    </div>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <Heading appearanceLevel={5} level={2}>
        Officiële overheidsinformatie
      </Heading>
      <LinkListMaker list={linkList2} />
    </div>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <Heading appearanceLevel={5} level={2}>
        Andere overheidssites
      </Heading>
      <LinkListMaker list={linkList3} />
    </div>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <Heading appearanceLevel={5} level={2}>
        Officiële overheidsinformatie
      </Heading>
      <LinkListMaker list={linkList2} />
    </div>
  </>
);

const FooterLinks3 = () => (
  <>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <p style={headerLikeStyles}>Overheid.nl</p>
      <p style={{ marginTop: 0 }}>
        <i>
          Ingang naar informatie en
          <br />
          diensten van alle overheden
        </i>
      </p>
    </div>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <Heading appearanceLevel={5} level={2}>
        Overheid.nl
      </Heading>
      <LinkListMaker list={linkList1} />
    </div>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <Heading appearanceLevel={5} level={2}>
        Officiële overheidsinformatie
      </Heading>
      <LinkListMaker list={linkList2} />
    </div>
    <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
      <Heading appearanceLevel={5} level={2}>
        Andere overheidssites
      </Heading>
      <LinkListMaker list={linkList3} />
    </div>
  </>
);

const FooterNavbarLinks = () => (
  <div className="rhc-page-footer__navigation">
    <Link href="#">Privacy</Link>
    <Link href="#">Cookies en anti-spam</Link>
    <Link href="#">Toegankelijkheid</Link>
    <Link href="#">Proclaimer</Link>
  </div>
);

const meta = {
  title: 'Footer',
  id: 'rhc-footer',
  parameters: {
    layout: 'fullscreen',
    //!voeg figma link toe
    github: 'https://github.com/nl-design-system/rijkshuisstijl-community/tree/main/packages/components-css/footer-css',
    docs: {
      description: {
        component: mergeMarkdown([readme]),
      },
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <footer {...args} className="rhc-page-footer rhc-page-section">
      <div className="rhc-page-section__content">
        <div className="rhc-page-footer__primary">
          <div className="rhc-page-footer__tagline">De Rijksoverheid. Voor Nederland</div>
          <h2 className="rhc-visually-hidden">Footer heading</h2>
          <div className="rhc-grid">
            <FooterLinks4 />
          </div>
        </div>
        <div className="rhc-page-footer__separator">
          <Separator />
        </div>
        <div className="rhc-page-footer__secondary">
          <FooterNavbarLinks />
        </div>
      </div>
    </footer>
  ),
};

export const TaglineInColumn: Story = {
  render: (args) => (
    <footer {...args} className="rhc-page-footer rhc-page-section">
      <div className="rhc-page-section__content">
        <div className="rhc-page-footer__primary">
          <h2 className="rhc-visually-hidden">Footer heading</h2>
          <div className="rhc-grid">
            <FooterLinks3 />
          </div>
        </div>
        <div className="rhc-page-footer__separator">
          <Separator />
        </div>
        <div className="rhc-page-footer__secondary">
          <FooterNavbarLinks />
        </div>
      </div>
    </footer>
  ),
};

export const PrimaryOnly: Story = {
  render: (args) => (
    <footer {...args} className="rhc-page-footer rhc-page-section">
      <div className="rhc-page-section__content">
        <div className="rhc-page-footer__primary">
          <div className="rhc-page-footer__tagline">De Rijksoverheid. Voor Nederland</div>
          <div className="rhc-grid">
            <FooterLinks4 />
          </div>
        </div>
      </div>
    </footer>
  ),
};

export const Compact: Story = {
  render: (args) => (
    <footer {...args} className="rhc-page-footer rhc-page-footer--compact rhc-page-section">
      <div className="rhc-page-footer__secondary rhc-page-section__content">
        <div className="rhc-page-footer__tagline">De Rijksoverheid. Voor Nederland</div>
        <Separator className="rhc-page-footer--compact__separator" />
        <FooterNavbarLinks />
      </div>
    </footer>
  ),
};

export const CompactWithoutTagline: Story = {
  render: (args) => (
    <footer {...args} className="rhc-page-footer rhc-page-footer--compact rhc-page-section">
      <div className="rhc-page-footer__secondary rhc-page-section__content">
        <Separator className="rhc-page-footer--compact__separator" />
        <FooterNavbarLinks />
      </div>
    </footer>
  ),
};
