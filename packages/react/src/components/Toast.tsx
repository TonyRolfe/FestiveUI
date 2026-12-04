import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cx } from '@festive-ui/core';
import type { StatusVariant } from './Feedback';

export interface ToastOptions {
  title?: ReactNode;
  /** The message. */
  body?: ReactNode;
  variant?: StatusVariant | 'neutral';
  /**
   * Milliseconds before the toast closes itself. `0` keeps it until it is
   * dismissed. Defaults to the provider's duration. Toasts with an action
   * should not time out.
   */
  duration?: number;
  /** A button or link inside the toast. */
  action?: ReactNode;
  /** Replace an existing toast with the same id instead of adding another. */
  id?: string;
}

interface ToastRecord extends ToastOptions {
  id: string;
}

export interface ToastApi {
  /** Show a toast. Returns its id. */
  toast: (options: ToastOptions | string) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export interface ToastProviderProps {
  children?: ReactNode;
  /** Corner of the viewport. Defaults to `bottom-end`. */
  placement?: 'bottom-end' | 'bottom-start' | 'bottom-center' | 'top-end' | 'top-start' | 'top-center';
  /** Default lifetime in milliseconds. Defaults to 6000. */
  duration?: number;
  /** Most toasts shown at once; older ones are dropped. Defaults to 4. */
  max?: number;
  /** Render the region in the normal flow instead of fixed to the viewport. */
  inline?: boolean;
  /** Accessible name of the region. Defaults to `Notifications`. */
  label?: string;
  /** Accessible name of each close button. Defaults to `Dismiss`. */
  closeLabel?: string;
}

function ToastItem({
  record,
  defaultDuration,
  closeLabel,
  onDismiss,
}: {
  record: ToastRecord;
  defaultDuration: number;
  closeLabel: string;
  onDismiss: (id: string) => void;
}) {
  const duration = record.duration ?? defaultDuration;
  const [paused, setPaused] = useState(false);
  // The timer restarts when the pointer or focus leaves, so a toast is never
  // lost while someone is reading or operating it (WCAG 2.2.1).
  useEffect(() => {
    if (!duration || paused) return undefined;
    const timer = setTimeout(() => onDismiss(record.id), duration);
    return () => clearTimeout(timer);
  }, [duration, paused, onDismiss, record.id]);

  const variant = record.variant ?? 'neutral';
  return (
    <li
      className={cx('fui-toast', variant !== 'neutral' && `fui-toast--${variant}`)}
      // Errors interrupt; everything else waits for a pause in speech.
      role={variant === 'danger' ? 'alert' : 'status'}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="fui-toast__content">
        {record.title ? <p className="fui-toast__title">{record.title}</p> : null}
        {record.body ? <div className="fui-toast__body">{record.body}</div> : null}
        {record.action}
      </div>
      <button type="button" className="fui-close" aria-label={closeLabel} onClick={() => onDismiss(record.id)} />
    </li>
  );
}

let toastCounter = 0;

/**
 * Holds the toast list and renders the region. The region is rendered in
 * place (not in a portal), so toasts inherit the holiday theme around the
 * provider.
 */
export function ToastProvider({
  children,
  placement = 'bottom-end',
  duration = 6000,
  max = 4,
  inline = false,
  label = 'Notifications',
  closeLabel = 'Dismiss',
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const maxRef = useRef(max);
  useEffect(() => {
    maxRef.current = max;
  }, [max]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      toast: (options) => {
        const normalised: ToastOptions = typeof options === 'string' ? { body: options } : options;
        const id = normalised.id ?? `fui-toast-${++toastCounter}`;
        setToasts((current) => [...current.filter((item) => item.id !== id), { ...normalised, id }].slice(-maxRef.current));
        return id;
      },
      dismiss,
      clear: () => setToasts([]),
    }),
    [dismiss],
  );

  const [vertical, horizontal] = placement.split('-') as ['bottom' | 'top', 'end' | 'start' | 'center'];

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ol
        className={cx(
          'fui-toast-region',
          vertical === 'top' && 'fui-toast-region--top',
          horizontal !== 'end' && `fui-toast-region--${horizontal}`,
          inline && 'fui-toast-region--inline',
        )}
        aria-label={label}
      >
        {toasts.map((record) => (
          <ToastItem
            key={record.id}
            record={record}
            defaultDuration={duration}
            closeLabel={closeLabel}
            onDismiss={dismiss}
          />
        ))}
      </ol>
    </ToastContext.Provider>
  );
}

/** Show and dismiss toasts. Must be used under a `ToastProvider`. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast must be used inside a <ToastProvider>.');
  return api;
}
