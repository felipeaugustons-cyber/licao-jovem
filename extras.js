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
.rel .fil{display:flex;gap:8px;flex-wrap:wrap}.rel table{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.rel td,.rel th{padding:6px 0;border-bottom:1px solid #EEF0F6;text-align:left}.rel td+td,.rel th+th{text-align:right}`;
document.head.appendChild(css);

const num = n => n == null ? '–' : String(n).replace('.', ',');
const F = {days: 30, all: false};
const hora = h => `${h}h às ${(h+1)%24}h`;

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
    <details style="margin-top:14px"><summary class="muted">Ver em números</summary><table><tr><th>Horário</th><th>Acessos</th></tr>${H.map((n,h)=>n?`<tr><td>${hora(h)}</td><td>${n}</td></tr>`:'').join('')}</table><table><tr><th>Dia</th><th>${F.all?'Pessoas':'Alunos'}</th></tr>${D.slice().reverse().map(d=>`<tr><td>${fmtDate(d.day)}</td><td>${d.n}</td></tr>`).join('')}</table></details>
    <p class="muted small" style="margin:14px 0 0">Cada pessoa conta uma vez por hora em cada dia. A média não inclui o dia de hoje. ${R.since ? `O tempo e o número de vezes são medidos desde ${fmtDate(R.since)}; antes disso, contam só as horas de leitura, quiz, oração e login.` : ''}</p>`;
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
})();
