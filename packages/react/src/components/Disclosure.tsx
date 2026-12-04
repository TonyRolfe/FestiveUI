import { createElement, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { cx } from '@festive-ui/core';

/* Tabs ----------------------------------------------------------------------- */

export interface TabItem {
  id: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: readonly TabItem[];
  /** The selected tab id, when controlled. */
  value?: string;
  /** The initially selected tab id, when uncontrolled. Defaults to the first enabled tab. */
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Accessible name of the tab list. */
  label: string;
  variant?: 'underline' | 'pills';
  /**
   * `automatic` selects a tab as soon as it receives focus (the default,
   * right when panels render instantly). `manual` waits for Enter or Space.
   */
  activation?: 'automatic' | 'manual';
  /** Keep every panel mounted and hide the inactive ones, preserving their state. */
  keepMounted?: boolean;
}

/**
 * Tabs following the WAI-ARIA tabs pattern: one tab stop, arrow keys move
 * between tabs, Home and End jump to the ends.
 */
export function Tabs({
  items,
  value,
  defaultValue,
  onChange,
  label,
  variant = 'underline',
  activation = 'automatic',
  keepMounted = false,
  className,
  ...rest
}: TabsProps) {
  const baseId = `fui-${useId()}`;
  const firstEnabled = items.find((item) => !item.disabled)?.id;
  const [internal, setInternal] = useState(defaultValue ?? firstEnabled);
  const selected = value ?? internal;
  const tabs = useRef(new Map<string, HTMLButtonElement>());

  const select = (id: string) => {
    if (value === undefined) setInternal(id);
    if (id !== selected) onChange?.(id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const enabled = items.filter((item) => !item.disabled);
    const focused = enabled.findIndex((item) => tabs.current.get(item.id) === document.activeElement);
    if (focused < 0) return;
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    let next = -1;
    if (event.key === 'ArrowRight') next = focused + (rtl ? -1 : 1);
    else if (event.key === 'ArrowLeft') next = focused + (rtl ? 1 : -1);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = enabled.length - 1;
    else return;
    event.preventDefault();
    const target = enabled[(next + enabled.length) % enabled.length];
    if (!target) return;
    tabs.current.get(target.id)?.focus();
    if (activation === 'automatic') select(target.id);
  };

  return (
    <div className={cx('fui-tabs', variant === 'pills' && 'fui-tabs--pills', className)} {...rest}>
      {/* The key handler is on the tablist because focus is always on one of its tabs. */}
      {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus */}
      <div className="fui-tabs__list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((item) => (
          <button
            key={item.id}
            ref={(node) => {
              if (node) tabs.current.set(item.id, node);
              else tabs.current.delete(item.id);
            }}
            type="button"
            role="tab"
            className="fui-tabs__tab"
            id={`${baseId}-tab-${item.id}`}
            aria-selected={item.id === selected}
            aria-controls={`${baseId}-panel-${item.id}`}
            tabIndex={item.id === selected ? 0 : -1}
            disabled={item.disabled}
            onClick={() => select(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => {
        const active = item.id === selected;
        if (!active && !keepMounted) return null;
        return (
          <div
            key={item.id}
            role="tabpanel"
            className="fui-tabs__panel"
            id={`${baseId}-panel-${item.id}`}
            aria-labelledby={`${baseId}-tab-${item.id}`}
            hidden={!active}
            // A panel is a tab stop so keyboard users can reach content that has no focusable element.
            tabIndex={0}
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
}

/* Accordion ------------------------------------------------------------------ */

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: readonly AccordionItem[];
  /** Allow several sections open at once. */
  multiple?: boolean;
  /** Open section ids, when controlled. */
  value?: readonly string[];
  /** Initially open section ids, when uncontrolled. */
  defaultValue?: readonly string[];
  onChange?: (open: string[]) => void;
  /** Heading level of each section title. Choose the one that fits the page outline. Defaults to 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

/** Sections that expand and collapse. Each header is a real heading containing a button. */
export function Accordion({
  items,
  multiple = false,
  value,
  defaultValue = [],
  onChange,
  headingLevel = 3,
  className,
  ...rest
}: AccordionProps) {
  const baseId = `fui-${useId()}`;
  const [internal, setInternal] = useState<readonly string[]>(defaultValue);
  const open = value ?? internal;

  const toggle = (id: string) => {
    const next = open.includes(id) ? open.filter((item) => item !== id) : multiple ? [...open, id] : [id];
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div className={cx('fui-accordion', className)} {...rest}>
      {items.map((item) => {
        const expanded = open.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div className="fui-accordion__item" key={item.id}>
            {createElement(
              `h${headingLevel}`,
              { className: 'fui-accordion__heading' },
              <button
                type="button"
                className="fui-accordion__trigger"
                id={triggerId}
                aria-expanded={expanded}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <span className="fui-accordion__chevron" aria-hidden="true" />
              </button>,
            )}
            {/* Closed panels are `visibility: hidden` in CSS, which removes them from the tab order and the accessibility tree. */}
            <div
              className="fui-accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={expanded || undefined}
            >
              <div className="fui-accordion__content">
                <div className="fui-accordion__inner">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
