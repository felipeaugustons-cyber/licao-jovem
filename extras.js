/* ===== Uso do app, contador de oração (aba Professor) e relatório de uso (só o Felipe) ===== */
(()=>{
/* sinal de uso: enquanto o app está aberto na tela, avisa o banco a cada minuto */
const ping = () => { try{ if(token && ME && document.visibilityState === 'visible') sb.rpc('usage_ping', {p_token: token}).then(()=>{}, ()=>{}); }catch(e){} };
setInterval(ping, 60000);
document.addEventListener('visibilitychange', ping);
(function inicio(){ if(typeof ME !== 'undefined' && ME) ping(); else setTimeout(inicio, 1000); })();

const css = document.createElement('style');
css.textContent = `.orac{display:flex;align-items:center;gap:14px}.orac .n{font:400 46px/1 'Bebas Neue',Inter,sans-serif;color:var(--c1);min-width:44px;text-align:center}.orac p{margin:0}
.rel .kp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0 4px}.rel .kp div{background:#F5F6FA;border-radius:14px;padding:12px}
.rel .kp b{display:block;font:400 32px/1 'Bebas Neue',Inter,sans-serif;color:var(--ink)}.rel .kp span{display:block;font-size:13px;color:var(--muted);line-height:1.3;margin-top:4px}
.rel h4{margin:20px 0 2px;font-size:16px}.rel .cap{min-height:20px;margin:0 0 8px;font-size:13px;color:var(--muted)}
.rel .bars{display:flex;align-items:flex-end;gap:2px;height:120px;border-bottom:1px solid #D5D8E4}
.rel .bars button{flex:1;min-width:0;height:100%;padding:0;background:none;display:flex;align-items:flex-end;justify-content:center}
.rel .bars i{display:block;width:100%;max-width:22px;border-radius:4px 4px 0 0;background:color-mix(in srgb,var(--c1) 45%,#fff)}
.rel .bars .pk i,.rel .bars .on i{background:var(--c1)}.rel .ax{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-top:4px}
.rel .al{border-top:1px solid #EEF0F6}.rel .al>button{display:grid;grid-template-columns:minmax(0,1fr) auto 14px;gap:2px 10px;align-items:center;width:100%;min-height:56px;padding:10px 0;background:none;text-align:left}
.rel .al b{font-size:15px}.rel .al small{font-size:13px;color:var(--muted)}.rel .al .q{font-weight:700;color:var(--c1);font-size:14px}.rel .al .sv{color:var(--muted);transition:transform .2s}.rel .al.open .sv{transform:rotate(90deg)}
.rel .al .tr{grid-column:1/-1;height:6px;border-radius:9px;background:#EEF0F6;overflow:hidden}.rel .al .tr i{display:block;height:100%;border-radius:9px;background:var(--c1)}
.rel .al .dt{display:none;padding:0 0 14px;font-size:14px}.rel .al.open .dt{display:block}.rel .al .dt p{margin:4px 0}
.rel .cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin-top:10px}.rel .cal i{font-style:normal;height:34px;border-radius:9px;display:grid;place-items:center;font-size:12px;font-weight:700;background:#EEF0F6;color:var(--muted)}.rel .cal .u{background:var(--c1);color:#fff}
#anLb{position:fixed;inset:0;z-index:9400;display:grid;place-items:center;padding:20px;background:rgba(20,8,14,.72);opacity:0;transition:opacity .3s}#anLb.on{opacity:1}
#anLb .bx{width:100%;max-width:370px;background:#fff;border-radius:26px;overflow:hidden;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.4)}
#anLb svg{display:block;width:100%}#anLb .tx{padding:18px 22px 20px}#anLb h3{font:400 34px/1 'Bebas Neue',Inter,sans-serif;margin:0 0 8px;letter-spacing:.02em}#anLb p{margin:0 0 16px;font-size:15px;line-height:1.45;color:var(--muted)}
#anLb .nao{width:100%;min-height:46px;margin-top:6px;background:none;color:var(--muted);font-weight:600}
#anLb .sino{transform-origin:180px 74px;animation:anS 3s infinite}#anLb .ond{animation:anO 3s infinite;transform-origin:180px 104px;opacity:0}#anLb .av{animation:anA 3s infinite}#anLb .fogo{animation:anF 3s infinite;transform-origin:276px 176px}
@keyframes anS{0%,34%,100%{transform:none}4%,16%{transform:rotate(17deg)}10%,22%{transform:rotate(-17deg)}28%{transform:rotate(7deg)}}
@keyframes anO{0%,2%{opacity:0;transform:scale(.6)}10%{opacity:.55}34%,100%{opacity:0;transform:scale(1.7)}}
@keyframes anA{0%,24%{transform:translateY(80px);opacity:0}36%,90%{transform:none;opacity:1}100%{transform:translateY(80px);opacity:0}}
@keyframes anF{0%,44%{transform:scale(0)}54%{transform:scale(1.35)}62%,100%{transform:none}}
@media(prefers-reduced-motion:reduce){#anLb *{animation:none!important}}
.rel .fil{display:flex;gap:8px;flex-wrap:wrap}.rel table{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.rel td,.rel th{padding:6px 0;border-bottom:1px solid #EEF0F6;text-align:left}.rel td+td,.rel th+th{text-align:right}`;
document.head.appendChild(css);

const num = n => n == null ? '–' : String(n).replace('.', ',');
const F = {days: 30, all: false}, ABERTO = new Set();
const hora = h => `${h}h às ${(h+1)%24}h`;

const quando = s => { if(!s) return 'nenhum registro'; const [d,h] = s.split(' '), hj = NOVO.hoje(); return (d===hj ? 'hoje' : d===addDays(hj,-1) ? 'ontem' : fmtDate(d)) + ' às ' + h; };
async function porAluno(){
  const box = document.getElementById('relAl'); if(!box) return;
  let L; try{ L = await rpc('usage_members', {p_days: F.days, p_all: F.all}); }catch(e){ box.innerHTML = `<p class="muted">${esc(e.message)}</p>`; return; }
  const hj = NOVO.hoje(), nd = (a,b) => Math.max(1, Math.round((Date.parse(b)-Date.parse(a))/864e5)+1);
  L.forEach(a => { a.poss = nd(a.from, hj); a.n = a.days.length; }); L.sort((x,y) => y.n/y.poss - x.n/x.poss || x.name.localeCompare(y.name));
  box.innerHTML = L.map(a => { const u = new Set(a.days), ini = addDays(hj, -Math.min(a.poss, 28)+1), cel = []; const vz = new Date(ini+'T12:00:00').getDay();
    for(let i=0;i<vz;i++) cel.push('<span></span>'); for(let d=ini; d<=hj; d=addDays(d,1)) cel.push(`<i class="${u.has(d)?'u':''}" aria-label="${fmtDate(d)}: ${u.has(d)?'usou':'não usou'}">${+d.slice(8)}</i>`);
    return `<div class="al ${ABERTO.has(a.name)?'open':''}"><button data-al="${esc(a.name)}"><b>${esc(a.name)}</b><span class="q">${a.n} de ${a.poss} dias</span><span class="sv">›</span><small style="grid-column:1/-1">Último acesso: ${quando(a.last)}</small><span class="tr"><i style="width:${Math.min(100,a.n/a.poss*100)}%"></i></span></button>
      <div class="dt"><p>Horário mais comum: <b>${a.hour==null?'–':hora(a.hour)}</b></p><p>Tempo por dia de uso: <b>${a.minutes==null?'ainda sem medição':num(a.minutes)+' min'}</b></p><p>Aberturas por dia de uso: <b>${a.visits==null?'ainda sem medição':num(a.visits)}</b></p><p>Lembrete: <b>${a.push?'ativado 🔔':'desativado'}</b></p>
      <div class="cal">${['D','S','T','Q','Q','S','S'].map(x=>`<small style="text-align:center">${x}</small>`).join('')}${cel.join('')}</div></div></div>`; }).join('');
  box.querySelectorAll('[data-al]').forEach(b=>b.onclick=()=>{ SFX.click(); const o = b.parentElement.classList.toggle('open'); ABERTO[o?'add':'delete'](b.dataset.al); });
}
async function relatorio(){
  const box = document.getElementById('relIn'); if(!box) return;
  let R; try{ R = await rpc('usage_report', {p_days: F.days, p_all: F.all}); }catch(e){ box.innerHTML = `<p class="muted">${esc(e.message)}</p>`; return; }
  const H = R.hours, mh = Math.max(...H), pico = mh ? H.map((n,h)=>n===mh?h:-1).filter(h=>h>=0) : [], D = R.days, md = Math.max(1, ...D.map(d=>d.n)), quem = F.all ? 'pessoas' : 'alunos';
  const um = n => `${n} ${F.all ? (n===1?'pessoa':'pessoas') : (n===1?'aluno':'alunos')}`;
  const cd = `De ${fmtDate(R.from)} a ${fmtDate(R.to)}. Toque em uma barra.`, ch = pico.length ? `Mais acessos: ${pico.slice(0,3).map(hora).join(' e ')}.` : 'Ainda sem acessos no período.';
  box.innerHTML = `<div class="fil">${[[7,'7 dias'],[30,'30 dias'],[90,'90 dias']].map(x=>`<button class="toggle ${F.days===x[0]?'on':''}" data-d="${x[0]}">${x[1]}</button>`).join('')}<button class="toggle ${F.all?'on':''}" data-all="1">Incluir professores</button></div>
    <div class="kp"><div><b>${num(R.avg)}</b><span>${quem} por dia, em média, de ${R.total}</span></div>
      <div><b>${pico.length ? hora(pico[0]) : '–'}</b><span>horário com mais acessos</span></div>
      <div><b>${R.minutes==null ? '–' : num(R.minutes)+' min'}</b><span>por dia, para quem usou</span></div>
      <div><b>${num(R.visits)}</b><span>vezes que cada um abre o app por dia</span></div></div>
    <h4>${F.all?'Pessoas':'Alunos'} que usaram o app por dia</h4><p class="cap" id="capD">${cd}</p>
    <div class="bars">${D.map((d,i)=>`<button data-i="${i}" aria-label="${fmtDate(d.day)}: ${um(d.n)}"><i style="height:${d.n/md*100}%"></i></button>`).join('')}</div><div class="ax"><span>${fmtDate(R.from)}</span><span>hoje</span></div>
    <h4>Horários de acesso</h4><p class="cap" id="capH">${ch}</p>
    <div class="bars">${H.map((n,h)=>`<button data-h="${h}" class="${pico.includes(h)?'pk':''}" aria-label="${hora(h)}: ${n}"><i style="height:${mh?n/mh*100:0}%"></i></button>`).join('')}</div><div class="ax"><span>0h</span><span>6h</span><span>12h</span><span>18h</span><span>23h</span></div>
    <h4>Por ${F.all?'pessoa':'aluno'}</h4><p class="cap">Toque no nome para ver os detalhes.</p><div id="relAl"><p class="muted">Carregando…</p></div>
    <details style="margin-top:14px"><summary class="muted">Ver em números</summary><table><tr><th>Horário</th><th>Acessos</th></tr>${H.map((n,h)=>n?`<tr><td>${hora(h)}</td><td>${n}</td></tr>`:'').join('')}</table><table><tr><th>Dia</th><th>${F.all?'Pessoas':'Alunos'}</th></tr>${D.slice().reverse().map(d=>`<tr><td>${fmtDate(d.day)}</td><td>${d.n}</td></tr>`).join('')}</table></details>
    <p class="muted small" style="margin:14px 0 0">Cada pessoa conta uma vez por hora em cada dia. A média não inclui o dia de hoje. ${R.since ? `O tempo e o número de vezes são medidos desde ${fmtDate(R.since)}; antes disso, contam só as horas de leitura, quiz, oração e login.` : ''}</p><button class="toggle" id="verAn" style="margin-top:12px">🔔 Ver o anúncio do lembrete</button>`;
  porAluno(); box.querySelector('#verAn').onclick = ()=>anuncio(true);
  box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ SFX.click(); F.days = +b.dataset.d; relatorio(); });
  box.querySelector('[data-all]').onclick = ()=>{ SFX.click(); F.all = !F.all; relatorio(); };
  const toca = (sel, cap, txt) => box.querySelectorAll(sel).forEach(b=>b.onclick=()=>{ b.parentElement.querySelectorAll('.on').forEach(x=>x.classList.remove('on')); b.classList.add('on'); box.querySelector(cap).textContent = txt(b); });
  toca('[data-i]', '#capD', b=>{ const d = D[+b.dataset.i]; return `${fmtDate(d.day)}: ${um(d.n)}`; });
  toca('[data-h]', '#capH', b=>{ const h = +b.dataset.h; return `${hora(h)}: ${H[h]} ${H[h]===1?'acesso':'acessos'} no período`; });
}

