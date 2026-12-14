import { describe, it, expect } from 'vitest';
import { sanitizeHtml } from './sanitizeHtml';

describe('sanitizeHtml', () => {
  it('removes script tags', () => {
    const out = sanitizeHtml('<p>Hello</p><script>alert(1)</script>');
    expect(out).not.toContain('script');
    expect(out).toContain('Hello');
  });

  it('removes event handlers and javascript urls', () => {
    const out = sanitizeHtml('<a href="javascript:alert(1)" onclick="alert(2)">x</a>');
    expect(out).not.toContain('javascript:');
    expect(out).not.toContain('onclick');
  });

  it('removes iframe', () => {
    const out = sanitizeHtml('<iframe src="https://evil.example"></iframe><p>ok</p>');
    expect(out).not.toContain('iframe');
    expect(out).toContain('ok');
  });

  it('preserves tables and classes', () => {
    const html = '<div class="article-table-wrap"><table><tr><td class="x">v</td></tr></table></div>';
    const out = sanitizeHtml(html);
    expect(out).toContain('article-table-wrap');
    expect(out).toContain('<table');
    expect(out).toContain('v');
  });

  it('makes external links safe', () => {
    const out = sanitizeHtml('<a href="https://example.com">link</a>');
    expect(out).toContain('rel="noopener noreferrer"');
    expect(out).toContain('target="_blank"');
  });
});