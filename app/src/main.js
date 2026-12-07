(() => {
  const { D, E, t, U, act } = CC, { $ } = U;
  const log = (level, msg) => { if (location.hostname === 'localhost') fetch('/api/log', { method: 'POST', body: JSON.stringify({ level, msg }) }).catch(() => { }); };
  addEventListener('error', e => log('error', `${e.message} ${e.filename}:${e.lineno}`));
  addEventListener('unhandledrejection', e => log('error', String(e.reason && e.reason.stack || e.reason)));
  E.init(NF.store);
  NF.ack = () => E.s.adm || 0; NF.onGrants = CC.grants;
  U.theme(); U.shell(); U.live(); U.render();
  addEventListener('hashchange', () => { if ($('#modal').classList.contains('on')) U.close(); U.render(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', U.theme);
  setInterval(() => U.top(), 20000);
  CC.welcome = () => {
    U.modal(`<div class="wel"><img src="assets/icon.svg" alt=""><h2>${t('wel.t')}</h2><div class="wel-c">${U.coin}<b>${D.START / 100}</b></div><p class="mut">${t('wel.s')}</p><label class="fld"><small>${t('wel.name')}</small><input id="wn" maxlength="14" value="" placeholder="${t('bt.you')}"></label><button class="btn pri lg" data-a="welgo" type="button">${t('wel.go')}</button></div>`, 'sm');
    U.onClose = () => { U.shell(); U.render(true); };
    $('#wn').onkeydown = e => { if (e.key === 'Enter') act.welgo(); };
  };
  act.welgo = () => { E.s.name = $('#wn').value.trim().slice(0, 14); E.s.met = 1; E.save(); U.snd('coin'); U.close(); };
  const hello = () => { if (NF.grants && NF.grants.length) CC.grants(NF.grants); if (!E.s.met) { E.s.met = 1; E.save(); CC.welcome(); } };
  if (NF.wasReset) CC.resetShow(() => { NF.resetSeen(); hello(); }); else hello();
  log('info', 'start ' + D.VERSION);
})();
