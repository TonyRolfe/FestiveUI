import { createElement, forwardRef } from 'react';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

type DivProps = HTMLAttributes<HTMLDivElement>;

export interface ContainerProps extends DivProps {
  /** Maximum width: 40rem, 56rem, 72rem (default) or 88rem. `fluid` removes the limit. */
  size?: 'sm' | 'md' | 'default' | 'lg' | 'fluid';
}

/** Centres content and caps its width. It is also a container-query container. */
export function Container({ size = 'default', className, ...rest }: ContainerProps) {
  return <div className={cx('fui-container', size !== 'default' && `fui-container--${size}`, className)} {...rest} />;
}

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** `raised` adds a shadow; `flat` removes the border. */
  variant?: 'outlined' | 'raised' | 'flat';
  /** Lift on hover and show a focus ring. Use when the whole card is a link or button. */
  interactive?: boolean;
  /** A band of the theme's accent colour along the top edge. */
  accent?: boolean;
  /** The theme's stripe pattern along the top edge, instead of a plain accent band. */
  striped?: boolean;
  /** Element to render. Defaults to `div`; use `article`, `section`, `li` or `a` where it fits. */
  as?: ElementType;
}

export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { variant = 'outlined', interactive, accent, striped, as = 'div', className, ...rest },
  ref,
) {
  return createElement(as, {
    ref,
    className: cx(
      'fui-card',
      variant !== 'outlined' && `fui-card--${variant}`,
      interactive && 'fui-card--interactive',
      (accent || striped) && 'fui-card--accent',
      striped && 'fui-card--striped',
      className,
    ),
    ...rest,
  });
});

export function CardMedia({ className, ...rest }: DivProps) {
  return <div className={cx('fui-card__media', className)} {...rest} />;
}

export function CardHeader({ className, ...rest }: DivProps) {
  return <div className={cx('fui-card__header', className)} {...rest} />;
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Choose the one that fits the page outline. Defaults to 3. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export function CardTitle({ level = 3, className, ...rest }: CardTitleProps) {
  return createElement(`h${level}`, { className: cx('fui-card__title', className), ...rest });
}

export function CardSubtitle({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('fui-card__subtitle', className)} {...rest} />;
}

export function CardBody({ className, ...rest }: DivProps) {
  return <div className={cx('fui-card__body', className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: DivProps) {
  return <div className={cx('fui-card__footer', className)} {...rest} />;
}

export interface StatProps extends DivProps {
  label: ReactNode;
  value: ReactNode;
  /** Change since the last period, for example `+12%`. */
  delta?: ReactNode;
  /** Direction of the change. Sets the colour and an arrow; the text should still state it. */
  trend?: 'up' | 'down';
}

/** A labelled figure for dashboards. */
export function Stat({ label, value, delta, trend, className, ...rest }: StatProps) {
  return (
    <div className={cx('fui-stat', className)} {...rest}>
      <span className="fui-stat__label">{label}</span>
      <span className="fui-stat__value">{value}</span>
      {delta ? <span className={cx('fui-stat__delta', trend && `fui-stat__delta--${trend}`)}>{delta}</span> : null}
    </div>
  );
}

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  /** `ribbon` uses the theme's stripe pattern. */
  variant?: 'solid' | 'dashed' | 'ribbon';
  orientation?: 'horizontal' | 'vertical';
  /** A small sparkle at the centre of the line. */
  ornament?: boolean;
  /** Optional short text at the centre of the line, such as "or". */
  children?: ReactNode;
}

export function Divider({
  variant = 'solid',
  orientation = 'horizontal',
  ornament,
  className,
  children,
  ...rest
}: DividerProps) {
  const vertical = orientation === 'vertical';
  return (
    <div
      role="separator"
      aria-orientation={vertical ? 'vertical' : undefined}
      className={cx(
        'fui-divider',
        variant !== 'solid' && `fui-divider--${variant}`,
        vertical && 'fui-divider--vertical',
        className,
      )}
      {...rest}
    >
      {vertical ? null : (
        <>
          {ornament ? <span className="fui-divider__ornament" aria-hidden="true" /> : null}
          {children}
        </>
      )}
    </div>
  );
}
