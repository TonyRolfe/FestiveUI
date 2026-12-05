import { describe, expect, it } from 'vitest';
import { renderArtHtml, snowman, type ArtDefinition } from '@festive-ui/css-art';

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
});
