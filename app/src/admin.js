(() => {
  const { E, Art, t, U, act, P } = CC, { $, ic, pr, num, esc } = U;
  const A = { list: null, q: '', err: '', sel: null };
  const isAdmin = () => !!(window.NF && NF.user && NF.user.admin);
  CC.isAdmin = isAdmin;

  CC.grants = list => {
    let sum = 0, all = 0;
    for (const g of list) if (g.id > (E.s.adm || 0)) { const b = E.s.bal; E.s.bal = Math.max(0, b + g.amount); E.s.adm = g.id; sum += E.s.bal - b; if (g.kind === 'all') all += E.s.bal - b; }
    E.save();
    if (all > 0 && !$('#gift')) { sum -= all; CC.giftShow(all); }
    if (!sum) return;
    U.snd(sum > 0 ? 'coin' : 'lose'); U.toast(t(sum > 0 ? 'adm.got' : 'adm.lost', num(Math.abs(sum))), sum > 0 ? 'plus' : 'minus', sum > 0 ? 'gold' : 'bad'); U.flush();
  };

  const BOX = '<svg class="gf-box" viewBox="0 0 160 160" aria-hidden="true"><g class="gf-base"><path d="M26 72h108v66a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10z" fill="#8a4fe0"/><path d="M26 72h108v14H26z" fill="#5d2fa8"/><path d="M68 72h24v76H68z" fill="#f7c52b"/></g><g class="gf-lid"><path d="M80 48C62 8 22 22 44 46M80 48c18-40 58-26 36-2" fill="none" stroke="#f7c52b" stroke-width="11" stroke-linecap="round"/><rect x="18" y="46" width="124" height="30" rx="9" fill="#a66bff"/><path d="M66 46h28v30H66z" fill="#ffd95e"/></g></svg>';
  CC.giftShow = (n, done) => {
    if ($('#gift')) return;
    const calm = E.s.opt.calm || matchMedia('(prefers-reduced-motion: reduce)').matches, e = document.createElement('div'); e.id = 'gift'; e.className = calm ? 'calm open' : ''; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-label', t('gf.t'));
    const coins = calm ? '' : Array.from({ length: 34 }, () => { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.5, d = 130 + Math.random() * 300; return `<i style="--x:${Math.round(Math.cos(a) * d)}px;--y:${Math.round(Math.sin(a) * d)}px;--r:${Math.round(Math.random() * 900 - 450)}deg;--d:${Math.round(Math.random() * 350)}ms;--s:${(0.7 + Math.random() * 0.9).toFixed(2)}">${U.coin}</i>`; }).join('');
    const rain = calm ? '' : Array.from({ length: 22 }, () => `<i style="left:${Math.round(Math.random() * 100)}%;--d:${Math.round(Math.random() * 2600)}ms;--s:${(0.5 + Math.random() * 0.8).toFixed(2)}">${U.coin}</i>`).join('');
    e.innerHTML = `<div class="gf-rain">${rain}</div><div class="gf-in"><div class="gf-art"><i class="gf-ray"></i><i class="gf-glow"></i>${BOX}<div class="gf-coins">${coins}</div></div><div class="gf-t"><em>${t('gf.k')}</em><h2>${t('gf.t')}</h2><div class="gf-n">${U.coin}<b>+${num(calm ? n : 0)}</b></div><button class="btn pri lg" type="button">${t('gf.go')}</button></div></div>`;
    document.body.append(e); document.body.classList.add('noscroll');
    const b = e.querySelector('button'), last = document.activeElement, tm = [];
    let shut = false;
    const key = ev => { if (ev.key === 'Escape' || ev.key === 'Tab') { ev.preventDefault(); ev.stopPropagation(); if (ev.key === 'Escape') close(); else b.focus(); } };
    const close = () => { if (shut) return; shut = true; tm.forEach(clearTimeout); removeEventListener('keydown', key, true); e.classList.add('out'); if (!$('#modal').classList.contains('on') && !$('#rst')) document.body.classList.remove('noscroll'); U.snd('coin'); setTimeout(() => { e.remove(); if (last && last.isConnected) last.focus({ preventScroll: true }); U.flush(); if (done) done(); }, 260); };
    addEventListener('keydown', key, true); b.onclick = close;
    if (calm) { U.snd('w3'); b.focus(); return; }
    U.snd('start');
    for (const ms of [350, 650, 950, 1250]) tm.push(setTimeout(() => U.snd('tick'), ms));
    tm.push(setTimeout(() => {
      e.classList.add('open'); U.snd('w4'); U.burst(['#f7c52b', '#a66bff', '#3ddc84', '#fff'], 200); b.focus({ preventScroll: true });
      const t0 = performance.now(), el = e.querySelector('.gf-n b'), f = () => { const k = Math.min(1, Math.max(0, (performance.now() - t0 - 300) / 1300)); el.textContent = '+' + num(k < 1 ? Math.round(n * (1 - Math.pow(1 - k, 3)) / 100) * 100 : n); if (k < 1 && e.isConnected) requestAnimationFrame(f); }; f();
      tm.push(setTimeout(() => U.snd('coin'), 1650));
    }, 1500));
  };

  CC.resetShow = done => {
    const e = document.createElement('div'); e.id = 'rst'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-label', t('rst.t'));
    e.innerHTML = `<div class="rs-b"><i class="rs-ray"></i><i class="rs-ring"></i><img src="assets/icon.svg" alt=""><em>${t('rst.k')}</em><h2>${t('rst.t')}</h2><p>${t('rst.s')}</p><div class="wel-c">${U.coin}<b>150</b></div><button class="btn pri lg" type="button">${t('rst.go')}</button></div>`;
    document.body.append(e); document.body.classList.add('noscroll');
    const b = e.querySelector('button'), key = ev => { if (ev.key === 'Escape' || ev.key === 'Tab') { ev.preventDefault(); ev.stopPropagation(); if (ev.key === 'Escape') close(); else b.focus(); } };
    let shut = false;
    const close = () => { if (shut) return; shut = true; removeEventListener('keydown', key, true); e.classList.add('out'); document.body.classList.remove('noscroll'); setTimeout(() => { e.remove(); if (done) done(); }, 260); };
    addEventListener('keydown', key, true); b.onclick = close; b.focus();
    setTimeout(() => { U.snd('w4'); U.burst(['#f7c52b', '#ff8a3d', '#e84bd0', '#fff'], 170); }, 350);
  };

  const since = s => s < 3600 ? Math.max(1, Math.round(s / 60)) + ' min' : s < 86400 ? Math.round(s / 3600) + ' h' : Math.round(s / 86400) + (CC.lang() === 'fr' ? ' j' : ' d');
  const rows = () => {
    const q = A.q.trim().toLowerCase();
    return (A.list || []).filter(x => !q || (x.name + ' ' + x.google).toLowerCase().includes(q)).map(x => `<div class="adr ${x.on ? 'on' : ''}">${Art.avatar(x.name || x.google || 'You', 40)}<div class="ad-n"><b>${esc(x.name || x.google || '?')}</b><small>${esc(x.google)} · ${t('adm.lvl', x.lvl)} · ${t('adm.opened', x.opened.toLocaleString(CC.lang()))}</small></div><span class="ad-s"><i></i>${x.on ? t('adm.now') : x.ago === null ? t('adm.never') : t('adm.ago', since(x.ago))}</span><span class="ad-b">${pr(x.bal)}${x.due ? `<small>${t('adm.due', (x.due > 0 ? '+' : '-') + num(Math.abs(x.due)))}</small>` : ''}</span><button class="btn sm" data-a="admgive|${x.id}" type="button">${t('adm.give')}</button></div>`).join('') || U.empty(A.list ? t('adm.all') + ' 0' : '...', '');
  };
  const top = () => { const l = A.list || [], box = (a, b) => `<div class="stx"><small>${a}</small><b>${b}</b></div>`; return box(t('adm.on'), l.filter(x => x.on).length) + box(t('adm.all'), l.length) + box(t('adm.sum'), pr(l.reduce((a, x) => a + x.bal, 0))); };
  const paint = () => { if (U.route()[0] !== 'admin') return; $('#adtop').innerHTML = top(); $('#adlist').innerHTML = rows(); };
  const load = async () => { try { A.list = (await NF.admin({ op: 'list' })).list; paint(); } catch (e) { U.toast(t('adm.err'), 'x', 'bad'); } };
  P.admin = {
    html: () => isAdmin() ? U.head(t('adm.t'), t('adm.s')) + `<div class="stg" id="adtop">${top()}</div><section class="panel"><h2>${t('adm.all')}</h2><label class="srch ad-q">${ic('search')}<input id="adq" type="search" placeholder="${t('adm.find')}" aria-label="${t('adm.find')}" value="${esc(A.q)}"></label><div id="adlist">${rows()}</div></section><section class="panel"><h2>${t('gf.adm')}</h2><p class="mut">${t('gf.adm.s')}</p><div class="row"><label class="fld gf-f"><small>${t('adm.amt')}</small><input id="gfv" type="number" min="1" step="1" inputmode="numeric" value="100"></label><button class="btn pri" data-a="admall" type="button">${ic('rewards')}${t('gf.adm')}</button><button class="btn" data-a="admallprev" type="button">${t('gf.prev')}</button></div></section><section class="panel"><h2>${t('adm.reset')}</h2><p class="mut">${t('adm.reset.s')}</p><div class="row"><button class="btn danger" data-a="admreset" type="button">${t('adm.reset')}</button><button class="btn" data-a="admprev" type="button">${t('adm.prev')}</button></div></section>` : '',
    mount: () => { if (!isAdmin()) { location.hash = '#/'; return; } $('#adq').oninput = e => { A.q = e.target.value; $('#adlist').innerHTML = rows(); }; load(); const iv = setInterval(() => { if (!document.hidden) load(); }, 10000); return () => clearInterval(iv); }
  };
  const gfv = () => { const v = Math.round(Number($('#gfv').value) * 100); if (!(v > 0) || v > 1e9) { $('#gfv').focus(); return 0; } return v; };
  act.admallprev = () => { const v = gfv(); if (v) CC.giftShow(v); };
  act.admall = () => {
    const v = gfv(); if (!v) return;
    U.confirm(t('gf.adm'), t('gf.q', num(v), (A.list || []).length), t('adm.add'), async () => { try { const r = await NF.admin({ op: 'giveall', amount: v }); U.toast(t('gf.ok', r.n), 'check', 'gold'); load(); } catch (e) { U.toast(t('adm.err'), 'x', 'bad'); } });
  };
  act.admprev = () => CC.resetShow();
  act.admgive = id => {
    const x = A.list.find(q => q.id === id); if (!x) return;
    A.sel = id;
    U.modal(`<h2>${esc(x.name || x.google)}</h2><p class="mut">${pr(x.bal)}</p><label class="fld"><small>${t('adm.amt')}</small><input id="adv" type="number" min="1" step="1" inputmode="numeric"></label><div class="row end ad-go"><button class="btn danger" data-a="admdo|-1" type="button">${ic('minus')}${t('adm.sub')}</button><button class="btn pri" data-a="admdo|1" type="button">${ic('plus')}${t('adm.add')}</button></div>`, 'sm');
    $('#adv').focus();
  };
  act.admdo = async k => {
    const v = Math.round(Number($('#adv').value) * 100);
    if (!(v > 0) || v > 1e11) { $('#adv').focus(); return; }
    try { await NF.admin({ op: 'give', id: A.sel, amount: v * Number(k) }); U.close(); U.toast(t('adm.ok'), 'check', 'gold'); load(); } catch (e) { U.toast(t('adm.err'), 'x', 'bad'); }
  };
  act.admreset = () => {
    U.modal(`<h2>${t('adm.reset')}</h2><p class="mut">${t('adm.reset.s')}</p><label class="fld"><small>${t('adm.reset.q')}</small><input id="adc" autocomplete="off" maxlength="5"></label><div class="row end ad-go"><button class="btn danger" id="adcb" data-a="admresetgo" type="button" disabled>${t('adm.reset')}</button></div>`, 'sm');
    $('#adc').oninput = e => { $('#adcb').disabled = e.target.value.trim().toUpperCase() !== 'RESET'; }; $('#adc').focus();
  };
  act.admresetgo = async () => { $('#adcb').disabled = true; try { await NF.admin({ op: 'reset', confirm: 'RESET' }); try { localStorage.removeItem('casecade.account'); } catch (e) { } location.hash = '#/'; location.reload(); } catch (e) { U.toast(t('adm.err'), 'x', 'bad'); } };
})();
