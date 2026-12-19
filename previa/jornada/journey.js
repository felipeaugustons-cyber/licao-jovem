/* Jornada: mapa do trimestre (gerado a partir da prévia aprovada) */
window.Journey=(()=>{
const DAYS=['Sáb','Dom','Seg','Ter','Qua','Qui','Sex'];
const IMG=['https://asset.imagine.art/processed/203eb184-a63c-45d8-bec1-99d3a6dd5062','https://asset.imagine.art/processed/f9429de2-8cee-44c9-97f9-899e53cde70c','https://asset.imagine.art/processed/42b772fe-b88e-49be-b208-adf9992bac0d','https://asset.imagine.art/processed/b532a8b4-d4df-40a5-ac05-7145665ea5ce','https://asset.imagine.art/processed/3966da6f-c3de-40f9-8577-44ed8512eaf4','https://asset.imagine.art/processed/4b39fe68-d929-40e2-99ee-aa203b404dd8'];
const PLACE=['Mar da Galileia','Deserto da Judeia','Jardim do Getsêmani','Campos de Belém','Rio Jordão','Monte das Oliveiras'];
const NJ='https://asset.imagine.art/processed/23697f5b-23f6-4517-88ff-64b49b184cef';
const BIOMES=[
  {g:['#9ccf6a','#5c9a3e'],side:'#5a4632',deco:'forest'},{g:['#f0d48a','#c99a52'],side:'#8a5a2b',deco:'desert'},
  {g:['#b9c7d8','#7d8fa8'],side:'#4f5565',deco:'mount'},{g:['#a7d98a','#4f9a6a'],side:'#4b5a3a',deco:'lake'},
  {g:['#6fb26a','#2f6f45'],side:'#3e3326',deco:'forest'},{g:['#d6e38a','#8aa84a'],side:'#5e5230',deco:'mount'}];
let LESSONS=[], NW=1, ND=7;

const W=360,H=600,GAP=56,TH=34;
const PTS=[[70,175],[190,150],[300,215],[235,310],[115,340],[250,440],[170,505]], GATE=[70,548];
const nodeXY=i=>{const L=Math.floor(i/7),d=i%7;return[PTS[d][0],PTS[d][1]+L*(H+GAP)]};
const gateXY=L=>[GATE[0],GATE[1]+L*(H+GAP)];
const RES={};let done=0,missed=0,keepFog=-1,justBuilt=-1,RETURNING=false;
const svg=document.getElementById('map');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const noise=(()=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),d=x.createImageData(160,160);
  for(let i=0;i<d.data.length;i+=4){const v=120+Math.random()*135;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=38}x.putImageData(d,0,0);return c.toDataURL()})();
const rnd=(L,k)=>{const s=Math.sin(L*91.7+k*13.3)*43758.5;return s-Math.floor(s)};
const nearPath=(x,y,y0)=>PTS.some(p=>Math.hypot(p[0]-x,p[1]+y0-y)<52)||(y-y0<120&&x>90)||(Math.hypot(GATE[0]-x,GATE[1]+y0-y)<60);
function tree(x,y,s=1){return`<g data-y="${y}" transform="translate(${x},${y}) scale(${s})"><ellipse cx="6" cy="22" rx="18" ry="6" fill="rgba(0,0,0,.28)"/><rect x="-3" y="6" width="6" height="16" rx="2" fill="#5b3a22"/>
  <circle cx="-7" cy="2" r="11" fill="url(#leafD)"/><circle cx="7" cy="2" r="11" fill="url(#leafD)"/><circle cy="-8" r="13" fill="url(#leaf)"/></g>`}
function mount(x,y,s=1,snow=true){return`<g data-y="${y}" transform="translate(${x},${y}) scale(${s})"><ellipse cy="4" rx="40" ry="8" fill="rgba(0,0,0,.25)"/><path d="M-38 4L0-48L38 4Z" fill="url(#rockL)"/><path d="M0-48L38 4L6 4Z" fill="rgba(0,0,0,.22)"/>
  ${snow?'<path d="M-11-33L0-48L11-33L5-29L0-34L-5-29Z" fill="#fff"/>':''}</g>`}
function dune(x,y){return`<g data-y="${y}"><path d="M${x-40} ${y+8}Q${x-6} ${y-18} ${x+40} ${y+8}Z" fill="url(#sand)"/><path d="M${x-6} ${y-10}Q${x+14} ${y-6} ${x+40} ${y+8}" stroke="rgba(120,70,20,.35)" stroke-width="3" fill="none"/></g>`}
function rock(x,y){return`<g data-y="${y}" transform="translate(${x},${y})"><ellipse cy="5" rx="11" ry="4" fill="rgba(0,0,0,.25)"/><path d="M-10 4Q-12-6-2-9Q10-8 10 3Z" fill="#8b8f99"/><path d="M-4-7Q4-9 8-2" stroke="#c9ccd4" stroke-width="2" fill="none"/></g>`}
function deco(L,b){const y0=L*(H+GAP),o=[];
  if(b.deco==='lake'){const x=270,y=y0+540;o.push({y:0,s:`<ellipse cx="${x}" cy="${y+3}" rx="64" ry="25" fill="#6b5a3a" opacity=".5"/><ellipse cx="${x}" cy="${y}" rx="60" ry="22" fill="url(#water)"/><path class="water-sh" d="M${x-36} ${y-4}q10-4 20 0M${x+6} ${y+6}q10-4 20 0" stroke="rgba(255,255,255,.8)" stroke-width="2" fill="none"/>`})}
  for(let k=0;k<16;k++){const x=18+rnd(L,k)*324,y=y0+110+rnd(L,k+40)*(H-150);if(nearPath(x,y,y0))continue;
    const s=b.deco==='forest'?tree(x,y,.8+rnd(L,k+9)*.5):b.deco==='desert'?(k%3?dune(x,y):rock(x,y)):b.deco==='mount'?(k%2?mount(x,y,.6+rnd(L,k)*.5,!b.gold):rock(x,y)):(k%2?tree(x,y,.8):rock(x,y));
    o.push({y,s});}
  return o.sort((a,c)=>a.y-c.y).map(d=>d.s).join('');}
function tufts(L,b){const y0=L*(H+GAP),c=b.deco==='desert'?'#9a7a3a':b.gold?'#b08a3a':'#3f7a32',o=[];
  for(let k=0;k<26;k++){const p=PTS[k%7],a=rnd(L,k+70)*6.28,r=30+rnd(L,k+90)*22,x=p[0]+Math.cos(a)*r,y=y0+p[1]+Math.sin(a)*r*.6;
    o.push(`<path d="M${x-4} ${y}q1-7 2 0M${x} ${y}q1-9 2 0M${x+4} ${y}q1-6 2 0" stroke="${c}" stroke-width="1.6" fill="none" opacity=".8"/>`)}
  return o.join('')}
