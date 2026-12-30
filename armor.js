/* Armaria: dracmas, molduras da Armadura de Deus e o guerreiro da jornada */
window.Armor = (()=>{
document.body.insertAdjacentHTML('afterbegin', '<svg id="armorDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>\n  <linearGradient id="gBronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".25" stop-color="#c98b4a"/><stop offset=".5" stop-color="#6e4217"/><stop offset=".72" stop-color="#e0a860"/><stop offset="1" stop-color="#7a4a1c"/></linearGradient>\n  <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d0"/><stop offset=".22" stop-color="#f7c948"/><stop offset=".48" stop-color="#9a6508"/><stop offset=".7" stop-color="#ffe08a"/><stop offset="1" stop-color="#8a5a08"/></linearGradient>\n  <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#b9c3cd"/><stop offset=".5" stop-color="#55606b"/><stop offset=".74" stop-color="#e3e9ef"/><stop offset="1" stop-color="#6b7682"/></linearGradient>\n  <linearGradient id="gIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9ced4"/><stop offset=".3" stop-color="#6c737b"/><stop offset=".55" stop-color="#2f343a"/><stop offset=".8" stop-color="#9aa1a8"/><stop offset="1" stop-color="#3b4046"/></linearGradient>\n  <linearGradient id="gLeather" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b6338"/><stop offset=".5" stop-color="#5e3419"/><stop offset="1" stop-color="#3a1f0d"/></linearGradient>\n  <linearGradient id="gWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4a1f"/><stop offset=".2" stop-color="#a86d34"/><stop offset=".21" stop-color="#5b3616"/><stop offset=".22" stop-color="#9b622c"/><stop offset=".45" stop-color="#b47a3d"/><stop offset=".46" stop-color="#5b3616"/><stop offset=".47" stop-color="#8f5a28"/><stop offset=".7" stop-color="#a86d34"/><stop offset=".71" stop-color="#5b3616"/><stop offset=".72" stop-color="#9b622c"/><stop offset="1" stop-color="#7a4a1f"/></linearGradient>\n  <linearGradient id="gBlade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8893"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".55" stop-color="#9aa5b0"/><stop offset="1" stop-color="#e8edf2"/></linearGradient>\n  <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b57"/><stop offset=".5" stop-color="#c0392b"/><stop offset="1" stop-color="#6e140b"/></linearGradient>\n  <radialGradient id="gRivet" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#b9c3cd"/><stop offset="1" stop-color="#2f343a"/></radialGradient>\n  <radialGradient id="gRivetG" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#f5b83d"/><stop offset="1" stop-color="#5e3d05"/></radialGradient>\n  <radialGradient id="gPhoto" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#9fd8d0"/><stop offset="1" stop-color="#3f6f8f"/></radialGradient>\n  <linearGradient id="gSkinS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9784d"/><stop offset=".45" stop-color="#f2c49b"/><stop offset=".7" stop-color="#e0a97e"/><stop offset="1" stop-color="#a7663f"/></linearGradient>\n  <radialGradient id="gFace" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#f7d0a8"/><stop offset=".7" stop-color="#e3aa7f"/><stop offset="1" stop-color="#b9784d"/></radialGradient>\n  <linearGradient id="gTunic" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5e140d"/><stop offset=".4" stop-color="#a8352a"/><stop offset=".6" stop-color="#8e2b22"/><stop offset="1" stop-color="#4e100a"/></linearGradient>\n  <linearGradient id="gShield" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a0d08"/><stop offset=".35" stop-color="#8e2b22"/><stop offset=".55" stop-color="#b8443a"/><stop offset="1" stop-color="#3a0d08"/></linearGradient>\n  <filter id="fSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".55"/></filter>\n  <clipPath id="cPh"><circle cx="120" cy="120" r="66"/></clipPath>\n  <path id="pRing" d="M120 120 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0"/>\n  <path id="pRingT" d="M120 120 m-86 0 a86 86 0 1 1 172 0"/>\n</defs></svg>');
const C = 120;
const pol = (r,a) => [C + r*Math.cos(a), C + r*Math.sin(a)];
const around = (n, r, fn, off=0) => Array.from({length:n}, (_,i)=>{ const a = off + i/n*Math.PI*2; const [x,y] = pol(r,a); return fn(x,y,a*180/Math.PI,i); }).join('');
const rivet = (x,y,r=5,g='gRivet') => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="rgba(0,0,0,.5)" stroke-width=".8"/>`;
const ring = (r,w,g) => `<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="url(#${g})" stroke-width="${w}" filter="url(#fSh)"/><circle cx="${C}" cy="${C}" r="${r+w/2-1}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><circle cx="${C}" cy="${C}" r="${r-w/2+1}" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="1.6"/>`;
const word = (txt, size=11) => `<text font-family="Cinzel,serif" font-weight="800" font-size="${size}" letter-spacing="3" fill="url(#gGold)" stroke="rgba(0,0,0,.45)" stroke-width=".5"><textPath href="#pRingT" startOffset="50%" text-anchor="middle">${txt}</textPath></text>`;
const photoRim = `<circle cx="${C}" cy="${C}" r="66" fill="none" stroke="rgba(0,0,0,.6)" stroke-width="3"/>`;
const crest = (x0, y0, n, hMin, hVar) => Array.from({length:n},(_,i)=>{const x=x0+i*3.2, h=hMin+Math.sin(i/(n-1)*Math.PI)*hVar; return `<path d="M${x} ${y0}c-2 ${-h/2} 4 ${-h} 6 ${-h}" stroke="url(#gRed)" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;}).join('');
const swords = (y0) => `<g transform="translate(120 120) scale(1.28) translate(-120 -120)">` + [-1,1].map(s=>`<g transform="rotate(${s*45} 120 120)"><path d="M114 ${y0}h12l4 150h-20z" fill="url(#gBlade)" stroke="#3d4650" stroke-width="1.5"/><path d="M120 ${y0+6}v140" stroke="#7d8893" stroke-width="1.5"/><rect x="94" y="${y0+150}" width="52" height="10" rx="4" fill="url(#gGold)" stroke="#5e3d05"/><rect x="114" y="${y0+160}" width="12" height="40" rx="5" fill="url(#gLeather)" stroke="#2c170a"/><circle cx="120" cy="${y0+206}" r="9" fill="url(#gGold)" stroke="#5e3d05"/></g>`).join('') + '</g>';

/* cada moldura: [atrás da foto, na frente da foto] */
const FR = {
  none: ['', ''],
  cinto: ['', ring(80,22,'gLeather') +
    `<circle cx="${C}" cy="${C}" r="89" fill="none" stroke="#e9c48f" stroke-width="1.4" stroke-dasharray="4 4" opacity=".8"/><circle cx="${C}" cy="${C}" r="71" fill="none" stroke="#e9c48f" stroke-width="1.4" stroke-dasharray="4 4" opacity=".8"/>` +
    around(12, 80, (x,y)=>rivet(x,y,3.2,'gRivetG'), .26) +
    `<g filter="url(#fSh)"><rect x="96" y="178" width="48" height="40" rx="7" fill="url(#gBronze)" stroke="#4a2c0e" stroke-width="2"/><rect x="106" y="186" width="28" height="24" rx="4" fill="#3a1f0d" stroke="#ffd9a0" stroke-width="1.5"/><rect x="117" y="180" width="6" height="36" rx="2" fill="url(#gBronze)" stroke="#4a2c0e"/></g>`],
  calcado: ['', ring(80,20,'gLeather') +
    around(18, 80, (x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a+90})"><path d="M-9 -11l18 22M9 -11l-18 22" stroke="#2c170a" stroke-width="5" stroke-linecap="round"/><path d="M-9 -11l18 22M9 -11l-18 22" stroke="url(#gLeather)" stroke-width="3.2" stroke-linecap="round"/></g>`) +
    [-1,1].map(s=>`<g filter="url(#fSh)"><circle cx="${C+s*80}" cy="${C}" r="11" fill="url(#gBronze)" stroke="#4a2c0e" stroke-width="2"/><circle cx="${C+s*80}" cy="${C}" r="5" fill="#3a1f0d"/></g>`).join('') +
    `<g filter="url(#fSh)" transform="translate(120 200)"><path d="M-24 6c8-16 40-16 48 0l-6 8h-36z" fill="url(#gBronze)" stroke="#4a2c0e" stroke-width="2"/><path d="M-30 -2c-8-8-6-18 4-14M30 -2c8-8 6-18-4-14" stroke="url(#gBronze)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`],
  couraca: ['', ring(78,26,'gBronze') +
    around(30, 78, (x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a+90})" d="M-8 -12h16v10a8 9 0 0 1-16 0z" fill="url(#gBronze)" stroke="#4a2c0e" stroke-width="1.3"/>`) +
    around(30, 70, (x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a+90})" d="M-7 -8h14v6a7 7 0 0 1-14 0z" fill="url(#gBronze)" stroke="#4a2c0e" stroke-width="1.1"/>`, Math.PI/30) +
    `<circle cx="${C}" cy="${C}" r="93" fill="none" stroke="url(#gBronze)" stroke-width="4"/>` + around(16, 93, (x,y)=>rivet(x,y,3.4,'gRivetG')) +
    `<g filter="url(#fSh)" transform="translate(120 22)"><path d="M-26 0h52l-6 30c-6 8-34 8-40 0z" fill="url(#gBronze)" stroke="#4a2c0e" stroke-width="2"/><path d="M0 4v24M-14 8c4 10 24 10 28 0" stroke="#4a2c0e" stroke-width="2" fill="none"/></g>`],
  escudo: [`<circle cx="${C}" cy="${C}" r="96" fill="url(#gWood)" filter="url(#fSh)"/><circle cx="${C}" cy="${C}" r="96" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="20"/>`,
    ring(92,12,'gIron') + ring(74,8,'gIron') + around(20, 92, (x,y)=>rivet(x,y,4.2)) +
    [0,1,2,3].map(i=>{ const [x,y]=pol(83,i*Math.PI/2+Math.PI/4); return `<g filter="url(#fSh)"><circle cx="${x}" cy="${y}" r="10" fill="url(#gIron)" stroke="#1d2024" stroke-width="1.5"/>${rivet(x,y,3.5)}</g>`; }).join('') +
    `<g filter="url(#fSh)" transform="translate(120 20)"><path d="M0 -14c10 12 12 22 0 30c-12-8-10-18 0-30z" fill="#ff9f43" stroke="#8a3d07" stroke-width="2"/><path d="M0 -4c4 6 4 10 0 14c-4-4-4-8 0-14z" fill="#fff3c4"/></g>`],
  capacete: ['', ring(80,16,'gSteel') + ring(92,5,'gSteel') + around(24, 86, (x,y)=>rivet(x,y,2.6)) +
    `<g filter="url(#fSh)"><path d="M62 44c8-38 108-38 116 0c-18-14-98-14-116 0z" fill="url(#gSteel)" stroke="#2f343a" stroke-width="2"/><path d="M70 42c14-8 86-8 100 0" stroke="#2f343a" stroke-width="1.5" fill="none"/>` + crest(86, 20, 22, 26, 16) +
    `<rect x="112" y="14" width="16" height="10" rx="2" fill="url(#gSteel)" stroke="#2f343a"/></g>` +
    [-1,1].map(s=>`<path filter="url(#fSh)" d="M${C+s*78} 86c${s*22} 10 ${s*24} 50 ${s*6} 74c${-s*6}-14 ${-s*8}-40 ${-s*6}-74z" fill="url(#gSteel)" stroke="#2f343a" stroke-width="2"/>`).join('')],
  espada: [`<g filter="url(#fSh)">${swords(4)}</g>`,
    ring(82,20,'gSteel') + word('ESPADA DO ESPÍRITO', 11) + around(4, 82, (x,y)=>rivet(x,y,4.5,'gRivetG'), Math.PI/4)],
  completa: [`<g filter="url(#fSh)">${swords(0)}</g>`,
    ring(84,22,'gGold') + ring(100,6,'gGold') + word('VISTAM TODA A ARMADURA DE DEUS', 9.5) +
    around(26, 96, (x,y,a,i)=>`<path transform="translate(${x} ${y}) rotate(${a + (i%2?60:120)})" d="M0 0c6-6 14-6 18 0c-6 6-14 6-18 0z" fill="url(#gGold)" stroke="#5e3d05" stroke-width=".8"/>`) +
    around(12, 84, (x,y)=>rivet(x,y,3.6,'gRivetG')) +
    `<g filter="url(#fSh)"><path d="M70 36c8-36 92-36 100 0c-16-12-84-12-100 0z" fill="url(#gGold)" stroke="#5e3d05" stroke-width="2"/>${crest(90, 16, 20, 22, 14)}</g>` +
    `<g filter="url(#fSh)" transform="translate(120 214)"><path d="M-30 -8h60l-8 22h-44z" fill="url(#gGold)" stroke="#5e3d05" stroke-width="2"/><path d="M0 -4l4 8h-8z" fill="#c0392b"/></g>` +
    `<g class="sheen" style="transform-origin:120px 120px"><path d="M120 34a86 86 0 0 1 60 25" stroke="rgba(255,255,255,.85)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`]
};

/* o soldado da jornada: guerreiro que veste cada peça comprada */
const limb = (pts) => { /* membro afinado: lista de [x,y,largura] */
  const L = [], R = [];
  pts.forEach((p,i)=>{ const q = pts[Math.min(i+1,pts.length-1)], o = pts[Math.max(i-1,0)]; let dx = q[0]-o[0], dy = q[1]-o[1]; const n = Math.hypot(dx,dy)||1; dx/=n; dy/=n;
    L.push([p[0]-dy*p[2]/2, p[1]+dx*p[2]/2]); R.push([p[0]+dy*p[2]/2, p[1]-dx*p[2]/2]); });
  const e = pts[pts.length-1], st = pts[0];
  return `M${L.map(p=>p.join(' ')).join(' L')} A${e[2]/2} ${e[2]/2} 0 0 0 ${R[R.length-1].join(' ')} L${R.reverse().map(p=>p.join(' ')).join(' L')} A${st[2]/2} ${st[2]/2} 0 0 0 ${L[0].join(' ')}Z`; };
const soldier = (own, gold, fem) => {
  const has = k => gold || own.has(k);
  const MET = gold ? 'gGold' : 'gBronze', STL = gold ? 'gGold' : 'gSteel', IRN = gold ? 'gGold' : 'gIron', RV = gold ? 'gRivetG' : 'gRivet';
  const shield = has('escudo'), sword = has('espada');
  const aw = fem ? [19,14,10] : [23,17,12], lw = fem ? [23,16,11] : [27,18,12];
  const armR = limb([[fem?84:82,116,aw[0]],[fem?74:72,170,aw[1]],[69,216,aw[2]]]);
  const armL = shield ? limb([[fem?156:158,116,aw[0]],[172,166,aw[1]],[164,204,aw[2]]]) : limb([[fem?156:158,116,aw[0]],[fem?166:168,170,aw[1]],[171,216,aw[2]]]);
  const legA = (x1,x2,x3) => limb([[x1,204,lw[0]],[x2,264,lw[1]],[x3,318,lw[2]]]);
  const HAIR = '#2e1a0e';
  const foot = (x,s) => `<path d="M${x-7} 316c-2 8 ${s<0?-14:2} 14 ${s<0?-22:20} 14h${s<0?28:-6}c2-6 0-12-4-16z" fill="url(#gSkinS)" stroke="#8a5434" stroke-width="1.2"/>`;
  const sandal = (x,s) => `<path d="M${x+(s<0?-26:-8)} 330h${s<0?34:32}l2 4h-${s<0?38:36}z" fill="#3a1f0d"/>` +
    [0,1,2,3,4,5].map(i=>`<path d="M${x-8} ${312-i*9}l16 6M${x+8} ${312-i*9}l-16 6" stroke="url(#gLeather)" stroke-width="2.6" stroke-linecap="round"/>`).join('') +
    `<path d="M${x-10} 322l${s<0?-10:10} 6M${x-2} 324l${s<0?-12:12} 6" stroke="url(#gLeather)" stroke-width="2.6" stroke-linecap="round"/>`;
  const leg = (cls, x1,x2,x3, s) => `<g class="${cls}"><path d="${legA(x1,x2,x3)}" fill="url(#gSkinS)" stroke="#8a5434" stroke-width="1.2"/>
     <path d="M${x2-6} 262c4 4 8 4 12 0" stroke="#9a5f3a" stroke-width="1.6" fill="none" opacity=".7"/><path d="M${x2-3} 274c-2 14 0 26 2 34" stroke="rgba(255,235,210,.35)" stroke-width="3" fill="none"/>
     ${foot(x3,s)}${has('calcado') ? sandal(x3,s) : ''}</g>`;
  const hand = (x,y) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="9" fill="url(#gSkinS)" stroke="#8a5434" stroke-width="1.2"/>`;
  const lantern = (x,y,sz=1) => `<g transform="translate(${x} ${y}) scale(${sz})"><circle cx="0" cy="18" r="20" fill="rgba(255,210,110,.28)"/><path d="M0 -6v8" stroke="#2b2b2b" stroke-width="1.6"/><path d="M-8 2h16l-2 4h-12z" fill="url(#gBronze)"/><rect x="-7" y="6" width="14" height="20" rx="3" fill="#ffd76a" stroke="#5e3d05" stroke-width="1.6"/><path d="M0 10c3 4 3 7 0 10c-3-3-3-6 0-10z" fill="#fff6d0"/><path d="M-8 26h16l-3 4h-10z" fill="url(#gBronze)"/></g>`;
  return `<svg viewBox="0 0 240 344" role="img" aria-label="Guerreiro da jornada">
  <ellipse cx="120" cy="334" rx="66" ry="8" fill="rgba(0,0,0,.5)"/>
  ${gold ? `<path d="M80 110c-22 70-26 150-18 214h116c8-64 4-144-18-214z" fill="url(#gRed)"/><path d="M96 130c-8 60-10 120-6 190M144 130c8 60 10 120 6 190M120 124v196" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none"/>` : ''}
  <g class="lg">${leg('lg1',104,98,96,-1)}${leg('lg2',136,142,144,1)}</g>
  <g class="bd">
    ${fem ? `<path d="M93 58c-8 34-8 62 0 84c10 6 44 6 54 0c8-22 8-50 0-84c-6-30-48-30-54 0z" fill="${HAIR}"/>${has('capacete') ? `<path d="M142 66c18 8 24 40 14 78" stroke="${HAIR}" stroke-width="12" fill="none" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<path d="M${148+i*1.6} ${82+i*12}l8 4" stroke="#5a3a22" stroke-width="2"/>`).join('')}` : ''}` : ''}
    <!-- túnica -->
    ${fem ? `<path d="M86 108c12-8 56-8 68 0l6 30c-4 30-8 50-6 62l12 54c-30 9-80 9-110 0l12-54c2-12-2-32-6-62z" fill="url(#gTunic)" stroke="#4e120c" stroke-width="1.6"/>
      <path d="M100 206l-8 46M113 208l-3 48M127 208l3 48M140 206l8 46" stroke="rgba(0,0,0,.28)" stroke-width="2" fill="none"/>`
    : `<path d="M84 108c12-8 60-8 72 0l6 30c-4 30-6 52-4 62l6 34c-26 8-66 8-92 0l6-34c2-10 0-32-4-62z" fill="url(#gTunic)" stroke="#4e120c" stroke-width="1.6"/>
    <path d="M98 206l-4 26M112 208l-1 28M128 208l1 28M142 206l4 26" stroke="rgba(0,0,0,.28)" stroke-width="2" fill="none"/>`}
    <!-- braços -->
    <path d="${armR}" fill="url(#gSkinS)" stroke="#8a5434" stroke-width="1.2"/><path d="M78 124c-4 14-6 26-6 38" stroke="rgba(255,235,210,.4)" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="${armL}" fill="url(#gSkinS)" stroke="#8a5434" stroke-width="1.2"/>
    <path d="M70 112c4-6 16-8 22-2l-4 20c-8-2-14-6-18-18zM170 112c-4-6-16-8-22-2l4 20c8-2 14-6 18-18z" fill="url(#gTunic)" stroke="#4e120c" stroke-width="1.2"/>
    ${has('couraca') ? `<g filter="url(#fSh)"><path d="M86 104c14-8 54-8 68 0l4 34c-2 30-8 48-12 60h-52c-4-12-10-30-12-60z" fill="url(#${MET})" stroke="#3a2208" stroke-width="2"/>
      ${fem ? `<path d="M120 112v80M100 170c12 7 28 7 40 0M96 120c8 6 16 8 24 8s16-2 24-8" stroke="rgba(50,25,5,.45)" stroke-width="2" fill="none" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<circle cx="${104+i*8}" cy="186" r="1.8" fill="url(#gRivetG)"/>`).join('')}`
      : `<path d="M96 130c8 12 20 12 23 2M144 130c-8 12-20 12-23 2M120 136v54M106 158c8 3 20 3 28 0M108 174c7 3 17 3 24 0" stroke="rgba(50,25,5,.55)" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}
      <path d="M94 112c6 10 10 30 8 56" stroke="rgba(255,255,255,.45)" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="120" cy="104" rx="14" ry="4" fill="rgba(0,0,0,.45)"/>
      ${[0,1,2].map(i=>`<path d="M${66+i*2} ${108+i*7}c6-12 22-14 28-6l-2 7c-8-4-18-2-26-1z" fill="url(#${MET})" stroke="#3a2208" stroke-width="1.3"/><path d="M${174-i*2} ${108+i*7}c-6-12-22-14-28-6l2 7c8-4 18-2 26-1z" fill="url(#${MET})" stroke="#3a2208" stroke-width="1.3"/>`).join('')}</g>` : ''}
    ${has('cinto') ? `<g filter="url(#fSh)"><path d="M88 192c20 6 44 6 64 0v14c-20 6-44 6-64 0z" fill="url(#gLeather)" stroke="#1f1005" stroke-width="1.5"/>
      ${[0,1,2,3,4,5].map(i=>`<rect x="${92+i*10}" y="${195+Math.abs(2.5-i)*.6}" width="7" height="8" rx="1" fill="url(#${MET})" stroke="#3a2208" stroke-width=".8"/>`).join('')}
      ${[0,1,2,3].map(i=>`<path d="M${109+i*7} 206h5v${30-Math.abs(1.5-i)*3}h-5z" fill="url(#gLeather)" stroke="#1f1005" stroke-width="1"/>${[0,1,2].map(j=>`<circle cx="${111.5+i*7}" cy="${212+j*8}" r="1.9" fill="url(#gRivetG)"/>`).join('')}<rect x="${108.5+i*7}" y="${232-Math.abs(1.5-i)*3}" width="6" height="5" rx="1" fill="url(#${MET})"/>`).join('')}
      ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${86+i*9.5} ${204+Math.abs(3.5-i)*-1}l1 20h8l-1-20z" fill="url(#gLeather)" stroke="#1f1005" stroke-width=".8" opacity="${i>2&&i<5?0:1}"/>`).join('')}</g>` : ''}
    <!-- pescoço e cabeça -->
    <path d="M110 84h20v22c-6 4-14 4-20 0z" fill="url(#gSkinS)" stroke="#8a5434" stroke-width="1.2"/><path d="M110 92c6 4 14 4 20 0" stroke="rgba(90,45,20,.45)" stroke-width="3" fill="none"/>
    <ellipse cx="100" cy="66" rx="4.5" ry="7" fill="#d9a07a" stroke="#8a5434"/><ellipse cx="140" cy="66" rx="4.5" ry="7" fill="#d9a07a" stroke="#8a5434"/>
    <path d="M101 52c0-24 38-24 38 0v18c0 14-9 24-19 25c-10-1-19-11-19-25z" fill="url(#gFace)" stroke="#8a5434" stroke-width="1.3"/>
    ${fem ? '' : `<path d="M103 74c2 12 9 20 17 21c8-1 15-9 17-21c-4 10-10 15-17 15s-13-5-17-15z" fill="rgba(110,60,30,.25)"/>`}
    ${has('capacete') ? '' : fem ? `<path d="M96 64c-5-36 52-40 48 0c-6-16-20-20-32-15c-6 6-12 10-16 15z" fill="${HAIR}"/><path d="M97 60c-3 16-1 30 4 40M143 60c3 16 1 30-4 40" stroke="${HAIR}" stroke-width="7" fill="none" stroke-linecap="round"/>` : `<path d="M98 58c-3-30 47-32 44 0c-2-10-8-15-12-16c-2 4-10 5-14 2c-4 4-12 4-14-2c-2 4-4 10-4 16z" fill="#24160c"/><path d="M104 44c4-4 10-6 14-6M122 38c6 0 12 3 15 8" stroke="#3d2716" stroke-width="2" fill="none"/>`}
    <path d="M106 56c4-3 9-3 12 0M122 56c3-3 8-3 12 0" stroke="#24160c" stroke-width="${fem?1.8:3}" fill="none" stroke-linecap="round"/>
    ${fem ? `<path d="M107 61l-2-2M110 60l-1-2.4M116 60l1-2.4M124 60l-1-2.4M130 60l1-2.4M133 61l2-2" stroke="#24160c" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="108" cy="74" rx="4" ry="2.4" fill="rgba(230,120,110,.25)"/><ellipse cx="132" cy="74" rx="4" ry="2.4" fill="rgba(230,120,110,.25)"/>` : ''}
    <ellipse cx="112" cy="63" rx="4.2" ry="2.5" fill="#fff"/><ellipse cx="128" cy="63" rx="4.2" ry="2.5" fill="#fff"/><circle cx="112.5" cy="63" r="1.9" fill="#3b2412"/><circle cx="127.5" cy="63" r="1.9" fill="#3b2412"/>
    <path d="M120 62c0 6-1 10-4 13c2 2 6 2 8 0" stroke="#9a5f3a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${fem ? `<path d="M113 83c4-2 10-2 14 0c-3 4-11 4-14 0z" fill="#b5544a" stroke="#8a3a30" stroke-width="1"/>` : `<path d="M112 84c5 2 11 2 16 0" stroke="#7a3d26" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}
    ${has('capacete') ? `<g filter="url(#fSh)">
      <path d="M94 74c-8-16-4-30 2-36" fill="none" stroke="url(#${STL})" stroke-width="7"/><path d="M146 74c8-16 4-30-2-36" fill="none" stroke="url(#${STL})" stroke-width="7"/>
      <path d="M98 56c-2-32 46-34 44 0z" fill="url(#${STL})" stroke="#252a30" stroke-width="2"/><path d="M96 54h48v6h-48z" fill="url(#${MET})" stroke="#3a2208" stroke-width="1.2"/>
      <path d="M100 60l-2 20c2 8 8 12 12 10l2-28z" fill="url(#${STL})" stroke="#252a30" stroke-width="1.6"/><path d="M140 60l2 20c-2 8-8 12-12 10l-2-28z" fill="url(#${STL})" stroke="#252a30" stroke-width="1.6"/>
      ${[[103,66],[137,66],[104,78],[136,78]].map(p=>rivet(p[0],p[1],1.6,RV)).join('')}
      <path d="M106 36c8-6 20-6 28 0" stroke="rgba(255,255,255,.55)" stroke-width="2.4" fill="none"/>
      <rect x="114" y="24" width="12" height="10" rx="2" fill="url(#${MET})" stroke="#3a2208"/>
      ${Array.from({length:30},(_,i)=>{const x=84+i*2.5, h=10+Math.sin(i/29*Math.PI)*16; return `<path d="M${x} 28c-1 ${-h/2} 2 ${-h} 3 ${-h}" stroke="url(#gRed)" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;}).join('')}</g>` : ''}
    <!-- mão direita: lanterna ou espada -->
    ${sword ? `<g filter="url(#fSh)"><path d="M70 212l-12-84c4-8 8-10 10-10s4 4 6 10l2 84z" fill="url(#gBlade)" stroke="#3d4650" stroke-width="1.2"/><path d="M68 206l-6-80" stroke="#8d97a3" stroke-width="1.2"/>
      <path d="M56 212h28l-2 6h-24z" fill="url(#gGold)" stroke="#5e3d05"/>${hand(70,222)}<rect x="66" y="228" width="8" height="10" rx="2" fill="url(#gLeather)"/><circle cx="70" cy="242" r="5" fill="url(#gGold)" stroke="#5e3d05"/></g>
      ${lantern(96,204,.8)}` : `${hand(69,224)}${lantern(69,230)}`}
    <!-- braço esquerdo: escudo -->
    ${shield ? `<g filter="url(#fSh)"><path d="M182 126c26 0 40 30 40 74s-14 74-40 74s-40-30-40-74s14-74 40-74z" fill="${gold?'url(#gGold)':'url(#gShield)'}" stroke="url(#${IRN})" stroke-width="6"/>
      <path d="M182 136c18 0 30 28 30 64s-12 64-30 64" stroke="rgba(255,255,255,.18)" stroke-width="4" fill="none"/>
      <path d="M182 134v132M146 200h72" stroke="url(#${IRN})" stroke-width="3.5" opacity=".9"/>
      <circle cx="182" cy="200" r="13" fill="url(#${STL})" stroke="#252a30" stroke-width="1.6"/><circle cx="178" cy="196" r="4" fill="rgba(255,255,255,.7)"/>
      <path d="M182 152c9 10 10 18 0 26c-10-8-9-16 0-26z" fill="#ff9f43" stroke="#8a3d07" stroke-width="1.6"/><path d="M182 160c4 5 4 9 0 13c-4-4-4-8 0-13z" fill="#fff3c4"/>
      ${Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2; return rivet(182+38*Math.cos(a), 200+71*Math.sin(a), 2.2, RV);}).join('')}</g>` : hand(171,224)}
  </g></svg>`;
};

