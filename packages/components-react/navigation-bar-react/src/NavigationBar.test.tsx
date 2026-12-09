import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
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
} from '.';

describe('NavigationBar', () => {
  it('renders a navigation landmark with a default label', () => {
    render(<NavigationBar />);

    expect(screen.getByRole('navigation', { name: 'Hoofdnavigatie' })).toBeInTheDocument();
  });

  it('accepts a custom aria-label and className on the root', () => {
    render(<NavigationBar aria-label="Dataregister" className="custom-class" />);

    expect(screen.getByRole('navigation', { name: 'Dataregister' })).toHaveClass('rhc-nav-bar', 'custom-class');
  });

  it('renders start and end links in separate lists', () => {
    render(
      <NavigationBar>
        <NavigationBarStart>
          <NavigationBarItem>
            <NavigationBarLink href="#">Start Item</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarStart>
        <NavigationBarEnd>
          <NavigationBarItem>
            <NavigationBarLink href="#">End Item</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarEnd>
      </NavigationBar>,
    );

    const [startList, endList] = screen.getAllByRole('list');
    expect(startList).toHaveClass('rhc-nav-bar__list--start');
    expect(startList).toContainElement(screen.getByRole('link', { name: 'Start Item' }));
    expect(endList).toHaveClass('rhc-nav-bar__list--end');
    expect(endList).toContainElement(screen.getByRole('link', { name: 'End Item' }));
  });

  it('renders a menu toggle that targets the menu popover', () => {
    const { container } = render(<NavigationBar toggleLabel="Open menu" />);

    const menu = container.querySelector('.rhc-nav-bar__menu');
    expect(menu).toHaveAttribute('popover', 'auto');

    const toggle = screen.getByRole('button', { name: 'Open menu' });
    expect(toggle).toHaveAttribute('popovertarget', menu?.id);
  });

  it('passes className to a nav bar item', () => {
    render(
      <NavigationBar>
        <NavigationBarStart>
          <NavigationBarItem className="custom-class">
            <NavigationBarLink href="#">Item</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarStart>
      </NavigationBar>,
    );

    expect(screen.getByRole('listitem')).toHaveClass('rhc-nav-bar__item', 'custom-class');
  });

  it('marks the identity as persistent by default', () => {
    render(
      <NavigationBar>
        <NavigationBarStart>
          <NavigationBarIdentity href="/">Identity</NavigationBarIdentity>
        </NavigationBarStart>
      </NavigationBar>,
    );

    expect(screen.getByRole('listitem')).toHaveClass('rhc-nav-bar__item--persistent');
  });

  it('marks a nav bar item as persistent when requested', () => {
    render(
      <NavigationBar>
        <NavigationBarStart>
          <NavigationBarItem persistOnSmallViewport>
            <NavigationBarLink href="#">Item</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarStart>
      </NavigationBar>,
    );

    expect(screen.getByRole('listitem')).toHaveClass('rhc-nav-bar__item--persistent');
  });

  it('wires a mega menu trigger and close button to the panel by id', () => {
    const { container } = render(
      <NavigationBar>
        <NavigationBarStart>
          <NavigationBarMegaMenu>
            <NavigationBarMegaMenuTrigger target="onderwerpen">Onderwerpen</NavigationBarMegaMenuTrigger>
            <NavigationBarMegaMenuPanel id="onderwerpen">
              <NavigationBarMegaMenuTagline>Mega menu content</NavigationBarMegaMenuTagline>
              <NavigationBarMegaMenuSeparator />
              <NavigationBarMegaMenuClose target="onderwerpen" />
            </NavigationBarMegaMenuPanel>
          </NavigationBarMegaMenu>
        </NavigationBarStart>
      </NavigationBar>,
    );

    const panel = container.querySelector('#onderwerpen');
    expect(panel).toHaveClass('rhc-nav-bar__megamenu-panel');
    expect(panel).toHaveAttribute('popover', 'auto');
    expect(panel).toHaveTextContent('Mega menu content');
    expect(panel?.querySelector('.rhc-nav-bar__megamenu-separator')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Onderwerpen' })).toHaveAttribute('popovertarget', 'onderwerpen');

    const close = screen.getByRole('button', { name: 'Sluiten' });
    expect(close).toHaveAttribute('popovertarget', 'onderwerpen');
    expect(close).toHaveAttribute('popovertargetaction', 'hide');
  });

  it('closes the open mega menu panel when keyboard focus leaves it', () => {
    const { container } = render(
      <NavigationBar>
        <NavigationBarStart>
          <NavigationBarMegaMenu>
            <NavigationBarMegaMenuTrigger target="onderwerpen">Onderwerpen</NavigationBarMegaMenuTrigger>
            <NavigationBarMegaMenuPanel id="onderwerpen">
              <NavigationBarLink href="#binnen">Binnen</NavigationBarLink>
            </NavigationBarMegaMenuPanel>
          </NavigationBarMegaMenu>
        </NavigationBarStart>
        <NavigationBarEnd>
          <NavigationBarItem>
            <NavigationBarLink href="#buiten">Buiten</NavigationBarLink>
          </NavigationBarItem>
        </NavigationBarEnd>
      </NavigationBar>,
    );

    const panel = container.querySelector<HTMLElement>('#onderwerpen')!;
    // jsdom heeft geen Popover API: simuleer een open paneel.
    panel.matches = (selector: string) => selector === ':popover-open';
    panel.hidePopover = vi.fn();

    const inside = screen.getByRole('link', { name: 'Binnen' });

    fireEvent.focusOut(inside, { relatedTarget: screen.getByRole('button', { name: 'Onderwerpen' }) });
    expect(panel.hidePopover).not.toHaveBeenCalled();

    fireEvent.focusOut(inside, { relatedTarget: screen.getByRole('link', { name: 'Buiten' }) });
    expect(panel.hidePopover).toHaveBeenCalledTimes(1);
  });
});

afterEach(() => cleanup());