function curve(a,b){const mx=(a[0]+b[0])/2+(b[1]-a[1])*.22,my=(a[1]+b[1])/2-(b[0]-a[0])*.22;return`M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`}
const SEQ=[];function buildSeq(){SEQ.length=0;for(let L=0;L<NW;L++){for(let d=0;d<7;d++)SEQ.push({t:'n',i:L*7+d,xy:nodeXY(L*7+d)});SEQ.push({t:'g',L,xy:gateXY(L)})}}
function platform(st,label,star){const top={p:'url(#gold)',f:'url(#stoneLit)',x:'url(#stoneDark)',now:'url(#stoneLit)'}[st];
  return`<ellipse cy="14" rx="30" ry="10" fill="rgba(0,0,0,.35)"/><path d="M-24 0V8A24 9 0 0 0 24 8V0Z" fill="${st==='p'?'#a8741c':st==='x'?'#3a2a33':'#5d606b'}"/>
  <ellipse rx="24" ry="9" fill="${top}" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/>
  ${st==='x'?'<path d="M-10-3l6 3-4 4 7 1" stroke="#1a0f14" stroke-width="2" fill="none"/>':''}
  <text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="${st==='p'?'#5a3a00':st==='x'?'#f0b0b0':'#2b2a35'}">${star?'★ ':''}${label}</text>`}
