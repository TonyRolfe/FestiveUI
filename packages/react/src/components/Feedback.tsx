import { createElement } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

export type StatusVariant = 'info' | 'success' | 'warning' | 'danger';

/* Alert ---------------------------------------------------------------------- */

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** `festive` is a seasonal announcement in the theme's colours. Defaults to `info`. */
  variant?: StatusVariant | 'festive';
  title?: ReactNode;
  /** Buttons or links under the message. */
  actions?: ReactNode;
  /** Shows a close button and is called when it is activated. */
  onClose?: () => void;
  /** Accessible name of the close button. Defaults to `Dismiss`. */
  closeLabel?: string;
  /**
   * How the alert is announced when it appears. Defaults to `alert` for
   * `danger` and `warning` (announced immediately) and `status` otherwise
   * (announced politely). Use `none` for content present at page load.
   */
  live?: 'alert' | 'status' | 'none';
}

/** An inline message. The icon is drawn in CSS and the variant is never conveyed by colour alone. */
export function Alert({
  variant = 'info',
  title,
  actions,
  onClose,
  closeLabel = 'Dismiss',
  live,
  className,
  children,
  ...rest
}: AlertProps) {
  const announce = live ?? (variant === 'danger' || variant === 'warning' ? 'alert' : 'status');
  return (
    <div
      className={cx('fui-alert', variant !== 'info' && `fui-alert--${variant}`, className)}
      role={announce === 'none' ? undefined : announce}
      {...rest}
    >
      <span className="fui-alert__icon" aria-hidden="true" />
      <div className="fui-alert__content">
        {title ? <p className="fui-alert__title">{title}</p> : null}
        {children ? <div className="fui-alert__body">{children}</div> : null}
        {actions ? <div className="fui-alert__actions">{actions}</div> : null}
      </div>
      {onClose ? <button type="button" className="fui-close" aria-label={closeLabel} onClick={onClose} /> : null}
    </div>
  );
}

/* Empty state, success message, error page ----------------------------------- */

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** An icon or illustration shown in a round badge above the title. */
  art?: ReactNode;
  title: ReactNode;
  /** Buttons or links under the description. */
  actions?: ReactNode;
  variant?: 'neutral' | 'success' | 'danger';
  /** Heading level of the title. Defaults to 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/** What to show when there is nothing to show: a short explanation and a way forward. */
export function EmptyState({
  art,
  title,
  actions,
  variant = 'neutral',
  level = 2,
  className,
  children,
  ...rest
}: EmptyStateProps) {
  return (
    <div className={cx('fui-empty', variant !== 'neutral' && `fui-empty--${variant}`, className)} {...rest}>
      {art ? (
        <div className="fui-empty__art" aria-hidden="true">
          {art}
        </div>
      ) : null}
      {createElement(`h${level}`, { className: 'fui-empty__title' }, title)}
      {children ? <div className="fui-empty__body">{children}</div> : null}
      {actions ? <div className="fui-empty__actions">{actions}</div> : null}
    </div>
  );
}

export type SuccessMessageProps = Omit<EmptyStateProps, 'variant'>;

/** Confirms that something worked. Announced politely when it appears. */
export function SuccessMessage(props: SuccessMessageProps) {
  return <EmptyState role="status" {...props} variant="success" />;
}

export interface ErrorPageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The status code or a short token such as `404`. Decorative; the title carries the meaning. */
  code?: ReactNode;
  title: ReactNode;
  /** Buttons or links, such as a way home. */
  actions?: ReactNode;
  /** Heading level of the title. Defaults to 1. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/** A full-page error: a large status code, a plain explanation and a way out. */
export function ErrorPage({ code, title, actions, level = 1, className, children, ...rest }: ErrorPageProps) {
  return (
    <div className={cx('fui-error-page', className)} {...rest}>
      <div className="fui-empty">
        {code ? (
          <p className="fui-error-page__code" aria-hidden="true">
            {code}
          </p>
        ) : null}
        {createElement(`h${level}`, { className: 'fui-empty__title' }, title)}
        {children ? <div className="fui-empty__body">{children}</div> : null}
        {actions ? <div className="fui-empty__actions">{actions}</div> : null}
      </div>
    </div>
  );
}
