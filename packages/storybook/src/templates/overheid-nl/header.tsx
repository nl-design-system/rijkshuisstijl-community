import {
  Icon,
  Logo,
  NavigationBar,
  NavigationBarEnd,
  NavigationBarIdentity,
  NavigationBarItem,
  NavigationBarLink,
  NavigationBarMegaMenu,
  NavigationBarMegaMenuClose,
  NavigationBarMegaMenuPanel,
  NavigationBarMegaMenuTrigger,
  NavigationBarStart,
  PageHeader,
  Separator,
} from '@rijkshuisstijl-community/components-react';
import OverheidNlLanguageNavigation from './language-navigation';
import megaMenuContent from './megamenu-content';
import './header-overheid-nl.css';

const Header = () => (
  <PageHeader className="overheid-nl-header">
    <div className="rhc-page-section">
      <div className="rhc-page-section__content">
        <Logo organisation="Organisatie" subtitle="Wat wij doen">
          <Icon className="dutch-map" icon="nederland-map" />
        </Logo>
        <NavigationBar aria-label="Overheid.nl">
          <NavigationBarStart>
            <NavigationBarIdentity primary href="/">
              Overheid.nl
            </NavigationBarIdentity>
            <NavigationBarMegaMenu>
              <div className="rhc-backdrop" />
              <NavigationBarMegaMenuTrigger target="onderwerpen">
                Kies een onderwerp of dienst
              </NavigationBarMegaMenuTrigger>
              <NavigationBarMegaMenuPanel id="onderwerpen">
                {megaMenuContent}
                <NavigationBarMegaMenuClose target="onderwerpen" />
              </NavigationBarMegaMenuPanel>
            </NavigationBarMegaMenu>
          </NavigationBarStart>
          <NavigationBarEnd className="overheid-nl-primary-navigation-bar-end">
            <NavigationBarItem>
              <OverheidNlLanguageNavigation />
            </NavigationBarItem>
            <NavigationBarItem>
              <NavigationBarLink href="/" iconEnd={<Icon icon="comment" />}>
                Contact
              </NavigationBarLink>
            </NavigationBarItem>
          </NavigationBarEnd>
        </NavigationBar>
        <Separator className="overheid-nl-nav-bar__separator" />
        <NavigationBar aria-label="Dataregister">
          <NavigationBarStart>
            <NavigationBarIdentity href="/">Dataregister</NavigationBarIdentity>
            <NavigationBarItem>
              <NavigationBarLink href="/">Data</NavigationBarLink>
            </NavigationBarItem>
            <NavigationBarItem>
              <NavigationBarLink href="/">Impact</NavigationBarLink>
            </NavigationBarItem>
            <NavigationBarItem>
              <NavigationBarLink current href="/">
                Voorbeeldpagina
              </NavigationBarLink>
            </NavigationBarItem>
          </NavigationBarStart>
          <NavigationBarEnd>
            <NavigationBarItem className="overheid-nl-header__button-item overheid-nl-header__button-item--secondary">
              <NavigationBarLink href="/" icon={<Icon icon="zoek" />}>
                Zoeken
              </NavigationBarLink>
            </NavigationBarItem>
            <NavigationBarItem className="overheid-nl-header__button-item overheid-nl-header__button-item--primary">
              <NavigationBarLink href="/" icon={<Icon icon="inloggen" />}>
                Inloggen
              </NavigationBarLink>
            </NavigationBarItem>
          </NavigationBarEnd>
        </NavigationBar>
      </div>
    </div>
  </PageHeader>
);

export default Header;
