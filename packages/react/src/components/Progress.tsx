import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Current value. Omit, or set `indeterminate`, when progress is unknown. */
  value?: number;
  max?: number;
  /** Visible label. Without it, pass `aria-label`. */
  label?: ReactNode;
  /** Show the percentage beside the label. */
  showValue?: boolean;
  variant?: 'primary' | 'success' | 'accent';
  size?: 'md' | 'lg';
  /** The theme's stripes, moving while decorative motion is allowed. */
  striped?: boolean;
  indeterminate?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  variant = 'primary',
  size = 'md',
  striped,
  indeterminate,
  className,
  style,
  'aria-label': ariaLabel,
  ...rest
}: ProgressBarProps) {
  const unknown = indeterminate || value === undefined;
  const percent = unknown ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  const rounded = Math.round(percent);
  return (
    <div
      className={cx(
        'fui-progress',
        variant !== 'primary' && `fui-progress--${variant}`,
        size === 'lg' && 'fui-progress--lg',
        striped && 'fui-progress--striped',
        unknown && 'fui-progress--indeterminate',
        className,
      )}
      style={{ ...style, '--fui-progress': percent } as CSSProperties}
      {...rest}
    >
      {label || showValue ? (
        <div className="fui-progress__header" aria-hidden="true">
          <span>{label}</span>
          {showValue && !unknown ? <span className="fui-progress__value">{rounded}%</span> : null}
        </div>
      ) : null}
      <div
        className="fui-progress__track"
        role="progressbar"
        aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={unknown ? undefined : rounded}
      >
        <div className="fui-progress__bar" />
      </div>
    </div>
  );
}

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Announced to assistive technology. Defaults to `Loading`. Pass an empty string for a purely decorative spinner. */
  label?: string;
  /** Use the surrounding text colour instead of the theme's primary colour. */
  inherit?: boolean;
}

/** A six-armed snowflake that turns. With decorative motion off it pulses gently instead. */
export function Spinner({ size = 'md', label = 'Loading', inherit, className, ...rest }: SpinnerProps) {
  const classes = cx('fui-spinner', size !== 'md' && `fui-spinner--${size}`, inherit && 'fui-spinner--inherit', className);
  if (!label) return <span className={classes} aria-hidden="true" {...rest} />;
  return (
    <span role="status" {...rest}>
      <span className={classes} aria-hidden="true" />
      <span className="fui-sr-only">{label}</span>
    </span>
  );
}

export interface LoadingProps extends HTMLAttributes<HTMLDivElement> {
  /** Visible text beside the spinner. Defaults to `Loading…`. */
  label?: ReactNode;
  size?: SpinnerProps['size'];
  /** Put the text under the spinner. */
  stacked?: boolean;
}

/** A spinner with visible text, announced politely. */
export function Loading({ label = 'Loading…', size = 'md', stacked, className, ...rest }: LoadingProps) {
  return (
    <div role="status" className={cx('fui-loading', stacked && 'fui-loading--stacked', className)} {...rest}>
      <Spinner size={size} label="" />
      <span>{label}</span>
    </div>
  );
}

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'text' | 'circle' | 'block';
  /** Any CSS length. Numbers are pixels. */
  width?: number | string;
  /** Any CSS length. Numbers are pixels. */
  height?: number | string;
  /** Render several text lines; the last one is shorter. */
  lines?: number;
}

/**
 * A placeholder for content that is loading. Skeletons are hidden from
 * assistive technology; mark the region they stand in for with
 * `aria-busy="true"`.
 */
export function Skeleton({ variant = 'text', width, height, lines = 1, className, style, ...rest }: SkeletonProps) {
  const classes = cx('fui-skeleton', `fui-skeleton--${variant}`, className);
  if (variant === 'text' && lines > 1) {
    return (
      <span aria-hidden="true" className="fui-stack fui-gap-2" {...rest}>
        {Array.from({ length: lines }, (_, index) => (
          <span
            key={index}
            className={classes}
            style={{ ...style, inlineSize: index === lines - 1 ? '62%' : width, blockSize: height }}
          />
        ))}
      </span>
    );
  }
  return <span aria-hidden="true" className={classes} style={{ ...style, inlineSize: width, blockSize: height }} {...rest} />;
}
