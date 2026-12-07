const D = require('../src/data.js'), E = require('../src/engine.js'), crypto = require('crypto'), assert = require('assert');
const N = Number(process.argv[2] || 4000);
const mem = { getItem: () => null, setItem: () => { } };
E.init(mem);
assert.equal(E.sha256('abc'), crypto.createHash('sha256').update('abc').digest('hex'));
for (const [k, m] of [['key', 'x'.repeat(130)], ['k'.repeat(90), 'é:1']]) assert.equal(E.hmac(k, m), crypto.createHmac('sha256', k).update(m).digest('hex'));
E.rolls = () => [Math.random(), Math.random(), Math.random()];
for (const c of D.CASES.concat(D.FREE)) {
  assert.equal(c.t.reduce((a, b) => a + b, 0), D.TICKETS, c.id); assert(c.t.every(x => x > 0), c.id);
  if (!c.free) assert(Math.abs(D.caseEV(c) / c.price - D.RTP) < 0.012, c.id + ' ' + D.caseEV(c) / c.price);
}
assert.equal(new Set(D.ITEMS.map(i => i.wn + i.name)).size, D.ITEMS.length);
const s = E.s; s.bal = 1e12;
const out = [];
for (const id of ['mixed', D.SETS[0].id, 'fullauto', 'blackout', 's5b']) {
  let v = 0, n = 0;
  for (let k = 0; k < N / 10; k++) { const r = E.open(id, 10); v += r.reduce((a, x) => a + E.val(x), 0); n += 10; s.inv = []; }
  out.push([id, (v / n / D.C[id].price).toFixed(3)]);
}
console.log('case return', out.map(x => x.join(' ')).join(', '));
for (const o of [{ mode: 'ffa', seats: 2, rule: 'high' }, { mode: 'ffa', seats: 4, rule: 'low' }, { mode: 'ffa', seats: 3, rule: 'high' }, { mode: 'team', seats: 4, rule: 'high' }]) {
  let w = 0, p = 0, c = 0;
  for (let k = 0; k < N; k++) { const b0 = s.bal; const r = E.battle(Object.assign({ cases: ['mixed', D.SETS[3].id, 'spray'] }, o)); const tot = r.groups.map(g => g.reduce((a, x) => a + r.rounds.reduce((y, q) => y + q[x].v, 0), 0)); assert.equal(tot[r.win], Math[o.rule === 'low' ? 'min' : 'max'](...tot)); w += r.won; p += r.paid; c += r.cost; s.inv = []; }
  console.log('battle', o.mode, o.seats, o.rule, 'wins', (w / N).toFixed(3), 'return', (p / c).toFixed(3));
}
let wins = 0, exp = 0;
for (let k = 0; k < N; k++) { const r = E.upgrade([], 1000, D.BYVAL.find(i => i.v > 5000).id); wins += r.win; exp += r.p; s.inv = []; }
console.log('upgrade wins', wins, 'expected', exp.toFixed(0));
for (const sum of [100, 1000, 10000, 50000]) {
  const pool = E.contractPool(sum); assert(pool, 'pool ' + sum);
  console.log('contract', sum, 'return', (pool.items.reduce((a, i, k) => a + i.m * pool.t[k] / D.TICKETS, 0) / sum).toFixed(3), pool.items.length);
}
E.init(mem); const z = E.s; let day = 0, lows = 0;
const t0 = Date.now(); let now = t0; const rn = Date.now; Date.now = () => now;
for (day = 0; day < 30; day++) {
  now += 86400000; E.day(now); E.dailyClaim(now);
  for (const f of D.FREE) if (E.freeLeft(f, now) === 0) E.open(f.id, 1);
  for (let t = 0; t < 4; t++) { now += 21 * 60000; E.tapClaim(); E.sell(z.inv.map(x => x.u)); let k = 0; while (k++ < 25) { const a = D.CASES.filter(c => c.price < z.bal / 12); if (!a.length) { lows++; break; } const c = a[Math.floor(Math.random() * a.length)]; E.open(c.id, 1); } E.sell(z.inv.map(x => x.u)); }
  z.q.list.forEach((q, k) => { if (q.p >= q.n) E.questClaim(k); }); E.questBonus(); E.levelClaim(); D.ACH.forEach(a => E.achClaim(a[0])); D.SETS.forEach(x => E.setClaim(x.id));
  if ([0, 1, 2, 6, 13, 29].includes(day)) console.log('day', day + 1, 'balance', (z.bal / 100).toFixed(0), 'level', z.lvl, 'album', Object.keys(z.seen).length, 'opened', z.st.opened);
}
Date.now = rn;
console.log('ok');
