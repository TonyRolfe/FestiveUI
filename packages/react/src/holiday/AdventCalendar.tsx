import { useMemo, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';
import type { CalendarSpec } from '@festive-ui/themes';
import { useHolidayTheme } from '../provider';

export interface AdventCalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Calendar spec. Defaults to the active theme's `calendar`. */
  calendar?: CalendarSpec;
  /** Contents revealed behind each door, keyed by 1-based day number. */
  reveals?: Record<number, ReactNode>;
  /** Open doors, when controlled. */
  open?: readonly number[];
  /** Initially open doors, when uncontrolled. */
  defaultOpen?: readonly number[];
  onOpenChange?: (open: number[]) => void;
  /** The current day number (1-based). Doors after this are disabled. */
  today?: number;
}

/** A grid of doors for Advent or any counted holiday sequence. */
export function AdventCalendar({
  calendar,
  reveals,
  open,
  defaultOpen = [],
  onOpenChange,
  today,
  className,
  ...rest
}: AdventCalendarProps) {
  const theme = useHolidayTheme();
  const spec = calendar ?? theme?.calendar;
  const [internal, setInternal] = useState<readonly number[]>(defaultOpen);
  const opened = open ?? internal;

  const days = useMemo(() => {
    if (!spec) return [];
    if (Array.isArray(spec.days)) return spec.days.map((label, index) => ({ day: index + 1, label }));
    return Array.from({ length: spec.days }, (_, index) => ({ day: index + 1, label: String(index + 1) }));
  }, [spec]);

  if (!spec) return null;

  const toggle = (day: number) => {
    const next = opened.includes(day) ? opened.filter((item) => item !== day) : [...opened, day];
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  return (
    <div className={cx('fui-calendar', className)} {...rest}>
      <h3 className="fui-calendar__title">{spec.label}</h3>
      <div className="fui-calendar__grid">
        {days.map(({ day, label }) => {
          const isOpen = opened.includes(day);
          const locked = today !== undefined && day > today;
          return (
            <button
              key={day}
              type="button"
              className="fui-calendar__door"
              data-open={isOpen || undefined}
              data-today={today === day || undefined}
              disabled={locked}
              aria-expanded={isOpen}
              aria-label={isOpen ? `Day ${day}, open` : `Open day ${day}`}
              onClick={() => toggle(day)}
            >
              <span className="fui-calendar__door-number">{label}</span>
              {isOpen ? <span className="fui-calendar__reveal">{reveals?.[day] ?? '✦'}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