async function oracao(){
  const box = document.getElementById('oracN'); if(!box) return;
  let P; try{ P = await rpc('prayer_current'); }catch(e){ box.remove(); return; }
  if(!P){ box.remove(); return; }
  box.innerHTML = `<div class="orac"><span class="n">${P.count}</span><div><span class="tag">🙏 Oração da semana</span><p style="margin-top:6px"><b>${P.count===1?'pessoa orou':'pessoas oraram'}</b> por ${esc(P.name)}</p></div></div>`;
}

const oRL = window.renderLider;
window.renderLider = async function(){
  const r = await oRL.apply(this, arguments);
  const el = document.getElementById('s-lider'), c = el && el.querySelector('.card'); if(!c || !ME || !ME.is_admin || document.getElementById('oracN')) return r;
  c.insertAdjacentHTML('afterend', `<div class="card" id="oracN"><p class="muted" style="margin:0">Carregando orações…</p></div>${NOVO.so() ? '<details class="sec rel" id="relD"><summary>📈 Relatório de uso do app</summary><div class="in" id="relIn"><p class="muted">Carregando…</p></div></details>' : ''}`);
  oracao();
  const d = document.getElementById('relD'); if(d) d.ontoggle = ()=>{ if(d.open) relatorio(); };
  return r;
};

