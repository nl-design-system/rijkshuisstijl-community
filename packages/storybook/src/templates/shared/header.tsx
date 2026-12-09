'use client';

import {
  Icon,
  Logo,
  NavigationBar,
  NavigationBarEnd,
  NavigationBarItem,
  NavigationBarLink,
  NavigationBarStart,
  PageHeader,
  Separator,
  SkipLink,
} from '@rijkshuisstijl-community/components-react';
import { CSSProperties } from 'react';

export function SharedHeader() {
  const items = [
    {
      href: '/',
      label: 'Homepage',
    },
    {
      href: '/componenten/',
      label: 'Componenten',
    },
    {
      href: '/design-tokens/',
      label: 'Design Tokens',
    },
    {
      href: '/voorbeelden/',
      label: 'Voorbeelden',
    },
  ].map(({ ...props }) => ({
    ...props,
    id: props.href,
  }));

  const endItems = [
    {
      target: '_blank',
      href: 'https://www.figma.com/design/Q5Imc7Xi9KnBQhcYI3Hytj/NL-Design-System---Bibliotheek---Rijkshuisstijl-Community',
      label: 'Figma',
    },
    {
      target: '_blank',
      href: 'https://github.com/nl-design-system/rijkshuisstijl-community',
      label: 'GitHub',
    },
    { target: '_blank', href: 'https://rijkshuisstijl-community.vercel.app/', label: 'Storybook' },
  ];

  return (
    <PageHeader>
      <div className="rhc-page-section">
        <div className="rhc-page-section__content">
          <SkipLink className="rhc-skip-link--visible-on-focus" href="#main" id="top">
            Ga naar hoofdinhoud
          </SkipLink>
          <Logo organisation="Rijkshuisstijl Community" subtitle="NL Design System">
            <Icon className="dutch-map" icon="nederland-map" />
          </Logo>
          <NavigationBar>
            <NavigationBarStart>
              {items.map((item) => (
                <NavigationBarItem key={item.label}>
                  <NavigationBarLink {...item}>{item.label}</NavigationBarLink>
                </NavigationBarItem>
              ))}
            </NavigationBarStart>
            <NavigationBarEnd>
              {endItems.map((item) => (
                <NavigationBarItem key={item.label}>
                  <NavigationBarLink {...item}>{item.label}</NavigationBarLink>
                </NavigationBarItem>
              ))}
            </NavigationBarEnd>
          </NavigationBar>
          <Separator
            style={
              {
                '--utrecht-space-around': 0,
                borderBlockColor: 'var(--basis-color-accent-1-bg-subtle)',
              } as CSSProperties
            }
          />
        </div>
      </div>
    </PageHeader>
  );
}

export default SharedHeader;
