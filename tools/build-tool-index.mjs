// Writes the complete tool index into /tools/index.html and the counts on the homepage.
// Each tool belongs to the category hub that links it. Run: node tools/build-tool-index.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const root = process.cwd();
const order = ['reliability', 'reliability-growth', 'accelerated-life-testing', 'maintenance', 'economics', 'mro', 'cmms-data-readiness', 'intermittent-fault-investigation', 'intermittent-spare-parts-forecasting', 'equipment-operating-profile-analysis', 'j1939-capture-diagnostics'];
const read = p => readFileSync(join(root, p), 'utf8');
const title = html => (html.match(/<title>([^<]+)<\/title>/) || [])[1].replace(/\s*\|.*$/, '').trim();
const esc = s => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;');
const allTools = readdirSync(join(root, 'tools')).filter(f => f.endsWith('.html') && f !== 'index.html').map(f => `/tools/${f}`);
const assigned = new Set(); let calculators = 0;
const groups = order.map(slug => {
  const hub = read(`tools/${slug}/index.html`);
  // Only the hub's own tool list counts; the decision-map table may point to related tools elsewhere.
  const end = hub.indexOf('decision-map') > 0 ? hub.lastIndexOf('<section', hub.indexOf('decision-map')) : hub.indexOf('</main>');
  const main = hub.slice(hub.indexOf('<main'), end);
  const links = [...new Set([...main.matchAll(/href="([^"#]+)"/g)].map(m => new URL(m[1], `https://x/tools/${slug}/`).pathname))].filter(u => allTools.includes(u));
  const own = links.filter(u => !assigned.has(u)); own.forEach(u => assigned.add(u));
  const items = own.map(u => { const h = read(u.slice(1)); if (/<body data-(?:rb-)?calc="/.test(h)) calculators++; return `<li><a href="${u}">${esc(title(h))}</a></li>`; }).join('');
  return `<section><h3><a href="/tools/${slug}/">${esc(title(hub))}</a></h3><ul>${items}</ul></section>`;
});
const missing = allTools.filter(u => !assigned.has(u));
if (missing.length) { console.error(`Tools not linked from any category hub: ${missing.join(', ')}`); process.exit(1); }
const total = allTools.length, workflows = total - calculators;
const block = `<!-- tool-index:start --><section class="section tool-index" id="all-tools"><div class="section-head"><div><div class="eyebrow">Complete index</div><h2>All ${total} tools</h2></div><p>${calculators} formula calculators and ${workflows} workflow tools, grouped by the workstation that owns them.</p></div><div class="tool-index-grid">${groups.join('')}</div></section><!-- tool-index:end -->`;
let tools = read('tools/index.html');
tools = tools.includes('<!-- tool-index:start -->') ? tools.replace(/<!-- tool-index:start -->[\s\S]*?<!-- tool-index:end -->/, block) : tools.replace('</nav><section class="section prose">', `</nav>${block}<section class="section prose">`);
writeFileSync(join(root, 'tools/index.html'), tools);
let home = read('index.html');
home = home.replace(/<span>\d+ focused tools online<\/span>|<span>\d+ tools online[^<]*<\/span>/, `<span>${total} tools online / ${calculators} calculators + ${workflows} workflows</span>`).replace(/View all \d+ tools/, `View all ${total} tools`);
writeFileSync(join(root, 'index.html'), home);
console.log(`Tool index: ${total} tools (${calculators} calculators, ${workflows} workflows) in ${order.length} groups.`);
