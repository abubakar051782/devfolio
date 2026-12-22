// Helpers used by all three templates.
// A template is a function: portfolio data in, complete HTML page out.
// The same HTML is used for the live preview and for the downloaded file.

import { getImageUrl } from '../services/uploadService';

// Stops user text from being treated as HTML code.
export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Returns a safe web link, or '' when the text is not a link yet.
export function safeUrl(value) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  const url = /^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`;
  return /^https?:\/\/\S+$/i.test(url) ? url : '';
}

// "https://www.github.com/ali/" -> "github.com/ali"
export function shortUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

// Images are file names in the preview and embedded data in the export.
function imageSrc(image) {
  return image.startsWith('data:') ? image : getImageUrl(image);
}

export function imageTag(image, alt, className = '') {
  return image ? `<img class="${className}" src="${esc(imageSrc(image))}" alt="${esc(alt)}">` : '';
}

// Turns line breaks into paragraphs.
export function paragraphs(text) {
  return String(text ?? '')
    .split(/\n+/)
    .filter((line) => line.trim())
    .map((line) => `<p>${esc(line.trim())}</p>`)
    .join('');
}

// "React, PHP , MySQL" -> ['React', 'PHP', 'MySQL']
export function splitList(text) {
  return String(text ?? '').split(',').map((item) => item.trim()).filter(Boolean);
}

export function initials(name) {
  const letters = String(name ?? '').trim().split(/\s+/).map((word) => [...word][0] ?? '');
  return (letters[0] ?? '') + (letters.length > 1 ? letters.at(-1) : '');
}

export function years(item) {
  return `${item.start_year} – ${item.end_year || 'Present'}`;
}

export function degreeLine(item) {
  return item.field_of_study ? `${item.degree}, ${item.field_of_study}` : item.degree;
}

// All contact details that are filled in, ready to loop over.
export function getContacts(p) {
  const links = [
    { label: 'Email', text: p.email, url: p.email ? `mailto:${p.email}` : '' },
    { label: 'Phone', text: p.phone, url: p.phone ? `tel:${p.phone.replace(/[^0-9+]/g, '')}` : '' },
  ];
  for (const [label, key] of [['GitHub', 'github'], ['LinkedIn', 'linkedin'], ['Website', 'website']]) {
    const url = safeUrl(p[key]);
    if (url) links.push({ label, text: shortUrl(url), url });
  }
  return links.filter((link) => link.url);
}

export function linkTag(url, text, className = '') {
  const newTab = url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="${className}" href="${esc(url)}"${newTab}>${esc(text)}</a>`;
}

// "Code" and "Live demo" links of a project.
export function projectLinks(project, className = '') {
  const code = safeUrl(project.github_link);
  const demo = safeUrl(project.demo_link);
  return (demo ? linkTag(demo, 'Live demo', className) : '') + (code ? linkTag(code, 'Source code', className) : '');
}

// Wraps the template in a complete HTML document.
export function page(p, css, body) {
  const title = [p.full_name || 'Portfolio', p.professional_title].filter(Boolean).join(' – ');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(String(p.bio ?? '').slice(0, 155))}">
<style>
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body { margin: 0; overflow-wrap: break-word; -webkit-font-smoothing: antialiased; }
h1, h2, h3, p, ul, figure { margin: 0; padding: 0; }
ul { list-style: none; }
img { display: block; max-width: 100%; }
a { color: inherit; }
a:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } * { transition: none !important; } }
${css.trim()}
</style>
</head>
<body>
${body.trim()}
</body>
</html>`;
}