const coin = () => `<svg viewBox="0 0 100 100" aria-hidden="true" class="dr"><circle cx="50" cy="50" r="46" fill="url(#gCoin)" stroke="#2f343a" stroke-width="4"/><circle cx="50" cy="50" r="36" fill="none" stroke="#f4f7fa" stroke-width="2" stroke-dasharray="3 4"/><path d="M50 24c7 9 6 16 0 21c-6-5-7-12 0-21z" fill="#fff3c4" stroke="#c0730b" stroke-width="2.5"/><path d="M30 58c6 8 34 8 40 0l-3-5H33z" fill="#3b4046"/></svg>`;
document.querySelector('#armorDefs defs').insertAdjacentHTML('beforeend', '<radialGradient id="gCoin" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9c3cd"/><stop offset="1" stop-color="#4b5560"/></radialGradient>');
const PIECES = [
  {k:'cinto', n:'Cinto da Verdade', v:'Efésios 6:14', d:'Couro curtido com costura dupla e fivela de bronze.', p:100, r:'comum'},
  {k:'calcado', n:'Calçado da Paz', v:'Efésios 6:15', d:'Sandálias de legionário trançadas até a canela.', p:120, r:'comum'},
  {k:'couraca', n:'Couraça da Justiça', v:'Efésios 6:14', d:'Peitoral de bronze esculpido com ombreiras.', p:140, r:'rara'},
  {k:'escudo', n:'Escudo da Fé', v:'Efésios 6:16', d:'Escudo com aro de ferro e a chama da fé.', p:160, r:'rara'},
  {k:'capacete', n:'Capacete da Salvação', v:'Efésios 6:17', d:'Elmo de aço com penacho vermelho.', p:180, r:'epica'},
  {k:'espada', n:'Espada do Espírito', v:'Efésios 6:17', d:'Gládio na mão; a lanterna vai para o cinto.', p:200, r:'epica'}];
