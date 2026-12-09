(() => {
  const { D, E, Art, t } = CC, U = CC.U = {}, act = CC.act = {}, P = CC.P = {};
  const $ = U.$ = (q, r = document) => r.querySelector(q), $$ = U.$$ = (q, r = document) => [...r.querySelectorAll(q)];
  U.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ICONS = {
    cases: '<path d="M3 9h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 9l2-4h14l2 4M10 13h4"/>',
    battles: '<path d="M4 4l10 10M4 4v3.5L14 17M20 4L10 14M20 4v3.5L10 17M6 14l4 4M4.5 19.5l3-3M18 14l-4 4M19.5 19.5l-3-3"/>',
    upgrade: '<path d="M12 20V6M6 11l6-6 6 6"/>',
    contract: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h4"/>',
    market: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
    lab: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>',
    rewards: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-5-7-4-5 0M12 7c2-5 7-4 5 0"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.600 10.500l6.800-4M8.600 13.500l6.800 4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', fs: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', fsx: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M15 5l-7 7 7 7"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.500 9.700l5.900-.800z"/>',
    search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    inventory: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M4 13h16"/>', album: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
    achievements: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8"/>', stats: '<path d="M5 20V11M12 20V4M19 20v-6"/>', fair: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>',
    settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', check: '<path d="M5 12.500l4.500 4.500L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', bolt: '<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', crown: '<path d="M4 18h16l1-11-5 4-4-6-4 6-5-4z"/>', tap: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>', sound: '<path d="M4 9.500v5h4l5 4v-13l-5 4zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>', mute: '<path d="M4 9.500v5h4l5 4v-13l-5 4zM17 9.500l5 5M22 9.500l-5 5"/>'
  };
  const ic = U.ic = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ''}</svg>`;
  const coin = U.coin = '<svg class="coin" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1l7.800 4.500v9L10 19l-7.800-4.500v-9z" fill="#f7c52b"/><path d="M10 1l7.800 4.500L10 10 2.200 5.500z" fill="#ffe27a"/><path d="M10 10l7.800-4.500v9L10 19z" fill="#c98f0c"/></svg>';
  const num = U.num = c => { const v = c / 100, loc = CC.lang() === 'fr' ? 'fr-FR' : 'en-US'; return v.toLocaleString(loc, { minimumFractionDigits: Math.abs(v) < 1000 ? 2 : 0, maximumFractionDigits: Math.abs(v) < 1000 ? 2 : 0 }); };
  const pr = U.pr = c => `<span class="pr">${coin}<b>${num(c)}</b></span>`;
  U.pct = p => { const v = p * 100; return (v >= 10 ? v.toFixed(1) : v >= 0.1 ? v.toFixed(2) : v.toFixed(4).replace(/0+$/, '')).replace('.', CC.lang() === 'fr' ? ',' : '.') + (CC.lang() === 'fr' ? ' %' : '%'); };
  U.time = ms => { const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h} h ${String(m).padStart(2, '0')}` : m ? `${m} min ${String(s % 60).padStart(2, '0')}` : `${s} s`; };

  U.item = (x, o = {}) => {
    const it = D.I[x.i], w = x.f === undefined ? -1 : E.wear(x.f), v = o.v !== undefined ? o.v : w >= 0 ? E.val(x) : it.v;
    const tag = o.act ? 'button' : 'div';
    return `<${tag} class="it r${it.r} ${o.cls || ''} ${x.p ? 'prime' : ''}" ${o.act ? `data-a="${o.act}" type="button"` : ''}>
      <span class="it-top">${o.top !== undefined ? o.top : w >= 0 ? `<small title="${t('w.' + D.WEAR[w].id)}">${D.WEAR[w].id.toUpperCase()}</small>` : `<small>${t('r.' + D.RAR[it.r])}</small>`}${x.p ? `<em class="pz" title="${t('prime.s')}">${ic('star')}<span>${t('prime')}</span></em>` : x.nw && o.nw ? `<em class="nz">${t('new')}</em>` : ''}${x.k ? ic('lock', 'lk') : ''}</span>
      ${Art.img(x.i)}
      <span class="it-n"><small>${it.wn}</small><b>${it.name}</b></span>
      ${o.noprice ? '' : `<span class="it-p">${o.foot || pr(v)}</span>`}${o.extra || ''}</${tag}>`;
  };
  U.tile = id => { const it = D.I[id]; return `<div class="rt r${it.r}">${Art.img(id, '', false)}<span><small>${it.wn}</small><b>${it.name}</b></span></div>`; };
  U.caseCard = (c, o = {}) => {
    const fav = E.s.fav.includes(c.id), hot = E.hot().id === c.id, poor = c.price > E.s.bal;
    return `<a class="cc" href="#/case/${c.id}" style="--a:${c.col[0]};--b:${c.col[1]}">
      ${hot ? `<span class="chip hotc">${ic('bolt')}${t('hot')}</span>` : c.set ? (l => `<span class="chip">${l.filter(i => E.s.seen[i.id]).length}/${l.length}</span>`)(D.SETS.find(s => s.id === c.set).items) : ''}
      ${c.free ? '' : `<button class="fv ${fav ? 'on' : ''}" data-a="fav|${c.id}" aria-label="${t('fav')}" aria-pressed="${fav}" type="button">${ic('star')}</button>`}
      ${Art.caseArt(c)}<b class="cc-n">${U.esc(c.name)}</b><span class="cc-p ${poor ? 'poor' : ''}">${c.free ? t('open') : pr(c.price)}</span></a>`;
  };
  U.empty = (a, b, btn = '') => `<div class="empty"><img src="assets/nova-icon.svg" alt=""><h3>${a}</h3><p>${b}</p>${btn}</div>`;
  U.seg = (name, cur, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" class="${v === cur ? 'on' : ''}" aria-pressed="${v === cur}" data-a="${name}|${v}">${l}</button>`).join('')}</div>`;
  U.sel = (id, cur, opts, label) => `<select id="${id}" class="slc" aria-label="${label}">${opts.map(([v, l]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
  U.head = (title, sub, right = '') => `<header class="ph"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;

  let ac = null;
  const tone = (f, d, type = 'sine', v = 0.2, when = 0, to = 0) => {
    const n = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d);
    g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v * E.s.opt.vol), n + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + 0.02);
  };
  const SND = {
    tick: () => tone(1150 + Math.random() * 60, 0.035, 'square', 0.05), click: () => tone(520, 0.05, 'triangle', 0.14), coin: () => { tone(880, 0.1, 'triangle', 0.2); tone(1320, 0.16, 'triangle', 0.18, 0.06); },
    start: () => tone(140, 0.4, 'sawtooth', 0.07, 0, 420), lose: () => { tone(330, 0.2, 'triangle', 0.18); tone(233, 0.4, 'triangle', 0.18, 0.14); },
    w0: () => tone(392, 0.16, 'triangle', 0.18), w1: () => { tone(440, 0.14, 'triangle', 0.2); tone(554, 0.2, 'triangle', 0.18, 0.08); }, w2: () => [440, 554, 659].forEach((f, k) => tone(f, 0.25, 'triangle', 0.2, k * 0.08)),
    w3: () => [523, 659, 784, 1047].forEach((f, k) => tone(f, 0.4, 'triangle', 0.22, k * 0.08)), w4: () => [392, 523, 659, 784, 1047, 1319].forEach((f, k) => { tone(f, 0.6, 'triangle', 0.22, k * 0.08); tone(f / 2, 0.6, 'sine', 0.16, k * 0.08); }),
    up: () => [523, 784, 1047].forEach((f, k) => tone(f, 0.3, 'sine', 0.18, k * 0.1))
  };
  SND.w5 = SND.w4;
  U.snd = k => { if (!E.s.opt.sound || !E.s.opt.vol) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); SND[k](); } catch (e) { } };

  U.toast = (msg, icon = 'check', cls = '') => {
    const h = $('#toasts'), e = document.createElement('div'); e.className = 'toast ' + cls; e.innerHTML = ic(icon) + `<span>${msg}</span>`; h.append(e); while (h.children.length > 3) h.firstChild.remove();
    setTimeout(() => e.classList.add('out'), 2900); setTimeout(() => e.remove(), 3250);
  };
  let lastFocus = null;
  U.modal = (html, cls = '') => {
    const open = $('#modal').classList.contains('on'); if (!open) lastFocus = document.activeElement;
    $('#modal').innerHTML = `<div class="scrim" data-a="close"></div><div class="dlg ${cls}" role="dialog" aria-modal="true" tabindex="-1"><button class="ib dlg-x" data-a="close" aria-label="${t('close')}" type="button">${ic('x')}</button>${html}</div>`;
    $('#modal').classList.add('on'); document.body.classList.add('noscroll'); $('.dlg').focus({ preventScroll: true });
  };
  U.close = () => { $('#modal').classList.remove('on'); $('#modal').innerHTML = ''; document.body.classList.remove('noscroll'); U.onClose && U.onClose(); U.onClose = null; if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); };
  act.close = U.close;
  U.confirm = (title, sub, yes, fn, danger) => { U.modal(`<h2>${title}</h2><p class="mut">${sub}</p><div class="row end"><button class="btn" data-a="close" type="button">${t('cancel')}</button><button class="btn ${danger ? 'danger' : 'pri'}" data-a="yes" type="button">${yes}</button></div>`, 'sm'); act.yes = () => { U.close(); fn(); }; };

  U.burst = (col, n = 120) => {
    if (E.s.opt.calm || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = $('#fx'), g = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight, cs = [].concat(col), ps = Array.from({ length: n }, () => { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, v = 6 + Math.random() * 13; return { x: W / 2, y: H * 0.42, vx: Math.cos(a) * v * 1.4, vy: Math.sin(a) * v, s: 4 + Math.random() * 6, r: Math.random() * 6, w: (Math.random() - 0.5) * 0.4, c: cs[Math.floor(Math.random() * cs.length)] }; });
    const t0 = performance.now(); cv.style.display = 'block';
    const f = () => { const k = (performance.now() - t0) / 2200; g.clearRect(0, 0, W, H); if (k >= 1) { cv.style.display = 'none'; return; } g.globalAlpha = Math.min(1, (1 - k) * 2); for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.vx *= 0.985; p.r += p.w; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66); g.restore(); } requestAnimationFrame(f); };
    f();
  };
  U.celebrate = r => { U.snd('w' + r); if (r >= 3) U.burst([D.RCOL[r], '#fff', '#f7c52b'], r >= 5 ? 220 : r === 4 ? 150 : 80); };

  U.reel = (host, list, at, o = {}) => new Promise(res => {
    host.innerHTML = `<div class="reel ${o.vert ? 'v' : 'h'}"><div class="strip">${list.map(U.tile).join('')}</div><i class="mark"></i></div>`;
    const box = host.firstChild, strip = box.firstChild, win = strip.children[at], k = o.vert ? 'Y' : 'X';
    const size = o.vert ? win.offsetHeight : win.offsetWidth, pos = o.vert ? win.offsetTop : win.offsetLeft, view = o.vert ? box.clientHeight : box.clientWidth, step = pos / at;
    const end = pos + size / 2 - view / 2, jit = end + (Math.random() - 0.5) * size * 0.72;
    let fin = false;
    const finish = () => {
      if (fin) return; fin = true; a.cancel(); strip.style.transform = `translate${k}(${-end}px)`;
      if (strip.animate) strip.animate([{ transform: `translate${k}(${-jit}px)` }, { transform: `translate${k}(${-end}px)` }], { duration: 260, easing: 'ease-out' });
      win.classList.add('win'); box.classList.add('done'); res();
    };
    const a = strip.animate([{ transform: `translate${k}(${-step * 1.5}px)` }, { transform: `translate${k}(${-jit}px)` }], { duration: o.dur, easing: 'cubic-bezier(.08,.72,.12,1)', fill: 'forwards' });
    a.onfinish = finish; setTimeout(finish, o.dur + 250); host._skip = finish;
    if (o.tick) { let last = -1; const tk = () => { if (fin || !host.isConnected) return; const m = new DOMMatrixReadOnly(getComputedStyle(strip).transform), c = Math.floor((-(o.vert ? m.m42 : m.m41) + view / 2) / step); if (c !== last) { if (last >= 0) U.snd('tick'); last = c; } requestAnimationFrame(tk); }; requestAnimationFrame(tk); }
  });
  U.filler = (c, n, at, id) => Array.from({ length: n }, (_, k) => k === at ? id : E.ticketItem(c, Math.random()).i);

  const NAV = ['cases', 'battles', 'upgrade', 'contract', 'market', 'lab'];
  const href = k => k === 'cases' ? '#/' : '#/' + k;
  U.shell = () => {
    document.documentElement.lang = CC.lang();
    $('#top').innerHTML = `<div class="top-in"><button class="ib burger" data-a="drawer" aria-label="${t('nav.menu')}" type="button">${ic('menu')}</button>
      <a class="logo" href="#/" aria-label="Casecade"><img src="assets/icon.svg" alt=""><b>Casecade</b></a>
      <nav class="nav">${NAV.map(k => `<a href="${href(k)}" data-nav="${k}">${t('nav.' + k)}</a>`).join('')}${CC.isAdmin() ? `<a href="#/admin" data-nav="admin">${t('adm.t')}</a>` : ''}</nav>
      <div class="top-r"><button class="ib fsbtn" data-a="fs" type="button"></button><a class="gift" href="#/rewards" data-nav="rewards" aria-label="${t('nav.rewards')}">${ic('rewards')}<span>${t('nav.rewards')}</span><i id="rwb"></i></a>
      <a class="bal" href="#/rewards" aria-label="${t('balance')}">${coin}<b id="bal"></b></a>
      <a class="who" href="#/me/inventory" data-nav="me" aria-label="${t('nav.me')}"><span id="ava"></span><span class="lv" id="lv"></span><i id="meb"></i></a></div></div>`;
    $('#tabs').innerHTML = [['cases', '#/'], ['battles', '#/battles'], ['upgrade', '#/upgrade'], ['rewards', '#/rewards'], ['me', '#/me/inventory']].map(([k, h]) => `<a href="${h}" data-nav="${k}">${ic(k)}<span>${t('nav.' + k)}</span></a>`).join('');
    $('#drawer').innerHTML = `<div class="scrim" data-a="drawer"></div><aside><a class="logo" href="#/"><img src="assets/icon.svg" alt=""><b>Casecade</b></a>${NAV.concat('rewards').map(k => `<a href="${href(k)}" data-nav="${k}">${ic(k)}${t('nav.' + k)}</a>`).join('')}<hr>${['inventory', 'album', 'achievements', 'stats', 'fair', 'settings'].map(k => `<a href="#/me/${k}">${ic(k)}${t('me.' + k)}</a>`).join('')}${CC.isAdmin() ? `<a href="#/admin" data-nav="admin">${ic('crown')}${t('adm.t')}</a>` : ''}</aside>`;
    $('#foot').innerHTML = `<div><a href="#/me/fair">${t('me.fair')}</a><a href="#/me/settings">${t('me.settings')}</a></div><p>${t('foot')}</p>`;
    $('#liveh').innerHTML = `<i></i>${t('live')}`;
    U.top(true); U.fsSync();
  };
  const fd = document;
  U.fsOn = () => !!(fd.fullscreenElement || fd.webkitFullscreenElement);
  U.fsOk = () => !!(fd.fullscreenEnabled || fd.webkitFullscreenEnabled) && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches && !(matchMedia('(display-mode: fullscreen)').matches && !U.fsOn());
  U.fsSync = () => {
    const on = U.fsOn(), ok = U.fsOk(), l = t(on ? 'fs.off' : 'fs.on');
    $$('.fsbtn').forEach(b => { b.hidden = !ok; b.classList.toggle('on', on); b.title = l; b.setAttribute('aria-label', l); b.innerHTML = ic(on ? 'fsx' : 'fs'); });
  };
  act.fs = () => {
    if (U.fsOn()) { const x = fd.exitFullscreen || fd.webkitExitFullscreen; if (x) { const p = x.call(fd); if (p && p.catch) p.catch(() => { }); } return; }
    const e = fd.documentElement, r = e.requestFullscreen || e.webkitRequestFullscreen;
    if (!r) return;
    const p = r.call(e, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => { });
  };
  fd.addEventListener('fullscreenchange', () => U.fsSync());
  fd.addEventListener('webkitfullscreenchange', () => U.fsSync());
  act.drawer = () => { const on = $('#drawer').classList.toggle('on'); document.body.classList.toggle('noscroll', on); };
  let shown = null, anim = 0;
  U.hold = false;
  U.top = now => {
    const s = E.s, b = $('#bal');
    $('#ava').innerHTML = Art.avatar(s.name || 'You', 38); $('#lv').textContent = s.lvl; $('#lv').style.setProperty('--p', Math.round(s.xp / D.need(s.lvl) * 100) + '%');
    const c = E.claimable(), a = E.achReady(); $('#rwb').textContent = c || ''; $('#meb').textContent = a || '';
    if (U.hold) return;
    cancelAnimationFrame(anim); clearTimeout(U.balT);
    if (now || shown === null || !b.textContent) { shown = s.bal; b.textContent = num(shown); return; }
    if (shown === s.bal) return;
    const from = shown, to = s.bal, t0 = performance.now(); b.parentNode.classList.remove('up', 'down'); void b.offsetWidth; b.parentNode.classList.add(to > from ? 'up' : 'down');
    const f = () => { const k = Math.min(1, (performance.now() - t0) / 500); shown = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); b.textContent = num(shown); if (k < 1) anim = requestAnimationFrame(f); };
    f(); U.balT = setTimeout(() => { shown = to; b.textContent = num(to); }, 600);
  };
  U.flush = () => {
    U.top(); const ev = E.events.splice(0);
    for (const e of ev) {
      if (e.k === 'level') { U.toast(t('lvlup', e.l), 'crown', 'gold'); U.snd('up'); }
      if (e.k === 'moved') U.toast(t('moved'), 'market', 'gold');
      if (e.k === 'ach') U.toast(`${t('ach.done')}: ${t('a.' + e.id)}`, 'achievements', 'gold');
      if (e.k === 'quest') U.toast(`${t('q.done')}`, 'rewards', 'gold');
    }
    U.top();
  };
  U.gain = n => { if (n) { U.snd('coin'); U.toast('+' + num(n) + ' ' + t('tokens'), 'plus', 'gold'); U.flush(); } };

  const route = () => { const p = location.hash.replace(/^#\/?/, '').split('/'); return [p[0] || 'cases', ...p.slice(1)]; };
  U.route = route;
  let curKey = '', leave = null;
  U.render = keep => {
    let [k, ...a] = route(); if (!P[k]) { k = 'cases'; a = []; }
    const key = [k, ...a].join('/'), y = scrollY;
    if (leave) { leave(); leave = null; }
    if (U.hold) { U.hold = false; }
    const main = $('#main'); main.innerHTML = P[k].html(...a); main.dataset.page = k;
    leave = P[k].mount ? P[k].mount(main, ...a) || null : null;
    const navk = k === 'case' ? 'cases' : k === 'battle' ? 'battles' : k;
    $$('[data-nav]').forEach(e => { e.classList.toggle('on', e.dataset.nav === navk); if (e.dataset.nav === navk) e.setAttribute('aria-current', 'page'); else e.removeAttribute('aria-current'); });
    $('#drawer').classList.remove('on'); if (!$('#modal').classList.contains('on')) document.body.classList.remove('noscroll');
    scrollTo(0, keep || key === curKey ? y : 0); curKey = key; U.flush();
  };
  U.go = h => { if (location.hash === h) U.render(); else location.hash = h; };
  U.theme = () => { const o = E.s.opt.theme, d = o === 'system' ? matchMedia('(prefers-color-scheme: dark)').matches : o === 'dark'; document.documentElement.dataset.theme = d ? 'dark' : 'light'; $('meta[name=theme-color]').content = d ? '#101216' : '#f3f1ec'; };
  act.fav = (id, el, ev) => { E.favT(id); U.snd('click'); $$(`[data-a="fav|${id}"]`).forEach(b => { const on = E.s.fav.includes(id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };

  U.live = () => {
    const host = $('#lives'), add = (d, quiet) => {
      const it = D.I[d.i], e = document.createElement('a'); e.className = `lv-i r${it.r} ${d.me ? 'me' : ''}`; e.href = d.c && D.C[d.c] ? '#/case/' + d.c : '#/';
      e.innerHTML = `${Art.img(d.i)}<span><b>${it.name}</b><small>${U.esc(d.who)}</small></span>`; e.title = `${it.wn} ${it.name}`;
      if (quiet) e.style.animation = 'none'; host.prepend(e); while (host.children.length > 16) host.lastChild.remove();
    };
    const rnd = () => { const w = D.CASES.filter(c => c.price < 30000), c = w[Math.floor(Math.random() * w.length)]; let b = null; for (let k = 0; k < 3; k++) { const i = E.ticketItem(c, Math.random()).i; if (!b || D.I[i].v > D.I[b].v) b = i; } return { i: b, c: c.id, who: t('bt.bot', D.BOTS[Math.floor(Math.random() * D.BOTS.length)]) }; };
    for (let k = 0; k < 14; k++) add(rnd(), true);
    const loop = () => { if (!document.hidden) add(rnd()); setTimeout(loop, 3500 + Math.random() * 5000); };
    setTimeout(loop, 4000);
    U.liveMe = (x, c) => { if (D.I[x.i].r >= 2) add({ i: x.i, c, who: E.s.name || t('bt.you'), me: true }); };
  };

  document.addEventListener('click', ev => {
    const el = ev.target.closest('[data-a]'); if (!el || el.disabled) return;
    const [k, ...a] = el.dataset.a.split('|'); if (el.closest('a') && el.tagName !== 'A') { ev.preventDefault(); ev.stopPropagation(); }
    if (act[k]) { if (!['close', 'drawer'].includes(k)) U.snd('click'); act[k](...a, el, ev); }
  });
  U.skips = []; let skipAt = 0;
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') { if ($('#modal').classList.contains('on')) U.close(); else if ($('#drawer').classList.contains('on')) act.drawer(); }
    if (ev.key === 'Tab' && $('#modal').classList.contains('on')) { const f = $$('#modal button, #modal input, #modal select, #modal a').filter(e => !e.disabled && e.offsetParent); if (!f.length) return; const i = f.indexOf(document.activeElement); if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); } else if (!ev.shiftKey && i === f.length - 1) { ev.preventDefault(); f[0].focus(); } }
    if (ev.code === 'Space' && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) && !$('#rst, #gift')) {
      if (Date.now() - skipAt < 450 || (!ev.repeat && U.skips.some(f => f()) && (skipAt = Date.now()))) return ev.preventDefault();
      if (route()[0] === 'case' && act.space && !$('#modal').classList.contains('on') && !/^(BUTTON|A)$/.test(document.activeElement.tagName)) { ev.preventDefault(); if (!ev.repeat) act.space(); }
    }
  });
})();