function render(){
  recomputeMedals();
  const cur=Math.floor(Math.min(done,ND-1)/7),o=[];
  o.push(`<defs>
    <pattern id="noise" width="160" height="160" patternUnits="userSpaceOnUse"><image href="${noise}" width="160" height="160"/></pattern>
    <radialGradient id="sun" cx=".2" cy=".1" r="1"><stop offset="0" stop-color="#fff7d6" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="leaf" cx=".35" cy=".3"><stop offset="0" stop-color="#8fd26a"/><stop offset="1" stop-color="#2f7a3a"/></radialGradient>
    <radialGradient id="leafD" cx=".35" cy=".3"><stop offset="0" stop-color="#5fae52"/><stop offset="1" stop-color="#1f5a2c"/></radialGradient>
    <linearGradient id="rockL" x1="0" x2="1"><stop offset="0" stop-color="#a9adb8"/><stop offset="1" stop-color="#6f7480"/></linearGradient>
    <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dca0"/><stop offset="1" stop-color="#c98f45"/></linearGradient>
    <radialGradient id="water" cx=".4" cy=".3"><stop offset="0" stop-color="#9fe3f2"/><stop offset="1" stop-color="#2a7fb0"/></radialGradient>
    <radialGradient id="stoneLit" cx=".35" cy=".3"><stop offset="0" stop-color="#fbf0d6"/><stop offset="1" stop-color="#b8a07a"/></radialGradient>
    <radialGradient id="stoneDark" cx=".35" cy=".3"><stop offset="0" stop-color="#6a5060"/><stop offset="1" stop-color="#2e2230"/></radialGradient>
    <radialGradient id="gold" cx=".35" cy=".3"><stop offset="0" stop-color="#fff4c2"/><stop offset="1" stop-color="#e2a12a"/></radialGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#f5b83d" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
    <radialGradient id="csh"><stop offset="0" stop-color="#0b1a2a" stop-opacity=".22"/><stop offset="1" stop-color="#0b1a2a" stop-opacity="0"/></radialGradient>
    <linearGradient id="robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a66c4"/><stop offset="1" stop-color="#3a3878"/></linearGradient>
    <linearGradient id="seam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b1f" stop-opacity=".95"/><stop offset=".09" stop-color="#0d0b1f" stop-opacity="0"/><stop offset=".91" stop-color="#0d0b1f" stop-opacity="0"/><stop offset="1" stop-color="#0d0b1f" stop-opacity=".95"/></linearGradient>
    <clipPath id="headClip"><circle r="13"/></clipPath>
    <radialGradient id="lamp"><stop offset="0" stop-color="#fff3c4" stop-opacity=".75"/><stop offset=".5" stop-color="#ffd76a" stop-opacity=".25"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
    <linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07060f" stop-opacity=".97"/><stop offset=".8" stop-color="#1b1430" stop-opacity=".85"/><stop offset="1" stop-color="#1b1430" stop-opacity="0"/></linearGradient>
    ${LESSONS.map(l=>`<linearGradient id="bg${l.n}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${l.b.g[0]}"/><stop offset="1" stop-color="${l.b.g[1]}"/></linearGradient>`).join('')}</defs>`);
  LESSONS.forEach((l,L)=>{const y0=L*(H+GAP), img=IMG[L%IMG.length];
    o.push(`<g><rect x="-6" y="${y0-GAP/2-2}" width="${W+12}" height="${H+GAP+4}" fill="#0d0b1f"/>
      <image href="${img}" x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP}" preserveAspectRatio="xMidYMid slice"/>
      <rect x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP}" fill="url(#seam)"/>
      <rect x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP}" fill="url(#vig)"/>
      <text x="112" y="${y0+18}" class="pl" fill="#ffd76a">${PLACE[L%PLACE.length].toUpperCase()}</text>
      <text x="112" y="${y0+44}" class="wt" fill="#fff" stroke="rgba(0,0,0,.55)" stroke-width="4" style="paint-order:stroke">Lição ${l.n}${l.title?' · '+esc(l.title):''}</text>
      <foreignObject x="112" y="${y0+52}" width="${W-128}" height="62"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 12px/1.35 Inter,sans-serif;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.9)">${esc(l.story)}</div></foreignObject></g>`);});
  { const y0=NW*(H+GAP), fin=done>=ND-1;
    o.push(`<g class="nj"><rect x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP+40}" fill="#0d0b1f"/>
      <image href="${NJ}" x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP+40}" preserveAspectRatio="xMidYMid slice"/>
      <rect x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP+40}" fill="url(#seam)"/>
      ${fin?'':`<rect x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP+40}" fill="rgba(13,11,31,.45)"/>`}
      <text x="${W/2}" y="${y0+H-70}" text-anchor="middle" class="pl" fill="#ffd76a">FIM DO TRIMESTRE</text>
      <text x="${W/2}" y="${y0+H-30}" text-anchor="middle" class="njt" fill="#fff" stroke="rgba(80,50,0,.6)" stroke-width="5" style="paint-order:stroke">NOVA JERUSALÉM</text>
      <text x="${W/2}" y="${y0+H-6}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" style="paint-order:stroke" stroke="rgba(0,0,0,.6)" stroke-width="3">“Eis que faço novas todas as coisas.” Ap 21:5</text></g>`); }
  for(let k=0;k<SEQ.length-1;k++){const a=SEQ[k],b=SEQ[k+1];
    const reached=(b.t==='n'?b.i<=done:b.L*7+7<=done)&&!(a.t==='g'&&a.L===keepFog-1);if(!reached)continue;
    const d=curve(a.xy,b.xy),nw=(b.t==='n'&&b.i===justBuilt)||(b.t==='g'&&b.L*7+7===justBuilt);
    o.push(`<g class="trail" data-k="${k}">${[['#1c130b',30,''],['#6e5c46',24,''],['#9c8a6c',18,'7 3'],['#c9b48c',10,'4 6'],['#efdcae',2.5,'2 12']].map(([c,w,da],j)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="${j>1?'butt':'round'}" ${da?`stroke-dasharray="${da}"`:''} ${nw&&j<2?'class="trail-new"':''} ${nw&&j>=2?'class="trail-fade"':''}/>`).join('')}</g>`);}
  LESSONS.forEach((l,L)=>{const [x,y]=gateXY(L),open=done>=L*7+7,fin=L===NW-1;if(done<L*7+6)return;
    const win=open?'#ffe9a8':'#55607e';
    o.push(`<g transform="translate(${x},${y})">${open?`<circle cy="-20" r="62" fill="url(#halo)"/>`:''}<ellipse cy="10" rx="46" ry="11" fill="rgba(0,0,0,.35)"/>
      <rect x="-30" y="-34" width="60" height="44" fill="#efe6d6"/><rect x="18" y="-34" width="12" height="44" fill="#d9cdb8"/>
      <path d="M-36-32L0-58L36-32Z" fill="#8a3b2e"/><path d="M0-58L36-32H26Z" fill="rgba(0,0,0,.2)"/>
      <rect x="-9" y="-80" width="18" height="26" fill="#efe6d6"/><path d="M-12-78L0-96L12-78Z" fill="#8a3b2e"/>
      <circle cy="-68" r="4" fill="${win}"/>
      <path d="M-24-4V-18Q-20-24-16-18V-4Z" fill="${win}"/><path d="M16-4V-18Q20-24 24-18V-4Z" fill="${win}"/>
      <path d="M-8 10V-8Q0-17 8-8V10Z" fill="${open?'#fff3c4':'#5a3a22'}"/>
      <rect x="-20" y="14" width="40" height="13" rx="4" fill="rgba(0,0,0,.45)"/><text y="24" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">IGREJA</text>
      ${fin?'<text y="-102" text-anchor="middle" font-size="26">👑</text>':''}</g>`);});
  for(let i=0;i<=Math.min(done,ND-1);i++){const [x,y]=nodeXY(i),r=RES[i];
    const st=i<done?(r==='p'?'p':r==='x'?'x':'f'):'now';
    const m=(MEDAL_AT[i]||[]).map(x=>x[0]).join('');
    o.push(`<g transform="translate(${x},${y})"><g class="node ${i===justBuilt?'rise':''}" data-i="${i}">${st==='p'?'<circle r="34" fill="url(#halo)" opacity=".6"/>':''}
      ${platform(st,DAYS[i%7],st==='p')}${m?`<text x="20" y="-14" font-size="20">${m}</text>`:''}${i%7===6?`<text x="-34" y="-6" font-size="16">⭐</text>`:''}</g></g>`);}
  LESSONS.forEach((l,L)=>{if(L<=cur&&L!==keepFog)return;const y0=L*(H+GAP);
    o.push(`<g class="fog" data-fog="${L}"><rect x="-6" y="${y0-GAP/2}" width="${W+12}" height="${H+GAP}" fill="rgba(20,18,46,.82)"/>
      ${[0,1,2,3,4].map(k=>`<ellipse cx="${40+k*72}" cy="${y0+120+(k%2)*200}" rx="74" ry="36" fill="#c9c4ee" opacity=".22"/>`).join('')}
      <text x="${W/2}" y="${y0+H/2-6}" text-anchor="middle" font-size="40">🔒</text>
      <text x="${W/2}" y="${y0+H/2+28}" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">Vença a Lição ${LESSONS[L-1]?LESSONS[L-1].n:L} para abrir</text></g>`);});
  // escuridão: fica no começo; cada dia perdido a aproxima 3 passos
  const ei=Math.min(Math.max(0,done-2),missed*3),ey=missed?nodeXY(ei)[1]-46:-20;
  o.push(`<g id="storm"><rect x="-6" y="-230" width="${W+12}" height="${ey+250}" fill="url(#dark)"/>
    ${[0,1,2,3,4,5].map(k=>`<ellipse cx="${20+k*66}" cy="${ey-4+(k%2)*12}" rx="58" ry="26" fill="#2a2238" opacity=".95"/>`).join('')}
    <path class="bolt" d="M120 ${ey-10}l-14 26h12l-10 24 26-34h-12l10-16Z" fill="#cdb7ff"/>
    <text x="${W-16}" y="${ey+6}" text-anchor="end" fill="#cdb7ff" font-size="11" font-weight="800">escuridão</text></g>`);
  svg.innerHTML=o.join('');
  if(!HP){ const p0=nodeXY(Math.min(done,ND-1)); HP={x:p0[0],y:p0[1]}; } const nn=nextOnPath(); if(nn&&!AIM&&Math.abs(nn.xy[0]-HP.x)>2) DIR = nn.xy[0]>HP.x?1:-1;
  svg.insertAdjacentHTML('beforeend', lightSVG() + heroSVG()); updateLight();
  svg.querySelectorAll('.trail-new').forEach(p=>p.style.setProperty('--len',p.getTotalLength()));
  svg.querySelectorAll('.node').forEach(n=>n.onclick=()=>{const i=+n.dataset.i;toast(`Lição ${Math.floor(i/7)+1} · ${DAYS[i%7]}: ${i<done?{p:'dia perfeito ★',f:'dia vencido',x:'dia perdido'}[RES[i]]:'dia de hoje'}`)});
  const dist=Object.values(RES).filter(r=>r!=='x').length; document.getElementById('totD').textContent=dist;
  const ws = keepFog>0 ? done-7 : Math.floor(done/7)*7; let wk=0; for(let i=ws;i<done;i++) if(RES[i]&&RES[i]!=='x'&&RES[i]!=='s') wk++;
  document.getElementById('distN').textContent = wk+'/7'; document.getElementById('wkFill').style.width = (wk/7*100)+'%';
  document.getElementById('distDot').style.left = (wk/7*100)+'%'; document.getElementById('sunI').classList.toggle('full', wk===7);
}
/* personagem desenhado + farol que ilumina o próximo dia */
let HP=null, DIR=1, AIM=null;
let TOT=0;
function nextOnPath(){ const idx = SEQ.findIndex(q=>q.t==='n'&&q.i===Math.min(done,ND-1)); const n = SEQ[idx+1]; return n ? {xy:n.xy, node:n.t==='n'?n.i:null} : null; }
function lightSVG(){
  const wl = Math.max(0, Math.min(NW-1, Math.floor((HP.y+20)/(H+GAP)))), y0 = wl*(H+GAP), ry = y0-40, rh = H+TH+90;
  const others = LESSONS.map((l,L)=>L===wl?'':`<rect x="8" y="${L*(H+GAP)}" width="${W-16}" height="${H+TH}" rx="40" fill="#0b0d2e" opacity=".5" pointer-events="none"/>`).join('');
  const perf = Array.from({length:Math.min(done,ND)},(_,i)=>{const [x,y]=nodeXY(i);return RES[i]==='p'&&Math.floor(i/7)===wl?`<circle cx="${x}" cy="${y}" r="30" fill="url(#holeR)"/>`:''}).join('');
  return `<defs>
    <radialGradient id="holeR"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#222"/><stop offset="1" stop-color="#fff"/></radialGradient>
    <radialGradient id="glowR"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
    <linearGradient id="beamG" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d0" stop-opacity=".42"/><stop offset="1" stop-color="#ffd76a" stop-opacity=".08"/></linearGradient>
    <mask id="lm" maskUnits="userSpaceOnUse" x="-10" y="${ry}" width="${W+20}" height="${rh}">
      <rect x="-10" y="${ry}" width="${W+20}" height="${rh}" fill="#fff"/>
      <polygon id="mb1" fill="#999"/><polygon id="mb2" fill="#555"/><polygon id="mb3" fill="#1a1a1a"/>
      <ellipse id="me" fill="url(#holeR)"/><circle id="mh" r="70" fill="url(#holeR)"/>${perf}
    </mask></defs>
  ${others}<rect id="night" x="-10" y="${ry}" width="${W+20}" height="${rh}" fill="#0b0d2e" opacity=".58" mask="url(#lm)" pointer-events="none"/>
  <g id="lightG" pointer-events="none"><polygon id="gb" fill="url(#beamG)"/><ellipse id="ge" fill="url(#glowR)"/><circle id="gh" r="48" fill="url(#glowR)"/></g>
  <g id="ghost" pointer-events="none" opacity="0"><ellipse rx="24" ry="9" fill="rgba(255,243,196,.12)" stroke="#fff3c4" stroke-width="2" stroke-dasharray="5 5"/><text id="ghostT" y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff3c4"></text></g>`; }
let LX=19, LY=-25;
function warriorG(){
  if(!window.Armor) return '';
  const A = window.ARMJ || {own:[], full:false};
  let seen = ''; try{ seen = localStorage.getItem('lj_armseen') || ''; }catch(e){}
  const now = (A.own||[]).slice().sort().join(',') + (A.full?'+':'');
  const newOnes = (A.own||[]).filter(k=>!seen.split(',').includes(k));
  const fresh = now !== seen ? (A.full && !seen.endsWith('+') ? 'completa' : newOnes[newOnes.length-1]) : null;
  try{ localStorage.setItem('lj_armseen', now); }catch(e){}
  const sword = A.full || (A.own||[]).includes('espada');
  LX = sword ? 6 : 13; LY = sword ? -27 : -22;
  const w = Armor.warrior(A.own, A.full, fresh).replace('<svg ', '<svg x="-30" y="-84" width="60" height="86" overflow="visible" ');
  return `<g class="torso warrior" transform="scale(-1,1)">${w}</g>`;
}
function heroSVG(){ if(!HP){ const p=nodeXY(Math.min(done,ND-1)); HP={x:p[0],y:p[1]}; }
  return `<g id="hero" transform="translate(${HP.x},${HP.y-4})">
    <ellipse cy="2" rx="13" ry="4" fill="rgba(0,0,0,.4)"/>
    ${RETURNING?`<g transform="translate(${HP.x>W/2?-150:-20},-160)"><g class="thought">
      <circle cx="${HP.x>W/2?140:30}" cy="92" r="3.5" fill="#fff" opacity=".9"/><circle cx="${HP.x>W/2?132:38}" cy="82" r="5" fill="#fff" opacity=".92"/>
      <ellipse cx="85" cy="40" rx="92" ry="38" fill="#fff" opacity=".96"/><ellipse cx="40" cy="22" rx="30" ry="18" fill="#fff" opacity=".96"/><ellipse cx="130" cy="24" rx="32" ry="18" fill="#fff" opacity=".96"/>
      <foreignObject x="10" y="10" width="150" height="62"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 10.5px/1.3 Inter,sans-serif;color:#2b2760;text-align:center">💭 Minha lâmpada está se apagando, ontem perdi a lição, mas hoje estou de volta!</div></foreignObject></g></g>`:''}
    <g class="idle"><g id="heroBody" transform="scale(${DIR},1)">
      ${warriorG() || `<g class="torso">
        <rect class="leg legA" x="-6" y="-22" width="5" height="21" rx="2.5" fill="#3b2f5e"/><rect class="leg legB" x="1.5" y="-22" width="5" height="21" rx="2.5" fill="#2e2550"/>
        <g class="arm armA"><rect x="-12" y="-44" width="4.5" height="16" rx="2.2" fill="#4a4796"/><circle cx="-9.8" cy="-27" r="2.6" fill="#e8b98f"/></g>
        <path d="M-9-46Q0-49 9-46L13-19Q0-15-13-19Z" fill="url(#robe)"/><path d="M-11-31H11" stroke="#F5B83D" stroke-width="2.2"/>
        <path d="M8-44L17-33" stroke="#4a4796" stroke-width="4.5" stroke-linecap="round"/><circle cx="17.5" cy="-32" r="2.6" fill="#e8b98f"/>
        <g transform="translate(19,-29)"><circle cy="4" r="16" fill="url(#glowR)"/><path d="M0-6V-1" stroke="#6b4a2a" stroke-width="1.5"/>
          <rect x="-5" y="-1" width="10" height="12" rx="2.5" fill="#ffe07a" stroke="#8a5a1a" stroke-width="1.5"/><path class="flame" d="M0 2q-3 4 0 7q3-3 0-7Z" fill="#fff"/></g>
        <rect x="-2.2" y="-50" width="4.4" height="5" fill="#e0ad82"/>
        <circle cy="-57" r="9" fill="#f1c9a5"/>
        <path d="M-9.2-57Q-9.5-67.5 0.5-67.5Q9.5-67 9.3-59Q6-63 1-62.5Q-3-62-5.5-58.5Q-7-57-9.2-57Z" fill="#3a2418"/>
        <circle cx="-4.5" cy="-56" r="2" fill="#e0ad82"/>
        <circle cx="3.2" cy="-57.5" r="1.25" fill="#2a1a10"/><circle cx="6.8" cy="-57.5" r="1.25" fill="#2a1a10"/>
        <path d="M3.5-53.2Q5.4-51.8 7.4-53.4" stroke="#9a4a3a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <circle cx="7.6" cy="-54.6" r="1.6" fill="#f0a090" opacity=".5"/>
`}      </g></g>
    </g></g>`;}
function updateLight(){
  const lx=HP.x+LX*DIR, ly=HP.y-4+LY, T=AIM||(nextOnPath()||{xy:[HP.x+40*DIR,HP.y]}).xy;
  let dx=T[0]-lx, dy=T[1]-ly; const d=Math.hypot(dx,dy)||1; dx/=d; dy/=d; const nx=-dy, ny=dx;
  const reach = LAMPWEAK ? d*.5 : d+24, ex=lx+dx*reach, ey=ly+dy*reach, w=LAMPWEAK?24:44, w0=LAMPWEAK?3:5;
  const P=f=>`${lx+nx*w0*f},${ly+ny*w0*f} ${lx-nx*w0*f},${ly-ny*w0*f} ${ex-nx*w*f},${ey-ny*w*f} ${ex+nx*w*f},${ey+ny*w*f}`, pts=P(1);
  const set=(id,a)=>{const e=svg.querySelector('#'+id); if(e) for(const k in a) e.setAttribute(k,a[k]);};
  set('mh',{cx:lx,cy:ly+8}); set('mb1',{points:P(1.15)}); set('mb2',{points:P(.8)}); set('mb3',{points:P(.45)}); set('me',{cx:ex,cy:ey,rx:w+6,ry:w*.7});
  set('gh',{cx:lx,cy:ly+6}); set('gb',{points:pts}); set('ge',{cx:ex,cy:ey,rx:w,ry:w*.6});
  const bg=svg.querySelector('#beamG'); if(bg){ bg.setAttribute('x1',lx); bg.setAttribute('y1',ly); bg.setAttribute('x2',ex); bg.setAttribute('y2',ey); }
  const n=nextOnPath(), g=svg.querySelector('#ghost');
  if(g){ const show = !AIM && n && n.node!=null && n.node>done && Math.floor(n.node/7)===Math.floor(done/7);
    g.setAttribute('opacity', show?'.9':'0'); if(show){ g.setAttribute('transform',`translate(${n.xy[0]},${n.xy[1]})`); svg.querySelector('#ghostT').textContent=DAYS[n.node%7]+'?'; } }
}
function placeHero(x,y){ HP={x,y}; const h=svg.querySelector('#hero'); if(h) h.setAttribute('transform',`translate(${x},${y-4})`); updateLight(); }
function edgeInto(i){ return SEQ.findIndex(q=>q.t==='n'&&q.i===i)-1; }
function edgeIntoGate(L){ return SEQ.findIndex(q=>q.t==='g'&&q.L===L)-1; }
function walk(k, dur=1600){ return new Promise(ok=>{
  const a=SEQ[k], b=SEQ[k+1]; if(!a||!b){ok();return}
  const tmp=document.createElementNS('http://www.w3.org/2000/svg','path'); tmp.setAttribute('d', curve(a.xy,b.xy)); tmp.setAttribute('fill','none'); tmp.setAttribute('visibility','hidden'); svg.appendChild(tmp);
  const len=tmp.getTotalLength(), h=svg.querySelector('#hero'), body=svg.querySelector('#heroBody'); h.classList.add('walking'); AIM=b.xy;
  let t0=null, lastStep=0, lastX=a.xy[0];
  const fr=t=>{ if(!t0) t0=t; const k2=Math.min(1,(t-t0)/dur), e=k2<.5?2*k2*k2:1-Math.pow(-2*k2+2,2)/2, pt=tmp.getPointAtLength(len*e);
    if(Math.abs(pt.x-lastX)>.4){ DIR = pt.x>lastX?1:-1; body.setAttribute('transform',`scale(${DIR},1)`); } lastX=pt.x;
    placeHero(pt.x, pt.y);
    if(t-lastStep>170 && k2<.97){ lastStep=t; SFX.foot(); }
    if(k2<1) requestAnimationFrame(fr); else { h.classList.remove('walking'); tmp.remove(); AIM=null; updateLight(); ok(); } };
  requestAnimationFrame(fr); }); }

/* cena: chegada à classe da Escola Sabatina */
const CLASSMATES=[
  {skin:'#f1c9a5',hair:'#2a1a10',robe:'#c0504d',pants:'#3a2f4a',st:'long'},{skin:'#8d5a3b',hair:'#1a1110',robe:'#2f8a6a',pants:'#2e2a3a',st:'curly'},
  {skin:'#e8b98f',hair:'#6b3a1a',robe:'#d79a2b',pants:'#3b2f5e',st:'short'},{skin:'#c68a5e',hair:'#1a1110',robe:'#3d7cc0',pants:'#2a2a38',st:'bun'},
  {skin:'#f5d3b5',hair:'#b5763a',robe:'#8a5ab8',pants:'#2e2550',st:'long'},{skin:'#6e432b',hair:'#120b08',robe:'#e07a5f',pants:'#2d2a3a',st:'short'}];
const ME_LOOK={skin:'#f1c9a5',hair:'#3a2418',robe:'url(#cRobe)',pants:'#3b2f5e',st:'short'};
function hairOf(p){ const h=p.hair; return {
  short:`<path d="M-8-36Q-8.5-45 0-45Q8.5-45 8-36Q5-41 0-40.5Q-5-41-8-36Z" fill="${h}"/>`,
  long:`<path d="M-8.5-34Q-9-45 0-45Q9-45 8.5-34V-24H5V-36Q0-40-5-36V-24H-8.5Z" fill="${h}"/>`,
  curly:[[-6,-41],[0,-44],[6,-41],[-8,-36],[8,-36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${h}"/>`).join(''),
  bun:`<path d="M-8-36Q-8.5-45 0-45Q8.5-45 8-36Q5-41 0-40.5Q-5-41-8-36Z" fill="${h}"/><circle cy="-47" r="4" fill="${h}"/>`}[p.st]; }
