import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const config = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'vercel.json'), 'utf8'));
const headers = new Map<string, string>(
  config.headers.find((rule: { source: string }) => rule.source === '/(.*)').headers
    .map(({ key, value }: { key: string; value: string }) => [key.toLowerCase(), value])
);

describe('deployment security headers', () => {
  it('retains the baseline CSP directives', () => {
    const directives = (headers.get('content-security-policy') ?? '').split(';').map(value => value.trim());
    expect(directives).toEqual(expect.arrayContaining([
      "frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'"
    ]));
  });

  it('retains clickjacking and MIME sniffing protections', () => {
    expect(headers.get('x-frame-options')).toBe('DENY');
    expect(headers.get('x-content-type-options')).toBe('nosniff');
  });

  it('restricts unnecessary browser permissions', () => {
    expect(headers.get('permissions-policy')).toBe('camera=(), microphone=(), geolocation=()');
    expect(headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
  });
});
