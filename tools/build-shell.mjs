// Copies partials/header.html and partials/footer.html into every public page so the
// navigation and trust links exist in the raw HTML (crawlers and no-JS visitors).
// Edit the partials, then run: node tools/build-shell.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const root = process.cwd();
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() && !['.git', 'partials', 'assets', 'research'].includes(e.name) ? walk(join(d, e.name)) : e.isFile() && e.name.endsWith('.html') ? [join(d, e.name)] : []);
const header = readFileSync(join(root, 'partials/header.html'), 'utf8').trim();
const footer = readFileSync(join(root, 'partials/footer.html'), 'utf8').trim();
const logoCss = '<link rel="stylesheet" href="/assets/css/logo-system.css">';
let changed = 0;
for (const file of walk(root)) {
  const before = readFileSync(file, 'utf8');
  let html = before
    .replace(/<header class="site-header" data-site-header>[\s\S]*?<\/header>/, `<header class="site-header" data-site-header>${header}</header>`)
    .replace(/<footer class="site-footer" data-site-footer>[\s\S]*?<\/footer>/, `<footer class="site-footer" data-site-footer>${footer}</footer>`);
  if (!html.includes(logoCss)) html = html.replace('<link rel="stylesheet" href="/assets/css/site.css">', `<link rel="stylesheet" href="/assets/css/site.css">${logoCss}`);
  if (html !== before) { writeFileSync(file, html); changed++; }
}
console.log(`Shell sync: ${changed} page(s) updated.`);
