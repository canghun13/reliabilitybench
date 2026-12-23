// Pure calculations for the data-entry reliability tools. No DOM access; tested by tools/reliability-data-qa.mjs.
const K0 = 273.15;
const fail = text => { throw new Error(text); };
const sum = values => values.reduce((total, value) => total + value, 0);

export function parseNumbers(raw, label, { min = 0, max = 500 } = {}) {
  const tokens = String(raw ?? '').split(/[\s,;|]+/).filter(Boolean);
  if (tokens.length < min || tokens.length > max) fail(`${label}: enter ${min}–${max} values; ${tokens.length} found.`);
  return tokens.map(token => {
    const value = Number(token);
    if (!Number.isFinite(value) || value <= 0) fail(`${label}: “${token}” is not a positive number. Do not use thousands separators.`);
    return value;
  });
}
const positive = (value, label) => { const n = Number(value); if (String(value ?? '').trim() === '' || !Number.isFinite(n) || n <= 0) fail(`${label} must be a number greater than 0.`); return n; };

/* ---------- distributions ---------- */
export function logGamma(x) {
  const c = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x);
  const y = x - 1, t = y + 7.5; let a = 0.99999999999980993;
  c.forEach((value, i) => { a += value / (y + i + 1); });
  return 0.5 * Math.log(2 * Math.PI) + (y + 0.5) * Math.log(t) - t + Math.log(a);
}
function gammaP(a, x) {
  if (x <= 0) return 0;
  const front = Math.exp(a * Math.log(x) - x - logGamma(a));
  if (x < a + 1) { let term = 1 / a, total = term; for (let n = 1; n < 2000; n++) { term *= x / (a + n); total += term; if (term < total * 1e-16) break; } return total * front; }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 2000; i++) { const an = -i * (i - a); b += 2; d = 1 / (an * d + b); c = b + an / c; const step = d * c; h *= step; if (Math.abs(step - 1) < 1e-15) break; }
  return 1 - front * h;
}
export function chiSquareQuantile(p, df) {
  let low = 0, high = Math.max(10, df * 2); while (gammaP(df / 2, high / 2) < p) high *= 2;
  for (let i = 0; i < 200; i++) { const mid = (low + high) / 2; if (gammaP(df / 2, mid / 2) < p) low = mid; else high = mid; }
  return (low + high) / 2;
}
const normalTwoSided = z => 1 - gammaP(0.5, z * z / 2);
function line(xs, ys) {
  const mx = sum(xs) / xs.length, my = sum(ys) / ys.length;
  const sxx = sum(xs.map(x => (x - mx) ** 2)), syy = sum(ys.map(y => (y - my) ** 2)), sxy = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  return { sxx, syy, sxy, mx, my, r2: sxx && syy ? sxy * sxy / (sxx * syy) : NaN };
}

/* ---------- reliability growth ---------- */
export function analyzeGrowth(times, { termination = 'time', endTime, futureTime } = {}) {
  if (!Array.isArray(times) || times.length < 3) fail('Enter at least 3 cumulative failure times.');
  const t = [...times]; if (t.some(value => !(value > 0) || !Number.isFinite(value))) fail('Failure times must be positive numbers.');
  if (t.some((value, i) => i && value < t[i - 1])) fail('Failure times must be cumulative and in ascending order. If you have times between failures, choose that input type.');
  const n = t.length, last = t[n - 1], byFailure = termination === 'failure', T = byFailure ? last : positive(endTime, 'Total test time');
  if (T < last) fail('Total test time cannot be earlier than the last failure.');
  const S = sum(t.map(value => Math.log(T / value)));
  if (!(S > 1e-12)) fail('All failures occur at the end of the test, so a growth slope cannot be estimated.');
  const mle = n / S, corrected = (byFailure ? n - 2 : n - 1) / S;
  const df = byFailure ? 2 * (n - 1) : 2 * n;
  const interval = [0.05, 0.95].map(p => mle * chiSquareQuantile(p, df) / (2 * n));
  const lambda = n / T ** corrected;
  const cumulative = T / n, instantaneous = T / (n * corrected);
  const m = byFailure ? n - 1 : n, used = byFailure ? t.slice(0, -1) : t;
  const laplace = (sum(used) / m - T / 2) / (T * Math.sqrt(1 / (12 * m)));
  const fit = line(t.map(Math.log), t.map((value, i) => Math.log(value / (i + 1))));
  let duane = null;
  if (fit.sxx > 1e-12) { const slope = fit.sxy / fit.sxx, k = Math.exp(fit.my - slope * fit.mx), cum = k * T ** slope; duane = { slope, k, cumulative: cum, instantaneous: slope < 1 ? cum / (1 - slope) : null, r2: fit.r2 }; }
  let projection = null;
  if (futureTime !== undefined && String(futureTime).trim() !== '') { const F = positive(futureTime, 'Future test time'); if (F <= T) fail('Future test time must be later than the end of the current test.'); const total = n * (F / T) ** corrected; projection = { time: F, total, additional: total - n, instantaneous: F / (total * corrected) }; }
  if (![mle, corrected, lambda, instantaneous].every(Number.isFinite)) fail('These values cannot be fitted with finite results.');
  return { n, T, byFailure, mle, corrected, interval, lambda, cumulative, instantaneous, laplace, laplaceP: normalTwoSided(laplace), duane, projection, points: t.map((value, i) => [value, value / (i + 1)]) };
}

