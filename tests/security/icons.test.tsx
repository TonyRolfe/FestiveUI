import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { HolidayIcon, getIcon } from '@festive-ui/icons';

describe('icon lookup security', () => {
  it.each(['toString', 'constructor', '__proto__', 'hasOwnProperty'])('treats inherited name %s as unknown', (name) => {
    expect(getIcon(name)).toBeUndefined();
    expect(renderToStaticMarkup(<HolidayIcon name={name} />)).toBe('');
  });

  it('preserves valid icon rendering in server-side React', () => {
    expect(getIcon('evergreen-tree')).toBeTypeOf('function');
    expect(renderToStaticMarkup(<HolidayIcon name="evergreen-tree" label="Tree" />)).toContain('<svg');
  });

  it('bounds unknown-name warning memory and logging', () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    for (let index = 0; index < 1_000; index += 1) renderToStaticMarkup(<HolidayIcon name={`invalid-${index}`} />);
    expect(warning.mock.calls.length).toBeLessThanOrEqual(100);
    warning.mockRestore();
  });
});
