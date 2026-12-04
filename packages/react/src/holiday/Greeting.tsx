import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';
import { useHolidayTheme } from '../provider';

export interface GreetingBannerProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Eyebrow above the greeting. */
  eyebrow?: ReactNode;
  /** Main greeting. Defaults to the active theme's greeting. */
  title?: ReactNode;
  /** Supporting copy under the greeting. */
  body?: ReactNode;
  /** Buttons or links under the body. */
  actions?: ReactNode;
  /** Atmosphere / effect children rendered behind the text. */
  atmosphere?: ReactNode;
}

/** Full-bleed greeting strip that uses the theme's hero gradient. */
export function GreetingBanner({
  eyebrow,
  title,
  body,
  actions,
  atmosphere,
  className,
  children,
  ...rest
}: GreetingBannerProps) {
  const theme = useHolidayTheme();
  const resolvedTitle = title ?? theme?.greeting ?? 'Happy holidays';

  return (
    <section className={cx('fui-greeting-banner', className)} {...rest}>
      {atmosphere}
      {eyebrow ? <p className="fui-greeting-banner__eyebrow">{eyebrow}</p> : null}
      <h1 className="fui-greeting-banner__title">{resolvedTitle}</h1>
      {body ? <p className="fui-greeting-banner__body">{body}</p> : null}
      {actions ? <div className="fui-greeting-banner__actions">{actions}</div> : null}
      {children}
    </section>
  );
}

export interface GreetingCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** CSS art or other media above the title. */
  art?: ReactNode;
  title?: ReactNode;
  body?: ReactNode;
  footer?: ReactNode;
  /** Candy-stripe accent along the top edge. */
  striped?: boolean;
}

/** A greeting card surface for cards, letters and shareable holiday notes. */
export function GreetingCard({
  art,
  title,
  body,
  footer,
  striped,
  className,
  children,
  ...rest
}: GreetingCardProps) {
  const theme = useHolidayTheme();
  const resolvedTitle = title ?? theme?.greeting ?? 'Happy holidays';

  return (
    <article className={cx('fui-greeting-card', striped && 'fui-greeting-card--striped', className)} {...rest}>
      {art ? <div className="fui-greeting-card__art">{art}</div> : null}
      <h2 className="fui-greeting-card__title">{resolvedTitle}</h2>
      {body ? <p className="fui-greeting-card__body">{body}</p> : null}
      {children}
      {footer ? <div className="fui-greeting-card__footer">{footer}</div> : null}
    </article>
  );
}
