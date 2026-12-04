import { createElement, forwardRef, useId, useState } from 'react';
import type { AnchorHTMLAttributes, ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

/* App shell ---------------------------------------------------------------- */

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** The top bar, usually a `Navbar`. */
  top?: ReactNode;
  /** The side navigation, usually a `Sidebar`. It moves above the content in narrow containers. */
  sidebar?: ReactNode;
  /** A footer under the content. */
  footer?: ReactNode;
  /** Props for the `<main>` element, such as an `id` for a skip link. */
  mainProps?: HTMLAttributes<HTMLElement>;
}

/** Page frame: top bar, sidebar and main content. It adapts to its own width, not the viewport's. */
export function AppShell({ top, sidebar, footer, mainProps, className, children, ...rest }: AppShellProps) {
  return (
    <div className={cx('fui-shell', className)} {...rest}>
      {top ? <div className="fui-shell__top">{top}</div> : null}
      <div className="fui-shell__body">
        {sidebar}
        <main {...mainProps} className={cx('fui-shell__main', mainProps?.className)}>
          {children}
        </main>
      </div>
      {footer}
    </div>
  );
}

/* Navbar --------------------------------------------------------------------- */

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  /** Product name or logo. */
  brand?: ReactNode;
  /** Link for the brand. Without it the brand is plain text. */
  brandHref?: string;
  /** Controls at the end of the bar: buttons, a theme switcher, an avatar. */
  actions?: ReactNode;
  /** `primary` fills the bar with the theme's primary colour. */
  variant?: 'surface' | 'primary';
  /** Stick to the top of the scroll container. */
  sticky?: boolean;
  /** Collapse links and actions behind a menu button when the bar is narrow. Defaults to true. */
  collapsible?: boolean;
  /** Accessible name of the navigation landmark. Defaults to `Main`. */
  label?: string;
  /** Accessible name of the menu button. Defaults to `Menu`. */
  menuLabel?: string;
  /** `NavbarLink` elements. */
  children?: ReactNode;
}

export function Navbar({
  brand,
  brandHref,
  actions,
  variant = 'surface',
  sticky,
  collapsible = true,
  label = 'Main',
  menuLabel = 'Menu',
  className,
  children,
  ...rest
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const navId = `fui-${useId()}-nav`;
  return (
    <header
      className={cx(
        'fui-navbar',
        variant === 'primary' && 'fui-navbar--primary',
        sticky && 'fui-navbar--sticky',
        collapsible && 'fui-navbar--collapsible',
        className,
      )}
      data-open={open || undefined}
      {...rest}
    >
      {brand ? (
        brandHref ? (
          <a className="fui-navbar__brand" href={brandHref}>
            {brand}
          </a>
        ) : (
          <span className="fui-navbar__brand">{brand}</span>
        )
      ) : null}
      {collapsible ? (
        <button
          type="button"
          className="fui-navbar__toggle"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen((value) => !value)}
        />
      ) : null}
      <nav className="fui-navbar__nav" id={navId} aria-label={label}>
        {children}
      </nav>
      {actions ? <div className="fui-navbar__actions">{actions}</div> : null}
    </header>
  );
}

export interface NavbarLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the link for the current page. */
  current?: boolean;
}

export const NavbarLink = forwardRef<HTMLAnchorElement, NavbarLinkProps>(function NavbarLink(
  { current, className, children, ...rest },
  ref,
) {
  return (
    <a ref={ref} className={cx('fui-navbar__link', className)} aria-current={current ? 'page' : undefined} {...rest}>
      {children}
    </a>
  );
});

/* Sidebar ------------------------------------------------------------------- */

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Accessible name of the navigation landmark. Defaults to `Sections`. */
  label?: string;
}

export function Sidebar({ label = 'Sections', className, ...rest }: SidebarProps) {
  return <nav className={cx('fui-sidebar', className)} aria-label={label} {...rest} />;
}

export interface SidebarSectionProps extends HTMLAttributes<HTMLDivElement> {
  /** Heading shown above the items. */
  heading?: ReactNode;
}

