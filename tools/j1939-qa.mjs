import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canId, hexBytes, filterCheck, filterCheckPgn, diagnosticPayload, capture, bamAudit, bamDM1Audit, decodeName, claimAudit } from '../assets/js/j1939-core.mjs';

let checks = 0;
function test(name, run) { try { run(); checks += 1; } catch (error) { throw new Error(name, { cause: error }); } }
const reject = (run, pattern) => assert.throws(run, pattern);
const frame = (id, bytes, bus = 'can0', time = 0) => `(${time.toFixed(3)}) ${bus} ${id}#${bytes}`;
const cm = frame('18ECFF00', '200A0002FFCAFE00');
const dt1 = frame('18EBFF00', '0144FF6E00050364', 'can0', .1);
const dt2 = frame('18EBFF00', '02000102FFFFFFFF', 'can0', .2);
const complete = [cm, dt1, dt2].join('\n');
const payload = '44 FF 6E 00 05 03 64 00 01 02';

test('PDU1 destination excluded', () => assert.equal(canId('18EA8001').pgn, 59904));
test('PDU2 group extension retained', () => assert.equal(canId('0CF00400').pgn, 61444));
test('PF boundary 239', () => assert.equal(canId('18EFFF00').pgn, 0xEF00));
test('PF boundary 240', () => assert.equal(canId('18F0FF00').pgn, 0xF0FF));
test('pages retained', () => assert.equal(canId('1BFECA01').pgn, 0x3FECA));
test('zero extended ID', () => assert.equal(canId('00000000').pgn, 0));
test('29-bit max', () => assert.equal(canId('1FFFFFFF').priority, 7));
for (const bad of ['20000000', '98FECA00', '-1', '1.2', 'Infinity', '0x', '', '18FECA00 xyz']) test(`reject CAN ID ${bad}`, () => reject(() => canId(bad)));
test('compact hex', () => assert.deepEqual(hexBytes('0x44FF'), [68, 255]));
test('delimited prefixed bytes', () => assert.deepEqual(hexBytes('0x44, 0xFF'), [68, 255]));
for (const bad of ['1', '44 FF trailing', '44-FF', 'GG', ',44', '44,', '0x0G']) test(`reject bytes ${bad}`, () => reject(() => hexBytes(bad)));
test('byte limit', () => reject(() => hexBytes('00'.repeat(1786))));
test('PDU1 filter ignores priority/source/destination', () => {
  const result = filterCheck('18EAFF00', '0CEA8001 18EAFF00 18ECFF00');
  assert.equal(result.mask, '03FF0000'); assert.equal(result.value, '00EA0000'); assert.equal(result.matches, 2);
});
test('PDU2 mask', () => assert.equal(filterCheck('18FECA00', '18FECA01 18FECB00').matches, 1));
test('source option', () => assert.equal(filterCheck('18EAFF00', '18EAFF01', { source: true }).matches, 0));
test('priority option', () => assert.equal(filterCheck('18EAFF00', '0CEAFF00', { priority: true }).matches, 0));
test('destination option', () => assert.equal(filterCheck('18EAFF00', '18EA8000', { destination: true }).matches, 0));
test('exact combined mask', () => assert.equal(filterCheck('18EAFF00', '18EAFF00', { source: true, destination: true, priority: true }).mask, '1FFFFFFF'));
test('PDU2 destination rejected', () => reject(() => filterCheck('18FECA00', '18FECA00', { destination: true })));
test('240 comparison limit', () => reject(() => filterCheck('18EAFF00', Array(241).fill('18EAFF00').join(' '))));
test('known decimal PGN matches differing destination, priority and source', () => {
  const result = filterCheckPgn('59904', '18EAFF00 0CEA8001 18ECFF00');
  assert.deepEqual([result.mask, result.value, result.matches], ['03FF0000', '00EA0000', 2]);
  assert.deepEqual(result.rows.map(row => [row.matches, row.differences]), [[true, 'none'], [true, 'none'], [false, 'PGN']]);
  assert.deepEqual([result.base.id, result.base.priority, result.base.sa, result.base.ps], [null, null, null, null]);
});
test('known hexadecimal PDU2 PGN keeps group extension', () => {
  const result = filterCheckPgn(' 0xFECA ', '18FECA01 0CFECB00 1AFECA00');
  assert.deepEqual([result.mask, result.value, result.base.ps, result.matches], ['03FFFF00', '00FECA00', 202, 1]);
});
test('known PGN at PDU format boundary', () => {
  assert.equal(filterCheckPgn('0xEF00', '18EFFF09').matches, 1);
  assert.equal(filterCheckPgn('0xF0FF', '18F00109 18F0FF09').matches, 1);
});
test('known PGN retains both page bits', () => {
  const result = filterCheckPgn('0x3EA00', '1BEAFF00 19EAFF00 1AEAFF00 18EAFF00');
  assert.deepEqual([result.mask, result.value, result.matches, result.base.dp, result.base.reserved], ['03FF0000', '03EA0000', 1, 1, 1]);
});
test('known PGN zero and max', () => {
  assert.equal(filterCheckPgn('0', '0000FF00 00010000').matches, 1);
  assert.equal(filterCheckPgn('262143', '1FFFFFFF').value, '03FFFF00');
});
test('known PGN cannot contain a PDU1 destination', () => reject(() => filterCheckPgn('0xEA80', '18EA8001'), /zero low byte/));
for (const invalid of ['262144', '0x40000', 'EA00', '18EAFF00', '0x18EAFF00', '-1', '+1', '6e4', '59904.0', '59,904', 'Infinity', '']) {
  test(`reject malformed known PGN ${invalid}`, () => reject(() => filterCheckPgn(invalid, '18EAFF00')));
}
test('known PGN uses same comparison validation and bounds', () => {
  assert.equal(filterCheckPgn('59904', Array(240).fill('18EAFF00').join(' ')).matches, 240);
  reject(() => filterCheckPgn('59904', Array(241).fill('18EAFF00').join(' ')), /1–240/);
  reject(() => filterCheckPgn('59904', '98EAFF00'), /exceeds 29 bits/);
  reject(() => filterCheckPgn('59904', ' '), /1–240/);
});
test('known PGN agrees with prior PGN-only mask across both formats', () => {
  for (const [pgn, target] of [['0xEA00', '0CEA8001'], ['0xFECA', '18FECA02'], ['0x3EA00', '1BEAFF00']]) {
    const observed = '18EAFF00 0CEA8001 18FECA01 18FECB01 1BEAFF00';
    const prior = filterCheck(target, observed), next = filterCheckPgn(pgn, observed);
    assert.deepEqual([next.mask, next.value, next.rows], [prior.mask, prior.value, prior.rows]);
  }
});
test('two DTC payload', () => {
  const result = diagnosticPayload(payload);
  assert.equal(result.codes.length, 2); assert.deepEqual(result.codes.map(code => [code.spn, code.fmi, code.oc, code.cm]), [[110, 5, 3, 0], [100, 1, 2, 0]]);
  assert.equal(result.lamps[0].status, 1); assert.equal(result.lamps[2].status, 1);
});
test('SPN upper bits', () => assert.equal(diagnosticPayload('00 FF FF FF E5 01').codes[0].spn, 524287));
test('legacy SPN withheld', () => assert.equal(diagnosticPayload('00 FF 6E 00 05 83').codes[0].spn, null));
test('OC unavailable', () => assert.equal(diagnosticPayload('00 FF 6E 00 05 7F').codes[0].oc, null));
test('all-FF unavailable', () => assert.equal(diagnosticPayload('FF FF FF FF FF FF').codes[0].spn, null));
test('no-DTC marker', () => { const result = diagnosticPayload('00 FF 00 00 00 00 FF FF'); assert.equal(result.noDtcMarker, true); assert.equal(result.codes.length, 0); });
test('mixed no-DTC marker warned', () => assert.equal(diagnosticPayload('00 FF 00 00 00 00 6E 00 05 01').warnings.length, 1));
test('single-frame padding', () => assert.equal(diagnosticPayload('00 FF 6E 00 05 01 FF FF').padding, 2));
test('ambiguous 8-byte padding rejected', () => reject(() => diagnosticPayload('00 FF 6E 00 05 01 00 00')));
for (const bad of ['00 FF', '00 FF 6E 00 05', payload + ' FF', '0144FF6E00050364']) test(`truncated/transport payload rejected ${bad}`, () => reject(() => diagnosticPayload(bad)));
test('all four lamp positions', () => {
  const result = diagnosticPayload('1B E4 6E 00 05 01');
  assert.deepEqual(result.lamps.map(lamp => lamp.status), [0, 1, 2, 3]); assert.deepEqual(result.lamps.map(lamp => lamp.flash), [3, 2, 1, 0]);
});
test('DM maximum whole records', () => assert.equal(diagnosticPayload('00FF' + '6E000501'.repeat(445)).codes.length, 445));
test('candump parsed', () => assert.equal(capture(complete).frames.length, 3));
test('CSV header order and quoted data', () => assert.equal(capture('data,bus,time,id\n"20,0A,00,02,FF,CA,FE,00",can0,0.1,18ECFF00').frames[0].bytes[1], 10));
test('BOM/blank lines', () => assert.equal(capture('\uFEFFid,data\n\n18EEFF00,0100200000000080\n').frames.length, 1));
test('CSV missing bus default', () => assert.equal(capture('id,data\n18EEFF00,0100200000000080').frames[0].bus, 'capture'));
test('decreasing time retained and warned', () => assert.equal(capture([dt2, dt1].join('\n')).warnings.length, 1));
test('bus times independent', () => assert.equal(capture([dt2, frame('18EEFF00', '0100200000000080', 'can1', 0)].join('\n')).warnings.length, 0));
for (const bad of ['id,data,id\n18EEFF00,0100200000000080,x', 'id,data,x\n18EEFF00,0100200000000080,x', 'id,data\n18EEFF00', 'id,data\n18EEFF00,"01', 'id,data\n18EEFF00,"01"bad', 'id,data\n18EEFF00,01"02', 'time,id,data\n,18EEFF00,0100200000000080', 'time,id,data\nInfinity,18EEFF00,0100200000000080', 'bus,id,data\n<svg>,18EEFF00,0100200000000080', '(0.0) can0 18EEFF00##010000', '(0.0) can0 123#010000', 'id,data']) test(`malformed capture ${bad.slice(0, 30)}`, () => reject(() => capture(bad)));
test('row bound', () => reject(() => capture(Array(5001).fill(dt1).join('\n'))));
test('character bound', () => reject(() => capture(' '.repeat(500001))));
test('complete BAM trimmed', () => {
  const result = bamAudit(complete); assert.equal(result.sessions[0].payload, payload); assert.deepEqual(result.sessions[0].issues, []);
});
test('missing packet never zero-filled', () => { const result = bamAudit([cm, dt2].join('\n')).sessions[0]; assert.equal(result.payload, null); assert.deepEqual(result.missing, [1]); });
test('duplicate withheld even after completion', () => assert.equal(bamAudit([complete, dt2].join('\n')).sessions[0].payload, null));
test('out of order withheld', () => assert.equal(bamAudit([cm, dt2, dt1].join('\n')).sessions[0].payload, null));
test('sequence zero withheld', () => assert.equal(bamAudit([cm, dt1.replace('#01', '#00'), dt2].join('\n')).sessions[0].payload, null));
test('out of range withheld', () => assert.equal(bamAudit([cm, dt1, dt2.replace('#02', '#03')].join('\n')).sessions[0].payload, null));
test('inconsistent count withheld', () => assert.equal(bamAudit([cm.replace('200A0002', '200A0003'), dt1, dt2].join('\n')).sessions[0].payload, null));
test('small BAM rejected as consistent payload', () => assert.equal(bamAudit(cm.replace('200A0002', '20080002')).sessions[0].payload, null));
test('invalid target PGN withheld', () => assert.equal(bamAudit([cm.replace('CAFE00', '01EA00'), dt1, dt2].join('\n')).sessions[0].payload, null));
test('non-FF reserved byte withheld', () => assert.equal(bamAudit([cm.replace('02FFCA', '0200CA'), dt1, dt2].join('\n')).sessions[0].payload, null));
test('non-FF final padding withheld', () => assert.equal(bamAudit(complete.replace('02000102FFFFFFFF', '0200010200FFFFFF')).sessions[0].payload, null));
test('payload FF bytes retained within declared length', () => assert.equal(bamAudit(complete.replace('02000102FFFFFFFF', '02FFFFFFFFFFFFFF')).sessions[0].payload.split(' ').length, 10));
test('restart retains prior incomplete evidence', () => { const result = bamAudit([cm, dt1, complete].join('\n')); assert.equal(result.sessions.length, 2); assert.equal(result.sessions[0].payload, null); assert.equal(result.sessions[1].payload, payload); });
test('orphan DT counted', () => assert.equal(bamAudit(dt1).events.length, 1));
test('no BAM means no session', () => assert.equal(bamAudit(frame('18FECA00', '00FF6E000501FFFF')).sessions.length, 0));
test('directed frames excluded', () => assert.equal(bamAudit(complete.replaceAll('FF00#', '8000#')).unsupported, 3));
test('unsupported broadcast control shown', () => assert.equal(bamAudit(cm.replace('#20', '#10')).unsupported, 1));
test('short TP rejected', () => reject(() => bamAudit(frame('18ECFF00', '200A0002'))));
test('bus separation', () => { const result = bamAudit([cm, dt1, dt2.replace('can0', 'can1')].join('\n')); assert.equal(result.sessions[0].payload, null); assert.equal(result.events.length, 1); });
test('source separation', () => assert.equal(bamAudit([cm, dt1.replace('18EBFF00', '18EBFF01'), dt2].join('\n')).sessions[0].payload, null));
test('interleaved complete sessions', () => {
  const other = line => line.replace(/(18E[BC]FF)00/g, '$101');
  const result = bamAudit([cm, other(cm), dt1, other(dt1), dt2, other(dt2)].join('\n'));
  assert.equal(result.sessions.length, 2); assert.ok(result.sessions.every(session => session.payload === payload));
});
test('maximum 1785-byte BAM', () => {
  const packets = Array.from({ length: 255 }, (_, index) => frame('18EBFF00', (index + 1).toString(16).padStart(2, '0') + '00'.repeat(7)));
  const result = bamAudit([frame('18ECFF00', '20F906FFFFCAFE00'), ...packets].join('\n')).sessions[0];
  assert.equal(result.payload.split(' ').length, 1785);
});
// Independent transport fixtures for the optional DM1 application layer.
function bamTrace(payloadHex, target = 'CAFE00', bus = 'can0', source = '00') {
  const bytes = payloadHex.match(/../g), length = bytes.length, count = Math.ceil(length / 7);
  const header = `20${(length & 255).toString(16).padStart(2, '0')}${(length >>> 8).toString(16).padStart(2, '0')}${count.toString(16).padStart(2, '0')}FF${target}`;
  return [frame(`18ECFF${source}`, header, bus), ...Array.from({ length: count }, (_, index) => frame(`18EBFF${source}`, (index + 1).toString(16).padStart(2, '0') + bytes.slice(index * 7, index * 7 + 7).join('').padEnd(14, 'F'), bus, (index + 1) / 10))].join('\n');
}
test('BAM DM1 exact current-layout numeric records', () => {
  const session = bamDM1Audit(complete).sessions[0];
  assert.equal(session.dm1.state, 'decoded');
  assert.deepEqual(session.dm1.fields.codes.map(code => [code.spn, code.fmi, code.oc, code.cm]), [[110, 5, 3, 0], [100, 1, 2, 0]]);
  assert.deepEqual(session.dm1.fields, diagnosticPayload(payload));
  assert.deepEqual([session.bus, session.source, session.startRow, session.endRow], ['can0', '00', 1, 3]);
});
test('BAM interpretation does not change transport findings', () => {
  const result = bamDM1Audit(complete);
  assert.deepEqual({ ...result, sessions: result.sessions.map(({ dm1, ...session }) => session) }, bamAudit(complete));
});
test('BAM DM1 missing packet keeps all fields withheld', () => {
  const session = bamDM1Audit([cm, dt2].join('\n')).sessions[0];
  assert.equal(session.payload, null); assert.equal(session.dm1.state, 'withheld'); assert.equal(session.dm1.fields, null);
});
test('BAM DM1 duplicate after completion cannot retain stale fields', () => {
  assert.equal(bamDM1Audit(complete).sessions[0].dm1.state, 'decoded');
  const session = bamDM1Audit([complete, dt2].join('\n')).sessions[0];
  assert.equal(session.dm1.state, 'withheld'); assert.equal(session.dm1.fields, null);
});
test('BAM DM1 out-of-order fields withheld', () => assert.equal(bamDM1Audit([cm, dt2, dt1].join('\n')).sessions[0].dm1.fields, null));
test('BAM DM1 non-FF transport padding fields withheld', () => assert.equal(bamDM1Audit(complete.replace('02000102FFFFFFFF', '0200010200FFFFFF')).sessions[0].dm1.state, 'withheld'));
test('BAM DM1 inconsistent announcement fields withheld', () => assert.equal(bamDM1Audit(complete.replace('200A0002', '200A0003')).sessions[0].dm1.state, 'withheld'));
test('BAM DM1 not applied to DM2 or another target PGN', () => {
  const session = bamDM1Audit(bamTrace('44FF6E00050364000102', 'CBFE00')).sessions[0];
  assert.equal(session.pgn, 65227); assert.equal(session.payload, payload);
  assert.equal(session.dm1.state, 'not-dm1'); assert.equal(session.dm1.fields, null);
});
test('BAM DM1 exact page bits are preserved', () => {
  const session = bamDM1Audit(bamTrace('44FF6E00050364000102', 'CAFE01')).sessions[0];
  assert.equal(session.pgn, 130762); assert.equal(session.dm1.state, 'not-dm1'); assert.equal(session.dm1.fields, null);
});
test('BAM complete transport with malformed DM1 length stays visible', () => {
  const session = bamDM1Audit(bamTrace('44FF6E000503640001')).sessions[0];
  assert.equal(session.status, 'Complete in this capture'); assert.equal(session.length, 9);
  assert.equal(session.payload, '44 FF 6E 00 05 03 64 00 01');
  assert.equal(session.dm1.state, 'invalid-dm1'); assert.equal(session.dm1.fields, null);
  assert.match(session.dm1.reason, /whole 4-byte DTC/);
});
test('BAM maximum transport payload is not a valid DM1 record length', () => {
  const session = bamDM1Audit(bamTrace('00'.repeat(1785))).sessions[0];
  assert.notEqual(session.payload, null); assert.equal(session.dm1.state, 'invalid-dm1'); assert.equal(session.dm1.fields, null);
});
test('BAM largest whole-record DM1 payload decodes within limits', () => {
  const session = bamDM1Audit(bamTrace('00FF' + '6E000501'.repeat(445))).sessions[0];
  assert.equal(session.length, 1782); assert.equal(session.dm1.fields.codes.length, 445);
  assert.ok(session.dm1.fields.codes.every(code => code.spn === 110 && code.fmi === 5 && code.oc === 1));
});
test('BAM DM1 legacy CM SPN and unavailable OC remain withheld', () => {
  const fields = bamDM1Audit(bamTrace('00FF6E0005836400017F')).sessions[0].dm1.fields;
  assert.equal(fields.codes[0].cm, 1); assert.equal(fields.codes[0].spn, null); assert.equal(fields.codes[1].oc, null);
  assert.ok(fields.warnings.some(warning => warning.includes('CM=1')));
});
test('BAM DM1 all-FF record not promoted to known SPN', () => {
  const fields = bamDM1Audit(bamTrace('00FFFFFFFFFF64000102')).sessions[0].dm1.fields;
  assert.equal(fields.codes[0].spn, null); assert.equal(fields.codes[0].oc, null);
});
test('BAM DM1 no-DTC bytes in multi-record payload not a health verdict', () => {
  const fields = bamDM1Audit(bamTrace('00FF000000006E000501')).sessions[0].dm1.fields;
  assert.equal(fields.noDtcMarker, false); assert.equal(fields.codes.length, 1); assert.ok(fields.warnings.length);
});
test('BAM DM1 per-source interpretation never aggregates ECUs', () => {
  const result = bamDM1Audit(bamTrace('44FF6E00050364000102', 'CAFE00', 'can0', '00') + '\n' + bamTrace('00FF6F00060165000203', 'CAFE00', 'can0', '01'));
  assert.deepEqual(result.sessions.map(session => [session.source, session.dm1.fields.codes[0].spn]), [['00', 110], ['01', 111]]);
});
test('BAM DM1 per-bus and mixed-state report stays separated', () => {
  const raw = complete + '\n' + bamTrace('00FF6F00060165000203', 'CAFE00', 'can1') + '\n' + cm.replace('18ECFF00', '18ECFF02');
  const result = bamDM1Audit(raw);
  assert.deepEqual(result.sessions.map(session => session.dm1.state), ['decoded', 'decoded', 'withheld']);
  assert.deepEqual(result.sessions.map(session => session.bus), ['can0', 'can1', 'can0']);
  const report = JSON.parse(JSON.stringify(result));
  assert.equal(report.sessions[1].dm1.fields.codes[0].spn, 111); assert.equal(report.sessions[2].dm1.fields, null);
});
test('BAM DM1 wrapper preserves strict capture parsing', () => reject(() => bamDM1Audit('id,data\n18ECFF00,not-hex')));
test('BAM DM1 repeat execution deterministic', () => assert.deepEqual(bamDM1Audit(complete), bamDM1Audit(complete)));

