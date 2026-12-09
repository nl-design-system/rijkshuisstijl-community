import {
  Heading,
  Icon,
  LinkList,
  LinkListLink,
  NavigationBar,
  NavigationBarEnd,
  NavigationBarIdentity,
  NavigationBarItem,
  NavigationBarLink,
  NavigationBarMegaMenu,
  NavigationBarMegaMenuClose,
  NavigationBarMegaMenuPanel,
  NavigationBarMegaMenuSeparator,
  NavigationBarMegaMenuTagline,
  NavigationBarMegaMenuTrigger,
  NavigationBarStart,
} from '@rijkshuisstijl-community/components-react';
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import { Meta, StoryObj } from '@storybook/react-vite';
import readme from './navigation-bar.md?raw';

const meta = {
  title: 'Navigation Bar',
  id: 'rhc-nav-bar',
  component: NavigationBar,
  parameters: {
    docs: {
      description: {
        component: mergeMarkdown([readme]),
      },
    },
    // TODO: add Figma and GitHub links
    github:
      'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/navigation-bar-react/src/NavigationBar.tsx',
  },
} satisfies Meta<typeof NavigationBar>;

export default meta;

type Story = StoryObj<typeof meta>;

const items = (
  <>
    <NavigationBarItem>
      <NavigationBarLink href="/">Link</NavigationBarLink>
    </NavigationBarItem>
    <NavigationBarItem>
      <NavigationBarLink href="/">Link</NavigationBarLink>
    </NavigationBarItem>
    <NavigationBarItem>
      <NavigationBarLink href="/">Link</NavigationBarLink>
    </NavigationBarItem>
  </>
);

export const Default: Story = {
  args: {
    children: <NavigationBarStart>{items}</NavigationBarStart>,
  },
};

export const WithIdentity: Story = {
  args: {
    children: (
      <NavigationBarStart>
        <NavigationBarIdentity href="/">Identity</NavigationBarIdentity>
        {items}
      </NavigationBarStart>
    ),
  },
};

export const WithEndItems: Story = {
  args: {
    children: (
      <>
        <NavigationBarStart>{items}</NavigationBarStart>
        <NavigationBarEnd>
          <NavigationBarItem>
            <NavigationBarLink href="/">Link</NavigationBarLink>
          </NavigationBarItem>
          <NavigationBarItem>
            <NavigationBarLink href="/">Link</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarEnd>
      </>
    ),
  },
};

export const WithCurrentPage: Story = {
  args: {
    children: (
      <NavigationBarStart>
        <NavigationBarItem>
          <NavigationBarLink current href="/">
            Link
          </NavigationBarLink>
        </NavigationBarItem>
        <NavigationBarItem>
          <NavigationBarLink href="/">Link</NavigationBarLink>
        </NavigationBarItem>
      </NavigationBarStart>
    ),
  },
};

export const WithIcons: Story = {
  args: {
    children: (
      <NavigationBarStart>
        <NavigationBarItem>
          <NavigationBarLink href="/" icon={<Icon icon="zoek" />}>
            Zoeken
          </NavigationBarLink>
        </NavigationBarItem>
        <NavigationBarItem>
          <NavigationBarLink iconOnly href="/" iconEnd={<Icon icon="inloggen" />}>
            Inloggen
          </NavigationBarLink>
        </NavigationBarItem>
      </NavigationBarStart>
    ),
  },
};

export const WithMegaMenu: Story = {
  args: {
    children: (
      <>
        <NavigationBarStart>
          <NavigationBarIdentity primary href="/">
            Overheid.nl
          </NavigationBarIdentity>
          <NavigationBarMegaMenu>
            <NavigationBarMegaMenuTrigger target="onderwerpen">
              Kies een onderwerp of dienst
            </NavigationBarMegaMenuTrigger>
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
                    <LinkListLink href="/">Levensgebeurtenissen</LinkListLink>
                  </LinkList>
                </div>
              </div>
              <NavigationBarMegaMenuClose target="onderwerpen" />
            </NavigationBarMegaMenuPanel>
          </NavigationBarMegaMenu>
        </NavigationBarStart>
        <NavigationBarEnd>
          <NavigationBarItem>
            <NavigationBarLink href="/">Contact</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarEnd>
      </>
    ),
  },
};
