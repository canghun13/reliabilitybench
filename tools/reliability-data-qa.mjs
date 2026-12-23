import assert from 'node:assert/strict';
import * as c from '../assets/js/reliability-data-core.mjs';
const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} != ${b}`);
// Distribution helpers against published table values.
near(c.chiSquareQuantile(.95, 10), 18.307038, 1e-7); near(c.chiSquareQuantile(.05, 2), .1025866, 1e-6); near(Math.exp(c.logGamma(1.5)), Math.sqrt(Math.PI) / 2, 1e-12);
// NIST/SEMATECH 8.4.5.2 case study 1.
const nist = [5, 40, 43, 175, 389, 712, 747, 795, 1299, 1478], g = c.analyzeGrowth(nist, { endTime: 1500, futureTime: 3000 });
near(1 - g.corrected, .5165, 1e-4); near(g.instantaneous, 310.234, 1e-4); near(g.cumulative, 150); near(g.projection.total, 10 * 2 ** g.corrected);
const h = c.analyzeGrowth(nist, { termination: 'failure' }); near(h.corrected / h.mle, .8); near(h.T, 1478);
// An exact power law recovers its Duane slope and K.
const exact = Array.from({ length: 12 }, (_, i) => ((i + 1) * 20) ** (1 / .6)), d = c.analyzeGrowth(exact, { termination: 'failure' }).duane; near(d.slope, .4, 1e-9); near(d.k, 20, 1e-9); near(d.r2, 1, 1e-9);
for (const bad of [[[1, 2], { endTime: 5 }], [[5, 3, 9], { endTime: 10 }], [[1, 2, 9], { endTime: 8 }], [[7, 7, 7], { termination: 'failure' }], [[1, 2, 3], { endTime: '' }], [[1, 2, 3], { endTime: 9, futureTime: 4 }]]) assert.throws(() => c.analyzeGrowth(...bad));
// NIST/SEMATECH 8.4.1.3 censored Weibull example.
const w = c.fitWeibull([54, 187, 216, 240, 244, 335, 361, 373, 375, 386], Array(10).fill(500), { mission: 500 }); near(w.eta, 606.5280, 1e-6); near(w.beta, 1.7208, 1e-4); near(w.reliability.value, Math.exp(-((500 / w.eta) ** w.beta)));
assert.ok(w.betaBounds[0] < w.beta && w.beta < w.betaBounds[1] && w.b10.bounds[0] < w.b10.value);
near(c.medianRanks([10, 30], [20])[1].order, 2.5); near(c.medianRanks([1, 2, 3])[1].rank, .5);
near(c.fitWeibull([1000, 2000, 3500, 5000]).beta, c.fitWeibull([1, 2, 3.5, 5]).beta, 1e-9);
for (const bad of [[1, 2], [4, 4, 4]]) assert.throws(() => c.fitWeibull(bad));
// Blocks.
near(c.analyzeReliabilityBlocks(c.parseBlocks('a,.98\nb,.96\nc,.99', 1)).reliability, .98 * .96 * .99); near(c.analyzeReliabilityBlocks(c.parseBlocks('p,.9,5,3', 1)).reliability, .99144); near(c.analyzeReliabilityBlocks(c.parseBlocks('s,.99\np,.9,2,1\nx,.98', 1)).reliability, .99 * .99 * .98);
const one = c.analyzeAvailabilityBlocks(c.parseBlocks('x,400,8', 2)); near(one.availability, 400 / 408); near(one.uptime, 400); near(one.outage, 8);
const two = c.analyzeAvailabilityBlocks(c.parseBlocks('a,1000,10\nb,500,5', 2)); near(two.availability, (1000 / 1010) * (500 / 505)); near(two.uptime, 1 / (1 / 1000 + 1 / 500)); 
const red = c.analyzeAvailabilityBlocks(c.parseBlocks('p,1000,10,2,1', 2)); near(red.unavailability, (10 / 1010) ** 2); near(red.outage, 5); near(red.uptime + red.outage, 1010 ** 2 / 20);
for (const bad of ['', 'a', 'a,98', 'a,.9,2,3', 'a,.9,1.5', 'a,x', ',.9', 'a,1,300,.9,1,1']) assert.throws(() => c.analyzeReliabilityBlocks(c.parseBlocks(bad, 1)));
for (const bad of ['a,0,5', 'a,100,-1', 'a,100']) assert.throws(() => c.analyzeAvailabilityBlocks(c.parseBlocks(bad, 2)));
// Percentile life.
near(c.percentileLife({ eta: 1000, beta: 2, percent: 10 }).life, 1000 * Math.sqrt(-Math.log(.9))); near(c.percentileLife({ mode: 'mean', mean: 485, beta: 1, percent: 10 }).life, -485 * Math.log(.9)); near(c.percentileLife({ mode: 'known', known: 15500, knownPercent: 10, beta: 2.15, percent: 10 }).life, 15500); near(c.percentileLife({ mode: 'known', known: 15500, knownPercent: 10, beta: 2.15, percent: 10 }).eta, 15500 / (-Math.log(.9)) ** (1 / 2.15));
for (const bad of [{ eta: 0, beta: 2, percent: 10 }, { eta: 1, beta: 2, percent: 100 }, { eta: 1, beta: '', percent: 10 }]) assert.throws(() => c.percentileLife(bad));
// B10D: Omron published example, Festo symmetrisation formula.
near(c.analyzeMttfd({ days: 250, hours: 10, cycle: 90, channels: [c.parseChannel('valve, 1000000', 'C1'), []] }).channels[0].raw, 100);
const m2 = c.analyzeMttfd({ days: 250, hours: 10, cycle: 90, channels: [c.parseChannel('a, 200000\nb, 60y', 'C1'), c.parseChannel('c, 50y', 'C2')] }), a1 = 1 / (1 / 20 + 1 / 60); near(m2.channels[0].raw, a1); near(m2.combined, 2 / 3 * (a1 + 50 - 1 / (1 / a1 + 1 / 50)));
assert.equal(c.mttfdBand(2.9).startsWith('Below'), true); assert.equal(c.mttfdBand(10), 'Medium'); assert.equal(c.mttfdBand(30), 'High');
for (const bad of ['x', 'x, 5, 2, 1', 'x, 1e6y, 2', 'x, -5']) assert.throws(() => c.parseChannel(bad, 'C'));
// Norris-Landzberg terms.
const base = { useMin: 25, useMax: 60, testMin: 0, testMax: 100, useFreq: 1, testFreq: 48, useDwell: 480, testDwell: 10, years: 10 };
const nl = c.norrisLandzberg(base, c.solderModels.snpb); near(nl.af, (100 / 35) ** 1.9 * (1 / 48) ** (1 / 3) * Math.exp(1414 * (1 / 333.15 - 1 / 373.15)));
near(c.norrisLandzberg(base, c.solderModels.pan).af, (100 / 35) ** 2.65 * (10 / 480) ** .136 * Math.exp(2185 * (1 / 333.15 - 1 / 373.15))); near(c.norrisLandzberg({ ...base, testMin: 25, testMax: 60, testFreq: 1 }, c.solderModels.snpb).af, 1);
for (const bad of [{ ...base, useMax: 20 }, { ...base, testFreq: 0 }, { ...base, useMin: '' }]) assert.throws(() => c.norrisLandzberg(bad, c.solderModels.snpb));
console.log('PASS: reliability data tools (growth, Weibull censored fit, block models, percentile life, B10D, Norris-Landzberg) against NIST and closed-form fixtures.');
