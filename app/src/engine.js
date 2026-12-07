(function (root) {
  const D = typeof module !== 'undefined' ? require('./data.js') : root.CC.D;
  const E = { events: [] };

  const K = [];
  const H0 = [];
  (() => {
    let n = 2; const isP = x => { for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
    const fr = x => ((x - Math.floor(x)) * 4294967296) | 0;
    while (K.length < 64) { if (isP(n)) { if (H0.length < 8) H0.push(fr(Math.sqrt(n))); K.push(fr(Math.cbrt(n))); } n++; }
  })();
  const bytes = s => { const u = unescape(encodeURIComponent(s)), o = []; for (let i = 0; i < u.length; i++) o.push(u.charCodeAt(i)); return o; };
  const shaB = msg => {
    const m = msg.slice(), l = m.length * 8; m.push(128); while (m.length % 64 !== 56) m.push(0);
    for (let i = 7; i >= 0; i--) m.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
    const h = H0.slice(), w = [];
    for (let o = 0; o < m.length; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = (m[o + i * 4] << 24) | (m[o + i * 4 + 1] << 16) | (m[o + i * 4 + 2] << 8) | m[o + i * 4 + 3];
      for (let i = 16; i < 64; i++) { const a = w[i - 15], b = w[i - 2]; w[i] = (((b >>> 17 | b << 15) ^ (b >>> 19 | b << 13) ^ (b >>> 10)) + w[i - 7] + ((a >>> 7 | a << 25) ^ (a >>> 18 | a << 14) ^ (a >>> 3)) + w[i - 16]) | 0; }
      let [a, b, c, d, e, f, g, x] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = (x + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        x = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      [a, b, c, d, e, f, g, x].forEach((v, i) => h[i] = (h[i] + v) | 0);
    }
    const out = []; h.forEach(v => out.push(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255)); return out;
  };
  const hex = b => b.map(x => x.toString(16).padStart(2, '0')).join('');
  E.sha256 = s => hex(shaB(bytes(s)));
  E.hmac = (key, msg) => {
    let k = bytes(key); if (k.length > 64) k = shaB(k); while (k.length < 64) k.push(0);
    return hex(shaB(k.map(x => x ^ 0x5c).concat(shaB(k.map(x => x ^ 0x36).concat(bytes(msg))))));
  };
  E.rolls = (server, client, nonce) => {
    const h = E.hmac(server, `${client}:${nonce}`);
    return [parseInt(h.slice(0, 13), 16) / 4503599627370496, parseInt(h.slice(16, 24), 16) / 4294967296, parseInt(h.slice(24, 32), 16) / 4294967296];
  };
  const randHex = n => { const a = new Uint8Array(n); (globalThis.crypto || require('crypto').webcrypto).getRandomValues(a); return hex([...a]); };
  E.randHex = randHex;

  const fresh = () => ({
    v: 2, bal: D.START, xp: 0, lvl: 1, claimed: 1, inv: [], uid: 1, seen: {}, primes: {}, sets: {}, ach: {}, fav: [], labs: [], hist: [], net: [], name: '', born: Date.now(),
    fair: { server: randHex(32), client: randHex(6), nonce: 0, prev: null, rot: 0 },
    st: { opened: 0, spent: 0, won: 0, bestV: 0, bestI: null, bestR: 0, bestX: 0, primes: 0, battles: 0, bwins: 0, bprofit: 0, ups: 0, upwins: 0, uplow: 0, contracts: 0, sold: 0, soldV: 0, peak: 0, streakBest: 0, labs: 0, cases: {} },
    daily: { day: '', n: 0 }, tap: 0, free: {}, q: { day: '', list: [], bonus: false },
    opt: { lang: '', theme: 'dark', sound: true, vol: 0.5, fast: false, calm: false, n: 1 }
  });
  E.fresh = fresh;
  E.s = null;
  let store = null;
  E.init = (st, now = Date.now()) => {
    store = st;
    let s = null;
    try { s = JSON.parse(st.getItem('casecade.save')); } catch (e) { }
    const f = fresh();
    if (s && s.v === 1) { s = Object.assign(s, { v: 2, bal: Math.max(s.bal || 0, (s.net || []).slice(-1)[0] || 0), inv: [], seen: {}, primes: {}, sets: {}, labs: [], hist: [] }); s.st = Object.assign({}, s.st, { bestI: null, bestV: 0 }); emit('moved', {}); }
    if (s && s.v === 2) { s = Object.assign({}, f, s); s.st = Object.assign({}, f.st, s.st); s.opt = Object.assign({}, f.opt, s.opt); s.fair = Object.assign({}, f.fair, s.fair); s.inv = s.inv.filter(x => D.I[x.i]); s.hist = s.hist.filter(x => D.I[x.i]); for (const k in s.seen) if (!D.I[k]) delete s.seen[k]; if (s.st.bestI && !D.I[s.st.bestI.i]) s.st.bestI = null; } else s = f;
    E.s = s; E.rebuildLabs(); E.day(now); track(); E.save();
  };
  E.rebuildLabs = () => { for (const k in D.C) if (D.C[k].lab) delete D.C[k]; E.s.labs = E.s.labs.filter(l => { const c = E.labCase(l); if (c) D.C[l.id] = c; return !!c; }); };
  E.save = () => { if (store) try { store.setItem('casecade.save', JSON.stringify(E.s)); } catch (e) { } };
  const done = r => { E.save(); return r; };
  const emit = (k, o) => E.events.push(Object.assign({ k }, o));

  E.dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  E.day = (now = Date.now()) => {
    const s = E.s, k = E.dayKey(now);
    if (s.q.day !== k) {
      let h = D.hash(k + s.fair.client + 'q'); const ids = Object.keys(D.QUESTS), list = [];
      while (list.length < 4) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const id = ids[h % ids.length]; if (!list.some(q => q.id === id)) { const q = D.QUESTS[id], j = (h >>> 8) % q.n.length; list.push({ id, n: q.n[j], rw: Math.round(q.rw[j] * (1 + (s.lvl - 1) * 0.08) / 100) * 100, p: 0, got: false }); } }
      s.q = { day: k, list, bonus: false };
    }
  };
  const quest = (id, n = 1) => { E.day(); for (const q of E.s.q.list) if (q.id === id && q.p < q.n) { q.p = Math.min(q.n, q.p + n); if (q.p >= q.n) emit('quest', { id }); } };
  E.questClaim = k => { const q = E.s.q.list[k]; if (!q || q.got || q.p < q.n) return 0; q.got = true; E.s.bal += q.rw; track(); return done(q.rw); };
  E.questBonus = () => { const q = E.s.q; if (q.bonus || !q.list.every(x => x.got)) return 0; q.bonus = true; const a = E.qBonus(); E.s.bal += a; track(); return done(a); };

  E.wear = f => D.WEAR.findIndex(w => f < w.max);
  E.val = x => { const it = D.I[x.i]; return (x.p && it.s || it.p)[E.wear(x.f)]; };
  E.drop = (id, r) => ({ f: D.float(D.I[id], r[1]), p: !!D.I[id].s && r[2] < D.ST });
  E.invVal = () => E.s.inv.reduce((a, x) => a + E.val(x), 0);
  E.worth = () => E.s.bal + E.invVal();
  E.stat = k => k === 'col' ? Object.keys(E.s.seen).length : k === 'level' ? E.s.lvl : E.s.st[k] || 0;
  const track = () => {
    const s = E.s, w = E.worth(); s.st.peak = Math.max(s.st.peak, w);
    for (const [id, st, n] of D.ACH) if (!s.ach[id] && E.stat(st) >= n) { s.ach[id] = 1; emit('ach', { id }); }
  };
  const netPoint = () => { const s = E.s; s.net.push(E.worth()); if (s.net.length > 240) s.net = s.net.filter((_, i) => i % 2 || i === s.net.length - 1); };
  E.achClaim = id => { const a = D.ACH.find(x => x[0] === id); if (!a || E.s.ach[id] !== 1) return 0; E.s.ach[id] = 2; E.s.bal += a[3]; track(); return done(a[3]); };
  E.setDone = s => s.items.every(i => E.s.seen[i.id]);
  E.setClaim = id => { const s = D.SETS.find(x => x.id === id); if (!s || E.s.sets[id] || !E.setDone(s)) return 0; E.s.sets[id] = 1; const r = D.setReward(s); E.s.bal += r; track(); return done(r); };
  E.claimable = () => {
    const s = E.s, now = Date.now(); E.day(now);
    return (E.dailyReady(now) ? 1 : 0) + (E.tapLeft(now) ? 0 : 1) + s.q.list.filter(q => !q.got && q.p >= q.n).length + (!s.q.bonus && s.q.list.every(q => q.got) ? 1 : 0) + (s.lvl - s.claimed) + D.FREE.filter(c => E.freeLeft(c, now) === 0).length;
  };
  E.achReady = () => Object.values(E.s.ach).filter(x => x === 1).length + D.SETS.filter(x => !E.s.sets[x.id] && E.setDone(x)).length;

  E.addXp = n => { const s = E.s; s.xp += Math.round(n); while (s.xp >= D.need(s.lvl)) { s.xp -= D.need(s.lvl); s.lvl++; emit('level', { l: s.lvl }); } };
  E.levelClaim = () => { const s = E.s; let r = 0; while (s.claimed < s.lvl) { s.claimed++; r += D.lvlReward(s.claimed); } s.bal += r; track(); return done(r); };

  const roll = () => { const f = E.s.fair, n = f.nonce++; return Object.assign(E.rolls(f.server, f.client, n), { n, rot: f.rot }); };
  E.rotate = client => { const f = E.s.fair; E.s.fair = { server: randHex(32), client: (client || f.client).slice(0, 32) || 'seed', nonce: 0, rot: f.rot + 1, prev: { server: f.server, client: f.client, nonce: f.nonce } }; E.save(); };
  E.profitOdds = c => c.items.reduce((a, i, k) => a + c.t[k] / D.TICKETS * D.outs(i).reduce((b, [v, p]) => b + (v >= c.price ? p : 0), 0), 0);
  E.ticketItem = (c, r) => { const t = Math.min(D.TICKETS - 1, Math.floor(r * D.TICKETS)); let acc = 0; for (let k = 0; k < c.t.length; k++) { acc += c.t[k]; if (t < acc) return { i: c.items[k].id, t }; } return { i: c.items[c.items.length - 1].id, t }; };
  const drawCase = c => { const r = roll(), q = E.ticketItem(c, r[0]); return Object.assign({ i: q.i, t: q.t, n: r.n, rot: r.rot }, E.drop(q.i, r)); };
  E.hot = (now = Date.now()) => { const l = D.CASES, h = D.hash('hot' + Math.floor(now / 3600000)); return l[(h ^ (h >>> 13)) % l.length >>> 0] || l[0]; };

  const gain = (d, src) => {
    const s = E.s, x = { u: s.uid++, i: d.i, f: d.f, p: d.p ? 1 : 0 }, v = E.val(x), it = D.I[d.i];
    s.inv.push(x);
    if (!s.seen[d.i]) { x.nw = 1; quest('neu'); emit('new', { i: d.i }); }
    s.seen[d.i] = (s.seen[d.i] || 0) + 1;
    if (d.p) { s.primes[d.i] = 1; s.st.primes++; }
    if (it.r > s.st.bestR) s.st.bestR = it.r;
    if (v > s.st.bestV) { s.st.bestV = v; s.st.bestI = { i: x.i, f: x.f, p: x.p }; }
    if (it.r >= 2) quest('rare');
    s.hist.unshift({ i: x.i, f: x.f, p: x.p, v, src, n: d.n, rot: d.rot, tk: d.t, at: Date.now() }); if (s.hist.length > 120) s.hist.length = 120;
    return x;
  };
  E.take = d => gain(d, 'market');

  E.open = (id, n) => {
    const s = E.s, c = D.C[id], cost = c.price * n;
    if (c.free) { if (E.freeLeft(c) !== 0 || n !== 1) return null; s.free[id] = Date.now(); }
    if (s.bal < cost) return null;
    s.bal -= cost; s.st.spent += cost; s.st.opened += n; s.st.cases[id] = (s.st.cases[id] || 0) + n;
    const out = [];
    for (let k = 0; k < n; k++) {
      const x = gain(drawCase(c), id), v = E.val(x); out.push(x); s.st.won += v;
      if (c.price) s.st.bestX = Math.max(s.st.bestX, v / c.price);
    }
    E.addXp(cost * (E.hot().id === id ? 2 : 1));
    quest('open', n); if (c.cat === 'themes') quest('themes', n);
    netPoint(); track(); return done(out);
  };
  E.freeLeft = (c, now = Date.now()) => E.s.lvl < c.lvl ? -1 : Math.max(0, (E.s.free[c.id] || 0) + 86400000 - now);

  E.sell = uids => {
    const s = E.s, set = new Set(uids); let v = 0, n = 0;
    s.inv = s.inv.filter(x => { if (set.has(x.u) && !x.k) { v += E.val(x); n++; return false; } return true; });
    s.bal += v; s.st.sold += n; s.st.soldV += v; if (n) quest('sell', n);
    track(); return done({ v, n });
  };
  E.lock = u => { const x = E.s.inv.find(q => q.u === u); if (x) { x.k = x.k ? 0 : 1; E.save(); } return x; };
  E.get = u => E.s.inv.find(q => q.u === u);
  E.marketPrice = (id, w) => Math.ceil(D.I[id].p[w] * 1.04);
  E.buy = (id, w) => {
    const s = E.s, p = E.marketPrice(id, w); if (s.bal < p) return null;
    const it = D.I[id]; if (!it.wp[w]) return null; const lo = Math.max(it.lo, w ? D.WEAR[w - 1].max : 0), hi = Math.max(lo, Math.min(it.hi, D.WEAR[w].max - 0.0001));
    s.bal -= p; const x = gain({ i: id, f: Math.round((lo + Math.random() * (hi - lo)) * 10000) / 10000, p: false }, 'market');
    track(); return done(x);
  };

  E.upChance = (stake, target) => target <= stake ? 0 : Math.min(0.9, 0.95 * stake / target);
  E.upgrade = (uids, extra, id) => {
    const s = E.s, xs = uids.map(E.get).filter(x => x && !x.k), it = D.I[id]; extra = Math.max(0, Math.round(extra));
    if (s.bal < extra || (!xs.length && !extra)) return null;
    const stake = xs.reduce((a, x) => a + E.val(x), 0) + extra, p = E.upChance(stake, it.v);
    if (!p) return null;
    s.bal -= extra; const set = new Set(uids); s.inv = s.inv.filter(x => !set.has(x.u));
    const r = roll(), win = r[0] < p; let x = null;
    s.st.ups++; quest('upg');
    if (win) { s.st.upwins++; quest('upgwin'); if (p <= 0.1) s.st.uplow = 1; x = gain({ i: id, f: D.midFloat(it, it.w0), p: false, n: r.n, rot: r.rot }, 'upgrade'); }
    E.addXp(stake * 0.3); netPoint(); track();
    return done({ r: r[0], p, win, x, stake });
  };

  E.contractPool = sum => {
    const lo = sum * 0.22, hi = sum * 6, all = D.BYVAL.filter(i => i.v >= lo && i.v <= hi);
    if (all.length < 4) return null;
    const pick = []; for (let k = 0; k < Math.min(10, all.length); k++) { const q = all[Math.round(k * (all.length - 1) / (Math.min(10, all.length) - 1))]; if (!pick.includes(q)) pick.push(q); }
    const t = D.solve(pick, sum, 0.95); if (!t) return null;
    return { items: pick.slice().reverse(), t: t.slice().reverse() };
  };
  E.contract = uids => {
    const s = E.s, xs = uids.map(E.get).filter(x => x && !x.k); if (xs.length < 3 || xs.length > 10) return null;
    const sum = xs.reduce((a, x) => a + E.val(x), 0), pool = E.contractPool(sum); if (!pool) return null;
    const set = new Set(uids); s.inv = s.inv.filter(x => !set.has(x.u));
    const x = gain(drawCase(pool), 'contract'); s.st.contracts++; quest('contract');
    E.addXp(sum * 0.3); netPoint(); track(); return done({ x, sum });
  };

  E.battlePlan = o => {
    const cs = o.cases.every(id => D.C[id]) ? o.cases.map(id => D.C[id]) : [], cost = cs.reduce((a, c) => a + c.price, 0);
    return { cs, cost, seats: o.mode === 'team' ? 4 : o.seats };
  };
  E.battle = o => {
    const s = E.s, { cs, cost, seats } = E.battlePlan(o);
    if (!cs.length || s.bal < cost) return null;
    s.bal -= cost; s.st.spent += cost; s.st.battles++; quest('battle');
    const rounds = cs.map(c => Array.from({ length: seats }, () => { const d = drawCase(c); return Object.assign(d, { v: E.val(d) }); }));
    const score = k => rounds.reduce((a, r) => a + r[k].v, 0);
    const team = o.mode === 'team', groups = team ? [[0, 1], [2, 3]] : Array.from({ length: seats }, (_, k) => [k]);
    const gs = groups.map(g => g.reduce((a, k) => a + score(k), 0)), best = Math.max(...gs);
    const tied = gs.map((v, k) => v === best ? k : -1).filter(k => k >= 0);
    const w = tied.length > 1 ? tied[Math.floor(roll()[0] * tied.length)] : tied[0];
    return settle({ rounds, groups, win: w, tie: tied.length > 1, cost, team });
  };
  const settle = ({ rounds, groups, win: w, tie, cost, team }) => {
    const s = E.s, total = rounds.flat().reduce((a, d) => a + d.v, 0), won = w === 0;
    let items = [], paid = 0;
    if (won) {
      s.st.bwins++; quest('bwin');
      if (team) { paid = Math.round(total / 2); s.bal += paid; }
      else { items = rounds.flat().map(d => gain(d, 'battle')); paid = total; }
    }
    s.st.won += paid; s.st.bprofit += paid - cost;
    E.addXp(cost); netPoint(); track();
    return done({ rounds, groups, win: w, winners: groups[w], won, total, paid, items, cost, tie });
  };
  E.pend = () => E.s.pb || (E.s.pb = {});
  E.pvpPay = (id, cost) => { const s = E.s; if (E.pend()[id] !== undefined) return true; if (s.bal < cost) return false; s.bal -= cost; E.pend()[id] = cost; E.save(); return true; };
  E.pvpRefund = id => { const c = E.pend()[id]; if (c === undefined) return 0; E.s.bal += c; delete E.s.pb[id]; return done(c); };
  E.pvpEnd = (b) => {
    const s = E.s, cost = E.pend()[b.id]; if (cost === undefined || !b.result || b.me < 0) return null;
    delete s.pb[b.id];
    const r = b.result, mine = r.groups.findIndex(g => g.includes(b.me)), gs = [r.groups[mine]].concat(r.groups.filter((_, k) => k !== mine)), order = gs.map((g, k) => k ? g : [b.me].concat(g.filter(x => x !== b.me))).flat();
    const groups = []; let at = 0; for (const g of gs) groups.push(g.map(() => at++));
    const seats = order.map(k => b.seats[k]), rounds = r.rounds.map(q => order.map(k => q[k])), w = gs.findIndex(g => g.includes(r.winners[0]));
    s.st.spent += cost; s.st.battles++; quest('battle');
    return Object.assign(settle({ rounds, groups, win: w, tie: r.tie, cost, team: b.cfg.mode === 'team' }), { seats });
  };

  E.dailyReady = (now = Date.now()) => E.s.daily.day !== E.dayKey(now);
  E.dailyStep = (now = Date.now()) => { const d = E.s.daily; return d.day === E.dayKey(now) ? (d.n - 1) % 7 : (d.day === E.dayKey(now - 86400000) ? d.n % 7 : 0); };
  E.dailyAmt = k => Math.round(D.DAILY[k] * (1 + (E.s.lvl - 1) * 0.04) / 100) * 100;
  E.qBonus = () => Math.round(2000 * (1 + (E.s.lvl - 1) * 0.08) / 100) * 100;
  E.dailyClaim = (now = Date.now()) => {
    if (!E.dailyReady(now)) return 0; const s = E.s, d = s.daily, k = E.dailyStep(now);
    const cont = d.day === E.dayKey(now - 86400000); d.n = cont ? d.n + 1 : 1; d.day = E.dayKey(now); s.st.streakBest = Math.max(s.st.streakBest, d.n);
    const a = E.dailyAmt(k); s.bal += a; track(); return done(a);
  };
  E.tapLeft = (now = Date.now()) => Math.max(0, E.s.tap + E.tapMs() - now);
  E.tapMs = () => E.worth() < D.POOR ? D.TAP_FAST : D.TAP_MS;
  E.tapAmt = () => D.TAP + E.s.lvl * 100;
  E.tapClaim = () => { if (E.tapLeft()) return 0; E.s.tap = Date.now(); const a = E.tapAmt(); E.s.bal += a; track(); return done(a); };

  E.labRange = items => { const v = items.map(i => i.m), min = Math.min(...v), mean = v.reduce((a, b) => a + b, 0) / v.length; return [Math.max(10, Math.ceil(min * 1.25 / D.RTP)), Math.floor(mean / D.RTP)]; };
  E.labOdds = (ids, price) => { const items = ids.map(i => D.I[i]).sort((a, b) => b.v - a.v), t = D.solve(items, price, D.RTP); return t && { items, t }; };
  E.labCase = l => { const ids = l.items.filter(i => D.I[i]); let o = ids.length > 2 && E.labOdds(ids, l.price); if (!o && ids.length > 2) { const [a, b] = E.labRange(ids.map(i => D.I[i])); l.price = Math.max(a, Math.min(b, l.price)); o = E.labOdds(ids, l.price); } return o && { id: l.id, name: l.name, lab: true, cat: 'lab', price: l.price, col: l.col, shape: l.shape, items: o.items, t: o.t, hero: o.items[0].id }; };
  E.labSave = (l, shared) => {
    const s = E.s; l.name = (l.name || '').trim().slice(0, 22); if (!l.name || l.items.length < 3) return null;
    if (!l.id) l.id = 'lab' + Date.now().toString(36);
    const c = E.labCase(l); if (!c) return null;
    const k = s.labs.findIndex(x => x.id === l.id); if (k >= 0) s.labs[k] = l; else { s.labs.push(l); if (!shared) s.st.labs++; }
    D.C[l.id] = c; track(); return done(c);
  };
  E.labDel = id => { E.s.labs = E.s.labs.filter(l => l.id !== id); delete D.C[id]; E.save(); };
  E.favT = id => { const f = E.s.fav, k = f.indexOf(id); if (k >= 0) f.splice(k, 1); else f.push(id); E.save(); };

  if (typeof module !== 'undefined') module.exports = E;
  else root.CC.E = E;
})(typeof window !== 'undefined' ? window : globalThis);