/* ---------- Weibull life data ---------- */
export function medianRanks(failures, suspensions = []) {
  const items = [...failures.map(t => ({ t, f: 1 })), ...suspensions.map(t => ({ t, f: 0 }))].sort((a, b) => a.t - b.t || b.f - a.f), N = items.length;
  let order = 0; const points = [];
  items.forEach((item, i) => { if (!item.f) return; order += (N + 1 - order) / (N - i + 1); points.push({ t: item.t, order, rank: (order - 0.3) / (N + 0.4) }); });
  return points;
}
export function fitWeibull(failures, suspensions = [], { mission } = {}) {
  if (failures.length < 3) fail('Enter at least 3 failure ages. Fewer cannot support a two-parameter fit.');
  if (new Set(failures).size < 2) fail('Failure ages must not all be identical.');
  const all = [...failures, ...suspensions], top = Math.max(...all), r = failures.length;
  const x = all.map(value => value / top), lx = x.map(Math.log), meanLog = sum(failures.map(value => Math.log(value / top))) / r;
  const score = b => { const w = x.map(value => value ** b); return sum(w.map((value, i) => value * lx[i])) / sum(w) - 1 / b - meanLog; };
  let low = 1e-3, high = 1; while (score(high) < 0 && high < 1e5) high *= 2; if (score(high) < 0) fail('The ages are too similar to estimate a shape parameter.');
  for (let i = 0; i < 200; i++) { const mid = (low + high) / 2; if (score(mid) < 0) low = mid; else high = mid; }
  const beta = (low + high) / 2, eta = top * (sum(x.map(value => value ** beta)) / r) ** (1 / beta);
  // Observed information in (ln beta, ln eta).
  const u = all.map(value => beta * Math.log(value / eta)), z = u.map(Math.exp);
  const uf = failures.map(value => beta * Math.log(value / eta));
  const ibb = sum(z.map((v, i) => v * u[i] * (1 + u[i]))) - sum(uf), iee = beta * beta * sum(z), ibe = -beta * (sum(z.map((v, i) => v * (1 + u[i]))) - r);
  const det = ibb * iee - ibe * ibe, vb = iee / det, ve = ibb / det, cov = -ibe / det, z90 = 1.6448536269514722;
  const bounds = (value, variance) => variance > 0 ? [value * Math.exp(-z90 * Math.sqrt(variance)), value * Math.exp(z90 * Math.sqrt(variance))] : null;
  const life = p => { const w = Math.log(-Math.log1p(-p)); return { value: eta * Math.exp(w / beta), bounds: bounds(eta * Math.exp(w / beta), ve + (w / beta) ** 2 * vb - 2 * (w / beta) * cov) }; };
  const points = medianRanks(failures, suspensions), px = points.map(p => Math.log(p.t)), py = points.map(p => Math.log(-Math.log1p(-p.rank))), fit = line(px, py);
  const rb = fit.syy / fit.sxy, rank = { beta: rb, eta: Math.exp(fit.mx - fit.my / rb), r2: fit.r2 };
  let reliability = null; if (mission !== undefined && String(mission).trim() !== '') { const t = positive(mission, 'Mission time'); reliability = { t, value: Math.exp(-((t / eta) ** beta)) }; }
  return { r, s: suspensions.length, beta, eta, betaBounds: bounds(beta, vb), etaBounds: bounds(eta, ve), b10: life(0.1), b50: life(0.5), mean: eta * Math.exp(logGamma(1 + 1 / beta)), rank, points, reliability };
}

