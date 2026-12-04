import { forwardRef, useId } from 'react';
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { cx } from '@festive-ui/core';
import type { ControlSize } from './Button';

export interface FieldProps {
  /** Visible label. Without it, give the control an `aria-label`. */
  label?: ReactNode;
  /** Help text shown under the control. */
  hint?: ReactNode;
  /** Error message. Marks the control invalid and is announced with it. */
  error?: ReactNode;
  /** Classes for the wrapper around label, control and messages. */
  fieldClassName?: string;
}

interface FieldIds {
  id: string;
  describedBy: string | undefined;
  invalid: true | undefined;
}

/** Wire a label, hint and error to one control. */
function useField(
  { hint, error }: FieldProps,
  id: string | undefined,
  describedBy: string | undefined,
): FieldIds & { hintId: string; errorId: string } {
  const auto = useId();
  const controlId = id ?? `fui-${auto}`;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;
  const ids = [describedBy, hint ? hintId : undefined, error ? errorId : undefined].filter(Boolean).join(' ');
  return { id: controlId, describedBy: ids || undefined, invalid: error ? true : undefined, hintId, errorId };
}

function FieldShell({
  label,
  hint,
  error,
  required,
  fieldClassName,
  ids,
  children,
}: FieldProps & { required?: boolean; ids: ReturnType<typeof useField>; children: ReactNode }) {
  if (!label && !hint && !error) return <>{children}</>;
  return (
    <div className={cx('fui-field', fieldClassName)}>
      {label ? (
        <label className="fui-field__label" htmlFor={ids.id}>
          {label}
          {required ? (
            <span className="fui-field__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {children}
      {hint ? (
        <p className="fui-field__hint" id={ids.hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="fui-field__error" id={ids.errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface TextInputProps extends FieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: ControlSize;
  /** Content shown inside the control before the text, such as an icon or a unit. */
  startAdornment?: ReactNode;
  /** Content shown inside the control after the text. */
  endAdornment?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  {
    label,
    hint,
    error,
    fieldClassName,
    size = 'md',
    startAdornment,
    endAdornment,
    className,
    id,
    type = 'text',
    'aria-describedby': describedBy,
    ...rest
  },
  ref,
) {
  const ids = useField({ hint, error }, id, describedBy);
  const input = (
    <input
      ref={ref}
      id={ids.id}
      type={type}
      className={cx('fui-input', size !== 'md' && `fui-input--${size}`, className)}
      aria-describedby={ids.describedBy}
      aria-invalid={ids.invalid}
      {...rest}
    />
  );
  return (
    <FieldShell label={label} hint={hint} error={error} required={rest.required} fieldClassName={fieldClassName} ids={ids}>
      {startAdornment || endAdornment ? (
        <div className="fui-input-group">
          {startAdornment ? <span className="fui-input-group__adornment">{startAdornment}</span> : null}
          {input}
          {endAdornment ? <span className="fui-input-group__adornment">{endAdornment}</span> : null}
        </div>
      ) : (
        input
      )}
    </FieldShell>
  );
});

export interface TextAreaProps extends FieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, hint, error, fieldClassName, className, id, rows = 4, 'aria-describedby': describedBy, ...rest },
  ref,
) {
  const ids = useField({ hint, error }, id, describedBy);
  return (
    <FieldShell label={label} hint={hint} error={error} required={rest.required} fieldClassName={fieldClassName} ids={ids}>
      <textarea
        ref={ref}
        id={ids.id}
        rows={rows}
        className={cx('fui-textarea', className)}
        aria-describedby={ids.describedBy}
        aria-invalid={ids.invalid}
        {...rest}
      />
    </FieldShell>
  );
});

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps extends FieldProps, Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: ControlSize;
  /** Options to render. Alternatively pass `<option>` elements as children. */
  options?: readonly SelectOption[];
  /** A disabled first option shown while nothing is chosen. */
  placeholder?: string;
}

/** A native select, styled. Native selects are the most accessible and work on every device. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    hint,
    error,
    fieldClassName,
    size = 'md',
    options,
    placeholder,
    className,
    id,
    children,
    'aria-describedby': describedBy,
    ...rest
  },
  ref,
) {
  const ids = useField({ hint, error }, id, describedBy);
  return (
    <FieldShell label={label} hint={hint} error={error} required={rest.required} fieldClassName={fieldClassName} ids={ids}>
      <div className={cx('fui-select', size !== 'md' && `fui-select--${size}`)}>
        <select
          ref={ref}
          id={ids.id}
          className={cx('fui-select__control', className)}
          aria-describedby={ids.describedBy}
          aria-invalid={ids.invalid}
          {...rest}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options?.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
          {children}
        </select>
      </div>
    </FieldShell>
  );
});
