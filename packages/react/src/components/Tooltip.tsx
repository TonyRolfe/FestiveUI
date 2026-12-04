import { cloneElement, isValidElement, useId, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactElement, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

export interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'content'> {
  /** The tooltip text. Keep it short; it supplements the trigger's own label. */
  content: ReactNode;
  /** Where the bubble appears relative to the trigger. Defaults to `top`. */
  placement?: 'top' | 'bottom' | 'start' | 'end';
  /** Force the bubble open, for documentation and tests. */
  open?: boolean;
  /** One focusable element, such as a button or link. */
  children: ReactElement;
}

/**
 * A tooltip shown on hover and on keyboard focus. Showing and hiding is
 * CSS; this component links the bubble to its trigger for screen readers
 * and lets Escape dismiss it without moving focus (WCAG 1.4.13).
 */
export function Tooltip({ content, placement = 'top', open, className, children, ...rest }: TooltipProps) {
  const id = `fui-${useId()}-tip`;
  const [dismissed, setDismissed] = useState(false);
  const trigger = isValidElement<{ 'aria-describedby'?: string }>(children)
    ? cloneElement(children, {
        'aria-describedby': cx(children.props['aria-describedby'], id),
      })
    : children;
  return (
    // Wrapper is not itself a control; keyboard handling only dismisses the bubble (WCAG 1.4.13).
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- Escape dismiss lives on the hover/focus host
    <span
      className={cx('fui-tooltip', placement !== 'top' && `fui-tooltip--${placement}`, className)}
      data-open={open || undefined}
      data-dismissed={dismissed || undefined}
      onKeyDown={(event: KeyboardEvent<HTMLSpanElement>) => {
        if (event.key === 'Escape') setDismissed(true);
      }}
      onPointerLeave={() => setDismissed(false)}
      onBlur={() => setDismissed(false)}
      {...rest}
    >
      {trigger}
      <span className="fui-tooltip__bubble" role="tooltip" id={id}>
        {content}
      </span>
    </span>
  );
}
