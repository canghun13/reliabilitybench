import * as core from './reliability-data-core.mjs?v=20261223';

const el = (tag, props = {}, ...children) => { const node = document.createElement(tag); Object.entries(props).forEach(([key, value]) => { if (key in node && key !== 'list') node[key] = value; else node.setAttribute(key, value); }); node.append(...children.filter(child => child !== null && child !== undefined)); return node; };
const num = (value, digits = 4) => { if (value === null || value === undefined) return '—'; if (!Number.isFinite(value)) return 'no limit'; const size = Math.abs(value); if (size !== 0 && (size < 1e-3 || size >= 1e9)) return value.toExponential(3).replace('e', ' × 10^').replace('^+', '^'); return new Intl.NumberFormat('en-US', size >= 1000 ? { maximumFractionDigits: 0 } : { maximumSignificantDigits: digits }).format(value); };
const pct = value => { const text = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 }).format(value * 100); return `${text === '100' && value < 1 ? '≈100' : text}%`; };
const range = bounds => bounds ? `${num(bounds[0])} to ${num(bounds[1])}` : 'not available';

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}, text) => { const node = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value)); if (text !== undefined) node.textContent = text; return node; };
function decades(low, high) { const ticks = []; for (let e = Math.floor(Math.log10(low)); e <= Math.ceil(Math.log10(high)); e++) for (const m of [1, 2, 5]) { const v = m * 10 ** e; if (v >= low && v <= high) ticks.push(v); } return ticks.length > 6 ? ticks.filter(v => Math.abs(Math.log10(v) % 1) < 1e-9 || ticks.length < 9 && String(v)[0] !== '2') : ticks; }
// Small single-axis plot. x is logarithmic; y is supplied through a transform.
function plot({ title, xLabel, yLabel, points, curve, xMin, xMax, yTicks, yMin, yMax, y, legend }) {
  const W = 480, H = 340, L = 58, R = 14, T = 30, B = 48, fx = v => L + (Math.log(v) - Math.log(xMin)) / (Math.log(xMax) - Math.log(xMin)) * (W - L - R), fy = v => H - B - (y(v) - y(yMin)) / (y(yMax) - y(yMin)) * (H - B - T);
  const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': title, class: 'rb-plot' });
  decades(xMin, xMax).forEach(v => { root.append(svg('line', { x1: fx(v), x2: fx(v), y1: T, y2: H - B, class: 'grid' }), svg('text', { x: fx(v), y: H - B + 17, 'text-anchor': 'middle' }, num(v))); });
  yTicks.filter(t => t.v >= yMin && t.v <= yMax).forEach(t => { root.append(svg('line', { x1: L, x2: W - R, y1: fy(t.v), y2: fy(t.v), class: 'grid' }), svg('text', { x: L - 7, y: fy(t.v) + 4, 'text-anchor': 'end' }, t.label)); });
  const clamp = v => Math.max(T, Math.min(H - B, v));
  root.append(svg('path', { d: curve.map(([a, b], i) => `${i ? 'L' : 'M'}${fx(a).toFixed(2)} ${clamp(fy(b)).toFixed(2)}`).join(''), class: 'fit' }));
  points.forEach(([a, b]) => root.append(svg('circle', { cx: fx(a), cy: clamp(fy(b)), r: 5, class: 'dot' })));
  root.append(svg('text', { x: (L + W - R) / 2, y: H - 8, 'text-anchor': 'middle', class: 'axis' }, xLabel), svg('text', { x: L, y: 16, class: 'axis' }, `${yLabel}  ·  ● data  — ${legend}`));
  return el('figure', { className: 'rb-figure' }, root);
}
const table = (heads, rows, caption) => el('div', { className: 'rb-table' }, el('table', { className: heads.length > 3 ? 'data-table wide' : 'data-table' }, caption ? el('caption', { textContent: caption }) : null, el('thead', {}, el('tr', {}, ...heads.map(text => el('th', { scope: 'col', textContent: text })))), el('tbody', {}, ...rows.map(row => el('tr', {}, ...row.map(text => el('td', { textContent: text })))))));

