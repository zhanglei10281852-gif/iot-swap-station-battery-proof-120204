import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';

const read = async name => JSON.parse(await readFile(new URL('../fixtures/' + name, import.meta.url), 'utf8'));

const cfg = await read('cabinet.json');
const shift = await read('counter.json');
test('电池的测温与柜位及车型资料可以关联', () => {
  const ducts = new Set(cfg.ducts.map(d => d.id));
  const cells = new Map(cfg.cells.map(c => [c.id, c]));
  const packs = new Map(shift.stock.map(p => [p.pack, p]));
  assert(cfg.cells.every(c => ducts.has(c.duct)));
  assert(shift.contacts.every(c => cells.has(c.cell)));
  for (const trace of shift.thermometers) {
    assert.equal(packs.get(trace.pack).cell, trace.cell);
    assert(trace.series.every(([t, v], i, points) => Number.isFinite(v) && (!i || t > points[i - 1][0])));
  }
  assert.equal(new Set(cfg.cells.map(c => c.evidence)).size, 2);
});
test('晚到温度告警和已观察到的还入事件各有自己的时间', () => {
  const intake = shift.contacts.find(c => c.ticket);
  const heat = shift.watch.find(w => w.kind === 'heat-warning');
  assert(heat.effectiveAt < intake.at && intake.at < heat.seenAt);
  assert(shift.stock.some(p => p.pack === heat.pack));
});
