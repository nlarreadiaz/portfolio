// Runs after the build. It adds a Content-Security-Policy to dist/_headers, so the
// browser only runs the scripts that this build made.
import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { bugtrackApi } from '../src/data/site.ts';

const hashes = new Set();
for (const file of globSync('dist/**/*.html')) {
  const html = readFileSync(file, 'utf8');
  for (const [, attributes, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=|ld\+json/.test(attributes)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }
}

// Cloudflare Web Analytics adds its script to the published pages.
const analytics = {
  script: 'https://static.cloudflareinsights.com',
  connect: 'https://cloudflareinsights.com',
};

const policy = [
  "default-src 'none'",
  `script-src 'self' ${analytics.script} ${[...hashes].sort().join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self' ${analytics.connect}${bugtrackApi.enabled ? ` ${bugtrackApi.url}` : ''}`,
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

const headers = readFileSync('dist/_headers', 'utf8');
if (!headers.includes('__CSP__')) throw new Error('public/_headers has no __CSP__ to replace');
const line = `Content-Security-Policy: ${policy}`;
if (line.length > 1900) throw new Error('The policy is too long: Cloudflare allows 2000 characters per line');
writeFileSync('dist/_headers', headers.replace('__CSP__', () => policy));
