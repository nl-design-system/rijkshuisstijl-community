/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { Button, ButtonProps } from '@rijkshuisstijl-community/button-react/no-side-effects';
import { Icon } from '@rijkshuisstijl-community/icon-react/no-side-effects';
import { LinkButton, LinkButtonProps } from '@rijkshuisstijl-community/link-button-react/no-side-effects';
import { Paragraph, ParagraphProps } from '@rijkshuisstijl-community/paragraph-react/no-side-effects';
import { Separator, SeparatorProps } from '@rijkshuisstijl-community/separator-react/no-side-effects';
import clsx from 'clsx';
import { ComponentPropsWithRef, FocusEvent, ReactNode, ToggleEvent } from 'react';
import { setAnchorFallback } from './anchorFallback';
import { hidePopoverOnBlur } from './hidePopoverOnBlur';

/** `Omit` per lid van een union, zodat een discriminated union intact blijft. */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type NavigationBarMegaMenuProps = ComponentPropsWithRef<'li'>;

export const NavigationBarMegaMenu = ({ className, ...restProps }: NavigationBarMegaMenuProps) => (
  <li {...restProps} className={clsx('rhc-nav-bar__item', 'rhc-nav-bar__megamenu-item', className)} />
);

NavigationBarMegaMenu.displayName = 'NavigationBarMegaMenu';

export interface NavigationBarMegaMenuTriggerProps extends Omit<LinkButtonProps, 'popoverTarget'> {
  /** De `id` van het `NavigationBarMegaMenuPanel` dat deze knop opent. */
  target: string;
}

/** De knop die het paneel opent en sluit. Het icoon wisselt via CSS mee met de open-state. */
export const NavigationBarMegaMenuTrigger = ({ target, className, children, ...restProps }: NavigationBarMegaMenuTriggerProps) => (
  <LinkButton
    {...restProps}
    className={clsx('rhc-nav-bar__link', 'rhc-nav-bar__megamenu-trigger', className)}
    popoverTarget={target}
  >
    <Icon className="rhc-nav-bar__megamenu-icon-open" icon="menu" />
    <Icon className="rhc-nav-bar__megamenu-icon-close" icon="kruis" />
    <span className="rhc-nav-bar__label">{children}</span>
  </LinkButton>
);

NavigationBarMegaMenuTrigger.displayName = 'NavigationBarMegaMenuTrigger';

export interface NavigationBarMegaMenuPanelProps extends ComponentPropsWithRef<'div'> {
  /** Uniek id, waarnaar `target` van de Trigger en Close verwijst. */
  id: string;
}

/** Het uitklappaneel met de inhoud van het megamenu. Sluit als de focus het paneel verlaat. */
export const NavigationBarMegaMenuPanel = ({
  id,
  className,
  children,
  onBlur,
  onToggle,
  ...restProps
}: NavigationBarMegaMenuPanelProps) => (
  <div
    {...restProps}
    className={clsx('rhc-nav-bar__megamenu-panel', className)}
    id={id}
    popover="auto"
    onBlur={(event: FocusEvent<HTMLDivElement>) => {
      onBlur?.(event);
      hidePopoverOnBlur(event);
    }}
    onToggle={(event: ToggleEvent<HTMLDivElement>) => {
      onToggle?.(event);
      setAnchorFallback(event);
    }}
  >
    <div className="rhc-nav-bar__megamenu">{children}</div>
  </div>
);

NavigationBarMegaMenuPanel.displayName = 'NavigationBarMegaMenuPanel';

/** De Close heeft altijd children (standaard icoon + "Sluiten"), dus geen `label`. */
export type NavigationBarMegaMenuCloseProps = DistributiveOmit<
  Exclude<ButtonProps, { label: ReactNode }>,
  'label' | 'popoverTarget' | 'popoverTargetAction'
> & {
  /** De `id` van het `NavigationBarMegaMenuPanel` dat deze knop sluit. */
  target: string;
};

/** Sluitknop voor in het paneel. Alleen zichtbaar op brede schermen. */
export const NavigationBarMegaMenuClose = ({ target, className, children, ...restProps }: NavigationBarMegaMenuCloseProps) => (
  <Button
    purpose="subtle"
    {...restProps}
    className={clsx('rhc-nav-bar__megamenu-close', className)}
    popoverTarget={target}
    popoverTargetAction="hide"
  >
    {children ?? (
      <>
        <Icon icon="kruis" />
        Sluiten
      </>
    )}
  </Button>
);

NavigationBarMegaMenuClose.displayName = 'NavigationBarMegaMenuClose';

export type NavigationBarMegaMenuTaglineProps = ParagraphProps;

/** Optionele introductietekst boven de inhoud van het megamenu. */
export const NavigationBarMegaMenuTagline = ({ className, ...restProps }: NavigationBarMegaMenuTaglineProps) => (
  <Paragraph {...restProps} className={clsx('rhc-nav-bar__megamenu-tagline', className)} />
);

NavigationBarMegaMenuTagline.displayName = 'NavigationBarMegaMenuTagline';

export type NavigationBarMegaMenuSeparatorProps = SeparatorProps;

/** Scheidingslijn, bijvoorbeeld tussen de tagline en de rest van de inhoud. */
export const NavigationBarMegaMenuSeparator = ({ className, ...restProps }: NavigationBarMegaMenuSeparatorProps) => (
  <Separator {...restProps} className={clsx('rhc-nav-bar__megamenu-separator', className)} />
);

NavigationBarMegaMenuSeparator.displayName = 'NavigationBarMegaMenuSeparator';