/* ---------- block models ---------- */
const choose = (n, k) => { let value = 1; for (let i = 1; i <= k; i++) value = value * (n - k + i) / i; return value; };
export function parseBlocks(raw, numeric) {
  const rows = String(raw ?? '').split(/\r?\n/).map(row => row.trim()).filter(Boolean);
  if (!rows.length || rows.length > 40) fail('Enter 1–40 blocks, one per line.');
  return rows.map((row, i) => {
    const cells = row.split(/[,|\t]/).map(cell => cell.trim()); if (cells.length < numeric + 1 || cells.length > numeric + 3) fail(`Line ${i + 1}: use ${numeric === 2 ? 'name, MTBF, MTTR' : 'name, reliability'} and optionally installed, required. Do not use thousands separators.`);
    const values = cells.slice(1).map(cell => cell === '' ? NaN : Number(cell)); if (!cells[0] || values.some(value => !Number.isFinite(value))) fail(`Line ${i + 1}: every value after the name must be a number.`);
    const installed = values[numeric] ?? 1, required = values[numeric + 1] ?? 1;
    if (!Number.isInteger(installed) || !Number.isInteger(required) || installed < 1 || installed > 50 || required < 1 || required > installed) fail(`Line ${i + 1}: installed must be 1–50 and required must be between 1 and installed.`);
    return { name: cells[0].slice(0, 60), values: values.slice(0, numeric), installed, required };
  });
}
// Probability that fewer than k of n independent units are up.
export function blockFailure(up, n, k) { let total = 0; for (let i = 0; i < k; i++) total += choose(n, i) * up ** i * (1 - up) ** (n - i); return Math.min(1, total); }
const combine = failures => failures.some(q => q >= 1) ? 1 : -Math.expm1(sum(failures.map(q => Math.log1p(-q))));

export function analyzeReliabilityBlocks(rows) {
  const blocks = rows.map((row, i) => { const [r] = row.values; if (r < 0 || r > 1) fail(`Line ${i + 1}: reliability must be a probability from 0 to 1, for example 0.98 rather than 98.`); return { ...row, unit: r, failure: blockFailure(r, row.installed, row.required) }; });
  const failure = combine(blocks.map(b => b.failure));
  return { blocks, failure, reliability: 1 - failure, weakest: blocks.reduce((a, b) => b.failure > a.failure ? b : a) };
}
export function analyzeAvailabilityBlocks(rows, hours = 8760) {
  const period = positive(hours, 'Scheduled hours per year'); if (period > 8784) fail('Scheduled hours per year cannot exceed 8,784.');
  const blocks = rows.map((row, i) => {
    const [mtbf, mttr] = row.values; if (!(mtbf > 0) || mttr < 0) fail(`Line ${i + 1}: MTBF must be greater than 0 and MTTR cannot be negative.`);
    const n = row.installed, k = row.required, down = mttr / (mtbf + mttr), up = mtbf / (mtbf + mttr), failure = blockFailure(up, n, k);
    // Frequency of leaving the up state: exactly k units up and one of them fails.
    const frequency = choose(n, k) * k * up ** k * down ** (n - k) / mtbf;
    return { ...row, mtbf, mttr, unit: up, failure, frequency };
  });
  const unavailability = combine(blocks.map(b => b.failure)), availability = 1 - unavailability;
  const frequency = availability * sum(blocks.map(b => b.frequency / (1 - b.failure))), share = sum(blocks.map(b => b.failure));
  return { blocks: blocks.map(b => ({ ...b, share: share ? b.failure / share : 0 })), availability, unavailability, downtime: unavailability * period, period, frequency, uptime: frequency ? availability / frequency : Infinity, outage: frequency ? unavailability / frequency : 0, outages: frequency * period };
}

/* ---------- percentile life ---------- */
export function percentileLife({ mode, eta, beta, mean, known, knownPercent, percent }) {
  const b = positive(beta, 'Shape parameter β'), p = positive(percent, 'Failure percentage'); if (p >= 100) fail('Failure percentage must be below 100.');
  let scale;
  if (mode === 'mean') scale = positive(mean, 'Mean life') / Math.exp(logGamma(1 + 1 / b));
  else if (mode === 'known') { const q = positive(knownPercent, 'Known failure percentage'); if (q >= 100) fail('Known failure percentage must be below 100.'); scale = positive(known, 'Known percentile life') / (-Math.log1p(-q / 100)) ** (1 / b); }
  else scale = positive(eta, 'Characteristic life η');
  const at = q => scale * (-Math.log1p(-q / 100)) ** (1 / b), result = { beta: b, eta: scale, percent: p, life: at(p), b10: at(10), b50: at(50), mean: scale * Math.exp(logGamma(1 + 1 / b)) };
  if (![result.eta, result.life, result.mean].every(value => Number.isFinite(value) && value > 0)) fail('These inputs do not give a finite life. Check the shape parameter.');
  return result;
}