function chair(){ return `<rect x="-11" y="-30" width="22" height="28" rx="3" fill="#8a5a34"/><rect x="-9" y="-28" width="18" height="4" rx="2" fill="#a8703f"/>
  <path d="M-10 4V16M10 4V16" stroke="#5a3a22" stroke-width="2.5"/><rect x="-12" y="-3" width="24" height="7" rx="2" fill="#a8703f"/>`; }
function seated(p, delay){ return `
  <rect x="-8" y="2" width="6" height="14" rx="2" fill="${p.pants}"/><rect x="2" y="2" width="6" height="14" rx="2" fill="${p.pants}"/>
  <ellipse cx="-5" cy="16.5" rx="4" ry="2" fill="#2a1a10"/><ellipse cx="5" cy="16.5" rx="4" ry="2" fill="#2a1a10"/>
  <path d="M-9-26Q0-29 9-26L11 3H-11Z" fill="${p.robe}"/>
  <path d="M-8-24L-5-9M8-24L5-9" stroke="${p.robe}" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>
  <circle class="hl" cx="-5" cy="-8" r="2.8" fill="${p.skin}"/><circle class="hr" cx="5" cy="-8" r="2.8" fill="${p.skin}"/>
  <g class="hd" style="animation-delay:${delay}s"><rect x="-2.2" y="-31" width="4.4" height="5" fill="${p.skin}"/><circle cy="-36" r="8" fill="${p.skin}"/>${hairOf(p)}
    <circle cx="-3" cy="-36.5" r="1.1" fill="#2a1a10"/><circle cx="3" cy="-36.5" r="1.1" fill="#2a1a10"/><path d="M-2.4-32.6Q0-31 2.4-32.6" stroke="#9a4a3a" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>`; }
