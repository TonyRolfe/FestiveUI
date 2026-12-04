import { forwardRef, useId, useState } from 'react';
import type { CSSProperties, ChangeEvent, InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange'> {
  /** Visible label. Without it, give the control an `aria-label`. */
  label?: ReactNode;
  min?: number;
  max?: number;
  step?: number;
  /** The value, when controlled. */
  value?: number;
  /** The initial value, when uncontrolled. */
  defaultValue?: number;
  onChange?: (value: number, event: ChangeEvent<HTMLInputElement>) => void;
  /** Show the current value beside the label. */
  showValue?: boolean;
  /** Format the value for display and for assistive technology, for example as a level name. */
  formatValue?: (value: number) => string;
  /** Labels shown under the track, spread evenly from minimum to maximum. */
  marks?: readonly ReactNode[];
  /** Classes for the wrapper around label, slider and marks. */
  fieldClassName?: string;
}

/** A native range input, styled. Keyboard, touch and screen-reader behaviour are the browser's own. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {
    label,
    min = 0,
    max = 100,
    step = 1,
    value,
    defaultValue,
    onChange,
    showValue = false,
    formatValue,
    marks,
    fieldClassName,
    className,
    style,
    id,
    ...rest
  },
  ref,
) {
  const auto = useId();
  const controlId = id ?? `fui-${auto}`;
  const [internal, setInternal] = useState(defaultValue ?? (min + max) / 2);
  const current = value ?? internal;
  const fill = max > min ? ((current - min) / (max - min)) * 100 : 0;
  const text = formatValue ? formatValue(current) : String(current);

  const input = (
    <input
      ref={ref}
      id={controlId}
      type="range"
      className={cx('fui-slider', className)}
      min={min}
      max={max}
      step={step}
      {...(value !== undefined ? { value } : { defaultValue: defaultValue ?? internal })}
      aria-valuetext={formatValue ? text : undefined}
      style={{ ...style, '--fui-slider-fill': `${Math.min(100, Math.max(0, fill))}%` } as CSSProperties}
      onChange={(event) => {
        const next = Number(event.target.value);
        if (value === undefined) setInternal(next);
        onChange?.(next, event);
      }}
      {...rest}
    />
  );

  if (!label && !marks) return input;
  return (
    <div className={cx('fui-field', fieldClassName)}>
      {label ? (
        <label className="fui-field__label" htmlFor={controlId}>
          {label}
          {showValue ? (
            <output className="fui-progress__value" htmlFor={controlId}>
              {' '}
              {text}
            </output>
          ) : null}
        </label>
      ) : null}
      {input}
      {marks ? (
        <div className="fui-slider-scale" aria-hidden="true">
          {marks.map((mark, index) => (
            <span key={index}>{mark}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
});