const tools = {
  growth(v) {
    let times = core.parseNumbers(v.times, 'Failure times', { min: 3, max: 300 });
    if (v.basis === 'between') { let clock = 0; times = times.map(gap => clock += gap); }
    const r = core.analyzeGrowth(times, { termination: v.termination, endTime: v.endTime, futureTime: v.futureTime });
    const trend = r.laplaceP < 0.1 ? (r.laplace < 0 ? 'Failures are becoming less frequent (Laplace test, 10% level).' : 'Failures are becoming more frequent (Laplace test, 10% level).') : 'The Laplace test does not show a clear trend at the 10% level, so a constant failure rate cannot be ruled out.';
    const xs = [Math.min(...times) * .8, r.T * 1.25], curve = Array.from({ length: 41 }, (_, i) => { const t = xs[0] * (xs[1] / xs[0]) ** (i / 40); return [t, t ** (1 - r.corrected) / r.lambda]; });
    const values = [...r.points.map(p => p[1]), ...curve.map(p => p[1])], low = Math.min(...values) * .8, high = Math.max(...values) * 1.25;
    return { headline: `${num(r.instantaneous)} MTBF`, label: 'Instantaneous MTBF at end of test', notes: [trend, r.n < 5 ? 'Fewer than 5 failures: treat every estimate as rough.' : null],
      summary: [['Crow-AMSAA shape β', `${num(r.corrected)} (bias-corrected)`], ['Growth slope 1 − β', num(1 - r.corrected)], ['90% interval for β', range(r.interval)], ['Cumulative MTBF', num(r.cumulative)], ['Scale λ', num(r.lambda)], ['Laplace statistic', `${num(r.laplace)} (p = ${num(r.laplaceP, 3)})`], ...(r.projection ? [[`Expected failures by ${num(r.projection.time)}`, `${num(r.projection.total)} total, ${num(r.projection.additional)} more`], [`Instantaneous MTBF at ${num(r.projection.time)}`, num(r.projection.instantaneous)]] : [])],
      details: [plot({ title: 'Cumulative MTBF against cumulative test time on logarithmic axes', xLabel: 'Cumulative test time', yLabel: 'Cumulative MTBF', points: r.points, curve, xMin: xs[0], xMax: xs[1], yMin: low, yMax: high, y: Math.log, yTicks: decades(low, high).map(x => ({ v: x, label: num(x) })), legend: 'Crow-AMSAA fit' }),
        table(['Method', 'Slope', 'Intercept / scale', 'Cumulative MTBF at T', 'Instantaneous MTBF at T'], [['Crow-AMSAA, bias-corrected', num(1 - r.corrected), `λ = ${num(r.lambda)}`, num(r.cumulative), num(r.instantaneous)], ['Crow-AMSAA, uncorrected MLE', num(1 - r.mle), `λ = ${num(r.n / r.T ** r.mle)}`, num(r.cumulative), num(r.T / (r.n * r.mle))], ...(r.duane ? [['Duane least-squares line', `α = ${num(r.duane.slope)}`, `K = ${num(r.duane.k)}, r² = ${num(r.duane.r2, 3)}`, num(r.duane.cumulative), num(r.duane.instantaneous)]] : [])], 'Same data, three estimates')] };
  },
  weibull(v) {
    const failures = core.parseNumbers(v.failures, 'Failure ages', { min: 3, max: 300 }), suspensions = core.parseNumbers(v.suspensions, 'Running or removed units', { min: 0, max: 700 }), r = core.fitWeibull(failures, suspensions, { mission: v.mission });
    const [lb, hb] = r.betaBounds ?? [NaN, NaN], reading = hb < 1 ? 'The interval for β is below 1: early-life failures. Age-based replacement would not help.' : lb > 1 ? 'The interval for β is above 1: wear-out. An age-based interval is worth evaluating.' : 'The interval for β includes 1, so this data does not separate early-life, random, and wear-out behavior.';
    const t0 = Math.min(...failures) * .6, t1 = Math.max(...failures, ...suspensions) * 1.4, cdf = t => -Math.expm1(-((t / r.eta) ** r.beta)), curve = Array.from({ length: 41 }, (_, i) => { const t = t0 * (t1 / t0) ** (i / 40); return [t, cdf(t)]; });
    const low = Math.max(1e-6, Math.min(cdf(t0), r.points[0].rank) * .8), high = Math.min(.999, Math.max(cdf(t1), r.points.at(-1).rank));
    return { headline: `β ${num(r.beta, 3)} / η ${num(r.eta, 4)}`, label: 'Maximum likelihood fit', notes: [reading, r.r < 10 ? `Only ${r.r} failures: the 90% intervals are approximate and usually too narrow at this size.` : null],
      summary: [['Failures / suspensions', `${r.r} / ${r.s}`], ['Shape β, 90% interval', range(r.betaBounds)], ['Characteristic life η, 90% interval', range(r.etaBounds)], ['B10 life', `${num(r.b10.value)} (${range(r.b10.bounds)})`], ['Median life B50', num(r.b50.value)], ['Mean life (MTTF)', num(r.mean)], ...(r.reliability ? [[`Reliability at ${num(r.reliability.t)}`, pct(r.reliability.value)]] : [])],
      details: [plot({ title: 'Weibull probability plot of failure ages', xLabel: 'Age at failure', yLabel: 'Failed fraction', points: r.points.map(p => [p.t, p.rank]), curve, xMin: t0, xMax: t1, yMin: low, yMax: high, y: q => Math.log(-Math.log1p(-q)), yTicks: [.001, .01, .05, .1, .2, .5, .8, .95, .99].map(q => ({ v: q, label: `${num(q * 100)}%` })), legend: 'maximum likelihood' }),
        table(['Method', 'β', 'η', 'Fit'], [['Maximum likelihood', num(r.beta), num(r.eta), 'uses every age directly'], ['Median rank regression (X on Y)', num(r.rank.beta), num(r.rank.eta), `r² = ${num(r.rank.r2, 3)}`]], 'Compare the two methods before relying on β'),
        table(['Failure age', 'Adjusted order', 'Median rank'], r.points.slice(0, 60).map(p => [num(p.t), num(p.order), pct(p.rank)]), `Plotting positions${r.points.length > 60 ? ' (first 60)' : ''}`)] };
  },
  availability(v) {
    const r = core.analyzeAvailabilityBlocks(core.parseBlocks(v.blocks, 2), v.hours), worst = r.blocks.reduce((a, b) => b.failure > a.failure ? b : a);
    return { headline: pct(r.availability), label: 'System availability', notes: [worst.failure > 0 ? `${worst.name} causes the largest share of system unavailability (${pct(worst.share)}).` : 'No block contributes downtime with these inputs.'],
      summary: [['Expected downtime', `${num(r.downtime)} hours per ${num(r.period)} scheduled hours`], ['System outages', `${num(r.outages)} per year`], ['System MTBF (mean up time)', `${num(r.uptime)} hours`], ['Mean system outage', `${num(r.outage)} hours`]],
      details: [table(['Block', 'Units', 'One unit', 'Block availability', 'Share of system unavailability'], r.blocks.map(b => [b.name, b.installed === 1 ? '1' : `${b.required} of ${b.installed} needed`, pct(b.unit), pct(1 - b.failure), pct(b.share)]), 'Where the downtime comes from')] };
  },
  series(v) {
    const r = core.analyzeReliabilityBlocks(core.parseBlocks(v.blocks, 1));
    return { headline: pct(r.reliability), label: 'System reliability', notes: [r.weakest.failure > 0 ? `${r.weakest.name} is the weakest block, with a failure probability of ${pct(r.weakest.failure)}.` : null],
      summary: [['System failure probability', pct(r.failure)], ['Blocks in series', String(r.blocks.length)], ['Weakest block reliability', pct(1 - r.weakest.failure)]],
      details: [table(['Block', 'Units', 'One unit', 'Block reliability', 'System if this block were perfect'], r.blocks.map(b => [b.name, b.installed === 1 ? '1' : `${b.required} of ${b.installed} needed`, pct(b.unit), pct(1 - b.failure), b.failure >= 1 ? 'not defined' : pct(r.reliability / (1 - b.failure))]), 'Contribution by block')] };
  },
  b10(v) {
    const r = core.percentileLife(v);
    return { headline: num(r.life), label: `B${num(r.percent)} life, in your time unit`, notes: [`${num(r.percent)}% of the modeled population is expected to fail by this age.`, r.beta === 1 ? 'β = 1 is the constant failure rate case.' : null], summary: [['Characteristic life η', num(r.eta)], ['Shape β', num(r.beta)], ['B10 life', num(r.b10)], ['Median life B50', num(r.b50)], ['Mean life (MTTF)', num(r.mean)]],
      details: [table(['Failed by this age', 'Life', 'Reliability'], [.1, 1, 5, 10, 20, 50, 63.212].map(q => [`B${num(q)}`, num(r.eta * (-Math.log1p(-q / 100)) ** (1 / r.beta)), pct(1 - q / 100)]), 'Percentile table for the same η and β')] };
  },
  mttfd(v) {
    const r = core.analyzeMttfd({ days: v.days, hours: v.hours, cycle: v.cycle, channels: [core.parseChannel(v.channel1, 'Channel 1'), core.parseChannel(v.channel2, 'Channel 2')] });
    const early = r.channels.flatMap(channel => channel.parts).filter(part => part.t10d !== null && part.t10d < 20);
    return { headline: `${num(r.combined)} years`, label: r.channels.length === 2 ? 'Symmetrized MTTFD per channel' : 'MTTFD of the channel', notes: [`Range: ${r.band}.`, early.length ? `Replace before 20 years: ${[...new Set(early.map(part => `${part.name} (T10D ${num(part.t10d)} years)`))].join(', ')}.` : 'Every wearing component has a T10D of 20 years or more.'],
      summary: [['Machine cycles per year', num(r.cycles)], ...r.channels.map((channel, i) => [`Channel ${i + 1} MTTFD`, `${num(channel.raw)} years${channel.raw > 100 ? ', limited to 100' : ''}`])],
      details: r.channels.map((channel, i) => table(['Component', 'Operations per year', 'B10D', 'MTTFD, years', 'T10D, years'], channel.parts.map(part => [part.name, num(part.nop), num(part.b10d), num(part.mttfd), num(part.t10d)]), `Channel ${i + 1}`)) };
  },
  solder(v) {
    const custom = { label: 'Your constants', n: v.n, m: v.m, ea: v.ea, time: 'frequency' }, all = { ...core.solderModels, custom }, r = core.norrisLandzberg(v, all[v.model]);
    const others = ['snpb', 'pan'].map(key => [all[key], core.norrisLandzberg(v, all[key])]), ratio = Math.max(others[0][1].af, others[1][1].af) / Math.min(others[0][1].af, others[1][1].af);
    const rows = v.model === 'custom' ? [...others, [custom, r]] : others;
    return { headline: `AF ${num(r.af)}`, label: all[v.model].label, notes: [`The two published constant sets differ by a factor of ${num(ratio, 3)} for this profile.`, r.af < 1 ? 'AF is below 1: the test is milder than service.' : null],
      summary: [['Temperature-range term', num(r.range)], [all[v.model].time === 'dwell' ? 'Dwell-time term' : 'Cycle-frequency term', num(r.time)], ['Maximum-temperature term', num(r.thermal)], ['Field cycles to cover', num(r.useCycles)], ['Equivalent test cycles', num(Math.ceil(r.testCycles - 1e-9))], ['Chamber time', `${num(r.testDays)} days`]],
      details: [table(['Constant set', 'Range term', 'Time term', 'Temperature term', 'AF', 'Test cycles'], rows.map(([model, x]) => [model.label, num(x.range), num(x.time), num(x.thermal), num(x.af), num(Math.ceil(x.testCycles - 1e-9))]), 'Sensitivity to the constant set')] };
  }
};