function churchSVG(){
  const cx=180, cy=196, rx=122, ry=46, seats=[160,200,235,270,305,340,20].map((a,k)=>{const r=a*Math.PI/180;return{k,x:cx+rx*Math.cos(r),y:cy+ry*Math.sin(r)}});
  const people = seats.slice(0,6).map((s,k)=>({...s,p:CLASSMATES[k]})), empty = seats[6];
  const all = [...people, {...empty,empty:1}].sort((a,b)=>a.y-b.y);
  return `<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ead2"/><stop offset="1" stop-color="#e3c99f"/></linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b58456"/><stop offset="1" stop-color="#8a5f3a"/></linearGradient>
      <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient>
      <linearGradient id="cRobe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a66c4"/><stop offset="1" stop-color="#3a3878"/></linearGradient>
      <radialGradient id="cGlow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs>
    <rect width="360" height="300" fill="url(#wall)"/><rect y="150" width="360" height="150" fill="url(#floor)"/>
    ${[0,1,2,3,4,5,6,7].map(k=>`<path d="M${k*48-6} 150L${k*48-40} 300" stroke="rgba(0,0,0,.08)" stroke-width="2"/>`).join('')}
    <rect y="146" width="360" height="6" fill="#8a5f3a"/>
    ${[70,180,290].map(x=>`<path d="M${x-20} 112V60Q${x} 34 ${x+20} 60V112Z" fill="#fff4cf" stroke="#c7a56e" stroke-width="3"/><path d="M${x} 112V40M${x-20} 80H${x+20}" stroke="#c7a56e" stroke-width="2"/>
      <path d="M${x-20} 112L${x-46} 300H${x+46}L${x+20} 112Z" fill="url(#ray)"/>`).join('')}
    <ellipse cx="${cx}" cy="${cy+6}" rx="${rx+26}" ry="${ry+20}" fill="#7a2f2a" opacity=".55"/>
    <g transform="translate(${cx},${cy})"><ellipse cy="10" rx="20" ry="6" fill="rgba(0,0,0,.25)"/><rect x="-16" y="-4" width="32" height="14" rx="3" fill="#6b4226"/>
      <path d="M-12-4L0-8L12-4L0-1Z" fill="#fff" stroke="#c7a56e"/><path d="M0-8V-1" stroke="#c7a56e"/></g>
    ${all.map(s=>`<g transform="translate(${s.x.toFixed(1)},${s.y.toFixed(1)})" class="${s.empty?'':'sp'}"><ellipse cy="17" rx="15" ry="4" fill="rgba(0,0,0,.22)"/>
      ${s.empty?'<ellipse class="empty-glow" cy="0" rx="22" ry="22" fill="url(#cGlow)"/>':''}${chair()}
      ${s.empty?'<g id="meSeat" style="display:none"></g>':seated(s.p,(s.k*.43).toFixed(2))}
      ${s.empty?'':`<g class="bub" style="animation-delay:${(s.k*.55).toFixed(2)}s"><rect x="4" y="-62" width="24" height="15" rx="7" fill="#fff" stroke="#e3c99f"/><text x="16" y="-51.5" font-size="10" text-anchor="middle" fill="#524F9C">•••</text></g>`}</g>`).join('')}
    <g id="cme" style="transform:translate(400px,312px)"><g id="cmeStand" transform="scale(.82)"></g></g>`;
}
function clapSound(dur=2.6){ for(let t=0;t<dur;t+=.07+Math.random()*.08) noiseHit(t, .05, 1600, 600, .05+Math.random()*.03); }
function churchScene(n){ return new Promise(async ok=>{
  const box=document.getElementById('church'), sv=document.getElementById('chS'), btn=document.getElementById('chB');
  sv.innerHTML=churchSVG(); sv.classList.remove('clap'); btn.classList.remove('on');
  document.getElementById('chT').textContent='Sábado na igreja!';
  document.getElementById('chP').textContent=`Lição ${LESSONS[n].n} concluída. A classe da Escola Sabatina está conversando e guardou uma cadeira para você…`;
  // personagem em pé (mesmo desenho do mapa)
  const tmp=document.createElement('div'); tmp.innerHTML=`<svg>${heroSVG()}</svg>`; const hero=tmp.querySelector('#hero');
  const stand=sv.querySelector('#cmeStand'); stand.innerHTML=hero.innerHTML; const body=stand.querySelector('#heroBody'); body.removeAttribute('id'); body.setAttribute('transform','scale(-1,1)');
  box.classList.add('show');
  [262,330,392,523].forEach((f,i)=>tone(f,i*.05,2.2,'triangle',.035));
  await wait(700);
  const me=sv.querySelector('#cme'), seat=[180+122*Math.cos(20*Math.PI/180), 196+46*Math.sin(20*Math.PI/180)];
  stand.classList.add('walking'); me.style.transform=`translate(${seat[0]}px,${seat[1]+2}px)`;
  const steps=setInterval(()=>SFX.foot(),200); await wait(2650); clearInterval(steps);
  stand.style.display='none'; const ms=sv.querySelector('#meSeat'); ms.innerHTML=seated(ME_LOOK,0)+'<g transform="translate(17,12)"><circle r="16" fill="url(#cGlow)"/><rect x="-4" y="-5" width="8" height="10" rx="2" fill="#ffe07a" stroke="#8a5a1a"/><path class="flame" d="M0-2q-2 3 0 5q2-2 0-5Z" fill="#fff"/></g>'; ms.style.display='';
  ms.classList.add('sp'); sv.querySelector('.empty-glow')?.remove();
  tone(660,0,.2,'sine',.06); await wait(500);
  sv.classList.add('clap'); clapSound(); [523,659,784,1047].forEach((f,i)=>tone(f,.2+i*.12,.8,'triangle',.06));
  const r=sv.getBoundingClientRect(); burst(r.left+r.width*.82, r.top+r.height*.62, 120, ['#F5B83D','#fff','#ff7aa8','#83C4BC']); buzz?.([30,40,30]);
  document.getElementById('chT').textContent='Bem-vindo à nossa classe de jovens! 👏';
  const wsC=n*7; let full=0; for(let j=wsC;j<wsC+7;j++) if(RES[j]&&RES[j]!=='x'&&RES[j]!=='s') full++;
  document.getElementById('chP').textContent= full===7 ? 'Você estudou todos os 7 dias e ganhou um presente! 🎁 Todos comemoram a sua chegada.' : 'Todos comemoram a sua chegada. Mais uma semana com Deus, mais longe da escuridão!';
  if(full===7){ sv.insertAdjacentHTML('beforeend', `<g transform="translate(180,120)"><g style="animation:pop .8s cubic-bezier(.2,1.8,.4,1) .6s both;transform-box:fill-box;transform-origin:center"><text text-anchor="middle" font-size="46">🎁</text></g></g>`); setTimeout(()=>{ const r=sv.getBoundingClientRect(); burst(r.left+r.width/2, r.top+r.height*.35, 120, ['#F5B83D','#fff','#ff7aa8']); [1047,1319,1568,2093].forEach((f,i)=>tone(f,i*.08,.5,'sine',.05)); },900); }
  await wait(1800); btn.classList.add('on');
  btn.onclick=()=>{ box.classList.remove('show'); sv.classList.remove('clap'); ok(); };
}); }
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