test('NAME endian and precision', () => { const result = decodeName(hexBytes('0100200000000080')); assert.equal(result.name, '8000000000200001'); assert.equal(result.identity, 1); assert.equal(result.manufacturer, 1); assert.equal(result.arbitraryAddressCapable, 1); });
test('NAME fields all set', () => { const result = decodeName(Array(8).fill(255)); assert.equal(result.identity, 2097151); assert.equal(result.manufacturer, 2047); assert.equal(result.functionInstance, 31); assert.equal(result.vehicleSystem, 127); assert.equal(result.industryGroup, 7); });
test('NAME size rejected', () => reject(() => decodeName([1, 2])));
const claim1 = frame('18EEFF00', '0100200000000080');
const claim2 = frame('18EEFF00', '0200200000000080');
test('repeated claim no false conflict', () => assert.equal(claimAudit([claim1, claim1].join('\n')).groups[0].potentialConflict, false));
test('different NAME same SA', () => { const result = claimAudit([claim1, claim2].join('\n')); assert.equal(result.groups[0].potentialConflict, true); assert.equal(result.groups[0].lowestObservedName, '8000000000200001'); });
test('same NAME movement', () => assert.equal(claimAudit([claim1, claim1.replace('18EEFF00', '18EEFF01')].join('\n')).movements.length, 1));
test('different buses no conflict', () => assert.equal(claimAudit([claim1, claim2.replace('can0', 'can1')].join('\n')).groups.filter(group => group.potentialConflict).length, 0));
test('Cannot Claim separate', () => { const result = claimAudit(claim1.replace('18EEFF00', '18EEFFFE')); assert.equal(result.cannotClaim, 1); assert.equal(result.groups.length, 0); });
test('global source excluded', () => assert.equal(claimAudit(claim1.replace('18EEFF00', '18EEFFFF')).groups.length, 0));
test('non-global destination excluded', () => assert.equal(claimAudit(claim1.replace('18EEFF00', '18EE8000')).groups.length, 0));
test('non-global Cannot Claim not counted as valid event', () => assert.equal(claimAudit(claim1.replace('18EEFF00', '18EE80FE')).cannotClaim, 0));
test('short NAME rejected', () => reject(() => claimAudit(frame('18EEFF00', '0102'))));
test('unrelated frames counted', () => assert.equal(claimAudit(dt1).ignored, 1));
test('UI no untrusted HTML insertion', () => assert.ok(!readFileSync('assets/js/j1939-tools.mjs', 'utf8').includes('innerHTML')));
test('shared footer not referenced by scoped CSS', () => assert.ok(!/badge|directory/i.test(readFileSync('assets/css/j1939.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''))));
console.log(`PASS: ${checks} J1939 fixtures (pure logic, limits, strict parsing and evidence withholding).`);