/* ===== Anúncio do lembrete: animação de 3 s em loop, ao entrar, só para quem ainda não ativou ===== */
const ARTE = `<svg viewBox="0 0 360 230" aria-hidden="true"><defs><linearGradient id="anG" x2="0" y2="1"><stop stop-color="var(--c1)"/><stop offset="1" stop-color="var(--c2)"/></linearGradient></defs><path d="M0 0h360v230H0z" fill="url(#anG)"/>
  <circle class="ond" cx="180" cy="104" r="54" fill="none" stroke="#fff" stroke-width="5"/>
  <g class="sino"><circle cx="180" cy="42" r="9" fill="#d39b2b"/><path d="M180 44c-28 0-40 21-40 45 0 26-10 33-16 41h112c-6-8-16-15-16-41 0-24-12-45-40-45z" fill="#F5B83D"/><path d="M190 45c20 4 30 23 30 44 0 26 10 33 16 41h-28c-6-20 4-56-18-85z" fill="#ffd97a"/><path d="M118 130h124v9H118z" fill="#d39b2b"/><path d="M166 143a14 14 0 0028 0z" fill="#fff0c4"/></g>
  <g class="av"><rect x="38" y="154" width="284" height="58" rx="16" fill="#fff"/><rect x="50" y="165" width="36" height="36" rx="10" fill="var(--c1)"/><path d="M58 175q7-3 10 1 3-4 10-1v17q-7-3-10 1-3-4-10-1z" fill="#fff"/><text x="97" y="180" font-family="Inter,sans-serif" font-weight="800" font-size="14" fill="#1A1A22">Lição Jovem · 20h</text><text x="97" y="198" font-family="Inter,sans-serif" font-size="13" fill="#6B6F80">Falta o seu estudo de hoje!</text><g class="fogo"><text x="290" y="190" font-size="21">🔥</text></g></g></svg>`;