let ac=null;const A=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac};
function tone(f,st,d,type='sine',v=.12){if((typeof soundOn!=='undefined'&&!soundOn))return;const a=A();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+st;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
function noiseHit(st,d,f0,f1,v){if((typeof soundOn!=='undefined'&&!soundOn))return;const a=A();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);
  const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime+st;s.buffer=b;fl.type='lowpass';fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.value=v;s.connect(fl).connect(g).connect(a.destination);s.start(t)}
const SFX={
  dig(){ // trilha se abrindo: brisa suave de areia + brilho
    if((typeof soundOn!=='undefined'&&!soundOn)) return; const a=A(); if(!a) return; const d=1.5,n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);
    for(let i=0;i<n;i++) c[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
    const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(); s.buffer=b; f.type='bandpass'; f.Q.value=1.2;
    f.frequency.setValueAtTime(500,a.currentTime); f.frequency.linearRampToValueAtTime(1400,a.currentTime+d); g.gain.value=.07; s.connect(f).connect(g).connect(a.destination); s.start();
    [1175,1397,1760].forEach((fq,i)=>tone(fq,.9+i*.09,.5,'sine',.035)); },
  foot(){ noiseHit(0,.05,1400,500,.06); tone(150+Math.random()*20,0,.05,'sine',.03); },
  reveal(){[1047,1319,1568,2093].forEach((f,i)=>tone(f,i*.07,.6,'sine',.04))},
  perfect(){[784,988,1175,1568].forEach((f,i)=>tone(f,i*.06,.3,'triangle',.1))},
  miss(){noiseHit(0,1.4,240,60,.22);tone(98,0,.8,'sine',.06);tone(73,.3,.9,'sine',.05)},
  medal(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.07,.4,'sine',.12))},
  gate(){[392,523,659,784,1047].forEach((f,i)=>tone(f,i*.12,.8,'triangle',.06));tone(1568,.7,1,'sine',.04)},
  crown(){[[523,659,784],[587,740,880],[659,831,988,1319]].forEach((c,k)=>c.forEach(f=>tone(f,k*.3,k===2?1.6:.3,'triangle',.08)))}};
