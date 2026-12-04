import { useEffect, useMemo, useState } from 'react';
import type { HTMLAttributes } from 'react';
import { cx } from '@festive-ui/core';
import { useHolidayTheme } from '../provider';

export interface CountdownProps extends HTMLAttributes<HTMLDivElement> {
  /** Instant to count down to. Defaults to the active theme's countdown target for the current year. */
  target?: Date | null;
  /** Visible label above the units. */
  label?: string;
  /** Compact spacing. */
  compact?: boolean;
  /** Called once when the countdown reaches zero. */
  onComplete?: () => void;
}

interface Parts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function partsUntil(target: Date, now: Date): Parts {
  const ms = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(ms / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: ms === 0,
  };
}

/** A live countdown to a holiday moment. Updates once a second; no animation loops. */
export function Countdown({ target, label, compact, onComplete, className, ...rest }: CountdownProps) {
  const theme = useHolidayTheme();
  const resolvedTarget = useMemo(() => {
    if (target !== undefined) return target;
    const year = new Date().getFullYear();
    return theme?.countdown?.target(year) ?? null;
  }, [target, theme]);
  const resolvedLabel = label ?? theme?.countdown?.label ?? 'Countdown';

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!resolvedTarget) return undefined;
    const tick = () => setNow(new Date());
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [resolvedTarget]);

  const parts = resolvedTarget ? partsUntil(resolvedTarget, now) : null;

  useEffect(() => {
    if (parts?.done) onComplete?.();
  }, [parts?.done, onComplete]);

  if (!resolvedTarget || !parts) return null;

  const units = [
    { name: 'Days', value: parts.days },
    { name: 'Hours', value: parts.hours },
    { name: 'Minutes', value: parts.minutes },
    { name: 'Seconds', value: parts.seconds },
  ];

  return (
    <div
      className={cx('fui-countdown', compact && 'fui-countdown--compact', className)}
      role="timer"
      aria-live="polite"
      aria-atomic="true"
      {...rest}
    >
      <p className="fui-countdown__label">{resolvedLabel}</p>
      <div className="fui-countdown__units">
        {units.map((unit) => (
          <div className="fui-countdown__unit" key={unit.name}>
            <span className="fui-countdown__value">{String(unit.value).padStart(2, '0')}</span>
            <span className="fui-countdown__name">{unit.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
