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
  return A;
})();