const RAR = {comum:['Comum','#e0a860'], rara:['Rara','#7fb6ff'], epica:['Épica','#c58bff'], lend:['Lendária','#ffd76a']};
const TITLES = ['Recruta','Soldado','Soldado','Guerreiro','Guerreiro','Capitão','Soldado de Cristo'];
const ANCHOR = {cinto:[120,200], calcado:[120,312], couraca:[120,140], escudo:[182,200], capacete:[120,44], espada:[64,170], completa:[120,170]};
/* moldura em volta de um avatar do app, ocupando a mesma caixa */
const frameSVG = (k, layer) => `<svg class="${layer}${k==='completa'&&layer==='fr'?' glow':''}" viewBox="-16 -26 272 272" aria-hidden="true">${FR[k][layer==='bk'?0:1]}</svg>`;
const wrap = (avHtml, k, size, lv) => !k || !FR[k] ? avHtml : `<span class="frw${lv>1?' lv'+lv:''}" style="--s:${size}px">${frameSVG(k,'bk')}${avHtml}${frameSVG(k,'fr')}</span>`;
/* guerreiro: em escala própria, com brilho na peça nova */
let FEM = false;
const warrior = (own, gold, fresh, fem) => { const set = new Set(own||[]); let s = soldier(set, gold, fem === undefined ? FEM : fem);
  if(fresh){ const a = ANCHOR[fresh] || ANCHOR.completa;
    s = s.replace('</svg>', `<g class="pcfx" style="transform-origin:${a[0]}px ${a[1]}px"><circle cx="${a[0]}" cy="${a[1]}" r="26" fill="none" stroke="#ffe08a" stroke-width="5"/>${[0,1,2,3,4,5].map(i=>{const t=i/6*Math.PI*2;return `<path d="M${a[0]+34*Math.cos(t)} ${a[1]+34*Math.sin(t)}l4 -10l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4z" fill="#fff6d0"/>`;}).join('')}</g></svg>`).replace('<svg ', '<svg class="morph" '); }
  return s; };