const fx=document.getElementById('jfx'),g2=fx.getContext('2d');let P=[],raf=null;
const size=()=>{fx.width=innerWidth*devicePixelRatio;fx.height=innerHeight*devicePixelRatio};addEventListener('resize',size);size();
function burst(x,y,n=90,cols=['#F5B83D','#fff','#83C4BC','#ff7aa8','#524F9C'],grav=.25){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=2+Math.random()*8;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,r:2+Math.random()*5,c:cols[i%cols.length],l:0,g:grav})}if(!raf)loop()}
const dust=(x,y)=>burst(x,y,40,['#c9a56e','#8a6a44','#ead2a2','#6b5038'],.12);
function loop(){if(fx.width!==Math.round(innerWidth*devicePixelRatio))size();g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,fx.width,fx.height);g2.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  P.forEach(p=>{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.98;p.l++;g2.globalAlpha=Math.max(0,1-p.l/110);g2.fillStyle=p.c;g2.fillRect(p.x,p.y,p.r,p.r*1.4)});
  P=P.filter(p=>p.l<110);raf=P.length?requestAnimationFrame(loop):(g2.setTransform(1,0,0,1,0,0),g2.clearRect(0,0,fx.width,fx.height),null)}
function wipe(){P=[];if(raf){cancelAnimationFrame(raf);raf=null}g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,fx.width,fx.height)}
function fireworks(){let k=0;const t=setInterval(()=>{burst(40+Math.random()*(innerWidth-80),140+Math.random()*innerHeight*.45,70,['#ffe39a','#fff','#ff7aa8','#83C4BC','#F5B83D']);tone(300+Math.random()*500,0,.4,'triangle',.06);if(++k>14)clearInterval(t)},260)}
let tt;function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2800)}
const at=i=>{const n=svg.querySelector(`.node[data-i="${i}"]`);if(!n)return[innerWidth/2,innerHeight/2];const r=n.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
const focus=(i,smooth=true)=>{const n=svg.querySelector(`.node[data-i="${i}"]`);n&&n.scrollIntoView({behavior:smooth?'smooth':'auto',block:'center'})};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const banner=document.getElementById('banner'),bbox=document.getElementById('bannerBox');
function showBanner(html,final=false,cls=''){bbox.innerHTML=html;banner.className='';banner.classList.toggle('final',final);if(cls)banner.classList.add(cls);banner.classList.add('show');return new Promise(ok=>{bbox.querySelector('button').onclick=()=>{banner.classList.remove('show');ok()}})}
function challengePop(){ return Promise.resolve(); } // o desafio aparece só na tela Hoje, no dia marcado pelo líder
let BONUSQ=null, ANSWER=null;
function bonusQuestion(){ return new Promise(ok=>{
  const Q=BONUSQ; if(!Q || Q.my_choice!=null || !ANSWER){ ok(); return; }
  bbox.innerHTML=`<div class="em">⭐</div><div class="mini">Pergunta bônus · vale 10 pontos</div><div class="big" style="font-size:34px">DA SEMANA</div>
    <p><b>${esc(Q.prompt)}</b></p><div class="opts">${Q.options.map((o,k)=>`<button data-k="${k}">${esc(o)}</button>`).join('')}</div><button id="bqGo" style="display:none">Continuar</button>`;
  banner.className='show'; SFX.reveal();
  bbox.querySelectorAll('.opts button').forEach(b=>b.onclick=async()=>{ const k=+b.dataset.k; const all=bbox.querySelectorAll('.opts button'); all.forEach(x=>x.disabled=true);
    let r=null; try{ r=await ANSWER(Q.id,k); }catch(e){ toast(e.message||'Não deu para responder.'); }
    if(r){ Q.my_choice=k; all[r.correct].classList.add('ok');
      if(r.is_correct){ SFX.perfect(); burst(innerWidth/2,innerHeight*.4,120); toast('Pergunta bônus certa: +10 pontos! ⭐'); } else { b.classList.add('no'); tone(200,0,.25,'sine',.06); toast('Quase! A resposta certa está em verde.'); } }
    const g=document.getElementById('bqGo'); g.style.display=''; g.onclick=()=>{ banner.classList.remove('show'); ok(); }; });
}); }
let LAMPWEAK=false;
const lampCSS=document.createElement('style'); lampCSS.textContent=`
#map.failing #night{animation:nfail 2.6s steps(1) both}
.thought{animation:think 2.8s ease-in-out infinite}
@keyframes think{50%{transform:translateY(-3px)}}
@keyframes nfail{0%{opacity:.58}8%{opacity:.9}14%{opacity:.6}22%{opacity:.92}30%{opacity:.7}38%{opacity:.95}55%{opacity:.75}70%{opacity:.9}100%{opacity:.8}}
#map.failing #lightG{animation:gfail 2.6s steps(1) both}
@keyframes gfail{0%{opacity:1}8%{opacity:.1}14%{opacity:.9}22%{opacity:0}30%{opacity:.6}38%{opacity:0}55%{opacity:.5}70%{opacity:.1}100%{opacity:.45}}
#map.weak #night{opacity:.78}
#map.weak #lightG{animation:gweak 3.4s infinite}
@keyframes gweak{0%,100%{opacity:.45}46%{opacity:.45}48%{opacity:.08}50%{opacity:.5}52%{opacity:.12}56%{opacity:.45}}
#map.weak .flame,#map.failing .flame{animation:sputter .6s steps(2) infinite}
@keyframes sputter{50%{opacity:.2;transform:scale(.6)}}
#map.weak #ghost{display:none}`; document.head.appendChild(lampCSS);
function lampFail(){ LAMPWEAK=true; setTimeout(()=>{ RETURNING=true; },3000); svg.classList.add('failing'); updateLight();
  for(let k=0;k<7;k++) noiseHit(k*.33+Math.random()*.1,.06,4200,2200,.05);
  tone(120,0,1.8,'sawtooth',.018);
  setTimeout(()=>{ svg.classList.remove('failing'); svg.classList.add('weak'); }, 2600); }
function lampRelight(){ if(!LAMPWEAK) return; LAMPWEAK=false; svg.classList.remove('weak','failing'); updateLight();
  const h=svg.querySelector('#hero'); if(h){ const r=h.getBoundingClientRect(); burst(r.left+r.width/2, r.top+r.height*.4, 90, ['#fff6d0','#ffd76a','#fff']); }
  [784,1047,1319,1568].forEach((f,i)=>tone(f,i*.06,.5,'sine',.05)); RETURNING=false; render();
  toast('A lâmpada voltou a brilhar! ✨'); }
/* medalhas reais: calculadas pelo progresso */
let MEDAL_AT={};
function medalsAt(i){ const out=[]; if(!RES[i]||RES[i]==='x') return out;
  let st=0; for(let j=i;j>=0&&RES[j]&&RES[j]!=='x'&&RES[j]!=='s';j--) st++;
  if(st===3) out.push(['🔥','Em chamas: 3 dias seguidos']);
  if(st===7) out.push(['🗓️','7 dias seguidos']);
  if(st===14) out.push(['💪','14 dias seguidos']);
  const ws=Math.floor(i/7)*7; let pf=0; for(let j=ws;j<=i;j++) if(RES[j]==='p') pf++;
  if(RES[i]==='p' && pf===3) out.push(['🎯','3 dias perfeitos na semana']);
  if(i%7===6){ let ok=0; for(let j=ws;j<=i;j++) if(RES[j]&&RES[j]!=='x'&&RES[j]!=='s') ok++; if(ok===7) out.push(['🎁','Presente: estudou os 7 dias!']); }
  return out; }
function recomputeMedals(){ MEDAL_AT={}; for(let i=0;i<done;i++){ const m=medalsAt(i); if(m.length) MEDAL_AT[i]=m; } }
function medalPop(md){ return new Promise(ok=>{ const d=document.createElement('div');
  d.style.cssText='position:fixed;inset:0;z-index:38;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center;color:#fff';
  d.innerHTML=`<div style="font-size:96px;animation:pop .7s cubic-bezier(.2,1.8,.4,1);filter:drop-shadow(0 8px 24px rgba(245,184,61,.8))">${md[0]}</div><div style="font:400 30px 'Bebas Neue',sans-serif;text-shadow:0 3px 12px rgba(0,0,0,.6);margin-top:6px">MEDALHA CONQUISTADA</div><div style="font-weight:700;text-shadow:0 2px 8px rgba(0,0,0,.6)">${md[1]}</div>`;
  document.body.appendChild(d); setTimeout(()=>{ d.style.transition='opacity .4s'; d.style.opacity='0'; setTimeout(()=>{ d.remove(); ok(); },400); },1600); }); }
let busy=false;
async function step(result){
  if(busy||done>=ND)return;busy=true;
  const i=done;RES[i]=result;
  if(result==='x'){missed++;done++;justBuilt=done;render();focus(Math.min(done,ND-1));SFX.miss();lampFail();toast('Dia perdido: a lâmpada está falhando e a escuridão se aproximou.');if(done<ND&&done%7!==0)walk(edgeInto(done),2200);else walk(edgeIntoGate(Math.floor((done-1)/7)),1400);svg.classList.add('jshake');setTimeout(()=>svg.classList.remove('jshake'),500);
    await wait(2800); if(done%7===4){ await challengePop(); } }
  else{
    if(i%7===6) await bonusQuestion();
    const [x,y]=at(i);burst(x,y,result==='p'?80:40);result==='p'?SFX.perfect():tone(880,0,.15,'triangle',.08);
    lampRelight();
    for(const md of medalsAt(i)){ await wait(500); MEDAL_AT[i]=medalsAt(i); render(); const [mx,my]=at(i); SFX.medal(); burst(mx+20,my-14,160,['#F5B83D','#ffe39a','#fff']); toast(`Medalha conquistada! ${md[0]} ${md[1]}`); await medalPop(md); }
    await wait(500);
    if((i+1)%7===0&&i<ND-1)keepFog=(i+1)/7;
    done++;justBuilt=done;render();
    if(done<ND&&done%7!==0){SFX.dig();focus(done);await walk(edgeInto(done));SFX.reveal();const [ax,ay]=at(done);burst(ax,ay,50,['#fff','#ffe39a','#c9a56e']);if(done%7===4){await wait(500);await challengePop();}}
    else{SFX.dig();await walk(edgeIntoGate(Math.floor((done-1)/7)),1400)}
    toast('Mais um dia com Deus: a escuridão ficou mais distante! ☀️');await wait(800);
  }
  if(done%7===0){const L=done/7-1;
    await churchScene(L);
    if(L===NW-1){SFX.crown();fireworks();await showBanner(`<div class="em">👑</div><div class="big">TRIMESTRE<br>CONCLUÍDO!</div><p>Você percorreu as ${NW} lições. A escuridão ficou ${Object.values(RES).filter(r=>r!=='x').length} dias para trás.</p><button>Ver minha jornada</button>`,true)}
    else{SFX.gate();const f=svg.querySelector(`[data-fog="${L+1}"]`);f&&f.classList.add('lift');await wait(900);
      keepFog=-1;justBuilt=done;render();SFX.dig();focus(done);await walk(edgeInto(done),1900);SFX.reveal();burst(innerWidth/2,innerHeight*.45,160);
      const nx=LESSONS[L+1];await showBanner(`<div class="em">✨</div><div class="big">LIÇÃO ${nx.n}<br>DESBLOQUEADA!</div><p><b>${esc(nx.title||('Lição '+nx.n))}</b><br>${esc(nx.story)}</p><button>Começar o sábado</button>`)}}
  keepFog=-1;justBuilt=-1;render();focus(Math.min(done,ND-1));busy=false;
}

const root=document.getElementById('s-jor');
function open(){ root.classList.add('open'); }
function close(){ root.classList.remove('open'); setTimeout(wipe, 1300); }
/* abre a jornada no dia de hoje e anima o dia que acabou de ser vencido */
async function play(o){
  LESSONS=o.weeks.map((w,i)=>({n:w.lesson_no,title:w.title||'',story:w.story||'',b:i===o.weeks.length-1?{g:['#f7e3a0','#d0a248'],side:'#7a5a2a',deco:'mount',gold:1}:BIOMES[i%BIOMES.length]}));
  NW=Math.max(1,LESSONS.length); ND=NW*7; TOT=NW*(H+GAP)+40;
  svg.setAttribute('viewBox',`-6 -${GAP/2} ${W+12} ${(NW+1)*(H+GAP)+40}`); buildSeq();
  for(const k in RES) delete RES[k]; missed=0;
  o.days.forEach((d,i)=>{ if(i<o.todayIdx){ RES[i]=d.read?(d.total>0&&d.correct>=d.total?'p':'f'):(d.pre?'s':'x'); if(RES[i]==='x') missed++; } });
  done=Math.min(o.todayIdx,ND-1); HP=null; DIR=1; AIM=null; keepFog=-1; justBuilt=-1; busy=false;
  RETURNING = done>0 && RES[done-1]==='x'; LAMPWEAK=RETURNING; svg.classList.remove('failing'); svg.classList.toggle('weak',LAMPWEAK);
  BONUSQ=o.bonus||null; ANSWER=o.answerBonus||null;
  open(); render(); setTimeout(()=>focus(Math.min(done,ND-1),false),40);
  await wait(RETURNING?3200:1200);
  await step(o.result);
}
return {play, open, close, wipe};
})();
