import DOMPurify from 'dompurify';

/**
 * Central, reusable HTML sanitization layer for all dynamic HTML rendered
 * with dangerouslySetInnerHTML. Only the tags/attributes needed by article,
 * service, city, country and standalone SEO content are allowed.
 */

const ALLOWED_TAGS = [
  'a',
  'p',
  'br',
  'strong',
  'em',
  'b',
  'i',
  'u',
  'span',
  'div',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'li',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'blockquote',
  'img',
  'hr',
  'code',
  'pre',
];

const ALLOWED_ATTR = [
  'class',
  'id',
  'href',
  'src',
  'alt',
  'title',
  'width',
  'height',
  'loading',
  'decoding',
  'target',
  'rel',
  'colspan',
  'rowspan',
  'scope',
  'align',
  'dir',
  'lang',
];

let hooksInstalled = false;
function installHooks(): void {
  if (hooksInstalled) return;
  hooksInstalled = true;
  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.nodeName === 'A') {
      const href = node.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href)) {
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer');
      } else {
        node.removeAttribute('target');
        // Keep internal links safe; do not force external rel.
        if (node.hasAttribute('rel')) {
          const rel = node.getAttribute('rel') || '';
          if (rel.includes('noopener')) node.setAttribute('rel', 'noopener');
        }
      }
    }
    if (node.nodeName === 'IMG') {
      if (!node.getAttribute('loading')) {
        node.setAttribute('loading', 'lazy');
      }
      if (!node.getAttribute('decoding')) {
        node.setAttribute('decoding', 'async');
      }
    }
  });
}

export function sanitizeHtml(html: string | null | undefined): string {
  if (!html) return '';
  installHooks();
  return DOMPurify.sanitize(String(html), {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'textarea', 'button', 'select', 'meta', 'link'],
    FORBID_ATTR: ['style', 'onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur'],
  });
}

export const sanitizeArticleHtml = sanitizeHtml;
export const sanitizeServiceHtml = sanitizeHtml;
export const sanitizeGuideHtml = sanitizeHtml;
