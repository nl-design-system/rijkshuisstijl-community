import {
  Icon,
  Logo,
  NavigationBar,
  NavigationBarEnd,
  NavigationBarItem,
  NavigationBarLink,
  NavigationBarStart,
  PageHeader,
} from '@rijkshuisstijl-community/components-react/no-side-effects';
import './Header.css';

export function Header() {
  return (
    <PageHeader>
      <Logo organisation="Rijkshuisstijl Community" subtitle="bij NL Design System">
        <Icon icon="nederland-map" />
      </Logo>
      <NavigationBar>
        <NavigationBarStart>
          <NavigationBarItem>
            <NavigationBarLink href="/">Homepage</NavigationBarLink>
          </NavigationBarItem>
          <NavigationBarItem>
            <NavigationBarLink href="/">Componenten</NavigationBarLink>
          </NavigationBarItem>
          <NavigationBarItem>
            <NavigationBarLink href="/">Voorbeelden</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarStart>
        <NavigationBarEnd>
          <NavigationBarItem>
            <NavigationBarLink href="/">Figma</NavigationBarLink>
          </NavigationBarItem>
          <NavigationBarItem>
            <NavigationBarLink href="/">Github</NavigationBarLink>
          </NavigationBarItem>
          <NavigationBarItem>
            <NavigationBarLink href="/">Storybook</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarEnd>
      </NavigationBar>
    </PageHeader>
  );
}
