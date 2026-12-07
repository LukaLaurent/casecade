(() => {
  const { D, E, Art, t, U, act, P } = CC, { $, $$, ic, pr, num, esc } = U;
  const wait = ms => new Promise(r => setTimeout(r, ms));

  const G = CC.upg = { sel: new Set(), extra: 0, target: null, q: '', sort: 'up', busy: false, nInv: 40, nT: 40, last: null };
  const stake = () => [...G.sel].map(E.get).filter(Boolean).reduce((a, x) => a + E.val(x), 0) + G.extra;
  const clean = () => { for (const u of G.sel) { const x = E.get(u); if (!x || x.k) G.sel.delete(u); } G.extra = Math.max(0, Math.min(G.extra, E.s.bal)); };
  const chance = () => G.target ? E.upChance(stake(), D.I[G.target].v) : 0;
  const ring = () => { const p = chance(), C = 2 * Math.PI * 92; return `<svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="92" class="rg0"/><circle cx="110" cy="110" r="92" class="rg1" stroke-dasharray="${p * C} ${C}" transform="rotate(-90 110 110)"/><g class="rgp" id="ptr"><path d="M110 4l9 16h-18Z"/></g></svg><div class="rg-t"><b>${U.pct(p)}</b><small>${t('upg.chance')}</small></div>`; };
  const upMid = () => { const p = chance(), st = stake(), it = G.target && D.I[G.target], low = it && st >= it.v; return `<div class="ring" id="ring">${ring()}</div><button class="btn pri lg" data-a="ugo" type="button" ${p && st && !G.busy ? '' : 'disabled'}>${t('upg.go')}</button><p class="miss">${low && st ? t('upg.low') : '&nbsp;'}</p><div class="aims"><small>${t('upg.aim')}</small>${[1.5, 2, 5, 10, 50].map(m => `<button class="chipb" type="button" data-a="uaim|${m}" ${st ? '' : 'disabled'}>x${m}</button>`).join('')}</div>`; };
  const upStake = () => { const xs = [...G.sel].map(E.get).filter(Boolean); return `<div class="up-c"><small>${t('upg.stake')}</small>${xs.length ? `<div class="stk n${xs.length}">${xs.map(x => `<button type="button" class="stki r${D.I[x.i].r}" data-a="usel|${x.u}" title="${D.I[x.i].wn} ${D.I[x.i].name}">${Art.img(x.i)}</button>`).join('')}</div>` : `<p class="hint">${t('upg.pick')}</p>`}<label class="fld"><small>${t('upg.add')}</small><div class="rng"><input type="range" id="uex" min="0" max="1000" value="${E.s.bal ? Math.round(G.extra / E.s.bal * 1000) : 0}" aria-label="${t('upg.add')}"><span id="uexv">${pr(G.extra)}</span></div></label><div class="up-v" id="ust">${pr(stake())}</div></div>`; };
  const upTarget = () => { const it = G.target && D.I[G.target]; return `<div class="up-c ${it ? 'r' + it.r : ''}"><small>${t('upg.target')}</small>${it ? `<div class="up-t">${Art.img(it.id)}<span>${it.wn} <b>${it.name}</b></span></div><div class="up-v">${pr(it.v)}</div>` : `<p class="hint">${t('upg.pickt')}</p><div class="up-v">&nbsp;</div>`}</div>`; };
  const upInv = () => { const l = U.sortInv(E.s.inv.filter(x => !x.k), 'down'); return l.length ? `<div class="igrid sm sel">${l.slice(0, G.nInv).map(x => `<div class="slot ${G.sel.has(x.u) ? 'on' : ''}">${U.item(x, { act: 'usel|' + x.u, extra: `<i class="tickb">${ic('check')}</i>` })}</div>`).join('')}</div>${l.length > G.nInv ? `<div class="more"><button class="btn" data-a="umore|nInv" type="button">${ic('plus')}${l.length - G.nInv}</button></div>` : ''}` : U.empty(t('inv.empty'), t('inv.empty.s'), `<a class="btn" href="#/">${t('browse')}</a>`); };
  const upTl = () => { const st = stake(), q = G.q.trim().toLowerCase(), l = D.BYVAL.filter(i => i.v > st * 1.05 && (!q || (i.wn + ' ' + i.name).toLowerCase().includes(q))); if (G.sort === 'down') l.reverse(); return l.length ? `<div class="igrid sm sel">${l.slice(0, G.nT).map(i => `<div class="slot ${G.target === i.id ? 'on' : ''}">${U.item({ i: i.id }, { act: 'utg|' + i.id, top: st ? `<small class="odd">${U.pct(E.upChance(st, i.v))}</small>` : undefined })}</div>`).join('')}</div>${l.length > G.nT ? `<div class="more"><button class="btn" data-a="umore|nT" type="button">${ic('plus')}${l.length - G.nT}</button></div>` : ''}` : U.empty(t('nothing'), t('nothing.s')); };
  const upRe = (part = 'all') => { if (U.route()[0] !== 'upgrade') return; clean(); if (part !== 'ext') $('#ups').innerHTML = upStake(); else { $('#ust').innerHTML = pr(stake()); $('#uexv').innerHTML = pr(G.extra); } $('#upm').innerHTML = upMid(); $('#upt').innerHTML = upTarget(); $('#upi').innerHTML = upInv(); $('#upl').innerHTML = upTl(); bindEx(); };
  const bindEx = () => { const e = $('#uex'); if (!e) return; e.oninput = () => { G.extra = Math.round(E.s.bal * e.value / 1000); $('#ust').innerHTML = pr(stake()); $('#uexv').innerHTML = pr(G.extra); $('#upm').innerHTML = upMid(); }; e.onchange = () => { $('#upl').innerHTML = upTl(); }; };
  P.upgrade = {
    html: () => { clean(); G.busy = false; return U.head(t('nav.upgrade'), t('upg.s')) + `<div class="upw"><div id="ups">${upStake()}</div><div id="upm">${upMid()}</div><div id="upt">${upTarget()}</div></div><div class="two top"><section class="panel lst"><h2>${t('me.inventory')}</h2><div id="upi">${upInv()}</div></section><section class="panel lst"><h2>${t('upg.target')}</h2><div class="bar tight"><label class="srch">${ic('search')}<input id="uq" type="search" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(G.q)}"></label>${U.sel('uo', G.sort, [['up', t('sort.up')], ['down', t('sort.down')]], t('sort'))}</div><div id="upl">${upTl()}</div></section></div>`; },
    mount: () => { bindEx(); $('#uq').oninput = e => { G.q = e.target.value; $('#upl').innerHTML = upTl(); }; $('#uo').onchange = e => { G.sort = e.target.value; $('#upl').innerHTML = upTl(); }; return () => { G.busy = false; }; }
  };
  act.usel = u => { if (G.busy) return; u = Number(u); if (G.sel.has(u)) G.sel.delete(u); else if (G.sel.size < 8) G.sel.add(u); upRe(); };
  act.utg = id => { if (G.busy) return; G.target = G.target === id ? null : id; upRe(); if (innerWidth < 900) $('.upw').scrollIntoView({ behavior: 'smooth' }); };
  act.umore = k => { G[k] += 40; upRe(); };
  act.uaim = m => { if (G.busy) return; const w = stake() * Number(m); let b = null; for (const i of D.BYVAL) if (i.v > stake() && (!b || Math.abs(i.v - w) < Math.abs(b.v - w))) b = i; if (b) { G.target = b.id; upRe(); } };
  act.ugo = async () => {
    if (G.busy) return; const r = E.upgrade([...G.sel], G.extra, G.target); if (!r) return;
    G.busy = true; U.top(); U.snd('start'); $('#upm .btn').disabled = true; $('#upm').classList.add('run');
    const ptr = $('#ptr'), dur = E.s.opt.fast ? 1200 : 4200, end = 360 * (E.s.opt.fast ? 3 : 6) + r.r * 360;
    ptr.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${end}deg)` }], { duration: dur, easing: 'cubic-bezier(.1,.7,.1,1)', fill: 'forwards' });
    await wait(dur + 150); const here = U.route()[0] === 'upgrade' && $('#ring');
    if (here) { $('#ring').classList.add(r.win ? 'won' : 'lost'); $('.rg-t').innerHTML = `<b>${r.win ? t('upg.win') : t('upg.lose')}</b>`; $('.rg-t').classList.add('msg'); }
    if (r.win) { U.celebrate(Math.max(3, D.I[G.target].r)); U.liveMe(r.x); } else U.snd('lose');
    await wait(r.win ? 1700 : 1300);
    G.sel.clear(); G.extra = 0; if (r.win) G.target = null; G.busy = false; U.flush(); if (here && U.route()[0] === 'upgrade') { $('#upm').classList.remove('run'); upRe(); }
  };

  const K = { sel: [], busy: false, n: 60 };
  const kSum = () => K.sel.map(E.get).filter(Boolean).reduce((a, x) => a + E.val(x), 0);
  const kTop = () => {
    const sum = kSum(), n = K.sel.length, pool = n >= 3 && E.contractPool(sum);
    return `<div class="ctw"><section class="panel"><h2>${t('ct.slots')}<small>${n} / 10</small></h2><div class="slots">${Array.from({ length: 10 }, (_, k) => { const x = K.sel[k] && E.get(K.sel[k]); return x ? `<button type="button" class="sl r${D.I[x.i].r}" data-a="ksel|${x.u}" title="${D.I[x.i].wn} ${D.I[x.i].name}">${Art.img(x.i)}<small>${num(E.val(x))}</small></button>` : '<span class="sl"></span>'; }).join('')}</div><div class="row sp"><span class="sumx">${t('value')} ${pr(sum)}</span><span class="row"><button class="btn" data-a="kauto" type="button">${t('ct.auto')}</button><button class="btn pri" data-a="kgo" type="button" ${pool && !K.busy ? '' : 'disabled'}>${t('ct.go')}</button></span></div></section>
    <section class="panel"><h2>${t('ct.out')}</h2>${pool ? `<div class="outs">${pool.items.map((i, k) => `<div class="ou r${i.r}">${Art.img(i.id)}<span><b>${i.name}</b><small>${i.wn}</small></span>${pr(i.v)}<em>${U.pct(pool.t[k] / D.TICKETS)}</em></div>`).join('')}</div>` : `<p class="hint">${n >= 3 ? t('ct.big') : t('ct.need')}</p>`}</section></div>`;
  };
  const kInv = () => { const l = U.sortInv(E.s.inv.filter(x => !x.k), 'up'); return l.length ? `<div class="igrid sel">${l.slice(0, K.n).map(x => `<div class="slot ${K.sel.includes(x.u) ? 'on' : ''}">${U.item(x, { act: 'ksel|' + x.u, extra: `<i class="tickb">${ic('check')}</i>` })}</div>`).join('')}</div>${l.length > K.n ? `<div class="more"><button class="btn" data-a="kmore" type="button">${ic('plus')}${l.length - K.n} ${t('items')}</button></div>` : ''}` : U.empty(t('inv.empty'), t('inv.empty.s'), `<a class="btn" href="#/">${t('browse')}</a>`); };
  const kRe = () => { $('#kt').innerHTML = kTop(); $('#ki').innerHTML = kInv(); };
  P.contract = { html: () => { K.busy = false; K.sel = K.sel.filter(u => E.get(u) && !E.get(u).k); return U.head(t('nav.contract'), t('ct.s')) + `<div id="kt">${kTop()}</div><section class="csec"><h2>${t('me.inventory')}</h2><div id="ki">${kInv()}</div></section>`; } };
  act.ksel = u => { if (K.busy) return; u = Number(u); const k = K.sel.indexOf(u); if (k >= 0) K.sel.splice(k, 1); else if (K.sel.length < 10) K.sel.push(u); kRe(); };
  act.kauto = () => { K.sel = U.sortInv(E.s.inv.filter(x => !x.k), 'up').slice(0, 10).map(x => x.u); kRe(); };
  act.kmore = () => { K.n += 60; kRe(); };
  act.kgo = async () => {
    if (K.busy) return; const pool = E.contractPool(kSum()), r = E.contract(K.sel); if (!r) return; K.busy = true; K.sel = [];
    U.modal(`<div class="ctm"><h2>${t('nav.contract')}</h2><div class="rh" id="kr"></div><div id="kres"></div></div>`, 'wide'); U.onClose = () => { K.busy = false; U.flush(); if (U.route()[0] === 'contract') kRe(); }; U.snd('start');
    await U.reel($('#kr'), U.filler(pool, 40, 34, r.x.i), 34, { dur: E.s.opt.fast ? 1100 : 4000, tick: true });
    U.celebrate(D.I[r.x.i].r); const e = $('#kres'); if (e) e.innerHTML = `<div class="res n1">${U.item(r.x, { nw: true })}</div><div class="row ctr"><button class="btn" data-a="ksell|${r.x.u}" type="button">${t('sell')} ${pr(E.val(r.x))}</button><button class="btn pri" data-a="close" type="button">${t('keep')}</button></div>`; U.flush();
  };
  act.ksell = u => { E.sell([Number(u)]); U.snd('coin'); U.close(); };

  const B = { cases: [], mode: '2', cur: null, gen: 0 };
  const MODES = ['2', '3', '4', 't'];
  const conf = () => ({ cases: B.cases.slice(), mode: B.mode === 't' ? 'team' : 'ffa', seats: B.mode === 't' ? 4 : Number(B.mode) });
  const sum = cs => cs.reduce((a, id) => a + D.C[id].price, 0);
  const group = cs => { const m = []; cs.forEach(id => { const x = m.find(q => q[0] === id); x ? x[1]++ : m.push([id, 1]); }); return m; };
  const lobby = () => { const b = Math.floor(Date.now() / 120000), out = []; for (let k = 0; k < 8; k++) { let h = D.hash(`lob${b - Math.floor(k / 3)}:${k}`); const nx = n => { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h ^= h >>> 13; h >>>= 0; return h % n; }; const max = [300, 600, 1200, 2500, 5000, 12000, 45000, 130000][k], pool = D.CASES.filter(c => c.price <= max && c.price > max / 14), n = 1 + nx(5), cs = []; for (let j = 0; j < n; j++) cs.push(pool[nx(pool.length)].id); const mode = MODES[nx(4)]; out.push({ cases: cs, mode: mode === 't' ? 'team' : 'ffa', seats: mode === 't' ? 4 : Number(mode), bots: Array.from({ length: 3 }, () => D.BOTS[nx(D.BOTS.length)]).filter((x, i, a) => a.indexOf(x) === i) }); } return out; };
  const modeName = o => o.mode === 'team' ? t('bt.mt') : t('bt.m' + o.seats);
  let LOB = [];
  const caseStack = (cs, max = 6) => `<span class="cst">${group(cs).slice(0, max).map(([id, n]) => `<span title="${esc(D.C[id].name)}"><img src="${Art.caseUrl(D.C[id])}" alt="${esc(D.C[id].name)}">${n > 1 ? `<i>${n}</i>` : ''}</span>`).join('')}</span>`;
  const create = () => { const c = sum(B.cases); return `<h2>${t('bt.create')}</h2><div class="bcr"><div class="bopt"><small>${t('bt.players')}</small>${U.seg('bmode', B.mode, MODES.map(m => [m, t('bt.m' + m)]))}${B.mode === 't' ? `<p class="hint l">${t('bt.mt.s')}</p>` : ''}<p class="hint l">${t('bt.high.s')}</p></div>
    <div class="bsel"><small>${t('bt.cases')} <b>${B.cases.length}</b> / 12</small><div class="bcs">${group(B.cases).map(([id, n]) => `<div class="bc">${Art.caseArt(D.C[id], false)}<b>${esc(D.C[id].name)}</b>${pr(D.C[id].price)}<div class="stp"><button type="button" data-a="bdec|${id}" aria-label="-">${ic('minus')}</button><i>${n}</i><button type="button" data-a="binc|${id}" aria-label="+">${ic('plus')}</button></div></div>`).join('')}<button class="bc add" data-a="bpick" type="button">${ic('plus')}<b>${t('bt.addcase')}</b></button></div></div></div><div class="row end bst">${c > E.s.bal ? `<span class="miss">${t('missing', num(c - E.s.bal))}. <a href="#/rewards">${t('gettokens')}</a></span>` : ''}<button class="btn pri lg" data-a="bstart" type="button" ${B.cases.length && c <= E.s.bal ? '' : 'disabled'}>${t('bt.create')} ${pr(c)}</button></div>`; };
  P.battles = {
    html: () => { LOB = lobby(); B.cases = B.cases.filter(id => D.C[id]); const s = E.s.st; return U.head(t('nav.battles'), t('bt.s'), s.battles ? `<span class="pillx">${ic('crown')}${t('bt.record', s.bwins, s.battles)}</span>` : '') + `<section class="panel" id="bcreate">${create()}</section><section class="csec"><h2>${t('bt.open')}<small>${t('bt.open.s')}</small></h2><div class="blist">${online() ? `<div class="blist" id="bnet">${NET.seen = netList()}</div>` : ''}${LOB.map((o, k) => { const c = sum(o.cases), bots = o.bots.slice(0, o.seats - 1); while (bots.length < o.seats - 1) bots.push(D.BOTS[(k + bots.length) % D.BOTS.length]); o.bots = bots; return `<div class="bl"><span class="bl-m"><b>${modeName(o)}</b></span>${caseStack(o.cases)}<span class="bl-a">${bots.map(b => `<span title="${esc(t('bt.bot', b))}">${Art.bot(b, 32)}</span>`).join('')}<i class="seat">?</i></span><span class="bl-r">${o.cases.length === 1 ? t('bt.round1') : t('bt.rounds', o.cases.length)}</span><button class="btn" data-a="bjoin|${k}" type="button" ${c > E.s.bal ? 'disabled' : ''}>${t('bt.joinb')} ${pr(c)}</button></div>`; }).join('')}</div></section>`; },
    mount: () => { const key = Math.floor(Date.now() / 120000), iv = setInterval(() => { if (Math.floor(Date.now() / 120000) !== key && !$('#modal').classList.contains('on')) U.render(true); }, 3000); return () => clearInterval(iv); }
  };
  const reB = () => { const e = $('#bcreate'); if (e) e.innerHTML = create(); };
  act.bmode = m => { B.mode = m; reB(); };
  act.bdec = id => { const k = B.cases.lastIndexOf(id); if (k >= 0) B.cases.splice(k, 1); reB(); if ($('.pickg')) pickRe(); };
  act.binc = id => { if (B.cases.length < 12) { const k = B.cases.lastIndexOf(id); if (k >= 0) B.cases.splice(k, 0, id); else B.cases.push(id); } reB(); if ($('.pickg')) pickRe(); };
  const pickB = () => D.CASES.concat(E.s.labs.map(l => D.C[l.id])).sort((a, b) => a.price - b.price).map(c => { const n = B.cases.filter(x => x === c.id).length; return `<div class="bc ${n ? 'on' : ''}">${Art.caseArt(c, false)}<b>${esc(c.name)}</b>${pr(c.price)}<div class="stp"><button type="button" data-a="bdec|${c.id}" aria-label="-" ${n ? '' : 'disabled'}>${ic('minus')}</button><i>${n}</i><button type="button" data-a="binc|${c.id}" aria-label="+" ${B.cases.length >= 12 ? 'disabled' : ''}>${ic('plus')}</button></div></div>`; }).join('');
  const pickRe = () => { $('.pickg').innerHTML = pickB(); $('#pksum').innerHTML = `<b>${B.cases.length} / 12</b> ${pr(sum(B.cases))}`; };
  act.bpick = () => { U.modal(`<h2>${t('bt.addcase')}<small>${t('bt.add.s')}</small></h2><div class="pickg">${pickB()}</div><div class="row sp stick"><span id="pksum"></span><button class="btn pri" data-a="close" type="button">${t('done')}</button></div>`, 'wide'); pickRe(); };
  const launch = (o, bots) => { const r = E.battle(o); if (!r) return; NET.wait = null; B.cur = { o, r, bots: bots || D.BOTS.slice().sort(() => Math.random() - 0.5).slice(0, 3) }; U.hold = false; U.top(); if (U.route()[0] === 'battle') U.render(); else location.hash = '#/battle'; };
  const online = () => !!(window.NF && NF.user), NET = { open: [], wait: null, busy: false, seen: '' };
  const netErr = e => U.toast(t(['many', 'started', 'gone'].includes(e.message) ? 'bt.e.' + e.message : 'bt.e.net'), 'x', 'bad');
  const op = async body => { if (NET.busy) return null; NET.busy = true; try { return (await NF.call('battle', Object.assign({ name: E.s.name }, body))).battle; } catch (e) { netErr(e); return null; } finally { NET.busy = false; } };
  const enter = b => {
    if (!E.pvpPay(b.id, b.cfg.cost)) { op({ op: 'leave', id: b.id }); U.toast(t('missing', num(b.cfg.cost - E.s.bal)), 'x', 'bad'); return; }
    NET.wait = b; B.cur = null; U.top();
    if (b.st === 'done') return finish(b);
    U.go('#/battle');
  };
  const finish = b => {
    const r = E.pvpEnd(b); if (!r) return;
    const here = NET.wait && NET.wait.id === b.id, k = U.route()[0];
    if (here) NET.wait = null;
    if ((here && k === 'battle') || (k === 'battles' && !$('#modal').classList.contains('on'))) {
      B.cur = { o: b.cfg, r, bots: [], seats: r.seats }; U.hold = false;
      if (k === 'battle') U.render(); else location.hash = '#/battle';
    } else { U.toast(r.won ? t('bt.won', num(r.paid)) : t('bt.over'), r.won ? 'crown' : 'x', r.won ? 'gold' : ''); U.flush(); }
  };
  const poll = async () => {
    if (!online() || NET.busy) return;
    const ids = Object.keys(E.pend()).map(Number), k = U.route()[0];
    if (!ids.length && k !== 'battles') return;
    let j; try { j = await NF.call('battle', { op: 'list', ids }); } catch (e) { return; }
    if (NET.busy) return;
    const pb = E.pend();
    for (const b of j.mine) if (pb[b.id] !== undefined) { if (b.st === 'done' && b.me >= 0) { if (!U.hold) finish(b); } else lost(b.id); }
    for (const id of j.gone) if (pb[id] !== undefined) lost(id);
    for (const b of j.open) if (b.me >= 0 && pb[b.id] === undefined) NF.call('battle', { op: 'leave', id: b.id }).catch(() => { });
    NET.open = j.open;
    for (const id of ids) { const b = j.open.find(x => x.id === id); if (b && b.me < 0) lost(id); }
    const w = NET.wait && j.open.find(x => x.id === NET.wait.id);
    if (w && JSON.stringify(w.seats) !== JSON.stringify(NET.wait.seats)) { NET.wait = w; U.snd('click'); if (U.route()[0] === 'battle' && !B.cur) U.render(true); }
    const e = $('#bnet'); if (e) { const h = netList(); if (h !== NET.seen) { NET.seen = h; e.innerHTML = h; } }
  };
  const lost = id => { const c = E.pvpRefund(id); if (NET.wait && NET.wait.id === id) { NET.wait = null; if (U.route()[0] === 'battle' && !B.cur) location.hash = '#/battles'; } if (c) { U.toast(t('bt.back', num(c)), 'plus', 'gold'); U.top(); } };
  const loop = async () => { try { await poll(); } catch (e) { } setTimeout(loop, !document.hidden && ['battle', 'battles'].includes(U.route()[0]) ? 1500 : 6000); };
  setTimeout(loop, 1500);
  addEventListener('hashchange', () => { if (U.route()[0] === 'battles') poll().catch(() => { }); });
  const face = (s, n) => s.bot ? Art.bot(s.name, n) : Art.avatar(s.name, n);
  const seatsOf = b => b.seats.map(s => s ? `<span title="${esc(s.bot ? t('bt.bot', s.name) : s.name)}">${face(s, 32)}</span>` : '<i class="seat">?</i>').join('');
  const reals = b => b.seats.filter(s => s && !s.bot).length;
  const netList = () => NET.open.filter(b => b.cfg.cases.every(id => D.C[id])).sort((a, b) => reals(b) - reals(a) || b.id - a.id).map(b => `<div class="bl real"><span class="bl-m"><b>${modeName(b.cfg)}</b><small>${esc((b.seats.find(s => s && !s.bot) || { name: '' }).name)}</small></span>${caseStack(b.cfg.cases)}<span class="bl-a">${seatsOf(b)}</span><span class="bl-r">${b.cfg.cases.length === 1 ? t('bt.round1') : t('bt.rounds', b.cfg.cases.length)}</span>${b.me >= 0 ? `<button class="btn pri" data-a="bopen|${b.id}" type="button">${t('bt.see')}</button>` : `<button class="btn" data-a="bnet|${b.id}" type="button" ${b.cfg.cost > E.s.bal ? 'disabled' : ''}>${t('bt.joinb')} ${pr(b.cfg.cost)}</button>`}</div>`).join('');
  const start = async o => {
    if (!online() || !o.cases.every(id => D.CASES.some(c => c.id === id))) return launch(o);
    if (NET.busy || sum(o.cases) > E.s.bal) return;
    const b = await op({ op: 'new', cases: o.cases, mode: o.mode, seats: o.seats }); if (b) enter(b);
  };
  act.bstart = () => start(conf());
  act.bjoin = k => launch(LOB[Number(k)], LOB[Number(k)].bots);
  act.bnet = async id => { const b = await op({ op: 'join', id: Number(id) }); if (b) enter(b); };
  act.bopen = id => { const b = NET.open.find(x => x.id === Number(id)); if (b) enter(b); };
  act.baddbot = async all => { if (!NET.wait) return; const b = await op({ op: 'bot', id: NET.wait.id, all: all === '1' }); if (!b) return; if (b.st === 'done') finish(b); else { NET.wait = b; U.render(true); } };
  act.bleave = async () => { if (!NET.wait) return; const id = NET.wait.id, b = await op({ op: 'leave', id }); if (b) { NET.wait = null; lost(id); U.go('#/battles'); } };
  act.bagain = () => B.cur.seats ? start(B.cur.o) : launch(B.cur.o, B.cur.bots);
  const waitHtml = () => {
    const b = NET.wait, o = b.cfg, left = b.seats.filter(s => !s).length;
    return `<div class="chd"><a class="btn ghost" href="#/battles">${ic('back')}${t('bt.list')}</a><h1>${modeName(o)}</h1><span></span></div><div class="brs">${o.cases.map(id => `<span title="${esc(D.C[id].name)}"><img src="${Art.caseUrl(D.C[id])}" alt="${esc(D.C[id].name)}"></span>`).join('')}</div><div class="bstat"><span>${t('bt.missing', left)}</span></div>
      <div class="arena n${o.seats} ${o.mode}">${b.seats.map((s, k) => `<div class="pl ${k === b.me ? 'me' : ''} ${o.mode === 'team' ? 'tm' + (k < 2 ? 0 : 1) : ''}">${s ? `<header>${face(k === b.me ? { name: E.s.name || 'You' } : s, 40)}<div><b>${esc(s.bot ? t('bt.bot', s.name) : s.name)}</b></div></header><div class="rh"><div class="ready">${ic('check')}</div></div>` : `<header><i class="seat">?</i><div><b>${t('bt.wait')}</b></div></header><div class="rh"><div class="ready">${b.owner ? `<button class="btn" data-a="baddbot|0" type="button">${ic('plus')}${t('bt.addbot')}</button>` : t('bt.wait')}</div></div>`}</div>`).join('')}</div>
      <div class="bendx"><p>${t(b.owner ? 'bt.ask' : 'bt.ask2')}</p><div class="row ctr">${b.owner && left > 1 ? `<button class="btn pri" data-a="baddbot|1" type="button">${t('bt.fill')}</button>` : ''}<button class="btn" data-a="bleave" type="button">${t('bt.leave')} ${pr(o.cost)}</button></div></div>`;
  };
  P.battle = {
    html: () => {
      if (!B.cur && NET.wait) return waitHtml();
      if (!B.cur) { location.hash = '#/battles'; return ''; }
      const { o, r, bots, seats } = B.cur, n = r.rounds[0].length, names = [E.s.name || t('bt.you'), ...(seats ? seats.slice(1).map(x => x.bot ? t('bt.bot', x.name) : x.name) : bots.slice(0, n - 1).map(b => t('bt.bot', b)))], keys = [E.s.name || 'You', ...(seats ? seats.slice(1).map(x => x.name) : bots)];
      B.names = names;
      return `<div class="chd"><a class="btn ghost" href="#/battles">${ic('back')}${t('bt.list')}</a><h1>${modeName(o)}</h1><button class="btn ghost" id="bskip" data-a="bskip" type="button">${t('bt.skip')}</button></div>
      <div class="brs" id="brs">${o.cases.map(id => `<span title="${esc(D.C[id].name)}"><img src="${Art.caseUrl(D.C[id])}" alt="${esc(D.C[id].name)}"></span>`).join('')}</div><div class="bstat"><span id="brn"></span><span>${t('bt.pot')} <b id="bpot">${pr(0)}</b></span></div>
      <div class="arena n${n} ${o.mode}">${names.map((x, k) => `<div class="pl ${k === 0 ? 'me' : ''} ${o.mode === 'team' ? 'tm' + (k < 2 ? 0 : 1) : ''}" id="pl${k}"><header>${k && (!seats || seats[k].bot) ? Art.bot(keys[k], 40) : Art.avatar(keys[k], 40)}<div><b>${esc(x)}</b><span class="tot">${pr(0)}</span></div></header><div class="rh"><div class="ready">${k === 0 ? ic('check') : t('bt.wait')}</div></div><div class="pdr"></div></div>`).join('')}</div><div id="bend"></div>`;
    },
    mount: () => { if (!B.cur) return; const g = ++B.gen; B.skip = false; U.hold = true; Art.preload([...new Set(B.cur.o.cases.flatMap(id => D.C[id].items.map(i => i.id)))]); run(g); return () => { B.gen++; U.hold = false; U.flush(); }; }
  };
  act.bskip = () => { B.skip = true; $$('.arena .rh').forEach(h => h._skip && h._skip()); if (B.now) B.now(); };
  const nap = ms => Promise.race([wait(ms), new Promise(q => { B.now = q; })]);
  U.skips.push(() => { const b = $('#bskip'); if (!b || b.style.visibility === 'hidden') return false; act.bskip(); return true; }, () => { const h = $('#kr'); if (!h || !h._skip || !K.busy || $('#kres').innerHTML) return false; h._skip(); return true; });
  const run = async g => {
    const { o, r } = B.cur, n = r.rounds[0].length, tot = Array(n).fill(0), dead = () => g !== B.gen, fast = E.s.opt.fast; let pot = 0;
    for (let k = 1; k < n; k++) { if (!B.skip) await nap(fast ? 180 : 450); if (dead()) return; $(`#pl${k} .ready`).innerHTML = ic('check'); U.snd('click'); }
    if (!B.skip) await nap(fast ? 200 : 600);
    for (let q = 0; q < r.rounds.length; q++) {
      if (dead()) return; const c = D.C[o.cases[q]]; $('#brn').textContent = t('bt.round', q + 1, r.rounds.length); $$('#brs span').forEach((e, k) => { e.classList.toggle('on', k === q); e.classList.toggle('past', k < q); });
      const sp = $$('#brs span')[q]; sp.parentNode.scrollLeft = sp.offsetLeft - sp.parentNode.clientWidth / 2 + 30;
      const dur = B.skip ? 30 : fast ? 900 : 3000;
      await Promise.all(r.rounds[q].map((d, k) => U.reel($(`#pl${k} .rh`), U.filler(c, B.skip ? 8 : 30, B.skip ? 5 : 25, d.i), B.skip ? 5 : 25, { vert: true, dur, tick: k === 0 && !B.skip })));
      if (dead()) return; let best = 0;
      r.rounds[q].forEach((d, k) => { tot[k] += d.v; pot += d.v; best = Math.max(best, D.I[d.i].r); $(`#pl${k} .tot`).innerHTML = pr(tot[k]); $(`#pl${k} .pdr`).insertAdjacentHTML('beforeend', `<div class="pd r${D.I[d.i].r}" title="${D.I[d.i].wn} ${D.I[d.i].name}">${Art.img(d.i)}<small>${num(d.v)}</small></div>`); });
      $('#bpot').innerHTML = pr(pot); if (!B.skip) U.snd('w' + Math.min(3, best));
      const gs = r.groups.map(x => x.reduce((a, k) => a + tot[k], 0)), lead = Math.max(...gs); r.groups.forEach((x, i) => x.forEach(k => $(`#pl${k}`).classList.toggle('lead', gs[i] === lead)));
      if (!B.skip) await nap(fast ? 350 : 900);
    }
    if (dead()) return; $$('.pl').forEach((e, k) => { e.classList.remove('lead'); e.classList.add(r.winners.includes(k) ? 'winner' : 'loser'); });
    $('#bskip').style.visibility = 'hidden'; $$('#brs span').forEach(e => e.classList.add('past')); U.hold = false;
    if (r.won) { U.snd('w4'); U.burst(['#3ddc84', '#f7c52b', '#fff'], 170); r.items.forEach(x => U.liveMe(x)); } else U.snd('lose');
    bEnd(); U.flush(); $('#bend').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const bEnd = () => { const { o, r } = B.cur, live = r.items.filter(x => E.get(x.u) && !x.k), v = live.reduce((a, x) => a + E.val(x), 0); $('#bend').innerHTML = `<div class="bendx ${r.won ? 'w' : 'l'}"><h2>${r.won ? t('bt.won', num(r.paid)) : o.mode === 'team' ? t('bt.lostt') : t('bt.lost', esc(B.names[r.win]))}</h2>${r.tie ? `<p>${t('bt.tie')}</p>` : ''}<div class="row ctr">${live.length ? `<button class="btn" data-a="bsell" type="button">${t('sellall', num(v))}</button>` : ''}<button class="btn pri" data-a="bagain" type="button" ${r.cost > E.s.bal ? 'disabled' : ''}>${t('bt.again')} ${pr(r.cost)}</button><a class="btn" href="#/battles">${t('bt.list')}</a></div></div>`; };
  act.bsell = () => { const q = E.sell(B.cur.r.items.map(x => x.u)); U.snd('coin'); U.toast(t('soldn', q.n, num(q.v))); bEnd(); U.flush(); };

  const COLS = D.LABCOLS, SHAPES = D.SHAPES;
  let Z = null; const ZF = { q: '', cls: 'all', n: 48 };
  const zNew = () => ({ id: null, name: '', items: [], k: 0.35, col: COLS[0], shape: 'hard' });
  const zPrice = () => { const [a, b] = E.labRange(Z.items.map(i => D.I[i])); return Math.max(1, Math.round(a * Math.pow(b / a, Z.k * 0.96 + 0.02))); };
  const zOk = () => Z.items.length >= 3 && (() => { const [a, b] = E.labRange(Z.items.map(i => D.I[i])); return b > a * 1.1; })();
  const zSide = () => {
    const ok = zOk(), p = ok ? zPrice() : 0, o = ok && E.labOdds(Z.items, p), hero = Z.items.slice().sort((a, b) => D.I[b].v - D.I[a].v)[0];
    return `<div class="zprev" style="--a:${Z.col[0]};--b:${Z.col[1]}">${Art.caseArt({ col: Z.col, shape: Z.shape, hero: hero || D.BYVAL[0].id }, !!hero)}</div>${o ? `<div class="outs">${o.items.map((i, k) => `<div class="ou r${i.r}">${Art.img(i.id)}<span><b>${i.name}</b><small>${i.wn}</small></span>${pr(i.v)}<em>${U.pct(o.t[k] / D.TICKETS)}</em><button class="ib xs" data-a="zi|${i.id}" aria-label="${t('lab.del')}" type="button">${ic('x')}</button></div>`).join('')}</div>` : `<p class="hint">${t('lab.items.s')}</p>${Z.items.map(i => `<div class="ou r${D.I[i].r}">${Art.img(i)}<span><b>${D.I[i].name}</b><small>${D.I[i].wn}</small></span>${pr(D.I[i].v)}<em></em><button class="ib xs" data-a="zi|${i}" aria-label="${t('lab.del')}" type="button">${ic('x')}</button></div>`).join('')}`}<div class="zprice">${t('lab.price')} <b id="zpv">${ok ? pr(p) : ''}</b></div>`;
  };
  const zGrid = () => { const q = ZF.q.trim().toLowerCase(), l = D.BYVAL.filter(i => (ZF.cls === 'all' || i.cls === ZF.cls) && (!q || (i.wn + ' ' + i.name).toLowerCase().includes(q))); return `<div class="igrid sm sel">${l.slice(0, ZF.n).map(i => `<div class="slot ${Z.items.includes(i.id) ? 'on' : ''}">${U.item({ i: i.id }, { act: 'zi|' + i.id, extra: `<i class="tickb">${ic('check')}</i>` })}</div>`).join('')}</div>${l.length > ZF.n ? `<div class="more"><button class="btn" data-a="zmore" type="button">${ic('plus')}${l.length - ZF.n}</button></div>` : ''}`; };
  P.lab = {
    html: k => {
      if (k === 'edit' && Z) return `<div class="chd"><a class="btn ghost" href="#/lab">${ic('back')}${t('back')}</a><h1>${Z.id ? t('lab.edit') : t('lab.new')}</h1><button class="btn pri" data-a="zsave" type="button">${t('lab.save')}</button></div><div class="zw"><section class="panel"><div class="kv"><label class="fld"><small>${t('lab.name')}</small><input id="zn" maxlength="22" value="${esc(Z.name)}" placeholder="${t('lab.default')}"></label><div><small>${t('lab.color')}</small><div class="cols">${COLS.map((c, i) => `<button type="button" class="${Z.col[0] === c[0] ? 'on' : ''}" aria-label="${t('lab.color')} ${i + 1}" aria-pressed="${Z.col[0] === c[0]}" style="--a:${c[0]};--b:${c[1]}" data-a="zcol|${i}"></button>`).join('')}</div></div><div><small>${t('lab.shape')}</small><div class="shp">${SHAPES.map(s => `<button type="button" class="${Z.shape === s ? 'on' : ''}" aria-label="${s}" aria-pressed="${Z.shape === s}" data-a="zshape|${s}"><img src="${Art.caseUrl({ col: Z.col, shape: s })}" alt=""></button>`).join('')}</div></div><label class="fld"><small>${t('lab.price')}</small><input id="zk" type="range" min="0" max="1" step="0.01" value="${Z.k}"><span class="rl"><small>${t('lab.safe')}</small><small>${t('lab.risk')}</small></span></label></div><div id="zside">${zSide()}</div></section><section class="panel"><h2>${t('lab.items')}<small>${t('lab.items.s')}</small></h2><div class="bar tight"><label class="srch">${ic('search')}<input id="zq" type="search" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(ZF.q)}"></label>${U.sel('zc', ZF.cls, [['all', t('type')], ...D.CLASSES.map(c => [c, t('cl.' + c)])], t('type'))}</div><div id="zgrid">${zGrid()}</div></section></div>`;
      const l = E.s.labs;
      return U.head(t('nav.lab'), t('lab.s'), `<button class="btn pri" data-a="znew" type="button">${ic('plus')}${t('lab.new')}</button>`) + (l.length ? `<div class="cgrid">${l.map(x => `<div class="zc">${U.caseCard(D.C[x.id])}<div class="row"><button class="btn sm" data-a="zedit|${x.id}" type="button">${t('lab.edit')}</button><button class="btn sm" data-a="zshare|${x.id}" type="button">${ic('share')}${t('sh.b')}</button><button class="btn sm danger" data-a="zdel|${x.id}" type="button">${t('lab.del')}</button></div></div>`).join('')}</div>` : U.empty(t('lab.empty'), t('lab.empty.s')));
    },
    mount: (m, k) => { if (k === 'edit' && !Z) { location.hash = '#/lab'; return; } if (k !== 'edit') return; $('#zn').oninput = e => { Z.name = e.target.value; }; $('#zk').oninput = e => { Z.k = Number(e.target.value); $('#zside').innerHTML = zSide(); }; $('#zq').oninput = e => { ZF.q = e.target.value; ZF.n = 48; $('#zgrid').innerHTML = zGrid(); }; $('#zc').onchange = e => { ZF.cls = e.target.value; ZF.n = 48; $('#zgrid').innerHTML = zGrid(); }; }
  };
  const pack = l => { const s = new TextEncoder().encode(JSON.stringify([1, l.name, l.by || E.s.name || '', l.price, l.k, Math.max(0, COLS.findIndex(c => c[0] === l.col[0])), Math.max(0, SHAPES.indexOf(l.shape)), l.items])); return btoa(String.fromCharCode(...s)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unpack = code => {
    try {
      const a = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
      const [v, name, by, price, k, col, shape, items] = a;
      if (v !== 1 || typeof name !== 'string' || !name.trim() || typeof by !== 'string' || !Number.isSafeInteger(price) || price < 1 || !COLS[col] || !SHAPES[shape] || !Array.isArray(items) || items.length > 16) return null;
      const ids = [...new Set(items)].filter(i => Object.hasOwn(D.I, i)), l = { id: 'shared', name: name.trim().slice(0, 22), by: by.trim().slice(0, 14), price, k: k >= 0 && k <= 1 ? k : 0.35, col: COLS[col], shape: SHAPES[shape], items: ids }, c = E.labCase(l);
      return c && { l, c };
    } catch (e) { return null; }
  };
  const same = l => E.s.labs.find(x => x.name === l.name && x.price === l.price && x.items.slice().sort().join() === l.items.slice().sort().join());
  act.zshare = async id => {
    const l = E.s.labs.find(x => x.id === id); if (!l) return;
    const url = location.origin + location.pathname + '#/shared/' + pack(l);
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: l.name, text: t('sh.msg', l.name), url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); U.toast(t('sh.ok'), 'check', 'gold'); } catch (e) { U.modal(`<h2>${t('sh.b')}</h2><p class="mut">${t('sh.copy')}</p><label class="fld"><input id="shu" readonly value="${esc(url)}"></label>`, 'sm'); $('#shu').select(); }
  };
  P.shared = {
    html: code => {
      const s = unpack(code || ''); if (!s) return U.empty(t('sh.bad'), t('sh.bad.s'), `<a class="btn" href="#/">${t('browse')}</a>`);
      const { l, c } = s;
      return `<div class="cpage" style="--a:${c.col[0]};--b:${c.col[1]}"><div class="chd"><a class="btn ghost" href="#/">${ic('back')}${t('back')}</a><h1>${esc(c.name)}</h1><span></span></div>${l.by ? `<p class="mut shby">${t('sh.by', esc(l.by))}</p>` : ''}<div class="stage"><div class="idle">${Art.caseArt(c)}</div></div><div class="ctl"><button class="btn pri lg" data-a="zadd" type="button">${t(same(l) ? 'sh.see' : 'sh.add')} ${pr(c.price)}</button></div><section class="cont"><h2>${t('contents')}</h2><div class="facts"><span>${t('profitodds')} <b>${U.pct(E.profitOdds(c))}</b></span><span>${t('best')} ${pr(c.items[0].v)}</span></div><div class="igrid">${c.items.map((i, k) => U.item({ i: i.id }, { act: 'info|' + i.id, top: `<small class="odd">${U.pct(c.t[k] / D.TICKETS)}</small>` })).join('')}</div></section></div>`;
    }
  };
  act.zadd = () => {
    const s = unpack(U.route()[1] || ''); if (!s) return;
    const own = same(s.l); if (own) return U.go('#/case/' + own.id);
    const c = E.labSave(Object.assign({}, s.l, { id: null }), true); if (!c) return;
    U.toast(t('sh.added')); U.go('#/case/' + c.id); U.flush();
  };
  act.znew = () => { Z = zNew(); U.go('#/lab/edit'); };
  act.zedit = id => { const l = E.s.labs.find(x => x.id === id); Z = Object.assign(zNew(), JSON.parse(JSON.stringify(l))); U.go('#/lab/edit'); };
  act.zdel = id => U.confirm(t('lab.del') + ' ?', esc(D.C[id].name), t('lab.del'), () => { E.labDel(id); U.render(true); }, true);
  act.zi = id => { const k = Z.items.indexOf(id); if (k >= 0) Z.items.splice(k, 1); else if (Z.items.length < 16) Z.items.push(id); $('#zside').innerHTML = zSide(); $('#zgrid').innerHTML = zGrid(); };
  act.zmore = () => { ZF.n += 48; $('#zgrid').innerHTML = zGrid(); };
  act.zcol = i => { Z.col = COLS[Number(i)]; U.render(true); };
  act.zshape = s => { Z.shape = s; U.render(true); };
  act.zsave = () => { const c = zOk() && E.labSave({ id: Z.id, name: Z.name.trim() || t('lab.default'), items: Z.items.slice(), price: zPrice(), k: Z.k, col: Z.col, shape: Z.shape, by: Z.by }); if (!c) return U.toast(t('lab.need'), 'x', 'bad'); U.toast(t('lab.saved', esc(c.name))); Z = null; U.go('#/case/' + c.id); U.flush(); };
})();
