import { createElement, type JSX } from 'react';
import { iconRegistry } from './registry';
import type { IconProps } from './types';

export interface HolidayIconProps extends IconProps {
  /** Icon name, for example `star-of-bethlehem`. See the icon catalogue. */
  name: string;
}

const warned = new Set<string>();

/**
 * Render an icon by name.
 *
 *   <HolidayIcon name="star-of-bethlehem" size={48} animated />
 *
 * Convenient when the name is data. It includes the whole library; import
 * individual icons (`import { StarOfBethlehem } from '@festive-ui/icons'`)
 * when bundle size matters.
 */
export function HolidayIcon({ name, ...props }: HolidayIconProps): JSX.Element | null {
  const Icon = iconRegistry[name];
  if (!Icon) {
    if (!warned.has(name)) {
      warned.add(name);
      console.warn(`FestiveUI: unknown icon "${name}".`);
    }
    return null;
  }
  return createElement(Icon, props);
}