let ultimo = 0;
function anuncio(teste){
  if(document.getElementById('anLb')) return; ultimo = Date.now();
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), inst = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const can = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window, neg = can && Notification.permission === 'denied', guia = !can || neg;
  if(!can && !(ios && !inst) && !teste) return;
  const w = document.createElement('div'); w.id = 'anLb'; w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label','Ative o lembrete');
  w.innerHTML = `<div class="bx">${ARTE}<div class="tx"><h3>Não perca sua sequência!</h3><p>${neg ? 'As notificações deste app estão bloqueadas. Abra os Ajustes do celular, procure Lição Jovem em Notificações e permita.' : !can && ios && !inst ? 'No iPhone, toque em compartilhar ⬆️ e em “Adicionar à Tela de Início”. Abra o app por lá e ative o lembrete.' : 'Ative o lembrete: às 20h o celular avisa, só nos dias em que você ainda não estudou.'}</p>
    <button class="btn sim">${guia ? 'Entendi' : 'Ativar lembrete'}</button>${guia ? '' : '<button class="nao">Agora não</button>'}</div></div>`;
  document.body.appendChild(w); requestAnimationFrame(()=>w.classList.add('on'));
  const fecha = ()=>{ w.classList.remove('on'); setTimeout(()=>w.remove(), 300); };
  const nao = w.querySelector('.nao'); if(nao) nao.onclick = ()=>{ SFX.click(); fecha(); };
  const b = w.querySelector('.sim'); b.onclick = async ()=>{ SFX.click(); if(guia) return fecha(); if(teste){ toast('Foi só uma demonstração.'); return fecha(); }
    b.disabled = true;
    try{ const p = await Notification.requestPermission(); if(p !== 'granted'){ toast('Permita as notificações nos ajustes do celular.'); return fecha(); }
      if(!swReg) await initSW(); const reg = await navigator.serviceWorker.ready;
      const s = await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:b64u(VAPID_PUBLIC)});
      await rpc('save_push', {p_sub: s.toJSON()}); SFX.right(); buzz(20); confetti(80); toast('Lembrete ativado! 🔔'); renderRemind();
    }catch(e){ toast('Não deu para ativar neste celular.'); }
    fecha(); };
}
/* espera outras telas de abertura terminarem antes de mostrar */
const livre = () => ME && document.getElementById('app').style.display === 'block' && document.getElementById('splash').classList.contains('hide') && !FLOW && !t3busy && current === 'hoje' && !document.body.classList.contains('bibOn')
  && !document.querySelector('#bav,#nvW,#prMo,#modal.show,#top3.show,#s-jor.open,#nvF.on') && document.visibilityState === 'visible';
let quem = null;
async function entrada(){
  if(!token || !ME){ setTimeout(entrada, 1000); return; }
  if(Date.now() - ultimo < 4*36e5 && quem === ME.id) return;
  const id = ME.id; let on = true; try{ on = (await rpc('push_active')).on; }catch(e){ return; }
  quem = id; ultimo = Date.now(); if(on) return;
  let calmo = 0; const iv = setInterval(()=>{ if(!ME || ME.id !== id){ clearInterval(iv); return; } let l = false; try{ l = livre(); }catch(e){} calmo = l ? calmo+1 : 0; if(calmo >= 4){ clearInterval(iv); anuncio(); } }, 500);
}
entrada();
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState === 'visible') entrada(); });
document.getElementById('lgo').addEventListener('click', ()=>setTimeout(entrada, 2500));
})();