const TITLESF = ['Recruta','Soldada','Soldada','Guerreira','Guerreira','Capitã','Guerreira de Cristo'];
const title = n => (FEM ? TITLESF : TITLES)[Math.max(0,Math.min(6,n))];

/* forja: tela de revelação da peça */
document.body.insertAdjacentHTML('beforeend', `<div id="arForge" role="dialog" aria-label="Nova peça da armadura"><div class="box"><div class="duo"><div class="fa" id="arFa"></div><div class="fs" id="arFs"></div></div><div class="k" id="arFk"></div><h2 id="arFh"></h2><p id="arFp"></p><button id="arFok">Continuar</button></div></div><canvas id="arSparks"></canvas>`);
const cv = document.getElementById('arSparks'), g2 = cv.getContext('2d'); let P = [], raf = null;
const sparks = () => { cv.width = innerWidth*devicePixelRatio; cv.height = innerHeight*devicePixelRatio; const x = innerWidth/2, y = innerHeight*.36;
  for(let i=0;i<160;i++){ const a=Math.random()*Math.PI*2, v=3+Math.random()*9; P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,l:40+Math.random()*40,c:['#ffd76a','#ff9f43','#fff3c4'][i%3]}); }
  const loop = () => { g2.setTransform(1,0,0,1,0,0); g2.clearRect(0,0,cv.width,cv.height); g2.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
    P.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=.18; p.vx*=.98; p.l--; g2.globalAlpha=Math.max(0,p.l/70); g2.fillStyle=p.c; g2.fillRect(p.x,p.y,3,3); });
    P = P.filter(p=>p.l>0); raf = P.length ? requestAnimationFrame(loop) : (g2.setTransform(1,0,0,1,0,0), g2.clearRect(0,0,cv.width,cv.height), null); };
  if(!raf) loop(); };
