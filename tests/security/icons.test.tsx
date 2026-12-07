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

  it('returns null without warning in production or without a process global', () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.stubEnv('NODE_ENV', 'production');
    try {
      expect(HolidayIcon({ name: 'production-missing' })).toBeNull();
      vi.stubGlobal('process', undefined);
      expect(HolidayIcon({ name: 'browser-missing' })).toBeNull();
      expect(warning).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
      vi.unstubAllEnvs();
      warning.mockRestore();
    }
  });

  it('bounds unknown-name warning memory and logging', () => {
    vi.stubEnv('NODE_ENV', 'development');
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    try {
      for (let index = 0; index < 1_000; index += 1) renderToStaticMarkup(<HolidayIcon name={`invalid-${index}`} />);
      expect(warning).toHaveBeenCalledTimes(100);
    } finally {
      warning.mockRestore();
      vi.unstubAllEnvs();
    }
  });
});
