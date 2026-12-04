import { createContext, forwardRef, useContext, useEffect, useId, useRef } from 'react';
import type { ChangeEvent, FieldsetHTMLAttributes, InputHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '@festive-ui/core';

interface ChoiceOwnProps {
  /** Visible label. Without it, give the control an `aria-label`. */
  label?: ReactNode;
  /** Help text shown under the label. */
  hint?: ReactNode;
  /** Classes for the wrapping `<label>`. */
  choiceClassName?: string;
}

type NativeInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>;

function Choice({
  control,
  label,
  hint,
  hintId,
  className,
}: {
  control: ReactNode;
  label?: ReactNode;
  hint?: ReactNode;
  hintId: string;
  className?: string;
}) {
  if (!label && !hint) return <>{control}</>;
  return (
    <label className={cx('fui-choice', className)}>
      {control}
      <span className="fui-choice__label">
        {label}
        {hint ? (
          <span className="fui-choice__hint" id={hintId}>
            {hint}
          </span>
        ) : null}
      </span>
    </label>
  );
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}

export interface CheckboxProps extends ChoiceOwnProps, NativeInputProps {
  /** Show the mixed state, for a parent of partly selected items. */
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, hint, choiceClassName, indeterminate = false, className, 'aria-describedby': describedBy, ...rest },
  ref,
) {
  const hintId = `fui-${useId()}-hint`;
  const inner = useRef<HTMLInputElement | null>(null);
  // `indeterminate` exists only as a DOM property, never as an attribute.
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <Choice
      label={label}
      hint={hint}
      hintId={hintId}
      className={choiceClassName}
      control={
        <input
          ref={(node) => {
            inner.current = node;
            assignRef(ref, node);
          }}
          type="checkbox"
          className={cx('fui-checkbox', className)}
          aria-describedby={cx(describedBy, hint ? hintId : undefined) || undefined}
          {...rest}
        />
      }
    />
  );
});

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  onChange: ((value: string, event: ChangeEvent<HTMLInputElement>) => void) | undefined;
  disabled: boolean | undefined;
  controlled: boolean;
  defaultValue: string | undefined;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioProps extends ChoiceOwnProps, NativeInputProps {
  value: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, hint, choiceClassName, className, value, name, checked, defaultChecked, disabled, onChange, 'aria-describedby': describedBy, ...rest },
  ref,
) {
  const hintId = `fui-${useId()}-hint`;
  const group = useContext(RadioGroupContext);
  const checkedProps = group
    ? group.controlled
      ? { checked: group.value === value }
      : { defaultChecked: group.defaultValue === value }
    : { checked, defaultChecked };
  return (
    <Choice
      label={label}
      hint={hint}
      hintId={hintId}
      className={choiceClassName}
      control={
        <input
          ref={ref}
          type="radio"
          className={cx('fui-radio', className)}
          name={group?.name ?? name}
          value={value}
          disabled={disabled ?? group?.disabled}
          aria-describedby={cx(describedBy, hint ? hintId : undefined) || undefined}
          onChange={(event) => {
            onChange?.(event);
            group?.onChange?.(value, event);
          }}
          {...checkedProps}
          {...rest}
        />
      }
    />
  );
});

export interface ChoiceGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> {
  /** The question the group answers. Rendered as the fieldset's legend. */
  legend: ReactNode;
  /** Lay the choices out in a row that wraps. */
  inline?: boolean;
}

/** A fieldset for related checkboxes or switches. */
export function ChoiceGroup({ legend, inline, className, children, ...rest }: ChoiceGroupProps) {
  return (
    <fieldset className={cx('fui-choice-group', inline && 'fui-choice-group--inline', className)} {...rest}>
      <legend className="fui-choice-group__legend">{legend}</legend>
      {children}
    </fieldset>
  );
}

export interface RadioGroupProps extends ChoiceGroupProps {
  /** Shared `name` for the radios. Generated when omitted. */
  name?: string;
  /** The selected value, when controlled. */
  value?: string;
  /** The initially selected value, when uncontrolled. */
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
}

/** A group of `Radio` controls sharing a name. Arrow keys move between them natively. */
export function RadioGroup({ name, value, defaultValue, onChange, disabled, children, ...rest }: RadioGroupProps) {
  const auto = useId();
  return (
    <ChoiceGroup disabled={disabled} {...rest}>
      <RadioGroupContext.Provider
        value={{
          name: name ?? `fui-radio-${auto}`,
          value,
          onChange,
          disabled,
          controlled: value !== undefined,
          defaultValue,
        }}
      >
        {children}
      </RadioGroupContext.Provider>
    </ChoiceGroup>
  );
}

export interface SwitchProps extends ChoiceOwnProps, NativeInputProps {}

/** An on/off control that takes effect immediately. For a choice submitted with a form, use `Checkbox`. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, hint, choiceClassName, className, 'aria-describedby': describedBy, ...rest },
  ref,
) {
  const hintId = `fui-${useId()}-hint`;
  return (
    <Choice
      label={label}
      hint={hint}
      hintId={hintId}
      className={choiceClassName}
      control={
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className={cx('fui-switch', className)}
          aria-describedby={cx(describedBy, hint ? hintId : undefined) || undefined}
          {...rest}
        />
      }
    />
  );
});