export function SidebarSection({ heading, className, children, ...rest }: SidebarSectionProps) {
  const headingId = `fui-${useId()}-heading`;
  return (
    <div className={cx('fui-sidebar__section', className)} {...rest}>
      {heading ? (
        <p className="fui-sidebar__heading" id={headingId}>
          {heading}
        </p>
      ) : null}
      <ul className="fui-sidebar__list" aria-labelledby={heading ? headingId : undefined}>
        {children}
      </ul>
    </div>
  );
}

export interface SidebarItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the item for the current page. */
  current?: boolean;
  icon?: ReactNode;
  /** Trailing content such as a count badge. */
  meta?: ReactNode;
  /** Called on activation. Without `href` the item renders as a button. */
  onSelect?: () => void;
}

export function SidebarItem({ current, icon, meta, onSelect, href, className, children, onClick, ...rest }: SidebarItemProps) {
  const content = (
    <>
      {icon ? (
        <span className="fui-sidebar__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {meta ? <span className="fui-sidebar__meta">{meta}</span> : null}
    </>
  );
  return (
    <li>
      {href !== undefined ? (
        <a
          className={cx('fui-sidebar__item', className)}
          href={href}
          aria-current={current ? 'page' : undefined}
          onClick={(event) => {
            onClick?.(event);
            onSelect?.();
          }}
          {...rest}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          className={cx('fui-sidebar__item', className)}
          aria-current={current ? 'true' : undefined}
          onClick={onSelect}
        >
          {content}
        </button>
      )}
    </li>
  );
}

/* Page header ---------------------------------------------------------------- */

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Small text above the title, such as a section name. */
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Buttons aligned to the end. */
  actions?: ReactNode;
  /** A festive banner using the theme's hero gradient. */
  banner?: boolean;
  /** Heading level of the title. Defaults to 1. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Element to render. Defaults to `header`. */
  as?: ElementType;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  banner,
  level = 1,
  as = 'header',
  className,
  children,
  ...rest
}: PageHeaderProps) {
  return createElement(
    as,
    { className: cx('fui-header', banner && 'fui-header--banner', className), ...rest },
    <div className="fui-header__text">
      {eyebrow ? <p className="fui-header__eyebrow">{eyebrow}</p> : null}
      {createElement(`h${level}`, { className: 'fui-header__title' }, title)}
      {subtitle ? <p className="fui-header__subtitle">{subtitle}</p> : null}
      {children}
    </div>,
    actions ? <div className="fui-header__actions">{actions}</div> : null,
  );
}

/* Footer --------------------------------------------------------------------- */

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Links shown at the end, as `Link` elements. */
  links?: ReactNode;
}

export function Footer({ links, className, children, ...rest }: FooterProps) {
  return (
    <footer className={cx('fui-footer', className)} {...rest}>
      <div>{children}</div>
      {links ? <div className="fui-footer__links">{links}</div> : null}
    </footer>
  );
}

/* Link ----------------------------------------------------------------------- */

export const Link = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function Link(
  { className, children, ...rest },
  ref,
) {
  return (
    <a ref={ref} className={cx('fui-link', className)} {...rest}>
      {children}
    </a>
  );
});

/* Breadcrumbs ---------------------------------------------------------------- */

export interface BreadcrumbItem {
  label: ReactNode;
  /** Omit on the last item, which is the current page. */
  href?: string;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: readonly BreadcrumbItem[];
  /** Accessible name of the landmark. Defaults to `Breadcrumb`. */
  label?: string;
}

export function Breadcrumbs({ items, label = 'Breadcrumb', className, ...rest }: BreadcrumbsProps) {
  return (
    <nav className={cx('fui-breadcrumb', className)} aria-label={label} {...rest}>
      <ol className="fui-breadcrumb__list">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li className="fui-breadcrumb__item" key={index}>
              {item.href && !last ? (
                <a className="fui-breadcrumb__link" href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span aria-current={last ? 'page' : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