const form = typeof document === 'undefined' ? null : document.querySelector('form[data-rb-tool]');
if (form) {
  const score = document.querySelector('[data-rb-score]'), label = document.querySelector('[data-rb-label]'), output = document.querySelector('[data-rb-output]'), details = document.querySelector('[data-rb-details]'), copy = document.querySelector('[data-rb-copy]');
  const title = document.querySelector('h1').textContent, idle = label.textContent; let report = '';
  const clear = text => { report = ''; copy.disabled = true; score.textContent = '—'; label.textContent = idle; details.replaceChildren(); details.hidden = true; output.replaceChildren(el('p', { textContent: text })); };
  const sync = () => form.querySelectorAll('[data-show]').forEach(field => { const [name, values] = field.dataset.show.split('='), on = values.split('|').includes(form.elements[name].value); field.hidden = !on; field.querySelectorAll('input,select,textarea').forEach(input => { input.disabled = !on; }); });
  const run = () => {
    sync();
    try {
      const result = tools[form.dataset.rbTool](Object.fromEntries(new FormData(form))), notes = result.notes.filter(Boolean);
      score.textContent = result.headline; label.textContent = result.label; copy.disabled = false;
      output.replaceChildren(...notes.map(text => el('p', { textContent: text })), el('table', {}, el('tbody', {}, ...result.summary.map(([a, b]) => el('tr', {}, el('th', { scope: 'row', textContent: a }), el('td', { textContent: b }))))));
      details.replaceChildren(...result.details); details.hidden = false;
      report = [title, `${result.label}: ${result.headline}`, ...result.summary.map(row => row.join(': ')), ...notes, '', 'Inputs', ...[...new FormData(form)].map(([key, value]) => `${key}: ${String(value).replace(/\s*\n\s*/g, ' | ')}`), document.querySelector('link[rel=canonical]').href].join('\n');
    } catch (error) { clear(error.message); }
  };
  form.addEventListener('submit', event => { event.preventDefault(); run(); });
  form.addEventListener('reset', () => setTimeout(run));
  form.addEventListener('input', () => { sync(); if (report) clear('Inputs changed. Calculate to update the result.'); });
  copy.addEventListener('click', async () => { if (!report) return; try { await navigator.clipboard.writeText(report); copy.textContent = 'Copied'; } catch { copy.textContent = 'Copy unavailable'; } setTimeout(() => { copy.textContent = 'Copy result'; }, 1800); });
  run();
}
