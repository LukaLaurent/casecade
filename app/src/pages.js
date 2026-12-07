(() => {
  const { D, E, Art, t, U, act, P } = CC, { $, $$, ic, pr, num, esc } = U;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const match = (it, q) => (it.wn + ' ' + it.name).toLowerCase().includes(q);

  const F = { q: '', cat: 'all', sort: 'def', aff: false };
  const caseList = () => {
    const q = F.q.trim().toLowerCase(), labs = E.s.labs.map(l => D.C[l.id]), all = D.CASES.concat(labs);
    const ok = c => (!F.aff || c.price <= E.s.bal) && (!q || c.name.toLowerCase().includes(q) || c.items.some(i => match(i, q)));
    const by = l => F.sort === 'up' ? l.sort((a, b) => a.price - b.price) : F.sort === 'down' ? l.sort((a, b) => b.price - a.price) : l;
    const secs = [['fav', all.filter(c => E.s.fav.includes(c.id))], ['lab', labs]].concat(D.CATS.map(k => [k, D.CASES.filter(c => c.cat === k)]));
    let out = '';
    if (F.sort !== 'def' && F.cat === 'all') { const l = by(all.filter(ok)); out = l.length ? `<div class="cgrid">${l.map(c => U.caseCard(c)).join('')}</div>` : ''; }
    else for (const [k, l0] of secs) {
      if (F.cat !== 'all' && F.cat !== k) continue;
      const l = by(l0.filter(ok)); if (!l.length) continue;
      out += `<section class="csec"><h2>${t('cat.' + k)}<small>${t('catd.' + k)}</small></h2><div class="cgrid">${l.map(c => U.caseCard(c)).join('')}</div></section>`;
    }
    return out || U.empty(t('nothing'), t('nothing.s'));
  };
  P.cases = {
    html: () => {
      const h = E.hot(), n = E.claimable(), cats = ['all', 'fav', 'lab', ...D.CATS].filter(k => k !== 'fav' && k !== 'lab' || (k === 'fav' ? E.s.fav.length : E.s.labs.length));
      if (!cats.includes(F.cat)) F.cat = 'all';
      return `<div class="hero"><a class="hb" href="#/case/${h.id}" style="--a:${h.col[0]};--b:${h.col[1]}"><div class="hb-t"><span class="chip hotc">${ic('bolt')}${t('hot')} <span id="hott"></span></span><h1>${esc(h.name)}</h1><p>${t('hero.s')}</p><span class="btn pri lg">${t('hero.open')} ${pr(h.price)}</span></div><div class="hb-a">${Art.caseArt(h, false)}${[h.items[0], h.items[1], h.items[2]].map((i, k) => Art.img(i.id, 'fl f' + k)).join('')}</div></a>
      <div class="hs"><a href="#/rewards" class="hc h1c ${n ? 'go' : ''}">${ic('rewards')}<div><b>${n ? t('hero.daily') : t('nav.rewards')}</b><small>${t('hero.daily.s')}</small></div></a><a href="#/battles" class="hc h2c">${ic('battles')}<div><b>${t('hero.battle')}</b><small>${t('hero.battle.s')}</small></div></a><a href="#/upgrade" class="hc h3c">${ic('upgrade')}<div><b>${t('hero.up')}</b><small>${t('hero.up.s')}</small></div></a></div></div>
      <div class="bar"><label class="srch">${ic('search')}<input id="cq" type="search" placeholder="${t('searchcase')}" aria-label="${t('searchcase')}" value="${esc(F.q)}"></label><div class="chips">${cats.map(k => `<button type="button" class="chipb ${F.cat === k ? 'on' : ''}" aria-pressed="${F.cat === k}" data-a="ccat|${k}">${k === 'all' ? t('all') : t('cat.' + k)}</button>`).join('')}</div><div class="bar-r"><label class="ck"><input type="checkbox" id="caff" ${F.aff ? 'checked' : ''}><i></i>${t('afford')}</label>${U.sel('csort', F.sort, [['def', t('sort.def')], ['up', t('sort.up')], ['down', t('sort.down')]], t('sort'))}</div></div>
      <div id="clist">${caseList()}</div>`;
    },
    mount: m => {
      const re = () => { $('#clist').innerHTML = caseList(); };
      $('#cq').oninput = e => { F.q = e.target.value; re(); }; $('#caff').onchange = e => { F.aff = e.target.checked; re(); }; $('#csort').onchange = e => { F.sort = e.target.value; re(); };
      const hid = E.hot().id, tk = () => { if (E.hot().id !== hid) return U.render(true); const e = $('#hott'); if (e) e.textContent = U.time(3600000 - Date.now() % 3600000); }; tk(); const iv = setInterval(tk, 1000); return () => clearInterval(iv);
    }
  };
  act.ccat = k => { F.cat = k; $$('[data-a^="ccat"]').forEach(b => { const on = b.dataset.a === 'ccat|' + k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('#clist').innerHTML = caseList(); };

  const X = { id: null, n: 1, busy: false, res: null, gen: 0 };
  const cost = () => D.C[X.id].price * X.n;
  const ctrl = () => {
    const c = D.C[X.id];
    if (c.free) { const l = E.freeLeft(c); return `<div class="ctl">${l === 0 ? `<button class="btn pri lg" data-a="spin" type="button">${t('open')}</button>` : `<span class="pillx">${l < 0 ? t('needlvl', c.lvl) : ic('clock') + t('in', U.time(l))}</span>`}</div>`; }
    const miss = cost() - E.s.bal;
    return `<div class="ctl"><div class="seg big" role="group" aria-label="${t('quantity')}">${[1, 2, 3, 4, 5, 10].map(n => `<button type="button" class="${X.n === n ? 'on' : ''}" aria-pressed="${X.n === n}" data-a="qty|${n}" ${X.busy ? 'disabled' : ''}>${n}</button>`).join('')}</div>
      <button class="btn pri lg" data-a="spin" type="button" ${X.busy || miss > 0 ? 'disabled' : ''}>${X.busy ? t('opening') : `${X.res ? t('again') : t('open')} ${pr(cost())}`}</button>
      <button class="btn tog ${E.s.opt.fast ? 'on' : ''}" data-a="fastT" type="button" aria-pressed="${E.s.opt.fast}">${ic('bolt')}${t('fast')}</button></div>${miss > 0 && !X.busy ? `<p class="miss">${t('missing', num(miss))}. <a href="#/rewards">${t('gettokens')}</a></p>` : ''}`;
  };
  const resHtml = () => {
    const live = X.res.filter(x => E.get(x.u) && !x.k), sum = live.reduce((a, x) => a + E.val(x), 0), all = X.res.reduce((a, x) => a + E.val(x), 0), c = D.C[X.id];
    return `<div class="res n${X.res.length}">${X.res.map(x => U.item(x, { nw: true, cls: E.get(x.u) ? '' : 'gone', foot: E.get(x.u) ? `<button class="btn sm" data-a="rsell|${x.u}" type="button">${t('sell')} ${pr(E.val(x))}</button>` : `<span class="soldx">${ic('check')}${t('sold')}</span>` })).join('')}</div>
      <div class="res-b">${X.res.length > 1 || !c.price ? `<span class="res-t">${t('total')} ${pr(all)}</span>` : ''}${c.price ? `<span class="delta ${all >= c.price * X.res.length ? 'pos' : 'neg'}">${all >= c.price * X.res.length ? '+' : '-'}${num(Math.abs(all - c.price * X.res.length))}</span>` : ''}${live.length > 1 ? `<button class="btn" data-a="rsellall" type="button">${t('sellall', num(sum))}</button>` : ''}</div>`;
  };
  const reC = () => { const e = $('#ctl'); if (e) e.innerHTML = ctrl(); };
  P.case = {
    html: id => {
      if (!D.C[id]) { location.hash = '#/'; return ''; }
      if (X.id !== id) { X.res = null; X.id = id; }
      X.busy = false; X.gen++; X.n = D.C[id].free ? 1 : E.s.opt.n || 1; X.res = null;
      const c = D.C[id], win = E.profitOdds(c), fav = E.s.fav.includes(id);
      return `<div class="cpage" style="--a:${c.col[0]};--b:${c.col[1]}"><div class="chd"><a class="btn ghost" href="${c.free ? '#/rewards' : '#/'}">${ic('back')}${t('back')}</a><h1>${esc(c.name)}</h1>${c.free ? '<span></span>' : `<span class="row nw">${c.lab ? `<button class="ib" data-a="zshare|${id}" aria-label="${t('sh.b')}" title="${t('sh.b')}" type="button">${ic('share')}</button>` : ''}<button class="ib fv2 ${fav ? 'on' : ''}" data-a="fav|${id}" aria-label="${t('fav')}" aria-pressed="${fav}" type="button">${ic('star')}</button></span>`}</div>
        <div class="stage" id="stage"><div class="idle">${Art.caseArt(c)}</div></div><div id="ctl">${ctrl()}</div>
        <section class="cont"><h2>${t('contents')}<small>${t('contents.s')}</small></h2><div class="facts">${c.price ? `<span>${t('profitodds')} <b>${U.pct(win)}</b></span>` : ''}<span>${t('best')} ${pr(c.items[0].v)}</span><span>${t('youropen')} <b>${E.s.st.cases[id] || 0}</b></span></div>
        <div class="igrid">${c.items.map((i, k) => U.item({ i: i.id }, { act: 'info|' + i.id, top: `<small class="odd">${U.pct(c.t[k] / D.TICKETS)}</small>${E.s.seen[i.id] ? ic('check', 'own') : ''}` })).join('')}</div></section></div>`;
    },
    mount: (m, id) => { if (D.C[id]) Art.preload(D.C[id].items.map(i => i.id)); return () => { X.gen++; X.busy = false; }; }
  };
  act.qty = n => { if (X.busy) return; X.n = E.s.opt.n = Number(n); E.save(); reC(); };
  act.fastT = () => { E.s.opt.fast = !E.s.opt.fast; E.save(); reC(); };
  act.space = () => act.spin();
  act.spin = async () => {
    const c = D.C[X.id]; if (X.busy || !c || U.route()[0] !== 'case') return;
    const r = E.open(c.id, X.n); if (!r) return;
    const gen = ++X.gen; X.skip = false; X.now = null; X.busy = true; X.res = r; reC(); U.top(); U.snd('start');
    const st = $('#stage'), n = r.length, fast = E.s.opt.fast, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, dur = calm ? 300 : fast ? 1100 : n > 1 ? 4300 : 5200;
    st.className = 'stage run n' + n; st.innerHTML = r.map(() => '<div class="rh"></div>').join(''); if (innerWidth < 760 || st.getBoundingClientRect().top < 0) st.scrollIntoView({ block: 'center', behavior: 'smooth' });
    await Promise.all(r.map((x, k) => U.reel(st.children[k], U.filler(c, 46, 40, x.i), 40, { vert: n > 1, dur: dur + (n > 1 ? k * (fast ? 60 : 160) : 0), tick: k === n - 1 }).then(() => { if (n > 1 && D.I[x.i].r >= 2) U.snd('w' + Math.min(3, D.I[x.i].r)); })));
    if (gen !== X.gen) { U.flush(); return; }
    const top = Math.max(...r.map(x => D.I[x.i].r)); U.celebrate(top); r.forEach(x => U.liveMe(x, c.id));
    if (!X.skip) await Promise.race([wait(fast ? 250 : 650), new Promise(q => { X.now = q; })]); if (gen !== X.gen) { U.flush(); return; }
    X.busy = false; st.className = 'stage shown n' + n; st.style.setProperty('--rc', D.RCOL[top]); st.innerHTML = resHtml(); reC(); U.flush();
    r.forEach(x => delete x.nw); E.save();
  };
  act.rsell = u => { const o = E.sell([Number(u)]); if (o.n) { U.snd('coin'); $('#stage').innerHTML = resHtml(); reC(); U.flush(); } };
  act.rsellall = () => { const o = E.sell(X.res.map(x => x.u)); if (o.n) { U.snd('coin'); U.toast(t('soldt', num(o.v))); $('#stage').innerHTML = resHtml(); reC(); U.flush(); } };
  const skip = () => { if (!X.busy || U.route()[0] !== 'case' || $('#modal').classList.contains('on')) return false; X.skip = true; $$('#stage .rh').forEach(h => h._skip && h._skip()); if (X.now) X.now(); return true; };
  U.skips.push(skip);
  document.addEventListener('click', e => { if (e.target.closest('#stage')) skip(); });

  const W = { w: 2 };
  const infoHtml = id => {
    const it = D.I[id], set = D.SETS.find(s => s.id === it.set), own = E.s.inv.filter(x => x.i === id).length, p = E.marketPrice(id, W.w), cs = D.CASES.filter(c => c.items.includes(it)).sort((a, b) => a.price - b.price);
    return `<div class="info r${it.r}"><div class="info-a">${Art.img(id)}</div><div class="info-t"><span class="rtag">${t('r.' + D.RAR[it.r])}</span><h2>${it.wn} <b>${it.name}</b></h2><dl>${set ? `<div><dt>${t('set')}</dt><dd>${set.name}</dd></div>` : ''}<div><dt>${t('owned')}</dt><dd>${own}</dd></div><div><dt>${t('found')}</dt><dd>${E.s.seen[id] || 0}</dd></div></dl>
      <h3>${t('condition')}</h3><div class="wl" role="group">${D.WEAR.map((w, k) => !it.wp[k] ? '' : `<button type="button" class="${k === W.w ? 'on' : ''}" aria-pressed="${k === W.w}" data-a="iw|${id}|${k}"><small>${t('w.' + w.id)}</small>${pr(E.marketPrice(id, k))}</button>`).join('')}</div>
      <div class="row"><button class="btn pri" data-a="ibuy|${id}" type="button" ${E.s.bal < p ? 'disabled' : ''}>${t('buy')} ${pr(p)}</button><button class="btn" data-a="iaim|${id}" type="button">${ic('upgrade')}${t('aimupg')}</button></div></div></div>
      ${cs.length ? `<h3>${t('foundin')}</h3><div class="mini-c">${cs.map(c => `<a href="#/case/${c.id}" data-a="close">${Art.caseArt(c, false)}<span><b>${c.name}</b>${pr(c.price)}<small>${U.pct(c.t[c.items.indexOf(it)] / D.TICKETS)}</small></span></a>`).join('')}</div>` : ''}`;
  };
  act.info = id => { W.w = D.I[id].w0; U.modal(infoHtml(id), 'wide'); };
  act.iw = (id, k) => { W.w = Number(k); U.modal(infoHtml(id), 'wide'); };
  act.ibuy = id => { const x = E.buy(id, W.w); if (x) { U.snd('coin'); U.toast(t('bought', D.I[id].wn + ' ' + D.I[id].name)); U.flush(); U.modal(infoHtml(id), 'wide'); } };
  act.iaim = id => { CC.upg.target = id; U.close(); U.go('#/upgrade'); };

  const M = { q: '', cls: 'all', r: 'all', set: 'all', sort: 'up', n: 48 };
  const mList = () => {
    const q = M.q.trim().toLowerCase(); let l = D.ITEMS.filter(i => (M.cls === 'all' || i.cls === M.cls) && (M.r === 'all' || i.r === Number(M.r)) && (M.set === 'all' || i.set === M.set) && (!q || match(i, q)));
    l.sort((a, b) => M.sort === 'up' ? a.v - b.v : M.sort === 'down' ? b.v - a.v : b.r - a.r || b.v - a.v);
    return l.length ? `<div class="igrid">${l.slice(0, M.n).map(i => U.item({ i: i.id }, { act: 'info|' + i.id, v: E.marketPrice(i.id, i.w0) })).join('')}</div>${l.length > M.n ? `<div class="more"><button class="btn" data-a="mmore" type="button">${ic('plus')}${l.length - M.n} ${t('items')}</button></div>` : ''}` : U.empty(t('nothing'), t('nothing.s'));
  };
  P.market = {
    html: () => U.head(t('nav.market'), t('market.s')) + `<div class="bar"><label class="srch">${ic('search')}<input id="mq" type="search" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(M.q)}"></label><div class="chips">${['all', ...D.CLASSES].map(k => `<button type="button" class="chipb ${M.cls === k ? 'on' : ''}" data-a="mcls|${k}">${k === 'all' ? t('all') : t('cl.' + k)}</button>`).join('')}</div><div class="bar-r">${U.sel('mr', M.r, [['all', t('rarity')], ...D.RAR.map((r, k) => [String(k), t('r.' + r)])], t('rarity'))}${U.sel('ms', M.set, [['all', t('set')], ...D.SETS.map(s => [s.id, s.name])], t('set'))}${U.sel('mo', M.sort, [['up', t('sort.up')], ['down', t('sort.down')], ['rar', t('sort.rar')]], t('sort'))}</div></div><div id="mlist">${mList()}</div>`,
    mount: () => { const re = () => { M.n = 48; $('#mlist').innerHTML = mList(); }; $('#mq').oninput = e => { M.q = e.target.value; re(); }; [['mr', 'r'], ['ms', 'set'], ['mo', 'sort']].forEach(([i, k]) => $('#' + i).onchange = e => { M[k] = e.target.value; re(); }); }
  };
  act.mcls = k => { M.cls = k; M.n = 48; U.render(true); };
  act.mmore = () => { M.n += 48; $('#mlist').innerHTML = mList(); };

  const V = { sort: 'new', cls: 'all', sel: new Set(), n: 60 };
  U.sortInv = (l, s) => l.slice().sort((a, b) => s === 'up' ? E.val(a) - E.val(b) : s === 'down' ? E.val(b) - E.val(a) : s === 'rar' ? D.I[b.i].r - D.I[a.i].r || E.val(b) - E.val(a) : b.u - a.u);
  const invL = () => U.sortInv(E.s.inv.filter(x => V.cls === 'all' || D.I[x.i].cls === V.cls), V.sort);
  const invBar = () => { const xs = E.s.inv.filter(x => V.sel.has(x.u)), v = xs.reduce((a, x) => a + E.val(x), 0); return xs.length ? `<div class="selbar"><b>${t('selected', xs.length)}</b><button class="btn ghost" data-a="vclr" type="button">${t('clear')}</button><button class="btn pri" data-a="vsell" type="button">${t('sell')} ${pr(v)}</button></div>` : ''; };
  const invTab = () => {
    if (!E.s.inv.length) return U.empty(t('inv.empty'), t('inv.empty.s'), `<a class="btn pri" href="#/">${t('browse')}</a>`);
    const l = invL(), th = [100, 500, 2000, 10000];
    return `<div class="bar"><div class="sumx">${t('invvalue')} ${pr(E.invVal())}<small>${E.s.inv.length} ${t('items')}</small></div><div class="bar-r">${U.sel('vc', V.cls, [['all', t('type')], ...D.CLASSES.map(c => [c, t('cl.' + c)])], t('type'))}${U.sel('vs', V.sort, [['new', t('sort.new')], ['down', t('sort.down')], ['up', t('sort.up')], ['rar', t('sort.rar')]], t('sort'))}<button class="btn" data-a="vall" type="button">${t('selall')}</button></div></div>
      <div class="qsell"><span>${t('sellcheap')}</span>${th.map(v => { const xs = E.s.inv.filter(x => !x.k && E.val(x) < v); return `<button class="chipb" type="button" data-a="vunder|${v}" ${xs.length ? '' : 'disabled'}>${v / 100} <small>(${xs.length})</small></button>`; }).join('')}</div>
      <div class="igrid sel">${l.slice(0, V.n).map(x => `<div class="slot ${V.sel.has(x.u) ? 'on' : ''}">${U.item(x, { act: 'vsel|' + x.u, extra: `<i class="tickb">${ic('check')}</i>` })}<button class="lkb ${x.k ? 'on' : ''}" data-a="vlock|${x.u}" aria-label="${x.k ? t('unlock') : t('lock')}" title="${t('locked')}" type="button">${ic('lock')}</button></div>`).join('')}</div>${l.length > V.n ? `<div class="more"><button class="btn" data-a="vmore" type="button">${ic('plus')}${l.length - V.n} ${t('items')}</button></div>` : ''}<div id="sb">${invBar()}</div>`;
  };
  act.vsel = (u, el) => { u = Number(u); const x = E.get(u); if (!x || x.k) return; V.sel.has(u) ? V.sel.delete(u) : V.sel.add(u); el.parentNode.classList.toggle('on', V.sel.has(u)); $('#sb').innerHTML = invBar(); };
  act.vlock = u => { const x = E.lock(Number(u)); if (x && x.k) V.sel.delete(x.u); U.render(true); };
  act.vclr = () => { V.sel.clear(); U.render(true); };
  act.vall = () => { invL().forEach(x => x.k || V.sel.add(x.u)); U.render(true); };
  act.vmore = () => { V.n += 60; U.render(true); };
  const sellT = us => { const o = E.sell(us); V.sel.clear(); U.snd('coin'); U.toast(t('soldn', o.n, num(o.v))); U.render(true); };
  act.vsell = () => sellT([...V.sel]);
  act.vunder = v => sellT(E.s.inv.filter(x => !x.k && E.val(x) < Number(v)).map(x => x.u));

  const albTab = () => `<p class="lead">${t('al.s')}</p><div class="bigbar"><b>${D.ALBUM.filter(i => E.s.seen[i.id]).length} / ${D.ALBUM.length}</b><i style="--p:${D.ALBUM.filter(i => E.s.seen[i.id]).length / D.ALBUM.length * 100}%"></i></div>` + D.SETS.map(s => { const n = s.items.filter(i => E.s.seen[i.id]).length, full = n === s.items.length, got = E.s.sets[s.id]; return `<section class="aset"><h2><img class="aimg" src="${Art.caseUrl(s)}" alt="" loading="lazy">${esc(s.name)}<small>${n}/${s.items.length}</small><span>${got ? `<em class="okx">${ic('check')}${t('collected')}</em>` : full ? `<button class="btn pri sm" data-a="setc|${s.id}" type="button">${t('collect')} ${pr(D.setReward(s))}</button>` : `<em>${t('setdone')} ${pr(D.setReward(s))}</em>`}</span></h2><div class="agrid">${s.items.map(i => `<button type="button" class="al r${i.r} ${E.s.seen[i.id] ? '' : 'no'}" data-a="info|${i.id}" title="${i.wn} ${i.name}">${Art.img(i.id)}<b>${i.name}</b>${E.s.primes[i.id] ? ic('star', 'pst') : ''}</button>`).join('')}</div></section>`; }).join('');
  act.setc = id => { U.gain(E.setClaim(id)); U.burst(['#f7c52b', '#fff']); U.render(true); };

  const achTab = () => { const st = k => E.s.ach[k] === 1 ? 0 : E.s.ach[k] === 2 ? 2 : 1; return `<div class="qgrid">${D.ACH.slice().sort((a, b) => st(a[0]) - st(b[0])).map(([id, s, n, rw]) => { const v = Math.min(n, E.stat(s)), k = st(id), lbl = s === 'bestR' ? t('r.' + D.RAR[n]) : s === 'peak' ? num(n) : n; return `<div class="qc ${k === 0 ? 'rdy' : k === 2 ? 'fin' : ''}"><span class="qi">${ic('achievements')}</span><div><b>${t('a.' + id)}</b><small>${t('ad.' + s, lbl)}</small>${k === 1 ? `<i class="pb" style="--p:${v / n * 100}%"></i>` : ''}</div>${k === 0 ? `<button class="btn pri sm" data-a="achc|${id}" type="button">${t('collect')} ${pr(rw)}</button>` : k === 2 ? ic('check', 'okx') : pr(rw)}</div>`; }).join('')}</div>`; };
  act.achc = id => { U.gain(E.achClaim(id)); U.render(true); };

  const graph = () => {
    const a = E.s.net; if (a.length < 3) return `<p class="mut ctr">${t('st.nograph')}</p>`;
    const W = 1000, H = 220, mx = Math.max(...a) * 1.05, mn = Math.min(...a) * 0.95, X = i => i / (a.length - 1) * W, Y = v => H - (v - mn) / (mx - mn || 1) * H, d = a.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('');
    return `<div class="gr"><div class="gr-y"><span>${num(mx)}</span><span>${num((mx + mn) / 2)}</span><span>${num(mn)}</span></div><div class="gr-b"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${t('st.worth')} ${num(a[a.length - 1])}"><path d="${d}L${W} ${H}L0 ${H}Z" class="ga"/><path d="${d}" class="gl"/></svg><i class="gx"></i><b class="gt"></b></div></div>`;
  };
  const staTab = () => {
    const s = E.s.st, fc = Object.entries(s.cases).filter(([k]) => D.C[k]).sort((a, b) => b[1] - a[1])[0], ret = s.spent ? s.won / s.spent : 0;
    const box = (l, v) => `<div class="stx"><small>${l}</small><b>${v}</b></div>`;
    return `<section class="panel"><h2>${t('st.worth')} ${pr(E.worth())}<small>${t('st.worth.s')}</small></h2>${graph()}</section><div class="stg">${box(t('st.opened'), s.opened)}${box(t('st.spent'), pr(s.spent))}${box(t('st.won'), pr(s.won))}${box(t('st.ret'), U.pct(ret))}${box(t('st.battles'), `${s.bwins} / ${s.battles}`)}${box(t('st.ups'), `${s.upwins} / ${s.ups}`)}${box(t('st.contracts'), s.contracts)}${box(t('st.peak'), pr(s.peak))}</div>
      <div class="two">${s.bestI ? `<section class="panel"><h2>${t('st.best')}</h2><div class="solo">${U.item(s.bestI, { act: 'info|' + s.bestI.i })}</div></section>` : ''}${fc ? `<section class="panel"><h2>${t('st.favcase')}</h2><div class="solo">${U.caseCard(D.C[fc[0]])}</div></section>` : ''}</div>
      ${E.s.hist.length ? `<section class="csec"><h2>${t('st.recent')}</h2><div class="igrid">${E.s.hist.slice(0, 18).map(h => U.item(h, { act: 'info|' + h.i })).join('')}</div></section>` : ''}`;
  };

  const fairTab = () => { const f = E.s.fair; return `<section class="panel"><h2>${t('fa.t')}</h2><p class="mut">${t('fa.s')}</p><div class="kv"><div><small>${t('fa.hash')}</small><code>${E.sha256(f.server)}</code></div><div class="kv2"><label class="fld"><small>${t('fa.client')}</small><input id="fcl" maxlength="32" value="${esc(f.client)}"></label><div><small>${t('fa.nonce')}</small><b>${f.nonce}</b></div><button class="btn" data-a="frot" type="button">${t('fa.rotate')}</button></div>${f.prev ? `<div><small>${t('fa.prev')}</small><code>${f.prev.server}</code></div>` : ''}</div></section>
    <section class="panel"><h2>${t('fa.check')}</h2><div class="kv"><label class="fld"><small>${t('fa.seed')}</small><input id="vs" value="${f.prev ? f.prev.server : ''}"></label><div class="kv2"><label class="fld"><small>${t('fa.client')}</small><input id="vc" value="${esc(f.prev ? f.prev.client : '')}"></label><label class="fld"><small>${t('fa.num')}</small><input id="vn" type="number" min="0" value="0"></label><label class="fld"><small>${t('fa.case')}</small>${U.sel('vk', 'mixed', D.CASES.map(c => [c.id, c.name]), t('fa.case'))}</label><button class="btn" data-a="fchk" type="button">${t('fa.go')}</button></div><div id="vres"></div></div></section>
    <section class="panel"><h2>${t('fa.ret')}<small>${t('fa.ret.s')}</small></h2><div class="stg">${[['nav.cases', 95], ['nav.battles', 95], ['nav.upgrade', 95], ['nav.contract', 95]].map(([k, v]) => `<div class="stx"><small>${t(k)}</small><b>${v}</b></div>`).join('')}</div></section>`; };
  act.frot = () => { E.rotate($('#fcl').value.trim()); U.toast(t('fa.rolled'), 'fair'); U.render(true); };
  act.fchk = () => { const r = E.rolls($('#vs').value.trim(), $('#vc').value.trim(), Number($('#vn').value) || 0), c = D.C[$('#vk').value], q = E.ticketItem(c, r[0]); $('#vres').innerHTML = `<div class="solo"><p><b>${t('fa.res', q.t.toLocaleString(CC.lang() === 'fr' ? 'fr-FR' : 'en-US'))}</b></p>${U.item(Object.assign({ i: q.i }, E.drop(q.i, r)), {})}</div>`; };

  const sw = (k, on) => `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${on}" data-a="sopt|${k}" type="button"><i></i></button>`;
  const setTab = () => { const o = E.s.opt, row = (l, c, s = '') => `<div class="set"><div><b>${l}</b>${s ? `<small>${s}</small>` : ''}</div>${c}</div>`; return `<div class="two top"><div><section class="panel"><h2>${t('se.look')}</h2>${row(t('se.lang'), U.seg('slang', CC.lang(), [['en', 'English'], ['fr', 'Français']]))}${row(t('se.theme'), U.seg('stheme', o.theme, [['light', t('se.light')], ['system', t('se.system')], ['dark', t('se.dark')]]))}</section>
    <section class="panel"><h2>${t('se.play')}</h2>${row(t('se.name'), `<input id="sname" class="inp" maxlength="14" aria-label="${t('se.name')}" value="${esc(E.s.name)}">`)}${row(t('se.sound'), sw('sound', o.sound))}${row(t('se.vol'), `<input id="svol" type="range" min="0" max="1" step="0.05" value="${o.vol}" aria-label="${t('se.vol')}">`)}${row(t('se.fast'), sw('fast', o.fast), t('se.fast.s'))}${row(t('se.calm'), sw('calm', o.calm), t('se.calm.s'))}</section></div>
    <div><section class="panel"><h2>${t('se.save')}</h2><p class="mut">${t('se.save.s')}</p><div class="row"><button class="btn" data-a="sexp" type="button">${t('se.export')}</button><button class="btn danger" data-a="sreset" type="button">${t('se.reset')}</button></div></section>${NF.user ? `<section class="panel"><h2>${t('se.acc')}</h2><p class="mut">${esc(NF.user.name)}</p><div class="row"><button class="btn" data-a="sout" type="button">${t('se.out')}</button><button class="btn danger" data-a="sdel" type="button">${t('se.del')}</button></div></section>` : ''}
    <section class="panel about"><img src="assets/icon.svg" alt=""><h2>Casecade</h2><code>${t('se.ver', D.VERSION)}</code><p class="mut">${t('se.about.s')}</p><p class="mut">${t('se.valve', new Date(D.PRICED).toLocaleDateString(CC.lang() === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }))}</p><p class="sig"><img src="assets/nova-icon.svg" alt="">NovaFox</p></section></div></div>`; };
  act.slang = l => { E.s.opt.lang = l; E.save(); U.shell(); U.render(true); };
  act.stheme = v => { E.s.opt.theme = v; E.save(); U.theme(); U.render(true); };
  act.sopt = k => { E.s.opt[k] = !E.s.opt[k]; E.save(); U.render(true); };
  act.sexp = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(E.s)], { type: 'application/json' })); a.download = `casecade-${E.dayKey(Date.now())}.json`; a.click(); };
  act.sout = () => NF.logout();
  act.sdel = () => U.confirm(t('se.del.q'), t('se.reset.s'), t('se.del'), () => NF.remove(), true);
  act.sreset = () => U.confirm(t('se.reset.q'), t('se.reset.s'), t('erase'), () => { const o = E.s.opt; E.s = E.fresh(); E.s.opt = o; E.rebuildLabs(); E.day(); E.save(); U.shell(); U.go('#/'); CC.welcome(); }, true);

  const TABS = { inventory: invTab, album: albTab, achievements: achTab, stats: staTab, fair: fairTab, settings: setTab };
  P.me = {
    html: k => {
      k = TABS[k] ? k : 'inventory'; const s = E.s, need = D.need(s.lvl);
      return `<div class="prof">${Art.avatar(s.name || 'You', 72)}<div><h1>${esc(s.name || t('bt.you'))}</h1><div class="xp"><b>${t('lvl', s.lvl)}</b><i class="pb" style="--p:${s.xp / need * 100}%"></i><small>${t('xpnext', Math.ceil((need - s.xp) / 100).toLocaleString(), s.lvl + 1)}</small></div></div><div class="prof-s"><span><small>${t('balance')}</small>${pr(s.bal)}</span><span><small>${t('invvalue')}</small>${pr(E.invVal())}</span></div></div>
      <nav class="ptabs">${Object.keys(TABS).map(x => `<a href="#/me/${x}" class="${x === k ? 'on' : ''}" ${x === k ? 'aria-current="page"' : ''}>${ic(x)}${t('me.' + x)}${(x === 'achievements' && Object.values(s.ach).filter(v => v === 1).length) || (x === 'album' && D.SETS.filter(q => !s.sets[q.id] && E.setDone(q)).length) ? '<u></u>' : ''}</a>`).join('')}</nav><div class="ptab">${TABS[k]()}</div>`;
    },
    mount: (m, k) => {
      const on = $('.ptabs a.on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 60;
      const ch = (id, fn) => { const e = $('#' + id); if (e) e.onchange = fn; };
      ch('vs', e => { if (e.target.tagName === 'SELECT') { V.sort = e.target.value; U.render(true); } }); ch('vc', e => { if (e.target.tagName === 'SELECT') { V.cls = e.target.value; U.render(true); } });
      ch('sname', e => { E.s.name = e.target.value.trim().slice(0, 14); E.save(); U.render(true); }); ch('svol', e => { E.s.opt.vol = Number(e.target.value); E.save(); U.snd('coin'); });
      const gb = $('.gr-b'); if (gb) { gb.onpointermove = e => { const r = gb.getBoundingClientRect(), a = E.s.net, i = Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (a.length - 1)); gb.style.setProperty('--x', i / (a.length - 1) * 100 + '%'); $('.gt', gb).textContent = num(a[i]); gb.classList.add('on'); }; gb.onpointerleave = () => gb.classList.remove('on'); }
    }
  };
  P.inventory = { html: () => { location.hash = '#/me/inventory'; return ''; } };

  P.rewards = {
    html: () => {
      const s = E.s, now = Date.now(), rd = E.dailyReady(now), step = E.dailyStep(now), tl = E.tapLeft(now), lv = Array.from({ length: 8 }, (_, k) => s.claimed + 1 + k);
      E.day(now);
      return U.head(t('nav.rewards'), '') + `<div class="two top rw1"><section class="panel"><h2>${t('rw.daily')}<small>${t('rw.daily.s')}</small></h2><div class="days">${D.DAILY.map((v, k) => `<div class="dy ${k < step || (k === step && !rd) ? 'got' : k === step ? 'now' : ''} ${k === 6 ? 'big' : ''}"><small>${t('rw.day', k + 1)}</small>${k < step || (k === step && !rd) ? ic('check') : U.coin}<b>${E.dailyAmt(k) / 100}</b></div>`).join('')}</div><button class="btn pri" data-a="daily" type="button" ${rd ? '' : 'disabled'}>${rd ? `${t('collect')} ${pr(E.dailyAmt(step))}` : t('collected')}</button></section>
        <section class="panel tapx"><h2>${t('rw.tap')}<small>${t('rw.tap.s')}</small></h2><div class="tapc" id="tapc" style="--p:${100 - tl / E.tapMs() * 100}%">${U.coin}<b>${num(E.tapAmt())}</b></div><button class="btn ${tl ? '' : 'pri'}" id="tapb" data-a="tap" type="button" ${tl ? 'disabled' : ''}>${tl ? t('in', U.time(tl)) : t('collect')}</button></section></div>
        <section class="panel"><h2>${t('rw.quests')}<small>${t('rw.quests.s')}</small></h2><div class="qgrid">${s.q.list.map((q, k) => `<div class="qc ${q.got ? 'fin' : q.p >= q.n ? 'rdy' : ''}"><span class="qi">${ic(q.id.startsWith('upg') ? 'upgrade' : q.id[0] === 'b' ? 'battles' : q.id === 'contract' ? 'contract' : q.id === 'sell' ? 'market' : q.id === 'neu' ? 'album' : 'cases')}</span><div><b>${t('q.' + q.id, q.n)}</b><small>${q.p} / ${q.n}</small><i class="pb" style="--p:${q.p / q.n * 100}%"></i></div>${q.got ? ic('check', 'okx') : q.p >= q.n ? `<button class="btn pri sm" data-a="qclaim|${k}" type="button">${t('collect')} ${pr(q.rw)}</button>` : pr(q.rw)}</div>`).join('')}<div class="qc ${s.q.bonus ? 'fin' : s.q.list.every(q => q.got) ? 'rdy' : ''}"><span class="qi">${ic('crown')}</span><div><b>${t('rw.bonus')}</b><small>${s.q.list.filter(q => q.got).length} / ${s.q.list.length}</small><i class="pb" style="--p:${s.q.list.filter(q => q.got).length / s.q.list.length * 100}%"></i></div>${s.q.bonus ? ic('check', 'okx') : s.q.list.every(q => q.got) ? `<button class="btn pri sm" data-a="qbonus" type="button">${t('collect')} ${pr(E.qBonus())}</button>` : pr(E.qBonus())}</div></div></section>
        <section class="csec"><h2>${t('rw.free')}<small>${t('rw.free.s')}</small></h2><div class="cgrid">${D.FREE.map(c => { const l = E.freeLeft(c, now); return `<a class="cc free ${l === 0 ? '' : 'off'}" href="#/case/${c.id}" style="--a:${c.col[0]};--b:${c.col[1]}">${Art.caseArt(c)}<b class="cc-n">${c.name}</b><span class="cc-p">${l < 0 ? ic('lock') + t('needlvl', c.lvl) : l ? ic('clock') + U.time(l) : t('open')}</span></a>`; }).join('')}</div></section>
        <section class="panel"><h2>${t('rw.track')}<small>${t('rw.track.s')}</small></h2><div class="xp wide"><b>${t('lvl', s.lvl)}</b><i class="pb" style="--p:${s.xp / D.need(s.lvl) * 100}%"></i><small>${t('xpnext', Math.ceil((D.need(s.lvl) - s.xp) / 100).toLocaleString(), s.lvl + 1)}</small></div><div class="trk">${lv.map(l => { const f = D.FREE.find(c => c.lvl === l); return `<div class="tk ${l <= s.lvl ? 'rdy' : ''}"><small>${t('lvl', l)}</small>${f ? `<img src="${Art.caseUrl(f)}" alt="">` : U.coin}<b>${num(D.lvlReward(l))}</b></div>`; }).join('')}</div>${s.lvl > s.claimed ? `<button class="btn pri" data-a="lvlc" type="button">${t('collect')} ${pr(Array.from({ length: s.lvl - s.claimed }, (_, k) => D.lvlReward(s.claimed + 1 + k)).reduce((a, b) => a + b, 0))}</button>` : ''}</section>`;
    },
    mount: () => { let was = E.tapLeft(); const iv = setInterval(() => { const l = E.tapLeft(), b = $('#tapb'); if (!b) return; if (!l && was) { was = 0; return U.render(true); } was = l; if (l) { b.textContent = t('in', U.time(l)); $('#tapc').style.setProperty('--p', 100 - l / E.tapMs() * 100 + '%'); } }, 1000); return () => clearInterval(iv); }
  };
  act.daily = () => { U.gain(E.dailyClaim()); U.burst(['#f7c52b', '#fff'], 80); U.render(true); };
  act.tap = () => { U.gain(E.tapClaim()); U.render(true); };
  act.qclaim = k => { U.gain(E.questClaim(Number(k))); U.render(true); };
  act.qbonus = () => { U.gain(E.questBonus()); U.render(true); };
  act.lvlc = () => { U.gain(E.levelClaim()); U.render(true); };
})();
