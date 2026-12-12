import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { renderArtHtml, snowman, type ArtDefinition } from '@festive-ui/css-art';
import { CssArt } from '@festive-ui/css-art/react';

describe('CSS art HTML security', () => {
  it('attribute-encodes caller-controlled root values', () => {
    const html = renderArtHtml(snowman, {
      className: 'custom" autofocus onfocus="alert(1)',
      label: `A & "quoted" <label> 'test'`,
    });
    expect(html).toContain('custom&quot; autofocus onfocus=&quot;alert(1)');
    expect(html).toContain('A &amp; &quot;quoted&quot; &lt;label&gt; &#39;test&#39;');
    expect(html).not.toContain('" autofocus onfocus=');
  });

  it('rejects invalid identifiers in nested illustration nodes', () => {
    const malicious = {
      ...snowman,
      name: 'bad" onclick="alert(1)',
      parts: [['head', 'eye"/><script>alert(1)</script>']],
    } as unknown as ArtDefinition;
    expect(() => renderArtHtml(malicious)).toThrow(/invalid CSS art name/);

    const nested = { ...snowman, parts: [['head', 'eye" onclick="alert(1)']] } as unknown as ArtDefinition;
    expect(() => renderArtHtml(nested)).toThrow(/invalid CSS art part name/);

    const longAmbiguousPart = { ...snowman, parts: [`0--0${'--0'.repeat(10_000)}`] } as unknown as ArtDefinition;
    expect(() => renderArtHtml(longAmbiguousPart)).toThrow(/invalid CSS art part name/);
  });

  it('preserves legitimate nested illustrations, accessibility, and lengths', () => {
    const html = renderArtHtml(snowman, { size: 'clamp(8rem, 20vw, 14rem)' });
    expect(html).toContain('role="img"');
    expect(html).toContain('fui-art-snowman__hat-crown');
    expect(html).toContain('--fui-art-size: clamp(8rem, 20vw, 14rem)');
    expect(() => renderArtHtml(snowman, { size: '1rem; color: red' })).toThrow(/invalid CSS art size/);
  });

  it.each(['calc(1px))', 'calc((1px)', 'calc(red)', 'calc(2px + )', 'calc(2px + 3)', 'clamp(1rem, 2rem)'])('rejects invalid size %s in both renderers', (size) => {
    expect(() => renderArtHtml(snowman, { size })).toThrow(/invalid CSS art size/);
    expect(() => renderToStaticMarkup(createElement(CssArt, { art: snowman, size }))).toThrow(/invalid CSS art size/);
  });

  it.each([
    '10dvh', '2lh', '4cqi', '12PX', 'calc(2 * (2rem + 1px))',
    'var(--art-size, 8rem)', 'calc(var(--art-size, 2 * 1rem) + 1px)',
    'calc(12px * pi)', 'calc(1rem * var(--art-scale, pi))', 'calc(1rem * pow(1.5, 2))',
  ])('preserves valid size %s in both renderers', (size) => {
    expect(renderArtHtml(snowman, { size })).toContain(`--fui-art-size: ${size}`);
    expect(renderToStaticMarkup(createElement(CssArt, { art: snowman, size }))).toContain(`--fui-art-size:${size}`);
  });

  it('validates the art name even when a definition has no parts', () => {
    const art = { ...snowman, name: 'invalid name', parts: [] };
    expect(() => renderArtHtml(art)).toThrow(/invalid CSS art name/);
    expect(() => renderToStaticMarkup(createElement(CssArt, { art }))).toThrow(/invalid CSS art name/);
  });
});