let AC; const tone = (f,st,d,v=.1,ty='triangle') => { if(typeof soundOn!=='undefined' && !soundOn) return; try{ AC = AC || new (window.AudioContext||window.webkitAudioContext)(); const o=AC.createOscillator(), g=AC.createGain(); o.type=ty; o.frequency.value=f; g.gain.setValueAtTime(0,AC.currentTime+st); g.gain.linearRampToValueAtTime(v,AC.currentTime+st+.01); g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+st+d); o.connect(g).connect(AC.destination); o.start(AC.currentTime+st); o.stop(AC.currentTime+st+d+.05); }catch(e){} };
const clang = () => { [180,361,543,905].forEach((f,i)=>tone(f,0,1.2-i*.2,.08,'square')); tone(1200,.02,.6,.05,'sine'); [523,659,784,1046].forEach((f,i)=>tone(f,.55+i*.12,.5,.09)); };
const forge = (k, own, gold, photoHtml) => new Promise(ok=>{
  const it = PIECES.find(p=>p.k===k), full = k==='completa';
  document.getElementById('arFa').innerHTML = wrap(photoHtml, k, 220);
  document.getElementById('arFs').innerHTML = warrior(own, gold, k);
  document.getElementById('arFk').textContent = full ? 'LENDÁRIA · ARMADURA COMPLETA' : `${RAR[it.r][0].toUpperCase()} · ${it.v}`;
  document.getElementById('arFh').textContent = full ? 'Armadura de Deus' : it.n;
  document.getElementById('arFp').textContent = full ? (FEM ? 'Você vestiu toda a armadura: agora é uma Guerreira de Cristo (2 Timóteo 2:3).' : 'Você vestiu toda a armadura: agora é um Soldado de Cristo (2 Timóteo 2:3).') + ' O troféu fica para sempre no quadro de conquistas.' : `${it.d} Já está na sua foto e no seu guerreiro da jornada.`;
  const f = document.getElementById('arForge'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); clang(); setTimeout(sparks, 700);
  document.getElementById('arFok').onclick = ()=>{ f.classList.remove('on'); ok(); };
});
const tone2 = tone;
return {PIECES, RAR, title, wrap, warrior, forge, coin, tone:tone2, rivet, setFem: v => { FEM = !!v; }, get fem(){ return FEM; }};
})();
