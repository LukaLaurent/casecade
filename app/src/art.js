CC.Art = (() => {
  const A = {}, D = CC.D;
  const shade = (c, f) => '#' + [1, 3, 5].map(k => Math.round(parseInt(c.substr(k, 2), 16) * f).toString(16).padStart(2, '0')).join('');
  A.url = id => D.I[id].img + '/256fx192f';
  A.img = (id, cls = '', lazy = true) => `<img class="art ${cls}" src="${A.url(id)}" width="618" height="321" alt="" draggable="false" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;
  const keep = new Map();
  A.preload = ids => ids.forEach(id => { if (!keep.has(id)) { const i = new Image(); i.src = A.url(id); keep.set(id, i); i.decode().catch(() => { }); } });
  A.caseUrl = c => c.img ? c.img + '/256fx192f' : `assets/cases/${D.caseKey(c)}.webp`;
  A.caseArt = (c, hero = true) => `<div class="cart ${c.img ? 'real' : ''}" style="--a:${c.col[0]};--b:${c.col[1]}"><i class="cart-glow"></i><img class="cart-box" src="${A.caseUrl(c)}" width="420" height="300" alt="" draggable="false" decoding="async" loading="lazy">${hero && !c.img ? A.img(c.hero, 'cart-hero') : ''}</div>`;
  A.avatar = (name, size = 36) => {
    const h = D.hash(name), a = D.AV[h % 8], b = D.AV[(h >> 4) % 8 === h % 8 ? (h % 8 + 3) % 8 : (h >> 4) % 8];
    let cells = '';
    for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) if ((h >> (x * 5 + y + 2)) & 1) { cells += `<rect x="${x * 8 + 6}" y="${y * 8 + 6}" width="8" height="8"/>`; if (x < 2) cells += `<rect x="${(4 - x) * 8 + 6}" y="${y * 8 + 6}" width="8" height="8"/>`; }
    return `<svg class="ava" width="${size}" height="${size}" viewBox="0 0 52 52" aria-hidden="true"><rect width="52" height="52" rx="14" fill="${shade(a, 0.35)}"/><g fill="${a}">${cells}</g></svg>`;
  };
  A.bot = (name, size = 36) => {
    const c = D.AV[D.hash(name) % 8];
    return `<svg class="ava botava" width="${size}" height="${size}" viewBox="0 0 52 52" aria-hidden="true"><rect width="52" height="52" rx="14" fill="#2a3040"/><path d="M26 7v8" stroke="#9aa5b8" stroke-width="3"/><circle cx="26" cy="8" r="4" fill="${c}"/><rect x="5" y="23" width="6" height="12" rx="3" fill="#7d889c"/><rect x="41" y="23" width="6" height="12" rx="3" fill="#7d889c"/><rect x="9" y="14" width="34" height="30" rx="9" fill="#c3cbd8"/><rect x="13" y="19" width="26" height="12" rx="6" fill="#171b25"/><circle cx="20" cy="25" r="3.5" fill="${c}"/><circle cx="32" cy="25" r="3.5" fill="${c}"/><path d="M18 37h16M22 34.500v5M26 34.500v5M30 34.500v5" stroke="#5c6679" stroke-width="2"/></svg>`;
  };
  return A;
})();
