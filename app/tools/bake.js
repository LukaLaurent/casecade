const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..'), PORT = 5281;
for (const k of ['cases']) fs.mkdirSync(path.join(APP, 'assets', k), { recursive: true });
const PAGE = `<!DOCTYPE html><meta charset="utf-8"><body><p id="p">0</p><script>window.CC={}</script><script src="/skins.js"></script><script src="/data.js"></script><script src="/draw.js"></script><script>
(async()=>{const D=CC.D,jobs=[],seen=new Set();
const all=D.CASES.concat(D.FREE).filter(c=>!c.img);D.LABCOLS.forEach(col=>D.SHAPES.forEach(shape=>all.push({col,shape})));
all.forEach(c=>{const k=D.caseKey(c);if(!seen.has(k)){seen.add(k);jobs.push(['cases/'+k,()=>CC.Draw.caseSvg(c),420,300])}});
let n=0;for(const [name,svg,w,h] of jobs){const u=URL.createObjectURL(new Blob([svg()],{type:'image/svg+xml'})),im=new Image();im.src=u;await im.decode();const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);const b=await new Promise(r=>c.toBlob(r,'image/webp',.86));await fetch('/save/'+name,{method:'POST',body:b});URL.revokeObjectURL(u);p.textContent=++n+' / '+jobs.length}p.textContent='done '+n})()
</script>`;
http.createServer((q, r) => {
  const m = q.method === 'POST' && q.url.match(/^\/save\/(cases\/[\w-]+)$/);
  if (m) { const b = []; q.on('data', c => b.push(c)); q.on('end', () => { fs.writeFileSync(path.join(APP, 'assets', m[1] + '.webp'), Buffer.concat(b)); r.end(); }); return; }
  const f = { '/skins.js': 'src/skins.js', '/data.js': 'src/data.js', '/draw.js': 'tools/draw.js' }[q.url];
  r.writeHead(200, { 'Content-Type': f ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' }); r.end(f ? fs.readFileSync(path.join(APP, f)) : PAGE);
}).listen(PORT, '127.0.0.1', () => console.log('Open http://localhost:' + PORT + ' to draw every image again'));