/* ---------- B10D to MTTFD ---------- */
export function parseChannel(raw, label) {
  const rows = String(raw ?? '').split(/\r?\n/).map(row => row.trim()).filter(Boolean); if (rows.length > 30) fail(`${label}: enter at most 30 components.`);
  return rows.map((row, i) => {
    const cells = row.split(/[,|\t]/).map(cell => cell.trim()), direct = /^([\d.]+(?:e[+-]?\d+)?)\s*y$/i.exec(cells[1] || '');
    if (cells.length < 2 || cells.length > 3 || !cells[0] || (direct && cells.length > 2)) fail(`${label}, line ${i + 1}: use “name, B10D” or “name, B10D, operations per cycle” or “name, 150y”. Do not use thousands separators.`);
    if (direct) return { name: cells[0].slice(0, 60), years: positive(direct[1], `${label}, line ${i + 1}: MTTFD`) };
    return { name: cells[0].slice(0, 60), b10d: positive(cells[1], `${label}, line ${i + 1}: B10D`), perCycle: cells[2] === undefined ? 1 : positive(cells[2], `${label}, line ${i + 1}: operations per cycle`) };
  });
}
export const mttfdBand = years => years < 3 ? 'Below 3 years: not acceptable' : years < 10 ? 'Low' : years < 30 ? 'Medium' : 'High';
export function analyzeMttfd({ days, hours, cycle, channels }) {
  const d = positive(days, 'Operating days per year'), h = positive(hours, 'Operating hours per day'), t = positive(cycle, 'Cycle time'); if (d > 366 || h > 24) fail('Use at most 366 days per year and 24 hours per day.');
  const cycles = d * h * 3600 / t, used = channels.filter(channel => channel.length); if (!channels[0]?.length) fail('Enter at least one component in channel 1.');
  const result = used.map(channel => {
    const parts = channel.map(part => { if (part.years) return { ...part, mttfd: part.years, nop: null, t10d: null }; const nop = cycles * part.perCycle; return { ...part, nop, mttfd: part.b10d / (0.1 * nop), t10d: part.b10d / nop }; });
    const raw = 1 / sum(parts.map(part => 1 / part.mttfd)); return { parts, raw, capped: Math.min(100, raw) };
  });
  let combined = result[0].capped; if (result.length === 2) { const [a, b] = result.map(channel => channel.capped); combined = 2 / 3 * (a + b - 1 / (1 / a + 1 / b)); }
  return { cycles, channels: result, combined, band: mttfdBand(result.some(channel => channel.raw < 3) ? 0 : combined) };
}

/* ---------- Norris-Landzberg ---------- */
export const solderModels = {
  snpb: { label: 'Norris-Landzberg, original constants', n: 1.9, m: 1 / 3, ea: 1414, time: 'frequency' },
  pan: { label: 'Pan et al., SnAgCu constants', n: 2.65, m: 0.136, ea: 2185, time: 'dwell' }
};
export function norrisLandzberg(input, model) {
  const v = Object.fromEntries(['useMin', 'useMax', 'testMin', 'testMax'].map(key => { const n = Number(input[key]); if (String(input[key] ?? '').trim() === '' || !Number.isFinite(n) || n <= -K0) fail('Enter all four temperatures in °C.'); return [key, n]; }));
  const useRange = v.useMax - v.useMin, testRange = v.testMax - v.testMin; if (!(useRange > 0) || !(testRange > 0)) fail('Each maximum temperature must be higher than its minimum.');
  const n = positive(model.n, 'Temperature-range exponent'), m = Number(model.m), ea = Number(model.ea); if (!Number.isFinite(m) || m < 0 || !Number.isFinite(ea) || ea < 0) fail('Time exponent and Ea/k cannot be negative.');
  const range = (testRange / useRange) ** n;
  const time = model.time === 'dwell' ? (positive(input.testDwell, 'Test hot dwell') / positive(input.useDwell, 'Use hot dwell')) ** m : (positive(input.useFreq, 'Use cycles per day') / positive(input.testFreq, 'Test cycles per day')) ** m;
  const thermal = Math.exp(ea * (1 / (v.useMax + K0) - 1 / (v.testMax + K0))), af = range * time * thermal; if (!Number.isFinite(af) || af <= 0) fail('These inputs do not give a finite acceleration factor.');
  const useCycles = positive(input.years, 'Target service life') * 365.25 * positive(input.useFreq, 'Use cycles per day'), testCycles = useCycles / af;
  return { useRange, testRange, range, time, thermal, af, useCycles, testCycles, testDays: testCycles / positive(input.testFreq, 'Test cycles per day') };
}
