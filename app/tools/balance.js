const D = require('../src/data.js'), E = require('../src/engine.js');
const runs = Number(process.argv[2] || 40), days = 30;
const mem = { getItem: () => null, setItem: () => { } };
E.rolls = () => [Math.random(), Math.random(), Math.random()];
const outs = c => { const o = []; c.items.forEach((i, k) => D.WEAR.forEach((w, j) => { const p = c.t[k] / D.TICKETS * (Math.min(1, w.max) - (j ? D.WEAR[j - 1].max : 0)), v = Math.max(1, Math.round(i.v * w.m)); o.push([v, p * (1 - D.PRIME_P)], [v * D.PRIME_M, p * D.PRIME_P]); })); return o.sort((a, b) => a[0] - b[0]); };
const P = x => (x * 100).toFixed(1).padStart(6);
console.log('case'.padEnd(12), 'price'.padStart(8), 'return profit  x0.25   x5  median');
for (const c of D.CASES) {
  const o = outs(c), at = f => o.reduce((a, [v, p]) => a + (f(v / c.price) ? p : 0), 0); let acc = 0, med = 0;
  for (const [v, p] of o) { acc += p; if (acc >= 0.5) { med = v / c.price; break; } }
  console.log(c.id.padEnd(12), (c.price / 100).toFixed(2).padStart(8), P(o.reduce((a, [v, p]) => a + v * p, 0) / c.price), P(at(x => x >= 1)), P(at(x => x < 0.25)), P(at(x => x >= 5)), P(med));
}
const rn = Date.now, marks = [1, 3, 7, 14, 30], res = {}; marks.forEach(m => res[m] = []);
let broke = 0;
for (let r = 0; r < runs; r++) {
  let now = rn(); Date.now = () => now; E.init(mem); const z = E.s;
  for (let day = 1; day <= days; day++) {
    now += 43200000; E.day(now); E.dailyClaim(now);
    for (const f of D.FREE) if (E.freeLeft(f, now) === 0) E.open(f.id, 1);
    for (let t = 0; t < 4; t++) {
      now += 21 * 60000; E.tapClaim(); E.sell(z.inv.map(x => x.u));
      for (let k = 0; k < 25; k++) {
        const lim = z.bal / 15, a = D.CASES.filter(c => c.price <= lim && c.price > lim / 12); const l = a.length ? a : D.CASES.filter(c => c.price <= z.bal).slice(0, 1);
        if (!l.length) { broke++; break; }
        const c = l[Math.floor(Math.random() * l.length)];
        if (k % 8 === 7) E.battle({ cases: [c.id], mode: 'ffa', seats: 2, rule: 'high' }); else E.open(c.id, 1);
        if (k % 5 === 4) E.sell(z.inv.map(x => x.u));
      }
      E.sell(z.inv.map(x => x.u));
    }
    z.q.list.forEach((q, k) => { if (q.p >= q.n) E.questClaim(k); }); E.questBonus(); E.levelClaim(); D.ACH.forEach(a => E.achClaim(a[0])); D.SETS.forEach(x => E.setClaim(x.id)); E.events.length = 0;
    if (res[day]) res[day].push([z.bal / 100, z.lvl, Object.keys(z.seen).length]);
    now = Math.floor(now / 86400000) * 86400000 + 86400000;
  }
}
Date.now = rn;
const q = (l, k, p) => l.map(x => x[k]).sort((a, b) => a - b)[Math.floor((l.length - 1) * p)];
for (const m of marks) console.log('day', String(m).padStart(2), 'tokens 10/50/90%', [0.1, 0.5, 0.9].map(p => Math.round(q(res[m], 0, p))).join(' / '), ' level', q(res[m], 1, 0.5), ' album', q(res[m], 2, 0.5));
console.log('sessions out of tokens', (broke / (runs * days * 4) * 100).toFixed(1) + '%');
