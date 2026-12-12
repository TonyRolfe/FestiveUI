import { describe, expect, it } from 'vitest';
import { assertSafeCssValue, tokenOverrides, tokenVar } from '@festive-ui/core';
import { createThemeCss } from '@festive-ui/themes';

describe('custom theme CSS security', () => {
  it('supports safe colors, functions, gradients, and custom properties', () => {
    const css = createThemeCss({
      id: 'custom-winter',
      colors: { primary: ['oklch(55% 0.2 25)', 'var(--festive-deco-1)'] },
      tokens: { '--festive-hero-bg': 'linear-gradient(135deg, #123, color-mix(in srgb, #456 80%, white))' },
    });
    expect(css).toContain('--festive-primary: light-dark(');
    expect(css).toContain('--festive-hero-bg: linear-gradient(');
  });

  it.each([
    ['declaration injection', { tokens: { '--festive-x': 'red; color: blue' } }],
    ['rule injection', { tokens: { '--festive-x': 'red} body {display:none' } }],
    ['external URL', { colors: { primary: 'url(https://evil.example/x)' } }],
    ['escaped URL identifier', { colors: { primary: 'u\\72l(https://evil.example/x)' } }],
    ['style raw-text escape', { tokens: { '--festive-x': '</style><script>alert(1)</script>' } }],
  ])('rejects %s', (_name, values) => {
    expect(() => createThemeCss({ id: 'safe-id', ...values })).toThrow();
  });

  it('rejects malformed and unsupported token names at runtime', () => {
    expect(() => createThemeCss({ id: 'safe', colors: { madeUp: '#fff' } as never })).toThrow(/unknown color token/);
    expect(() => createThemeCss({ id: 'safe', colors: { primary: 'not a color' } })).toThrow(/invalid theme color/);
    expect(() => createThemeCss({ id: 'safe', colors: { primary: ['#fff'] } as never })).toThrow(/exactly light and dark/);
    expect(() => createThemeCss({ id: 'safe', tokens: { '--other-token': '#fff' } as never })).toThrow(/invalid custom property/);
    expect(() => tokenOverrides({ '--other-token': 'red' })).toThrow(/invalid token name/);
    expect(() => tokenVar('x); color: red; --x')).toThrow(/invalid token name/);
  });

  it('rejects malformed values independently of browser availability', () => {
    expect(() => assertSafeCssValue('rgb(1 2 3')).toThrow(/unterminated/);
    expect(() => assertSafeCssValue('image-set("https://evil.example/a.png" 1x)')).toThrow(/unsupported CSS function/);
    expect(() => tokenOverrides({ '--festive-x': 'image(none)' })).toThrow(/unsupported CSS function/);
    expect(() => tokenVar('primary', 'var(--festive-x, @example)')).toThrow(/at-rule/);
    expect(() => assertSafeCssValue('var(--festive-x, [red)')).toThrow(/unbalanced/);
    expect(() => assertSafeCssValue('"name@example.invalid"')).not.toThrow();
    expect(() => assertSafeCssValue('red !important')).toThrow(/priority/);
  });

  it('preserves safe CSS filter functions and empty var fallbacks', () => {
    expect(tokenOverrides({ '--festive-blur': 'blur(4px)' })).toEqual({ '--festive-blur': 'blur(4px)' });
    expect(tokenVar('primary', '')).toBe('var(--festive-primary, )');
  });

  it('rejects non-string IDs, non-boolean layer flags, and invalid hex lengths', () => {
    expect(() => createThemeCss({ id: 123 as never })).toThrow(/must be a string/);
    expect(() => createThemeCss({ id: 'safe', layer: 'false' as never })).toThrow(/must be a boolean/);
    expect(() => createThemeCss({ id: 'safe', colors: { primary: '#12345' } })).toThrow(/invalid theme color/);
  });
});
