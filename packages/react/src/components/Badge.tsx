import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

export type BadgeVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** A filled badge with stronger emphasis. */
  solid?: boolean;
  /** A compact pill for a number. */
  count?: boolean;
  /** Show a status dot before the text. */
  dot?: boolean;
}

export function Badge({ variant = 'primary', solid, count, dot, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cx(
        'fui-badge',
        variant !== 'primary' && `fui-badge--${variant}`,
        solid && 'fui-badge--solid',
        count && 'fui-badge--count',
        className,
      )}
      {...rest}
    >
      {dot ? <span className="fui-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onToggle'> {
  /** Makes the chip a toggle and sets its pressed state. */
  selected?: boolean;
  /** Called with the next state when a toggle chip is activated. */
  onToggle?: (selected: boolean) => void;
  /** Shows a remove button and is called when it is activated. */
  onRemove?: () => void;
  /** Accessible name of the remove button. Defaults to `Remove` followed by the chip's text. */
  removeLabel?: string;
  icon?: ReactNode;
}

/**
 * A compact label. With `selected` or `onClick` it is a button; with
 * `onRemove` it is a static label followed by a remove button; otherwise it
 * is plain text.
 */
export function Chip({
  selected,
  onToggle,
  onRemove,
  removeLabel,
  icon,
  className,
  children,
  onClick,
  disabled,
  ...rest
}: ChipProps) {
  const content = (
    <>
      {icon ? (
        <span className="fui-chip__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </>
  );

  if (onRemove) {
    return (
      <span className={cx('fui-chip', 'fui-chip--removable', selected && 'fui-chip--selected', className)}>
        {content}
        <button type="button" className="fui-chip__remove" aria-label={removeLabel ?? (typeof children === 'string' ? `Remove ${children}` : 'Remove')}
          disabled={disabled} onClick={onRemove} />
      </span>
    );
  }

  const interactive = selected !== undefined || onToggle !== undefined || onClick !== undefined;
  if (!interactive) return <span className={cx('fui-chip', className)}>{content}</span>;

  const toggle = selected !== undefined || onToggle !== undefined;
  return (
    <button
      type="button"
      className={cx('fui-chip', className)}
      aria-pressed={toggle ? !!selected : undefined}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        onToggle?.(!selected);
      }}
      {...rest}
    >
      {content}
    </button>
  );
}

export interface ChipGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the group for assistive technology. */
  label?: string;
}

export function ChipGroup({ label, className, ...rest }: ChipGroupProps) {
  return <div role="group" aria-label={label} className={cx('fui-chip-group', className)} {...rest} />;
}
