import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger' | 'outline' | 'ghost' | 'festive';
export type ControlSize = 'sm' | 'md' | 'lg';

interface ButtonOwnProps {
  /** Visual style. `festive` adds the theme's stripe and a sheen on hover. Defaults to `primary`. */
  variant?: ButtonVariant;
  size?: ControlSize;
  /** Stretch to the width of the container. */
  block?: boolean;
  /** An icon before the label. */
  icon?: ReactNode;
  /** An icon after the label. */
  iconEnd?: ReactNode;
}

export interface ButtonProps extends ButtonOwnProps, ButtonHTMLAttributes<HTMLButtonElement> {
  /** Show a spinner and ignore clicks. The button stays focusable and keeps its label. */
  loading?: boolean;
}

function buttonClass({ variant = 'primary', size = 'md', block }: ButtonOwnProps, className?: string): string {
  return cx(
    'fui-button',
    variant !== 'primary' && `fui-button--${variant}`,
    size !== 'md' && `fui-button--${size}`,
    block && 'fui-button--block',
    className,
  );
}

function ButtonContent({ icon, iconEnd, children }: Pick<ButtonOwnProps, 'icon' | 'iconEnd'> & { children?: ReactNode }) {
  return (
    <>
      {icon ? (
        <span className="fui-button__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children !== undefined && children !== null ? <span className="fui-button__label">{children}</span> : null}
      {iconEnd ? (
        <span className="fui-button__icon" aria-hidden="true">
          {iconEnd}
        </span>
      ) : null}
    </>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, block, icon, iconEnd, loading = false, className, children, type = 'button', onClick, ...rest },
  ref,
) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };
  return (
    <button
      ref={ref}
      type={type}
      className={buttonClass({ variant, size, block }, className)}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={handleClick}
      {...rest}
    >
      {loading ? <span className="fui-spinner fui-spinner--sm fui-spinner--inherit" aria-hidden="true" /> : null}
      <ButtonContent icon={icon} iconEnd={iconEnd}>
        {children}
      </ButtonContent>
    </button>
  );
});

export interface ButtonLinkProps extends ButtonOwnProps, AnchorHTMLAttributes<HTMLAnchorElement> {}

/** A link that looks like a button. Use it for navigation; use `Button` for actions. */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(
  { variant, size, block, icon, iconEnd, className, children, ...rest },
  ref,
) {
  return (
    <a ref={ref} className={buttonClass({ variant, size, block }, className)} {...rest}>
      <ButtonContent icon={icon} iconEnd={iconEnd}>
        {children}
      </ButtonContent>
    </a>
  );
});

export interface IconButtonProps extends Omit<ButtonProps, 'icon' | 'iconEnd' | 'block' | 'children'> {
  /** The accessible name. Required, because the button has no visible text. */
  label: string;
  /** The icon. */
  children: ReactNode;
  /** A circular button. */
  round?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, round, variant = 'ghost', className, children, ...rest },
  ref,
) {
  return (
    <Button
      ref={ref}
      variant={variant}
      aria-label={label}
      className={cx('fui-icon-button', round && 'fui-icon-button--round', className)}
      icon={children}
      {...rest}
    />
  );
});

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the group for assistive technology. */
  label?: string;
}

export function ButtonGroup({ label, className, ...rest }: ButtonGroupProps) {
  return <div role="group" aria-label={label} className={cx('fui-button-group', className)} {...rest} />;
}
