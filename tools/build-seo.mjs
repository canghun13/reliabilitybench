// Adds shared social tags, writes sitemap.xml with lastmod, and regenerates llms.txt.
// Run after adding or editing pages: node tools/build-seo.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
const root = process.cwd(), base = 'https://reliabilitybench.com';
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() && !['.git', 'partials', 'assets', 'research'].includes(e.name) ? walk(join(d, e.name)) : e.isFile() && e.name.endsWith('.html') ? [join(d, e.name)] : []);
const urlFor = f => { const r = relative(root, f).replaceAll('\\', '/'); return r === 'index.html' ? `${base}/` : r.endsWith('/index.html') ? `${base}/${r.slice(0, -10)}` : `${base}/${r}`; };
const today = new Date().toISOString().slice(0, 10);
const lastmod = f => {
  const rel = relative(root, f);
  const dirty = execFileSync('git', ['status', '--porcelain', '--', rel], { cwd: root, encoding: 'utf8' }).trim();
  if (dirty) return today;
  return execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], { cwd: root, encoding: 'utf8' }).trim() || today;
};
const og = `<meta property="og:site_name" content="ReliabilityBench"><meta property="og:image" content="${base}/assets/icons/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="ReliabilityBench reliability and maintenance engineering tools"><meta name="twitter:card" content="summary_large_image">`;
const pages = [];
for (const file of walk(root)) {
  let html = readFileSync(file, 'utf8');
  if (!html.includes('og:image')) { html = html.replace(/(<meta property="og:url" content="[^"]*">)/, `$1${og}`); writeFileSync(file, html); }
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1].replace(/&amp;/g, '&');
  const desc = (html.match(/<meta name="description" content="([^"]+)"/) || [])[1].replace(/&amp;/g, '&');
  pages.push({ url: urlFor(file), file, title, desc });
}
const order = u => { const p = u.replace(base, ''); return p === '/' ? '0' : /^\/(about|contact|privacy|terms)/.test(p) ? '1' + p : p.endsWith('/') ? '2' + p : p.startsWith('/tools/') ? '3' + p : p.startsWith('/guides/') ? '4' + p : '5' + p; };
pages.sort((a, b) => order(a.url).localeCompare(order(b.url)));
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${p.url}</loc><lastmod>${lastmod(p.file)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
const clean = t => t.replace(/\s*\|\s*ReliabilityBench$/, '');
const section = (title, filter) => `## ${title}\n\n${pages.filter(p => filter(p.url.replace(base, ''))).map(p => `- [${clean(p.title)}](${p.url}): ${p.desc}`).join('\n')}\n`;
const llms = `# ReliabilityBench

> Static engineering workbench at ${base}/ with calculators, workflow tools, guides, and formula references for reliability engineering, maintenance performance, asset and downtime economics, and MRO spare-parts planning.

Calculator inputs run locally in the visitor's browser. Results are general decision support, not site-specific engineering, financial, safety, legal, or compliance advice. Link to the canonical URL when referencing a page, and keep the stated formula assumptions and limits when summarizing a calculator.

${section('Workstation hubs', p => p === '/' || (p.startsWith('/tools/') && p.endsWith('/')) || p === '/guides/' || p === '/reference/')}
${section('Calculators and workflow tools', p => p.startsWith('/tools/') && p.endsWith('.html'))}
${section('Guides', p => p.startsWith('/guides/') && p.endsWith('.html'))}
${section('Reference', p => p.startsWith('/reference/') && p.endsWith('.html'))}
${section('About the site', p => /^\/(about|contact|privacy|terms)\.html$/.test(p))}`;
writeFileSync(join(root, 'llms.txt'), llms.replace(/\n{3,}/g, '\n\n'));
console.log(`SEO build: ${pages.length} sitemap URLs, llms.txt entries ${pages.length}.`);
