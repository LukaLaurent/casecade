const fs = require('fs'), path = require('path');
const API = 'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/';
const WEARS = ['Factory New', 'Minimal Wear', 'Field-Tested', 'Well-Worn', 'Battle-Scarred'];
const SNIPE = ['AWP', 'SSG 08', 'SCAR-20', 'G3SG1'];
const CLS = { Pistols: 'pistol', SMGs: 'smg', Heavy: 'heavy', Equipment: 'heavy', Rifles: 'rifle', Knives: 'blade', Gloves: 'gloves' };
const RAR = { 'Consumer Grade': 0, 'Industrial Grade': 0, 'Mil-Spec Grade': 1, Restricted: 2, Classified: 3, Covert: 4, Extraordinary: 5, Contraband: 5 };
const get = async (u, h) => { const r = await fetch(u, { headers: h || {} }); if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); };
const pre = l => l.reduce((a, b) => { let k = 0; while (k < a.length && a[k] === b[k]) k++; return a.slice(0, k); });

(async () => {
  const [skins, crates, list] = await Promise.all([get(API + 'skins.json'), get(API + 'crates.json'), get('https://api.skinport.com/v1/items?app_id=730&currency=EUR', { 'Accept-Encoding': 'br' })]);
  const P = new Map();
  for (const x of list) {
    if (!x.suggested_price) continue;
    let v = x.suggested_price;
    if (x.min_price && x.quantity >= 5) v = Math.max(x.min_price * 0.9, Math.min(x.min_price * 1.3, v));
    P.set(x.market_hash_name + '#' + (x.version || ''), Math.max(3, Math.round(v * 100)));
  }
  const five = (name, ver) => {
    const a = WEARS.map(w => P.get(`${name} (${w})#${ver}`) || 0);
    if (!a.some(Boolean)) return 0;
    return a.map((v, k) => { for (let d = 0; !v; d++) v = a[k + d] || a[k - d] || 0; return v; });
  };
  const out = [], seen = new Set(), ids = new Map(), short = new Set();
  for (const s of skins) {
    if (!s.pattern || s.min_float === null) continue;
    const ver = s.phase || '', key = s.name + '#' + ver;
    if (seen.has(key)) { ids.set(s.id, [...ids].find(([k]) => k !== s.id && ids.get(k)[1] === key)?.[1] || null); continue; }
    const p = five(s.name, ver);
    if (!p) continue;
    const st = s.stattrak ? five(s.name.startsWith('★') ? s.name.replace('★', '★ StatTrak™') : 'StatTrak™ ' + s.name, ver) : 0;
    const id = s.id.replace('skin-', '').slice(0, 8);
    if (short.has(id)) throw new Error('id ' + id);
    const gold = s.category.name === 'Knives' || s.category.name === 'Gloves';
    short.add(id); seen.add(key); ids.set(s.id, [id, key]);
    out.push({ id, w: s.weapon.name, c: SNIPE.includes(s.weapon.name) ? 'sniper' : CLS[s.category.name], n: s.pattern.name.replace(s.weapon.name + ' ', '').replace(/["<>]/g, '') + (ver ? ' ' + ver : ''), r: gold ? 5 : RAR[s.rarity.name], lo: s.min_float, hi: s.max_float, p, st, img: s.image });
  }
  const base = out.map(x => x.img).filter(x => x.includes('/image/i0Co')), px = pre(base), px2 = pre(out.map(x => x.img));
  const cs = crates.filter(c => c.type === 'Case').map(c => {
    const own = l => [...new Set((l || []).map(x => ids.get(x.id)).filter(Boolean).map(x => x[0]))];
    const n = c.name.replace(/ Case(?= \d|$)/, '').replace(/ Weapon/, '').replace(/^CS:GO$/, 'CS:GO 1');
    return [c.id.replace('crate-', 'c'), n, c.image.slice(px2.length), c.first_sale_date.replace(/[/-]/g, '.').split('.').map(x => x.padStart(2, '0')).join('-'), own(c.contains), own(c.contains_rare)];
  }).sort((a, b) => b[3].localeCompare(a[3]));
  const ws = [...new Set(out.map(x => x.w + '|' + x.c))];
  const rows = out.map(x => [x.id, ws.indexOf(x.w + '|' + x.c), x.n, x.r, x.lo, x.hi, x.p, x.st, x.img.startsWith(px) ? x.img.slice(px.length) : '!' + x.img.slice(px2.length)]);
  const o = { at: new Date().toISOString().slice(0, 10), px, px2, ws };
  fs.writeFileSync(path.join(__dirname, '..', 'src', 'skins.js'), `(r => { const S = ${JSON.stringify(o).slice(0, -1)},"cases":[\n${cs.map(x => JSON.stringify(x)).join(',\n')}],"skins":[\n${rows.map(x => JSON.stringify(x)).join(',\n')}]};\nif (typeof module !== 'undefined') module.exports = S; else r.CC.RAW = S; })(typeof window !== 'undefined' ? window : globalThis);\n`);
  const f = path.join(__dirname, '..', 'src', 'skins.js'), D = require('../src/data.js');
  let txt = fs.readFileSync(f, 'utf8');
  for (const c of cs) txt = txt.replace(JSON.stringify(c), () => JSON.stringify(c.concat(D.C[c[0]].price)));
  fs.writeFileSync(f, txt);
  console.log(out.length, 'skins', cs.length, 'cases', cs.map(c => c[1] + ' ' + c[4].length + '+' + c[5].length).join(', '));
})();
