/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { Icon } from '@rijkshuisstijl-community/icon-react/no-side-effects';
import { LinkButton } from '@rijkshuisstijl-community/link-button-react/no-side-effects';
import clsx from 'clsx';
import { ComponentPropsWithRef, CSSProperties, HTMLAttributes, PropsWithChildren, useId } from 'react';
import { setAnchorFallback } from './anchorFallback';
import { hidePopoverOnBlur } from './hidePopoverOnBlur';
export interface NavigationBarItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Blijft op smalle schermen zichtbaar in de balk in plaats van in het menu. */
  persistOnSmallViewport?: boolean;
}

export const NavigationBarItem = ({ className, persistOnSmallViewport = false, ...restProps }: NavigationBarItemProps) => (
  <li
    {...restProps}
    className={clsx('rhc-nav-bar__item', persistOnSmallViewport && 'rhc-nav-bar__item--persistent', className)}
  />
);

NavigationBarItem.displayName = 'NavigationBarItem';

export type NavigationBarListProps = ComponentPropsWithRef<'ul'>;

/** Items aan het begin van de balk. */
export const NavigationBarStart = ({ className, ...restProps }: NavigationBarListProps) => (
  <ul {...restProps} className={clsx('rhc-nav-bar__list', 'rhc-nav-bar__list--start', className)} />
);

NavigationBarStart.displayName = 'NavigationBarStart';

/** Items aan het einde van de balk. */
export const NavigationBarEnd = ({ className, ...restProps }: NavigationBarListProps) => (
  <ul {...restProps} className={clsx('rhc-nav-bar__list', 'rhc-nav-bar__list--end', className)} />
);

NavigationBarEnd.displayName = 'NavigationBarEnd';

export interface NavigationBarProps extends ComponentPropsWithRef<'nav'> {
  /** Toegankelijke naam van de menuknop op smalle schermen. */
  toggleLabel?: string;
}

/** Root component voor de navigatie balk, dit regelt ook de hamburger menu op kleine viewports */
export const NavigationBar = ({
  ref,
  children,
  className,
  toggleLabel = 'Menu',
  style,
  'aria-label': ariaLabel = 'Hoofdnavigatie',
  ...restProps
}: PropsWithChildren<NavigationBarProps>) => {
  const id = `rhc-nav-bar-${useId().replaceAll(':', '')}`;
  const menuId = `${id}-menu`;

  return (
    <nav
      aria-label={ariaLabel}
      className={clsx('rhc-nav-bar', className)}
      ref={ref}
      style={{ '--rhc-nav-bar-anchor': `--${id}`, ...style } as CSSProperties}
      {...restProps}
    >
      <div
        className="rhc-nav-bar__menu"
        id={menuId}
        popover="auto"
        onBlur={hidePopoverOnBlur}
        onToggle={setAnchorFallback}
      >
        {/* Hamburger menu op mobile eerst in de DOM, zodat Tab na het openen de items in gaat; CSS zet hem achteraan. */}
        <LinkButton className="rhc-nav-bar__toggle rhc-nav-bar__link" popoverTarget={menuId}>
          <Icon className="rhc-nav-bar__toggle-icon-open" icon="menu" />
          <Icon className="rhc-nav-bar__toggle-icon-close" icon="kruis" />
          <span className="rhc-nav-bar__toggle-label">{toggleLabel}</span>
        </LinkButton>
        {children}
      </div>
    </nav>
  );
};

NavigationBar.displayName = 'NavigationBar';
