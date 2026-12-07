(function (root) {
  const D = {}, S = typeof module !== 'undefined' ? require('./skins.js') : root.CC.RAW;
  D.VERSION = '2.0.0';
  D.PRICED = S.at;
  D.RTP = 0.95;
  D.TICKETS = 1000000;
  D.RAR = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
  D.RCOL = ['#8b9bb0', '#3f9bff', '#8d68ff', '#e84bd0', '#ff4848', '#ffbf2e'];
  D.WEAR = [{ id: 'fn', max: 0.07 }, { id: 'mw', max: 0.15 }, { id: 'ft', max: 0.38 }, { id: 'ww', max: 0.45 }, { id: 'bs', max: 1.01 }];
  D.ST = 0.1;
  D.CLASSES = ['pistol', 'smg', 'heavy', 'rifle', 'sniper', 'blade', 'gloves'];
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  D.hash = hash;
  const nice = v => { v = Math.max(0.25, v); const e = v < 10 ? 100 : v < 100 ? 10 : v < 1000 ? 1 : 0.1; return Math.round(v * e) / e; };

  const CDF = [[0, 0], [0.07, 0.03], [0.15, 0.27], [0.38, 0.6], [0.45, 0.84], [1, 1]];
  const lerp = (x, a, b) => { x = Math.max(0, Math.min(1, x)); let k = 1; while (k < 5 && x > CDF[k][a]) k++; const p = CDF[k - 1], q = CDF[k]; return p[b] + (x - p[a]) / (q[a] - p[a]) * (q[b] - p[b]); };
  D.float = (it, r) => Math.round((it.lo + lerp(r, 1, 0) * (it.hi - it.lo)) * 10000) / 10000;
  D.wears = it => D.WEAR.map((w, k) => { const at = x => lerp((x - it.lo) / (it.hi - it.lo), 0, 1); return Math.max(0, at(Math.min(1, w.max)) - (k ? at(D.WEAR[k - 1].max) : 0)); });
  D.outs = it => it.wp.flatMap((p, k) => !p ? [] : it.s ? [[it.p[k], p * (1 - D.ST)], [it.s[k], p * D.ST]] : [[it.p[k], p]]);
  D.midFloat = (it, k) => Math.round((Math.max(it.lo, k ? D.WEAR[k - 1].max : 0) + Math.min(it.hi, D.WEAR[k].max)) / 2 * 10000) / 10000;

  D.ITEMS = [];
  D.I = {};
  for (const [id, w, name, r, lo, hi, p, s, img] of S.skins) {
    const [wn, cls] = S.ws[w].split('|'), it = { id, wn, cls, name, r, lo, hi, p, s, img: img[0] === '!' ? S.px2 + img.slice(1) : S.px + img, set: '' };
    it.wp = D.wears(it);
    it.w0 = [2, 1, 3, 0, 4].find(k => it.wp[k] > 0.02);
    it.v = p[it.w0];
    it.m = D.outs(it).reduce((a, [v, q]) => a + v * q, 0);
    D.ITEMS.push(it); D.I[id] = it;
  }
  D.BYVAL = D.ITEMS.slice().sort((a, b) => a.v - b.v || (a.id < b.id ? -1 : 1));
  D.SETS = S.cases.map(c => ({ id: c[0], name: c[1], img: S.px2 + c[2], price: (c[6] || 0), items: c[4].map(i => D.I[i]).sort((a, b) => a.r - b.r || a.v - b.v), rare: c[5].map(i => D.I[i]) }));
  for (const s of D.SETS) for (const i of s.items) i.set = s.id;
  D.ALBUM = D.SETS.flatMap(s => s.items);
  const STARS = ['AK-47', 'AWP', 'M4A4', 'M4A1-S', 'Desert Eagle', 'USP-S', 'Glock-18', 'Karambit', 'Butterfly Knife', 'M9 Bayonet', 'Talon Knife', 'Skeleton Knife', 'Sport Gloves'];
  const spread = (list, lo, hi, n) => {
    const out = [], l = list.filter(i => i.v >= lo * 100 && i.v <= hi * 100); if (l.length <= n) return l;
    for (let k = 0; k < n; k++) {
      const want = Math.log(lo * 100) + k / (n - 1) * Math.log(hi / lo); let b = null, bs = 1e9;
      for (const i of l) { if (out.includes(i)) continue; const same = out.filter(x => x.wn === i.wn).length, q = Math.abs(Math.log(i.v) - want) + (STARS.includes(i.wn) ? 0 : 0.12) + same * 0.06 + (hash(i.id) % 100) / 900; if (q < bs) { bs = q; b = i; } }
      out.push(b);
    }
    return out;
  };
  const cls = (...c) => D.ITEMS.filter(i => c.includes(i.cls)), gun = (...w) => D.ITEMS.filter(i => w.includes(i.wn));
  const skin = (w, n) => { const i = D.ITEMS.find(x => x.wn === w && x.name === n); if (!i) throw new Error('skin ' + w + ' ' + n); return i; };

  D.solve = (items, price, rtp) => {
    const ev = items.map(i => i.m), target = price * rtp;
    const at = a => { let sw = 0, s = 0; for (const v of ev) { const w = Math.exp(-a * Math.log(v)); sw += w; s += w * v; } return s / sw; };
    let lo = -1, hi = 8;
    if (at(lo) < target || at(hi) > target) return null;
    for (let k = 0; k < 70; k++) { const m = (lo + hi) / 2; if (at(m) > target) lo = m; else hi = m; }
    const w = ev.map(v => Math.exp(-lo * Math.log(v))), sw = w.reduce((a, b) => a + b, 0);
    return D.tickets(w.map(x => x / sw));
  };
  D.GOLD = 0.006;
  D.SOFT = 0.25;
  D.HIT = { budget: 0.28, themes: 0.26, classes: 0.25, premium: 0.23 };
  D.solveHit = (items, price, rtp, hit, soft = -0.15) => {
    const ev = items.map(i => i.m), win = items.map(i => i.v >= price), lw = ev.map((v, k) => win[k] ? 0 : Math.pow(v, soft)), ls = lw.reduce((a, b) => a + b, 0);
    if (!ls || !win.includes(true)) return null;
    const le = lw.reduce((a, w, k) => a + w * ev[k], 0) / ls;
    for (let h = hit; h > 0.08; h -= 0.01) {
      const want = (price * rtp - (1 - h) * le) / h;
      const at = a => { let sw = 0, q = 0; ev.forEach((v, k) => { if (win[k]) { const w = Math.exp(-a * Math.log(v)); sw += w; q += w * v; } }); return q / sw; };
      let lo = 0.6, hi = 4; if (at(lo) < want || at(hi) > want) continue;
      for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (at(m) > want) lo = m; else hi = m; }
      if (lo > 1.35 && h > 0.2) continue;
      const w = ev.map((v, k) => win[k] ? Math.exp(-lo * Math.log(v)) : 0), sw = w.reduce((a, b) => a + b, 0);
      const t = D.tickets(w.map((x, k) => win[k] ? x / sw * h : lw[k] / ls * (1 - h)));
      t.a = lo; t.h = h; return t;
    }
    return null;
  };
  D.tickets = ps => {
    const t = ps.map(p => Math.max(1, Math.round(p * D.TICKETS)));
    let big = 0; t.forEach((x, i) => { if (x > t[big]) big = i; });
    t[big] += D.TICKETS - t.reduce((a, b) => a + b, 0);
    return t;
  };
  const build = c => {
    c.items = c.items.slice().sort((a, b) => b.v - a.v);
    if (c.odds) {
      const top = D.I[c.hero], rest = c.items.filter(i => i !== top), p = c.odds;
      const w = rest.map(i => 1 / i.v), sw = w.reduce((a, b) => a + b, 0);
      const ps = c.items.map(i => i === top ? p : (1 - p) * (1 / i.v) / sw);
      c.t = D.tickets(ps);
      c.price = Math.round(nice(c.items.reduce((a, i, k) => a + c.t[k] / D.TICKETS * i.m, 0) / D.RTP / 100) * 100);
    } else {
      if (!c.ev && !c.set && D.HIT[c.cat]) {
        const p0 = c.price; let best = p0, bd = 1e9;
        for (let k = 0; k < 26; k++) {
          const p = Math.round(nice(p0 * (0.75 + k * 0.04) / 100) * 100), q = D.solveHit(c.items, p, D.RTP, D.HIT[c.cat]);
          if (!q) continue;
          const dd = Math.max(0, q.a - 1.3) * 2 + Math.max(0, 0.2 - q.h) * 8 + Math.abs(Math.log(p / p0)) * 0.4;
          if (dd < bd) { bd = dd; best = p; }
        }
        c.price = best;
      }
      c.t = (!c.ev && D.solveHit(c.items, c.price, D.RTP, D.HIT[c.cat], c.set ? D.SOFT : undefined)) || D.solve(c.items, c.ev || c.price, c.ev ? 1 : D.RTP);
      if (!c.t) throw new Error('case odds ' + c.id);
    }
    if (!c.hero) c.hero = c.items[0].id;
    return c;
  };
  D.build = build;
  D.caseEV = c => c.items.reduce((a, i, k) => a + c.t[k] / D.TICKETS * i.m, 0);

  D.CATS = ['themes', 'budget', 'classes', 'premium', 'longshot'];
  D.SHAPES = ['hard', 'crate', 'brief', 'safe', 'capsule'];
  D.LABCOLS = [['#e0402f', '#ff9a5f'], ['#d8a02a', '#fff0b0'], ['#3f9b5a', '#a8f0b8'], ['#1f9ab0', '#8ff0f0'], ['#3f6ae0', '#a8c8ff'], ['#8a4fe0', '#e0b0ff'], ['#e04f9a', '#ffb8d8'], ['#4a515e', '#c8d0dc']];
  D.caseKey = c => c.shape + '-' + c.col.map(x => x.slice(1)).join('-');
  const cases = [], L = D.LABCOLS;
  const add = (cat, id, name, price, col, shape, items, o = {}) => cases.push(build(Object.assign({ cat, id, name, price: Math.round(price * 100), col, shape, items }, o)));
  const guns = D.ITEMS.filter(i => i.r < 5), all = D.ITEMS;

  const goldP = c => c.items.reduce((a, i, k) => a + (i.r === 5 ? c.t[k] / D.TICKETS : 0), 0);
  D.SETS.forEach((s, n) => {
    const kn = s.rare.slice().sort((a, b) => a.v - b.v), top = []; for (let k = 0; k < 6; k++) { const x = kn[Math.round(k * (kn.length - 1) / 5)]; if (!top.includes(x)) top.push(x); }
    const items = s.items.concat(top); let best = s.price, bd = 1e9;
    for (let e = 0; !s.price && e < 60; e++) {
      const price = Math.round(nice(0.6 * Math.pow(1.07, e)) * 100), srt = items.slice().sort((a, b) => b.v - a.v), t = D.solveHit(srt, price, D.RTP, D.HIT.themes, D.SOFT);
      if (!t) continue;
      const hit = srt.reduce((a, i, k) => a + t[k] / D.TICKETS * D.outs(i).reduce((b, [v, p]) => b + (v >= price ? p : 0), 0), 0), dd = Math.abs(Math.log(goldP({ items: srt, t }) / D.GOLD)) + Math.max(0, 0.22 - hit) * 15; if (dd < bd) { bd = dd; best = price; }
    }
    if (!best) throw new Error('price ' + s.name);
    add('themes', s.id, s.name, best / 100, L[n % 8], 'hard', items, { img: s.img, set: s.id });
  });

  add('budget', 'pocket', 'Eco Round', 0.49, ['#7f8da3', '#c8d2e0'], 'crate', spread(guns, 0.08, 40, 14));
  add('budget', 'screws', 'Pistol Round', 1.1, ['#c07a3f', '#f0c08a'], 'crate', spread(cls('pistol'), 0.2, 110, 15));
  add('budget', 'mixed', 'Force Buy', 2.6, ['#3f9b7a', '#9fe6c8'], 'crate', spread(all, 0.5, 280, 16));
  add('budget', 'graveyard', 'Full Buy', 4.9, ['#4a5aa8', '#a8b8ff'], 'crate', spread(all, 0.9, 600, 16));
  add('budget', 'milspec', 'Night Shift', 8.5, L[7], 'crate', spread(all, 1.5, 900, 16));

  add('classes', 'quickdraw', 'Quick Draw', 5.5, ['#d86a3f', '#ffc09a'], 'brief', spread(cls('pistol'), 0.7, 500, 16));
  add('classes', 'spray', 'Spray Control', 4.5, ['#2fb0c8', '#a8f0ff'], 'brief', spread(cls('smg'), 0.6, 300, 16));
  add('classes', 'heavyload', 'Heavy Load', 4, ['#8a7a4f', '#e8d8a0'], 'brief', spread(cls('heavy'), 0.5, 250, 16));
  add('classes', 'fullauto', 'Full Auto', 16, ['#c83f3f', '#ffa08f'], 'brief', spread(cls('rifle'), 2.5, 2000, 16));
  add('classes', 'longrange', 'Long Range', 24, ['#4f7a3f', '#c0e89a'], 'brief', spread(cls('sniper'), 3.5, 3000, 16));
  add('classes', 'ak', 'AK-47', 22, L[0], 'brief', spread(gun('AK-47'), 3, 3500, 16));
  add('classes', 'm4', 'M4A4 and M4A1-S', 18, L[4], 'brief', spread(gun('M4A4', 'M4A1-S'), 2.5, 5000, 16));
  add('classes', 'awp', 'AWP', 32, L[2], 'brief', spread(gun('AWP'), 5, 10000, 16));
  add('classes', 'deagle', 'Desert Eagle', 6.5, L[1], 'brief', spread(gun('Desert Eagle'), 1.2, 900, 15));
  add('classes', 'sidearm', 'USP-S and Glock-18', 7, L[3], 'brief', spread(gun('USP-S', 'Glock-18'), 0.9, 900, 16));
  add('classes', 'handmade', 'Gloves', 150, ['#b0724a', '#f2cfa8'], 'brief', spread(guns, 20, 90, 5).concat(spread(cls('gloves'), 60, 4000, 13)));

  add('premium', 'overkill', 'Overkill', 35, ['#e0402f', '#ff9a5f'], 'safe', spread(all, 6, 2500, 16));
  add('premium', 'blackout', 'Global Elite', 95, ['#3a3f4a', '#aab4c4'], 'safe', spread(all, 17, 5000, 16));
  add('premium', 'coldsteel', 'Knives', 240, ['#5f8fb0', '#e0f2ff'], 'safe', spread(cls('blade'), 70, 5000, 18));
  add('premium', 'fades', 'Fade and Doppler', 280, L[6], 'safe', spread(cls('blade').filter(i => /Fade|Doppler/.test(i.name)), 80, 6000, 16));
  add('premium', 'gold', 'Gold Reserve', 420, ['#d8a02a', '#fff0b0'], 'safe', spread(all, 85, 8000, 16));
  add('premium', 'karambit', 'Karambit', 650, L[5], 'safe', spread(gun('Karambit'), 250, 8000, 16));
  add('premium', 'butterfly', 'Butterfly', 900, L[3], 'safe', spread(gun('Butterfly Knife'), 300, 9000, 16));
  add('premium', 'monolith', 'Monolith', 1250, ['#6a3fd0', '#e0b0ff'], 'safe', spread(all, 260, 9000, 16));
  add('premium', 'apex', 'Apex', 2600, ['#b01a3a', '#ffd86a'], 'safe', spread(all, 600, 10000, 16));

  const shot = (id, name, w, n, odds, col, lo, hi) => { const h = skin(w, n); add('longshot', id, name + ' ' + odds * 100 + '%', 1, col, 'capsule', [h].concat(spread(guns, lo, hi, 5)), { hero: h.id, odds }); };
  shot('s10', 'AWP Asiimov', 'AWP', 'Asiimov', 0.10, ['#ff3fa8', '#2fd8ff'], 0.9, 5);
  shot('s5a', 'AK-47 Vulcan', 'AK-47', 'Vulcan', 0.05, ['#5fc8f0', '#f0fcff'], 1.5, 8);
  shot('s5b', 'Fire Serpent', 'AK-47', 'Fire Serpent', 0.05, ['#e8a02f', '#ffe09a'], 4, 22);
  shot('s2', 'Butterfly Fade', 'Butterfly Knife', 'Fade', 0.02, ['#8a2fff', '#ff6ff0'], 4, 22);
  shot('s1', 'M4A4 Howl', 'M4A4', 'Howl', 0.01, ['#ff4fa8', '#8fd8ff'], 5, 28);
  shot('s05', 'Dragon Lore', 'AWP', 'Dragon Lore', 0.005, ['#ffb82f', '#ff7a4f'], 4, 20);

  D.CASES = cases;
  D.C = {};
  cases.forEach(c => D.C[c.id] = c);

  D.FREE = [];
  const free = (id, name, lvl, ev, col, lo, hi) => { const c = build({ id, name, free: true, lvl, ev: Math.round(ev * 100), price: 0, cat: 'free', col, shape: 'capsule', items: spread(all, lo, hi, 10) }); D.FREE.push(c); D.C[id] = c; };
  free('f1', 'Bronze', 1, 3, ['#b0703f', '#f0c09a'], 0.5, 120);
  free('f2', 'Silver', 5, 8, ['#8f9bab', '#f0f4f8'], 1.2, 300);
  free('f3', 'Gold', 10, 22, ['#d8a02a', '#fff0b0'], 3, 900);
  free('f4', 'Platinum', 20, 60, ['#4fb0b8', '#d8fff8'], 9, 2600);
  free('f5', 'Diamond', 35, 180, ['#4f7aff', '#d0e0ff'], 30, 6000);
  free('f6', 'Obsidian', 50, 500, ['#4a3f6b', '#d8c0ff'], 80, 13000);

  D.need = l => Math.round(30 * Math.pow(l, 1.42)) * 100;
  D.lvlReward = l => Math.round((8 + l * 2.5 + (l % 5 === 0 ? l * 4 : 0)) * 100);
  D.DAILY = [2000, 2500, 3500, 5000, 7500, 10000, 25000];
  D.TAP = 1500;
  D.TAP_MS = 20 * 60000;
  D.TAP_FAST = 2 * 60000;
  D.POOR = 300;
  D.START = 15000;

  D.QUESTS = {
    open: { n: [8, 15, 25], rw: [600, 1000, 1500] },
    battle: { n: [1, 2, 3], rw: [800, 1400, 2000] },
    bwin: { n: [1, 2], rw: [1200, 2200] },
    upg: { n: [2, 4], rw: [700, 1200] },
    upgwin: { n: [1, 2], rw: [1000, 1800] },
    contract: { n: [1, 2], rw: [800, 1400] },
    rare: { n: [3, 6], rw: [800, 1500] },
    sell: { n: [10, 20], rw: [500, 900] },
    themes: { n: [3, 5], rw: [900, 1500] },
    neu: { n: [4, 8], rw: [900, 1600] }
  };
  D.ACH = [
    ['open1', 'opened', 1, 300], ['open100', 'opened', 100, 2500], ['open1k', 'opened', 1000, 20000], ['open5k', 'opened', 5000, 80000],
    ['epic', 'bestR', 3, 1000], ['leg', 'bestR', 4, 3000], ['myth', 'bestR', 5, 10000],
    ['x10', 'bestX', 10, 1500], ['x100', 'bestX', 100, 10000],
    ['prime1', 'primes', 1, 1000], ['prime50', 'primes', 50, 12000],
    ['bw1', 'bwins', 1, 1000], ['bw25', 'bwins', 25, 10000], ['bw100', 'bwins', 100, 40000],
    ['up1', 'upwins', 1, 800], ['up50', 'upwins', 50, 15000], ['long', 'uplow', 1, 8000],
    ['ct1', 'contracts', 1, 800], ['ct25', 'contracts', 25, 10000],
    ['col25', 'col', 100, 4000], ['col50', 'col', 300, 20000], ['col100', 'col', 800, 400000],
    ['rich1', 'peak', 100000, 3000], ['rich2', 'peak', 1000000, 25000], ['rich3', 'peak', 10000000, 150000],
    ['str7', 'streakBest', 7, 8000], ['lab1', 'labs', 1, 800], ['lv25', 'level', 25, 15000]
  ];
  D.setReward = s => D.C[s.id].price * 40;
  D.BOTS = ['Pixel', 'Tango', 'Mochi', 'Vex', 'Juno', 'Rook', 'Biscuit', 'Echo', 'Nimbus', 'Pesto', 'Ziggy', 'Comet', 'Waffle', 'Onyx', 'Pip', 'Sable', 'Fizz', 'Gizmo', 'Koda', 'Maple'];
  D.AV = ['#ff6a4f', '#ffb02f', '#4fc86f', '#2fb8d8', '#5f7aff', '#b05fff', '#f05fa8', '#8f9bab'];

  if (typeof module !== 'undefined') module.exports = D;
  else root.CC.D = D;
})(typeof window !== 'undefined' ? window : globalThis);
