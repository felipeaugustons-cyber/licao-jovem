/* Novidades do 1º tri 2027 (jornada em vídeo, Armaria realista, molduras) — ligadas só para quem está em NOVO_PARA */
/* liga sozinho para todos a partir de 26/12/2026 (horário de Santarém); antes disso, só para o Felipe testar */
window.NOVO = { DIA: '2026-12-26', FIM: '2027-03-26',
  /* só o Felipe vê (prévias que ainda não foram aprovadas para todos) */
  so: () => { try{ return !!ME && /^felipe\b/i.test((ME.name||'').trim()); }catch(e){ return false; } },
  hoje: () => { try{ return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santarem'}).format(new Date()); }catch(e){ return new Date().toISOString().slice(0,10); } },
  on: () => { try{ if(NOVO.hoje() >= NOVO.DIA) return true; return !!ME && (!!ME.is_admin || /^felipe\b/i.test((ME.name||'').trim())); }catch(e){ return false; } } };
(()=>{
const ORDER=['cinto','calcado','couraca','escudo','capacete','espada'];
const A=window.Armor, J=window.Journey;
const VIDF=[0,1,2,3,4,5];
const nOf=own=>{ const s=new Set(own||[]); return ORDER.filter(k=>s.has(k)).length; };
const css=document.createElement('style'); css.textContent=`
.rwimg{display:block;width:100%;max-width:240px;margin:0 auto;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.45)}
#nvF{position:fixed;inset:0;z-index:9000;background:#05040e;display:none;flex-direction:column;align-items:center;justify-content:center}
#nvF.on{display:flex}#nvF .st{position:relative;height:min(70vh,calc(88vw * 16 / 9));aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#0b1128}
#nvF video,#nvF img{position:absolute;inset:4%;width:92%;height:92%;object-fit:contain}#nvF img{opacity:0;transition:opacity .6s}#nvF img.on{opacity:1}
#nvF .tx{text-align:center;margin-top:14px;color:#fff;opacity:0;transition:.6s}#nvF .tx.on{opacity:1}
#nvF .k{font:800 11px system-ui;letter-spacing:.2em;color:#ffd76a}#nvF .h{font:400 34px/1 'Bebas Neue',sans-serif;margin-top:4px}
#nvF button{margin-top:12px;border:0;border-radius:14px;padding:12px 24px;font:800 14px system-ui;background:linear-gradient(#ffe7a0,#d39b2b);color:#3a2600}
#nvJ{position:fixed;inset:0;z-index:8999;border:0;width:100%;height:100%;display:none;background:#000}#nvJ.on{display:block}`;
document.head.appendChild(css);
const box=document.createElement('div'); box.id='nvF'; box.innerHTML='<div class="st"><video playsinline></video><img alt=""></div><div class="tx"><div class="k"></div><div class="h"></div><button>Continuar</button></div>'; document.body.appendChild(box);
const fr=document.createElement('iframe'); fr.id='nvJ'; fr.allow='autoplay'; document.body.appendChild(fr);
const origW=A.warrior;
A.warrior=(own,gold,fresh,fem)=>{ if(!NOVO.on()) return origW(own,gold,fresh,fem); const f = fem===undefined ? A.fem : fem;
  return `<img class="rwimg" src="previa/armaria/${f?'f':'m'}${nOf(own)}.jpg" alt="">`; };
const NM={cinto:'Cinto da Verdade',calcado:'Calçado da Paz',couraca:'Couraça da Justiça',escudo:'Escudo da Fé',capacete:'Capacete da Salvação',espada:'Espada do Espírito'};
const origF=A.forge;
A.forge=(k,own,gold,photo)=>{ if(!NOVO.on()) return origF(k,own,gold,photo);
  return new Promise(ok=>{ const n=nOf(own), F=A.fem, v=box.querySelector('video'), im=box.querySelector('img'), tx=box.querySelector('.tx');
    im.classList.remove('on'); tx.classList.remove('on'); im.src=`previa/armaria/${F?'f':'m'}${n}.jpg`; box.classList.add('on');
    const useV = !F || VIDF.includes(n-1);
    if(!useV){ v.removeAttribute('src'); v.load(); box.querySelector('.st').style.background='radial-gradient(circle,#fff3c4,#ffd76a 30%,#0b1128 70%)'; setTimeout(()=>{ im.classList.add('on'); tx.classList.add('on'); box.querySelector('.st').style.background='#0b1128'; },900); }
    else v.src=`previa/armaria/t${n-1}_${F?'f':'m'}.mp4`;
    const k2 = n===6?'espada':k; tx.querySelector('.k').textContent = n===6?'LENDÁRIA · ARMADURA DE DEUS':'PEÇA FORJADA · '+n+' DE 6';
    tx.querySelector('.h').textContent = n===6?(F?'GUERREIRA DE CRISTO':'SOLDADO DE CRISTO'):NM[k2]||'';
    const fin=()=>{ im.classList.add('on'); tx.classList.add('on'); };
    if(!useV) { tx.querySelector('button').onclick=()=>{ box.classList.remove('on'); ok(); }; return; }
    v.onended=fin; v.muted=false; v.play().catch(()=>{ v.muted=true; v.play().catch(fin); });
    tx.querySelector('button').onclick=()=>{ box.classList.remove('on'); v.pause(); ok(); }; }); };
/* jornada: cena do dia em vídeo */
const scene=q=>new Promise(res=>{ fr.src=`previa/caminho/index.html?auto=1&g=${A.fem?'f':'m'}&${q}`; fr.classList.add('on');
  const h=e=>{ if(e.data==='caminho-done'){ window.removeEventListener('message',h); res(); } }; window.addEventListener('message',h); });
const bonusBox=document.createElement('div'); bonusBox.id='nvB'; document.body.appendChild(bonusBox);
const bcss=document.createElement('style'); bcss.textContent=`#nvB{position:fixed;inset:0;z-index:9001;display:none;align-items:center;justify-content:center;background:rgba(5,4,14,.86);padding:20px}#nvB.on{display:flex}
#nvB .c{max-width:380px;width:100%;background:linear-gradient(#1b1640,#0d0b22);border:1px solid #ffd76a55;border-radius:20px;padding:22px;color:#fff;text-align:center;font-family:Inter,system-ui}
#nvB .k{font:800 11px system-ui;letter-spacing:.2em;color:#ffd76a}#nvB h3{font:400 30px 'Bebas Neue',sans-serif;margin:6px 0 10px}#nvB p{margin:0 0 14px;line-height:1.4}
#nvB .o{display:block;width:100%;margin:8px 0;padding:12px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff12;color:#fff;font:600 15px Inter,system-ui;text-align:left}
#nvB .o.ok{background:#1f8a4c;border-color:#35c27a}#nvB .o.no{background:#8a1f2b;border-color:#e0566a}#nvB .go{margin-top:10px;border:0;border-radius:14px;padding:12px 24px;font:800 14px system-ui;background:linear-gradient(#ffe7a0,#d39b2b);color:#3a2600;display:none}`;
document.head.appendChild(bcss);
const esc2=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bonus=o=>new Promise(ok=>{ const Q=o.bonus; if(!Q || Q.my_choice!=null || !o.answerBonus){ ok(); return; }
  bonusBox.innerHTML=`<div class="c"><div class="k">⭐ PERGUNTA BÔNUS · VALE 10 PONTOS</div><h3>DA SEMANA</h3><p><b>${esc2(Q.prompt)}</b></p>${Q.options.map((t,k)=>`<button class="o" data-k="${k}">${esc2(t)}</button>`).join('')}<button class="go">Continuar</button></div>`;
  bonusBox.classList.add('on'); const all=[...bonusBox.querySelectorAll('.o')], go=bonusBox.querySelector('.go');
  all.forEach(b=>b.onclick=async()=>{ all.forEach(x=>x.disabled=true); let r=null; try{ r=await o.answerBonus(Q.id,+b.dataset.k); }catch(e){}
    if(r){ all[r.correct] && all[r.correct].classList.add('ok'); if(!r.is_correct) b.classList.add('no'); }
    go.style.display='inline-block'; go.onclick=()=>{ bonusBox.classList.remove('on'); ok(); }; }); });
const origPlay=J.play;
J.play=async(o)=>{ if(!NOVO.on()) return origPlay(o);
  const d=new Date(((o.days[o.todayIdx]||{}).day)+'T12:00:00'); const wd=(d.getDay()+1)%7; /* sáb=0 … sex=6 */
  const prev=o.days[o.todayIdx-1], miss = prev && !prev.read && !prev.pre;
  const own=new Set(((window.ARMJ||{}).own)||[]), left=ORDER.filter(k=>!own.has(k));
  const q=`d=${wd}&w=${Math.floor(o.todayIdx/7)}&pc1=${left[0]||'x'}&pc2=${left[1]||'x'}`;
  if(miss) await scene('miss=1');
  await scene(q); fr.classList.remove('on'); fr.src='about:blank';
  await bonus(o);
  const dia=(o.days[o.todayIdx]||{}).day;
  if(dia===NOVO.FIM && !localStorage.getItem('lj_fim_'+NOVO.FIM)){ try{ localStorage.setItem('lj_fim_'+NOVO.FIM,'1'); }catch(e){} await finale(); } };
/* encerramento do trimestre: coroação na Nova Jerusalém (último dia, depois do estudo) */
const finale=()=>new Promise(ok=>{ const w=document.createElement('div');
  w.style.cssText='position:fixed;inset:0;z-index:9002;background:#000;display:flex;align-items:center;justify-content:center';
  w.innerHTML=`<video playsinline preload="auto" style="width:100%;height:100%;object-fit:cover" src="previa/caminho/media/fim_${A.fem?'f':'m'}.mp4"></video><button style="position:absolute;bottom:calc(22px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:none;border:0;border-radius:14px;padding:13px 26px;font:800 14px system-ui;background:linear-gradient(#ffe7a0,#d39b2b);color:#3a2600">Continuar ▸</button>`;
  document.body.appendChild(w); const v=w.querySelector('video'), b=w.querySelector('button');
  const end=()=>{ v.pause(); w.remove(); ok(); }; b.onclick=end;
  v.onended=()=>{ b.style.display='block'; };
  v.play().catch(()=>{ b.textContent='▶ Toque para assistir'; b.style.display='block'; b.onclick=()=>{ b.style.display='none'; b.onclick=end; v.play().catch(end); }; }); });
const oc=J.close; J.close=()=>{ if(!NOVO.on()) return oc&&oc(); fr.classList.remove('on'); fr.src='about:blank'; oc&&oc(); };
})();

/* molduras realistas (imagens) */
(()=>{ if(!window.Armor) return; const FRI = {"cinto": [1024, 1024, 512.5, 472.6, 286.6], "calcado": [1024, 1024, 511.9, 495.5, 321.7], "couraca": [1024, 1024, 511.9, 553.9, 312.9], "capacete": [1024, 1024, 511.8, 604.1, 230.3], "espada": [1024, 1024, 513.3, 513.5, 312.7], "completa": [1024, 1024, 511.7, 537.5, 235.3], "escudo": [1024, 1024, 511.6, 583.2, 224.9]}; const ow = Armor.wrap;
  Armor.wrap = (av, k, size, lv) => { if(!k || !FRI[k] || !NOVO.on()) return ow(av, k, size, lv); const [W,H,hx,hy,hr] = FRI[k], s = 69/hr, x = 120-hx*s, y = 120-hy*s;
    const svg = (c, inner) => `<svg class="${c}${k==='completa'&&c==='fr'?' glow':''}" viewBox="-16 -26 272 272" aria-hidden="true">${inner}</svg>`;
    return `<span class="frw${lv>1?' lv'+lv:''}" style="--s:${size}px">${svg('bk','')}${av}${svg('fr', `<image href="previa/armaria/molduras/${k}.webp" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(W*s).toFixed(1)}" height="${(H*s).toFixed(1)}"/>`)}</span>`; };
})();

/* Sábado na classe: quando o professor marca a presença, a cena abre na próxima vez que o aluno abrir o app */
(()=>{ let busy=false;
  const check = async () => {
    if(busy || !window.NOVO || !NOVO.on() || document.visibilityState!=='visible') return;
    if(document.getElementById('nvW')){ setTimeout(check, 3000); return; }
    try{ if(typeof FLOW!=='undefined' && FLOW) return; }catch(e){}
    busy=true;
    try{
      const b = await rpc('my_breakdown',{p_scope:'quarter'}); const n = +(b && b.presencas) || 0;
      const key = 'lj_cls_' + ME.id, seen = store.get(key);
      if(seen === null){ store.set(key, String(n)); return; }
      if(n > +seen){
        store.set(key, String(n));
        const pts = (typeof ATT!=='undefined' && ATT) ? ATT : 30;
        const fr = document.getElementById('nvJ'); if(!fr) return;
        fr.src = `previa/caminho/index.html?auto=1&g=${Armor.fem?'f':'m'}&d=7&pts=${pts}`; fr.classList.add('on');
        await new Promise(res=>{ const h=e=>{ if(e.data==='caminho-done'){ window.removeEventListener('message',h); res(); } }; window.addEventListener('message',h); });
        fr.classList.remove('on'); fr.src='about:blank';
      } else if(n < +seen) store.set(key, String(n));
    }catch(e){ console.warn(e); }
    finally{ busy=false; }
  };
  const start = () => { try{ if(ME && document.getElementById('app').style.display==='block'){ setTimeout(check, 2500); return; } }catch(e){} setTimeout(start, 800); };
  start();
  document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') setTimeout(check, 1500); });
})();

/* Boas-vindas do novo trimestre: aparece uma vez, na primeira abertura */
(()=>{ const KEY='lj_bemvindo_2027q1';
  const css=document.createElement('style'); css.textContent=`#nvW{position:fixed;inset:0;z-index:9500;background:#000;display:flex;flex-direction:column;justify-content:flex-end;opacity:0;transition:opacity .8s}
#nvW.on{opacity:1}#nvW video,#nvW img.po{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#nvW .gr{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.55),transparent 26%,transparent 55%,rgba(0,0,0,.85))}
#nvW .tp{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 34px);text-align:center;color:#fff;padding:0 18px;text-shadow:0 2px 16px #000;opacity:0;transform:translateY(-10px);transition:1.2s .6s}
#nvW.on .tp{opacity:1;transform:none}
#nvW .k{font:800 11px system-ui;letter-spacing:.3em;color:#ffd76a}#nvW .h{font:400 40px/1 'Bebas Neue',sans-serif;letter-spacing:.03em;margin-top:8px}
#nvW .s{font:italic 500 15px Georgia,serif;color:#f5ecd8;margin-top:10px}
#nvW .bt{position:relative;margin:0 22px calc(env(safe-area-inset-bottom) + 26px);text-align:center;opacity:0;transition:1s 1.6s}#nvW.on .bt{opacity:1}
#nvW .go{border:0;border-radius:16px;padding:15px 30px;font:800 16px system-ui;background:linear-gradient(#ffe7a0,#d39b2b);color:#3a2600;box-shadow:0 8px 30px rgba(255,200,80,.45)}
#nvW .tap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;padding:14px 22px;border-radius:30px;background:rgba(0,0,0,.55);box-shadow:0 0 0 2px rgba(255,215,106,.85);color:#fff;font:800 15px system-ui;display:none}#nvW.wait .tap{display:block}`;
  document.head.appendChild(css);
  const show=()=>{ if(document.getElementById('nvW')) return; const w=document.createElement('div'); w.id='nvW';
    w.innerHTML=`<img class="po" src="previa/caminho/poster/bemvindo.jpg" alt=""><video src="previa/caminho/media/bemvindo.mp4" playsinline loop autoplay preload="auto"></video><div class="gr"></div><div class="tap">▶ Toque para começar</div>
      <div class="tp"><div class="k">LIÇÃO JOVEM · 1º TRIMESTRE 2027</div><div class="h">SEJA BEM-VINDO<br>AO NOVO TRIMESTRE</div><div class="s">Cristo – o personagem central das profecias</div></div>
      <div class="bt"><button class="go">Começar a jornada ▸</button></div>`;
    document.body.appendChild(w); const v=w.querySelector('video'); v.muted=false; v.volume=1; requestAnimationFrame(()=>w.classList.add('on'));
    /* sempre com som: se o celular bloquear o som automático, o primeiro toque começa com som */
    v.play().catch(()=>{ w.classList.add('wait'); const go1=()=>{ w.classList.remove('wait'); v.muted=false; v.play().catch(()=>{}); w.removeEventListener('click',go1,true); }; w.addEventListener('click',go1,true); });
    w.querySelector('.go').onclick=()=>{ store.set(KEY,'1'); w.classList.remove('on'); setTimeout(()=>w.remove(),800); }; };
  const start=()=>{ try{ if(ME && document.getElementById('app').style.display==='block'){ if(NOVO.on() && (!store.get(KEY) || /[?&]bemvindo=/.test(location.search))) setTimeout(show,600); return; } }catch(e){} setTimeout(start,700); };
  start(); window.NOVO.bemvindo=show;
})();

/* ===== Tema do 1º trimestre 2027 (vinho) a partir de 26/12, e prévia da semana só para o Felipe ===== */
(()=>{
const WINE = {c1:'#7E1A24', c2:'#B6405A', accent:'#4FA3D1', ink:'#1A1A22', gold:'#F5B83D'};
const Q = new URLSearchParams(location.search);
const PVQ = Q.get('previa');
const PV = PVQ ? (/^\d{4}-\d\d-\d\d$/.test(PVQ) ? PVQ : '2026-12-26') : null;
const isFel = () => { try{ return !!ME && (!!ME.is_admin || /^felipe\b/i.test((ME.name||'').trim())); }catch(e){ return false; } };
const pvOn = () => !!PV && isFel();
const markPv = () => { try{ if(isFel()) localStorage.setItem('lj_pv','1'); else if(typeof ME!=='undefined' && ME) localStorage.removeItem('lj_pv'); else setTimeout(markPv, 800); }catch(e){} }; markPv();
const realHoje = NOVO.hoje;
NOVO.hoje = () => pvOn() ? PV : realHoje();
const wineTime = () => { const h = NOVO.hoje(); return h >= '2026-12-26' && h <= '2027-03-26'; };
const oT = window.applyTheme;
window.applyTheme = t => oT(wineTime() ? {...(t||{}), ...WINE} : t);
const tick = () => { try{ if(wineTime()) oT({...(THEME||{}), ...WINE}); }catch(e){} };
tick(); setTimeout(tick, 1500); setTimeout(tick, 4000);
if(!PV) return;

const add = (iso,n) => { const d = new Date(iso+'T12:00:00'); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); };
const W0 = add(PV, -((new Date(PV+'T12:00:00').getDay()+1) % 7)), W1 = add(W0, 6);
const inWk = d => d && d >= W0 && d <= W1;
const ANS = {}; const LOCAL = {read:{}, notes:{}};
const raw = window.rpc;
const conv = (d, today) => { if(!d) return d; const fix = q => { if(!q) return q; ANS[q.id] = q.answer; const o = {...q}; if(!today) o.correct = q.answer; delete o.answer;
    if(LOCAL[q.id]) Object.assign(o, LOCAL[q.id]); return o; };
  return {...d, is_today: today, read: today ? !!LOCAL.read[d.day] : true, questions: (d.questions||[]).map(fix), bonus: fix(d.bonus)}; };
window.rpc = async (fn, args={}) => {
  if(!pvOn()) return raw(fn, args);
  const day = args.p_day;
  switch(fn){
    case 'get_day': {
      if(!day || day === PV) return conv(await raw('preview_day', {p_day:PV}), true);
      if(inWk(day) && day < PV) return conv(await raw('preview_day', {p_day:day}), false);
      return raw(fn, args); }
    case 'get_week': return raw('preview_week', {p_day:PV});
    case 'get_week_keys': { const [w, w0] = await Promise.all([raw('preview_week', {p_day:PV}), raw('preview_week', {p_day:add(PV,-7)})]); const o = await raw(fn, args).catch(()=>[]); return (o||[]).concat([w0, w].filter(Boolean)); }
    case 'my_progress': { const p = await raw(fn, args); const days = (p && p.days || []).filter(x=>x.day < W0);
      for(let d = W0; d < PV; d = add(d,1)) days.push({day:d, lesson_no:1, read:true, correct:3, total:3});
      return {...p, days}; }
    case 'mark_read': LOCAL.read[PV] = true; return {ok:true};
    case 'answer': { const c = ANS[args.p_question]; const r = {is_correct: args.p_choice === c, correct: c};
      LOCAL[args.p_question] = {my_choice: args.p_choice, ...r}; return r; }
    case 'save_notes': if(inWk(day)){ LOCAL.notes[day] = {...(LOCAL.notes[day]||{}), ...args}; return {ok:true}; } break;
    case 'get_notes': if(inWk(day)){ const n = LOCAL.notes[day]||{}; return {highlights:n.p_highlights||[], note:n.p_note||''}; } break;
    case 'get_notes_range': if(args.p_from >= W0) return []; break;
    case 'save_reflection': case 'submit_challenge': return {ok:true};
  }
  return raw(fn, args);
};

/* barra da prévia: escolhe o dia da semana */
const WD = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const bar = () => {
  if(!pvOn()){ if(typeof ME==='undefined' || !ME) return setTimeout(bar, 600); return; }
  if(document.getElementById('pvBar')) return;
  const s = document.createElement('style'); s.textContent = `#pvBar{position:fixed;left:0;right:0;top:0;z-index:9000;background:#1A1A22;color:#fff;font:600 12px/1.2 system-ui,sans-serif;padding:6px 8px calc(6px);display:flex;gap:6px;align-items:center;overflow-x:auto;box-shadow:0 2px 10px rgba(0,0,0,.3)}
#pvBar b{white-space:nowrap;color:#F5B83D;margin-right:2px}#pvBar a{white-space:nowrap;color:#fff;text-decoration:none;padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.12)}#pvBar a.on{background:#B6405A}
body.pvb{padding-top:38px}`;
  document.head.appendChild(s);
  const b = document.createElement('div'); b.id = 'pvBar';
  let h = '<b>👁️ PRÉVIA · só você vê</b>';
  for(let d = W0; d <= W1; d = add(d,1)){ const x = new Date(d+'T12:00:00'); h += `<a href="?previa=${d}" class="${d===PV?'on':''}">${WD[x.getDay()]} ${x.getDate()}</a>`; }
  h = h.replace('</b>', '</b>' + `<a href="?previa=${add(W0,-7)}">◀</a>`); h += `<a href="?previa=${add(W0,7)}">▶</a><a href="./">Sair</a>`;
  b.innerHTML = h; document.body.appendChild(b); document.body.classList.add('pvb');
  const on = b.querySelector('a.on'); if(on) on.scrollIntoView({inline:'center'});
};
bar();
})();

/* ===== Professores: estudo antecipado agora fica na aba Hoje (index.html: loadFut) ===== */

/* ===== 🙏 Em oração nesta semana (prévia: só o Felipe vê) ===== */
(()=>{
const oRC = window.renderChallenge, oLE = window.leaderExtras, oBLE = window.bindLeaderExtras;
const e = t => String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css = `.pray{position:relative;overflow:hidden;text-align:center;background:linear-gradient(160deg,#fff 0%,#FFF7E6 100%);border:1px solid rgba(201,140,20,.35)}
.pray .tag{background:#F5B83D;color:#3a2600}.pray .pav{width:92px;height:92px;margin:14px auto 8px;border-radius:50%;box-shadow:0 0 0 4px #fff,0 0 0 7px rgba(245,184,61,.6),0 10px 30px rgba(201,140,20,.35);overflow:hidden;display:flex;align-items:center;justify-content:center}
.pray .pav>*{width:100%!important;height:100%!important;font-size:38px!important}.pray h3{margin:4px 0 2px;font-size:20px}.pray .sub{margin:0 0 14px;color:#6b5a3a;font-size:14px}
.pray .pb{border:0;border-radius:999px;padding:13px 22px;font:800 15px system-ui,sans-serif;background:linear-gradient(#ffe7a0,#e0a93a);color:#3a2600;box-shadow:0 6px 16px rgba(201,140,20,.35);display:inline-flex;gap:8px;align-items:center}
.pray .pb.done{background:#F3EBDA;color:#7a5a1a;box-shadow:none}.pray .cnt{display:block;margin-top:10px;font-size:13px;color:#7a6440}
.pray textarea{width:100%;min-height:84px;margin-top:12px;border-radius:14px;border:1px solid #E7D7B5;padding:12px;font:15px system-ui,sans-serif;resize:vertical;background:#fff}
.pray .ok{margin-top:12px;font-weight:700;color:#7a5a1a}.pray .fx{position:absolute;inset:0;pointer-events:none}.pray .fx i{position:absolute;bottom:40px;font-style:normal;font-size:22px;animation:prUp 1.6s ease-out forwards}
@keyframes prUp{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-170px) scale(1.2);opacity:0}}
.pinbox .pm{padding:12px;border-radius:14px;background:#FFF7E6;margin:8px 0;text-align:left}.pinbox .pm b{display:block;font-size:13px;color:#7a5a1a;margin-bottom:4px}
.prA{padding:10px 0;border-bottom:1px solid #EEF0F6}.prA p{margin:4px 0 8px}.prA .r{display:flex;gap:6px}`;
const addCss = () => { if(document.getElementById('prCss')) return; const s = document.createElement('style'); s.id = 'prCss'; s.textContent = css; document.head.appendChild(s); };
const av = p => { try{ return avatar(p.id, p.name); }catch(x){ return `<div>${e((p.name||'?')[0])}</div>`; } };
const burst = box => { const fx = box.querySelector('.fx'); if(!fx) return; for(let i=0;i<9;i++){ const s = document.createElement('i'); s.textContent = i%3 ? '✨' : '🙏'; s.style.left = (15+Math.random()*70)+'%'; s.style.animationDelay = (i*.08)+'s'; fx.appendChild(s); setTimeout(()=>s.remove(), 2200); } };

async function drawPray(){
  if(!NOVO.on()) return; addCss();
  const chal = document.getElementById('chal'); if(!chal) return;
  let box = document.getElementById('pray'); if(!box){ box = document.createElement('div'); box.id = 'pray'; chal.after(box); }
  let P, IN = [], TK = []; try{ [P, IN, TK] = await Promise.all([rpc('prayer_current'), rpc('prayer_inbox').catch(()=>[]), rpc('prof_tasks_me').catch(()=>[])]); }catch(x){ return; }
  let h = '';
  const dm = d => { const x = new Date(d+'T12:00:00'); return String(x.getDate()).padStart(2,'0')+'/'+String(x.getMonth()+1).padStart(2,'0'); };
  (TK||[]).forEach((T,ti)=>{ const pf = (T.prof||'').split(/\s+/)[0], al = (T.aluno||'').split(/\s+/)[0], fa = T.aluno_gender==='f', pfem = T.prof_gender==='f';
    const hi = `Olá, ${pfem?'professora':'professor'} ${e(pf)}!`;
    const body = T.kind==='oracao' ? `Nesta semana você foi ${pfem?'sorteada':'sorteado'} para orar ${fa?'pela':'pelo'} <b>${e(al)}</b> no grupo da classe. Envie um áudio ou um texto intercedendo por ${fa?'ela':'ele'}.`
      : T.kind==='audio' ? `${(()=>{ const d=new Date(NOVO.hoje()+'T12:00:00').getDay(); return d===3?'Chegou a quarta-feira! Envie':(d===4||d===5)?'Ainda dá tempo! Envie':'Prepare-se: na quarta-feira, envie'; })()} no grupo da classe um áudio de até <b>1 minuto</b> com o título <b>“Bênçãos da Lição da Semana”</b>, contando o que a lição ensinou até aqui.`
      : `Prepare uma <b>ilustração ou dinâmica</b> sobre a lição para apresentar na classe no próximo sábado, <b>${dm(T.present_day)}</b>.`;
    const ic = T.kind==='oracao' ? '🙏' : T.kind==='audio' ? '🎙️' : '🎨';
    const nm = T.kind==='oracao' ? 'Oração no grupo' : T.kind==='audio' ? 'Áudio da quarta' : 'Ilustração de sábado';
    h += `<div class="card pray pfc" data-w="${T.week_start}" data-k="${T.kind}" style="background:linear-gradient(160deg,#fff 0%,#EEF4FF 100%);border-color:rgba(79,163,209,.45)"><span class="tag" style="background:#4FA3D1;color:#fff">🎓 Desafio do professor · ${ic} ${nm}</span>
      <p style="margin:14px 0 6px;font:700 17px/1.35 system-ui,sans-serif">${hi}</p><p class="sub" style="color:#3b4a5a">${body}</p>
      <button class="pb pfDone" style="background:linear-gradient(#bfe3f5,#4FA3D1);color:#06263a">✅ Desafio concluído · +20</button><small class="muted" style="display:block;margin-top:8px">Só você vê este desafio.</small></div>`; });
  const got = (IN||[]).find(x=>x.notes && x.notes.length || x.count);
  if(got){ const k = 'lj_pin_'+got.week_start; if(!localStorage.getItem(k)){
    h += `<div class="card pray pinbox"><span class="tag">💌 Mensagens de oração para você</span><p class="sub" style="margin-top:12px">Na semana passada, <b>${got.count}</b> ${got.count===1?'pessoa orou':'pessoas oraram'} por você. 🙏</p>
      ${got.notes.map(n=>`<div class="pm"><b>${e(n.name)}</b>${e(n.note)}</div>`).join('')}<button class="pb" id="pinOk" style="margin-top:8px">Amém 🙏</button></div>`; } }
  if(P && P.prayed && !P.is_me && P.prayed_day && P.today && P.prayed_day < P.today) P = null; /* já orou num dia anterior: some até a próxima semana */
  if(P){
    const name1 = e((P.name||'').split(/\s+/)[0]);
    h += `<div class="card pray"><div class="fx"></div><span class="tag">🙏 Em oração nesta semana</span>
      <div class="pav">${av(P)}</div><h3>${e(P.name)}</h3>
      <p class="sub">${P.is_me ? 'Nesta semana, a classe toda está orando por <b>você</b>! 💛' : `Nesta semana, estamos orando por <b>${name1}</b>.`}</p>
      ${P.is_me ? '' : P.prayed ? `<button class="pb done" id="prBtn">🙏 Você orou por ${name1}</button>` : `<button class="pb" id="prBtn">🙏 Orar por ${name1}</button>`}
      <span class="cnt" id="prCnt">${P.count ? `🙏 ${P.count} ${P.count===1?'oração':'orações'} nesta semana` : 'Seja o primeiro a orar 🙏'}</span>
      <div id="prMsg"></div></div>`;
  }
  box.innerHTML = h;
  box.querySelectorAll('.pfc').forEach(c=>{ const bt = c.querySelector('.pfDone'); bt.onclick = async ()=>{ bt.disabled = true;
    try{ await rpc('prof_task_done',{p_week:c.dataset.w, p_kind:c.dataset.k}); try{ SFX.fanfare(); }catch(x){}
      c.innerHTML = `<p style="margin:6px 0;font-weight:800;color:#1d5b80">✅ Desafio concluído! +20 pontos</p><p class="sub" style="margin:0">Obrigado, ${({oracao:'sua intercessão faz diferença 🙏',audio:'sua palavra abençoa a classe 🎙️',dinamica:'a classe vai amar 🎨'})[c.dataset.k]}</p>`; }catch(x){ bt.disabled = false; toast(x.message); } }; });
  const ok = document.getElementById('pinOk'); if(ok) ok.onclick = ()=>{ try{ localStorage.setItem('lj_pin_'+got.week_start,'1'); }catch(x){} ok.closest('.card').remove(); };
  const b = document.getElementById('prBtn'); if(!b) return;
  const msg = done => { const m = document.getElementById('prMsg');
    m.innerHTML = `<div class="ok">${done?'Que bom que você orou! 💛':'Amém! Deus ouve a sua oração. 💛'}</div>
      <textarea id="prNote" maxlength="600" placeholder="Quer deixar uma mensagem para ${(P.name||'').split(/\s+/)[0]}? Ela recebe no próximo sábado, depois que o professor ler.">${e(P.note||'')}</textarea>
      <button class="pb" id="prSend" style="margin-top:10px">Enviar mensagem 💌</button>`;
    document.getElementById('prSend').onclick = async ()=>{ const t = document.getElementById('prNote').value.trim(); if(!t) return toast('Escreva a mensagem primeiro 🙂');
      try{ await rpc('prayer_tap',{p_note:t}); P.note = t; toast('Mensagem enviada! 💌'); m.innerHTML = '<div class="ok">💌 Mensagem enviada! Ela chega no próximo sábado.</div>'; }catch(x){ toast(x.message); } }; };
  b.onclick = async ()=>{ if(P.prayed){ msg(true); return; }
    b.disabled = true; await moment(P); try{ const r = await rpc('prayer_tap',{}); P.prayed = true; P.count = r.count; try{ buzz([20,30,20]); }catch(x){}
      burst(b.closest('.card')); b.classList.add('done'); b.textContent = '🙏 Você orou por '+(P.name||'').split(/\s+/)[0]; b.disabled = false;
      document.getElementById('prCnt').textContent = `🙏 ${r.count} ${r.count===1?'oração':'orações'} nesta semana`; msg(false); }catch(x){ b.disabled = false; toast(x.message); } };
}
/* momento de oração: fundo suave, áudio da classe e cronômetro discreto */
const fmt = t => { t = Math.max(0, Math.floor(t||0)); return Math.floor(t/60)+':'+String(t%60).padStart(2,'0'); };
function moment(P){ return new Promise(done=>{
  const n1 = e((P.name||'').split(/\s+/)[0]);
  const w = document.createElement('div'); w.id = 'prMo';
  w.style.cssText = 'position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:30px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 38%,rgba(120,80,20,.55),rgba(12,8,2,.92) 70%);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .9s ease';
  w.innerHTML = `<div class="prAv" style="width:112px;height:112px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px rgba(255,255,255,.85),0 0 60px 18px rgba(245,184,61,.45);animation:prGlow 4s ease-in-out infinite">${av(P)}</div>
    <div style="margin-top:26px;font:700 24px/1.3 system-ui,sans-serif">Ore por ${n1}…</div>
    <div style="margin-top:10px;max-width:300px;opacity:.8;font:15px/1.5 system-ui,sans-serif">Feche os olhos e apresente a vida ${P.gender==='m'?'dele':'dela'} a Deus.</div>
    <div style="position:absolute;bottom:calc(34px + env(safe-area-inset-bottom));left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:8px">
      <div style="width:120px;height:2px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden"><i id="prBar" style="display:block;height:100%;width:0;background:rgba(255,231,160,.85);transition:width .25s linear"></i></div>
      <small id="prTime" style="opacity:.55;font:12px system-ui,sans-serif;letter-spacing:.5px">0:00</small>
      <button id="prSkip" style="margin-top:4px;border:0;background:none;color:#fff;opacity:.35;font:12px system-ui,sans-serif;padding:6px 10px">pular</button></div>`;
  if(!document.getElementById('prGlowK')){ const k = document.createElement('style'); k.id = 'prGlowK'; k.textContent = '@keyframes prGlow{0%,100%{box-shadow:0 0 0 4px rgba(255,255,255,.85),0 0 40px 10px rgba(245,184,61,.35)}50%{box-shadow:0 0 0 4px rgba(255,255,255,.95),0 0 70px 24px rgba(245,184,61,.55)}}#prMo .prAv>*{width:100%!important;height:100%!important;font-size:46px!important}'; document.head.appendChild(k); }
  document.body.appendChild(w); requestAnimationFrame(()=>w.style.opacity = '1');
  const a = new Audio('media/oracao60.m4a'); a.preload = 'auto';
  let fin = false, t0 = Date.now(), DUR = 60;
  const end = ()=>{ if(fin) return; fin = true; clearInterval(iv); try{ a.pause(); }catch(x){} w.style.opacity = '0'; setTimeout(()=>{ w.remove(); done(); }, 900); };
  const iv = setInterval(()=>{ const t = a.duration && !a.paused ? a.currentTime : (Date.now()-t0)/1000, d = a.duration || DUR;
    document.getElementById('prTime').textContent = fmt(t)+' / '+fmt(d); document.getElementById('prBar').style.width = Math.min(100, t/d*100)+'%'; if(t >= d) end(); }, 250);
  a.onended = end; w.querySelector('#prSkip').onclick = end;
  a.play().catch(()=>{});
}); }
if(oRC) window.renderChallenge = async function(){ const r = await oRC.apply(this, arguments); try{ await drawPray(); }catch(x){} return r; };

/* aba do professor: revisar mensagens e quem não quer ser sorteado */
if(oLE && oBLE){
  window.leaderExtras = function(){ const h = oLE.apply(this, arguments); if(!NOVO.on()) return h;
    return `<details class="sec" id="prAdm"><summary>🙏 Oração da semana</summary><div class="in" id="prAdmIn"><p class="muted">Carregando…</p></div></details>` + h; };
  window.bindLeaderExtras = async function(){ const r = await oBLE.apply(this, arguments); if(!NOVO.on()) return r;
    const box = document.getElementById('prAdmIn'); if(!box) return r;
    let draw = async ()=>{ let A; try{ A = await rpc('admin_prayer'); }catch(x){ box.textContent = 'Não foi possível carregar.'; return; }
      const pend = A.notes.filter(n=>n.status==='pendente');
      box.innerHTML = `<p style="margin:0 0 6px">Nesta semana: <b>${e(A.current ? A.current.name : '—')}</b></p>
        <div id="ptAdm" class="muted" style="margin:0 0 8px">Carregando desafios dos professores…</div>
        <p class="muted" style="margin:0 0 10px">As mensagens só chegam ao aluno no sábado seguinte, e só as que você aprovar.</p>
        <b>Mensagens para revisar (${pend.length})</b>
        ${pend.length ? pend.map(n=>`<div class="prA"><small class="muted">${e(n.author)} → ${e(n.to)}</small><p>${e(n.note)}</p><div class="r"><button class="toggle on" data-ok="${n.week_start}|${n.author_id}">✓ Aprovar</button><button class="toggle" data-no="${n.week_start}|${n.author_id}">Apagar</button></div></div>`).join('') : '<p class="muted">Nenhuma mensagem esperando. 🙌</p>'}
        <details style="margin-top:12px"><summary class="muted">Quem não quer ser sorteado</summary>${A.optout.map(m=>`<label style="display:flex;justify-content:space-between;padding:6px 0"><span>${e(m.name)}</span><input type="checkbox" data-out="${m.id}" ${m.no_prayer?'checked':''}></label>`).join('')}</details>`;
      box.querySelectorAll('[data-ok],[data-no]').forEach(b=>b.onclick = async ()=>{ const [w,a] = (b.dataset.ok||b.dataset.no).split('|');
        try{ await rpc('admin_prayer_set',{p_week:w, p_author:a, p_status:b.dataset.ok?'aprovado':'apagado'}); draw(); }catch(x){ toast(x.message); } });
      box.querySelectorAll('[data-out]').forEach(c=>c.onchange = async ()=>{ try{ await rpc('admin_prayer_optout',{p_member:c.dataset.out, p_out:c.checked}); toast(c.checked?'Não será sorteado.':'Volta para o sorteio.'); }catch(x){ toast(x.message); } }); };
    const fillPT = async ()=>{ const el = document.getElementById('ptAdm'); if(!el) return; try{ const L = await rpc('admin_prof_tasks'); const nm = {oracao:'🙏 Oração no grupo', audio:'🎙️ Áudio da quarta', dinamica:'🎨 Ilustração de sábado'};
      el.className = ''; el.innerHTML = '<b>🎓 Desafios dos professores</b>' + L.map(t=>`<div style="display:flex;justify-content:space-between;padding:5px 0;font-size:14px"><span>${nm[t.kind]}${t.kind==='dinamica'?` <small class="muted">(semana ${t.week_start.slice(8,10)}/${t.week_start.slice(5,7)})</small>`:''}</span><span><b>${e(t.prof)}</b> ${t.done?'✅':'⏳'}</span></div>`).join(''); }catch(x){ el.textContent=''; } };
    const d0 = draw; draw = async ()=>{ await d0(); await fillPT(); }; draw(); return r; };
}
})();

/* ===== 📣 Aviso: Retiro Espiritual AJAU 2027 (prévia: só o Felipe vê) ===== */
(()=>{
const oRC = window.renderChallenge; if(!oRC) return;
const URL_R = 'https://mj-ebenezer.github.io/retiro/', FIM = '2027-02-05', ATE = '2027-02-03', K = 'lj_retiro_off';
const css = `.retiro{position:relative;overflow:hidden;color:#fff;background:radial-gradient(120% 90% at 100% 0%,#2f6f8f 0%,rgba(47,111,143,0) 55%),linear-gradient(160deg,#0f1c2e 0%,#18324a 100%);border:0;padding:20px 18px 18px}
.retiro .x{position:absolute;top:8px;right:10px;border:0;background:none;color:#fff;opacity:.5;font-size:18px;padding:6px}
.retiro .tg{display:inline-block;font:800 10px system-ui;letter-spacing:.18em;color:#ffd76a;border:1px solid rgba(255,215,106,.5);border-radius:999px;padding:4px 9px}
.retiro h3{margin:12px 0 0;font:400 30px/1 'Bebas Neue',system-ui,sans-serif;letter-spacing:.03em}.retiro .rc{font:italic 600 16px Georgia,serif;color:#9fd6ea;margin-top:4px}
.retiro .row{display:flex;gap:10px;margin:14px 0}.retiro .bx{flex:1;background:rgba(255,255,255,.08);border-radius:14px;padding:10px;text-align:center}
.retiro .bx b{display:block;font:800 22px system-ui}.retiro .bx small{opacity:.75;font-size:11px}
.retiro .go{display:block;width:100%;text-align:center;border-radius:14px;padding:14px;font:800 15px system-ui;background:linear-gradient(#ffe7a0,#d39b2b);color:#3a2600;text-decoration:none;animation:rtPulse 2.4s ease-in-out infinite;will-change:transform,box-shadow}
@keyframes rtPulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(255,215,106,.0),0 0 14px 2px rgba(255,215,106,.25)}50%{transform:scale(1.045);box-shadow:0 0 0 6px rgba(255,215,106,.12),0 0 28px 8px rgba(255,215,106,.45)}}
.retiro .row{margin-bottom:18px}
.retiro .nt{margin:10px 0 0;text-align:center;font-size:11.5px;opacity:.65}`;
async function draw(){
  const hj = NOVO.hoje(); if(hj > ATE) return;
  try{ const off = localStorage.getItem(K); if(off && off > hj) return; }catch(x){}
  if(!document.getElementById('rtCss')){ const s = document.createElement('style'); s.id = 'rtCss'; s.textContent = css; document.head.appendChild(s); }
  const ref = document.getElementById('pray') || document.getElementById('chal'); if(!ref) return;
  let box = document.getElementById('retiro'); if(!box){ box = document.createElement('div'); box.id = 'retiro'; ref.after(box); }
  const dias = Math.round((new Date(FIM+'T12:00:00') - new Date(hj+'T12:00:00')) / 864e5);
  box.innerHTML = `<div class="card retiro"><button class="x" aria-label="Ocultar">✕</button><span class="tg">📣 AVISO DA LIDERANÇA</span>
    <h3>RETIRO ESPIRITUAL AJAU 2027</h3><div class="rc">Reconectados</div>
    <div class="row"><div class="bx"><b>05 a 09</b><small>de fevereiro</small></div><div class="bx"><b>${dias}</b><small>${dias===1?'dia para o retiro':'dias para o retiro'}</small></div></div>
    <a class="go" href="${URL_R}" target="_blank" rel="noopener">Fazer minha inscrição ›</a>
    <p class="nt">Inscrições para membros da Igreja Central de Uruará</p></div>`;
  box.querySelector('.x').onclick = ()=>{ const d = new Date(hj+'T12:00:00'); d.setDate(d.getDate()+5); try{ localStorage.setItem(K, d.toISOString().slice(0,10)); }catch(x){} box.remove(); };
}
window.renderChallenge = async function(){ const r = await oRC.apply(this, arguments); try{ setTimeout(draw, 400); }catch(x){} return r; };
})();

/* ===== 🎆 Ano Novo (31/12 e 01/01) — prévia: só o Felipe ou ?anonovo=1 ===== */
(()=>{
  const LIBERADO = true;                // true = aparece para todos em 31/12 e 01/01
  const DIAS = ['2026-12-31','2027-01-01'];
  const forced = /[?&]anonovo=1/.test(location.search);
  const css = `
#nyW{position:fixed;inset:0;z-index:9999;background:radial-gradient(ellipse at 50% 30%,#2a0b18 0%,#12040b 55%,#050104 100%);overflow:hidden;opacity:0;transition:opacity .5s;font-family:system-ui,-apple-system,sans-serif}
#nyW.on{opacity:1}#nyW canvas{position:absolute;inset:0;width:100%;height:100%}
#nyW .flash{position:absolute;inset:0;background:#fff3c4;opacity:0;pointer-events:none}
#nyW .flash.go{animation:nyFl .7s ease-out}
@keyframes nyFl{0%{opacity:.85}100%{opacity:0}}
#nyW .ttl{position:absolute;left:0;right:0;top:20%;text-align:center;pointer-events:none}
#nyW .fz{margin-bottom:10px;font:900 clamp(30px,10vw,54px)/1 'Bebas Neue',system-ui;letter-spacing:.14em;color:#fff;opacity:0;transform:scale(.4);text-shadow:0 0 18px rgba(255,210,120,.7)}
#nyW .yr{font:900 clamp(96px,34vw,190px)/.9 'Bebas Neue',system-ui;letter-spacing:.03em;opacity:0;transform:scale(3);
  background:linear-gradient(180deg,#fff8d6 0%,#ffd66b 35%,#e2a32b 60%,#fff0a8 75%,#b87a12 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 6px 22px rgba(255,190,60,.55))}
#nyW .yr.sh{background-size:100% 220%;animation:nySh 2.6s linear infinite}
@keyframes nySh{0%{background-position:0 0}100%{background-position:0 -220%}}
#nyW .fz.in{animation:nyIn .55s cubic-bezier(.2,1.6,.4,1) forwards}
#nyW .yr.in{animation:nyYr .7s cubic-bezier(.15,1.3,.35,1) forwards}
@keyframes nyIn{to{opacity:1;transform:scale(1)}}
@keyframes nyYr{to{opacity:1;transform:scale(1)}}
#nyW .nyc{position:absolute;left:18px;right:18px;bottom:max(26px,env(safe-area-inset-bottom));padding:20px 18px 18px;border-radius:22px;text-align:center;color:#fff;
  background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.05));border:1px solid rgba(255,215,120,.35);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  opacity:0;transform:translateY(40px);transition:all .6s cubic-bezier(.2,1.2,.4,1)}
#nyW .nyc.in{opacity:1;transform:none}
#nyW .nyc h2{margin:0 0 6px;font:800 21px system-ui;color:#ffe08a}
#nyW .nyc p{margin:0 0 10px;font-size:15px;line-height:1.45;color:#f6e9ee}
#nyW .nyc .vs{font-style:italic;color:#ffe9b0;font-size:14.5px}
#nyW .nyc .vs small{display:block;font-style:normal;opacity:.75;margin-top:3px;font-size:12px}
#nyW .nyc button{margin-top:6px;width:100%;border:0;border-radius:999px;padding:14px;font:800 16px system-ui;color:#3a2300;
  background:linear-gradient(180deg,#fff3c0,#f2bf48);box-shadow:0 8px 26px rgba(242,191,72,.45);animation:nyPu 1.8s ease-in-out infinite}
@keyframes nyPu{50%{transform:scale(1.04);box-shadow:0 10px 34px rgba(242,191,72,.7)}}
#nyW .gate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:0;border-radius:28px;padding:22px 30px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:46px;color:#3a2300;background:linear-gradient(180deg,#fff3c0,#f2bf48);box-shadow:0 0 0 0 rgba(242,191,72,.6);animation:nyGt 1.6s ease-in-out infinite;z-index:2}
#nyW .gate b{font:800 18px system-ui}#nyW .gate small{font:600 12px system-ui;opacity:.7}
@keyframes nyGt{0%{box-shadow:0 0 0 0 rgba(242,191,72,.55);transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.05)}100%{box-shadow:0 0 0 26px rgba(242,191,72,0);transform:translate(-50%,-50%) scale(1)}}
#nyW .x{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:18px;z-index:3}`;
  const today = () => (window.NOVO && NOVO.hoje) ? NOVO.hoje() : new Date().toISOString().slice(0,10);
  const KEY = d => 'lj_anonovo_2027';
  const store = { get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set:k=>{ try{ localStorage.setItem(k,'1'); }catch(e){} } };

  function show(){
    if(document.getElementById('nyW')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const d = today(), vespera = forced && /[?&]dia=31/.test(location.search);  // desde 31/12 todos veem a versão “Feliz 2027”
    const nome = (((typeof ME!=='undefined' && ME)||{}).name||'').trim().split(/\s+/)[0] || '';
    const w = document.createElement('div'); w.id = 'nyW';
    w.innerHTML = `<canvas class="fw"></canvas><canvas class="pp"></canvas><div class="flash"></div><button class="x" aria-label="Fechar">✕</button>
      <div class="ttl"><div class="fz">${vespera ? 'CHEGANDO' : 'FELIZ'}</div><div class="yr">2027</div></div>
      <div class="nyc">
        <h2>${vespera ? `${nome ? nome + ', parabéns' : 'Parabéns'} por sua dedicação no estudo diário da lição em 2026!` : `Feliz Ano Novo${nome ? ', ' + nome : ''}! 🎉`}</h2>
        <p>${vespera ? 'Que o último dia do ano seja de gratidão. Amanhã começa um ano novinho para caminharmos juntos com Jesus.' : 'Um ano novinho para estudar a Palavra, crescer com o grupo e caminhar com Jesus todos os dias.'}</p>
        <p class="vs">“Eis que faço uma coisa nova.”<small>Isaías 43:19</small></p>
        <button>${vespera ? 'Terminar 2026 com Deus ›' : 'Começar 2027 com Deus ›'}</button>
      </div>`;
    document.body.appendChild(w); requestAnimationFrame(()=>w.classList.add('on'));
    const cv = w.querySelector('canvas.fw'), cx = cv.getContext('2d'), cv2 = w.querySelector('canvas.pp'), px = cv2.getContext('2d'); let W, H, DPR = Math.min(2, window.devicePixelRatio||1);
    const fit = ()=>{ W = cv.width = cv2.width = innerWidth*DPR; H = cv.height = cv2.height = innerHeight*DPR; }; fit(); addEventListener('resize', fit);
    const P = [], C = []; let alive = true, t0 = performance.now();
    const GOLD = ['#ffd66b','#fff1b0','#f2b53a','#ffe08a','#e8a628'], COLS = ['#ffd66b','#ff6b8a','#7fd4ff','#b58cff','#ffffff','#ff9f43','#6bff9e'];
    let actx = null, bus = null;
    const audio = ()=>{ if(actx) return actx; try{ const on = (typeof soundOn==='undefined') || soundOn; if(!on) return null;
      actx = (typeof ctx==='function' && ctx()) || new (window.AudioContext||window.webkitAudioContext)(); if(actx.state==='suspended') actx.resume();
      const comp = actx.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 4; bus = actx.createGain(); bus.gain.value = .8; bus.connect(comp); comp.connect(actx.destination); }catch(e){ actx = null; } return actx; };
    const noise = (sec)=>{ const b = actx.createBuffer(1, actx.sampleRate*sec, actx.sampleRate), c = b.getChannelData(0); for(let i=0;i<c.length;i++) c[i] = Math.random()*2-1; return b; };
    const out = (pan)=>{ const g = actx.createGain(); let n = g; if(actx.createStereoPanner){ const p = actx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(bus); } else g.connect(bus); return n; };
    const whistle = (pan)=>{ const a = audio(); if(!a || !bus) return; try{ const t = a.currentTime, o = a.createOscillator(), g = out(pan);
      o.type = 'sine'; o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(1500 + Math.random()*500, t + .7);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.025, t + .1); g.gain.linearRampToValueAtTime(0, t + .75); o.connect(g); o.start(t); o.stop(t + .8); }catch(e){} };
    const pop = (v=.5, pan=0)=>{ const a = audio(); if(!a || !bus) return; try{ const t = a.currentTime;
      // grave: baque suave
      const o = a.createOscillator(), og = out(pan); o.type = 'sine'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(38, t + .45);
      og.gain.setValueAtTime(.0001, t); og.gain.exponentialRampToValueAtTime(.55*v, t + .015); og.gain.exponentialRampToValueAtTime(.0001, t + .7); o.connect(og); o.start(t); o.stop(t + .75);
      // corpo: ruído abafado
      const n = a.createBufferSource(), f = a.createBiquadFilter(), ng = out(pan); n.buffer = noise(1.6); f.type = 'lowpass';
      f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(160, t + 1.2);
      ng.gain.setValueAtTime(.0001, t); ng.gain.exponentialRampToValueAtTime(.32*v, t + .02); ng.gain.exponentialRampToValueAtTime(.0001, t + 1.5);
      n.connect(f); f.connect(ng); n.start(t); n.stop(t + 1.6);
      // estalinhos (crepitar) depois da explosão
      for(let k=0;k<14;k++){ const tt = t + .25 + Math.random()*.9, c = a.createBufferSource(), hp = a.createBiquadFilter(), cg = out(pan + (Math.random()-.5)*.4);
        c.buffer = noise(.03); hp.type = 'highpass'; hp.frequency.value = 3000 + Math.random()*3000;
        cg.gain.setValueAtTime(.0001, tt); cg.gain.exponentialRampToValueAtTime(.05*v, tt + .003); cg.gain.exponentialRampToValueAtTime(.0001, tt + .03);
        c.connect(hp); hp.connect(cg); c.start(tt); c.stop(tt + .04); }
    }catch(e){} };
    const burst = (x, y, big)=>{ const col = COLS[Math.random()*COLS.length|0], n = big ? 120 : 70, sp = (big ? 7.5 : 5.5)*DPR;
      for(let i=0;i<n;i++){ const a = Math.random()*Math.PI*2, v = sp*(.35+Math.random()*.75);
        P.push({x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, life:1, dec:.011+Math.random()*.012, col: Math.random()<.25 ? '#fff' : col, r:(1.4+Math.random()*1.6)*DPR}); }
       };
    const rocket = (big)=>{ const rx = W*(.15+Math.random()*.7); P.push({x:rx, y:H, vx:(Math.random()-.5)*1.2*DPR, vy:-(10.5+Math.random()*3.5)*DPR, rk:1, ty:H*(.14+Math.random()*.28), big, life:1, col:'#ffe9b0', r:2.2*DPR}); };
    const paper = (n)=>{ for(let i=0;i<n;i++) C.push({x:Math.random()*W, y:-20*DPR - Math.random()*H*.6, vy:(1.4+Math.random()*2.2)*DPR, vx:(Math.random()-.5)*1.2*DPR,
      w:(6+Math.random()*7)*DPR, h:(10+Math.random()*12)*DPR, a:Math.random()*6.28, va:(Math.random()-.5)*.25, sw:Math.random()*6.28, col:GOLD[Math.random()*GOLD.length|0]}); };
    // sequência: foguetes → FELIZ → 2027 com flash e chuva de papel dourado → mensagem
    const fz = w.querySelector('.fz'), yr = w.querySelector('.yr'), card = w.querySelector('.nyc'), fl = w.querySelector('.flash');
    const T = (ms, f)=> setTimeout(()=>{ if(alive) f(); }, ms);
    // som dos fogos (gravação enviada pelo Felipe), com explosões sincronizadas
    const ONS = [[.09,1],[1.73,2],[2.0,0],[3.97,1],[4.3,0],[4.55,1],[5.09,0],[5.87,0],[6.22,0],[7.94,0],[8.22,1],[8.48,0],[9.11,0]];
    const snd = new Audio('media/fogos.m4a?v=1'); snd.loop = true; snd.preload = 'auto'; snd.volume = .9;
    const somOn = (typeof soundOn==='undefined') || soundOn; let oi = 0, lastT = 0, useSnd = false;
    const gate = document.createElement('button'); gate.className = 'gate'; gate.innerHTML = '🎆<b>Toque para celebrar</b><small>com som 🔊</small>'; w.appendChild(gate);
    const go = ()=>{ gate.remove(); t0 = performance.now();
      if(somOn){ snd.play().then(()=>{ useSnd = true; }).catch(()=>{}); }
      seq(); };
    gate.onclick = go;
    const seq = ()=>{
    T(700, ()=>fz.classList.add('in'));
    T(1730, ()=>{ yr.classList.add('in'); fl.classList.add('go'); paper(140); if(navigator.vibrate) try{ navigator.vibrate([40,40,80]); }catch(e){} });
    T(2500, ()=>{ yr.classList.add('sh'); card.classList.add('in'); });
    };
    let nextR = 2600;
    const loop = (now)=>{ if(!alive) return; const el = now - t0;
      if(!gate.isConnected){
        const at = useSnd ? snd.currentTime : ((now - t0)/1000) % 11.7;
        if(at < lastT) oi = 0; lastT = at;
        while(oi < ONS.length && ONS[oi][0] <= at){ const [_, k] = ONS[oi++];
          if(k === 2){ burst(W*.5, H*.3, true); burst(W*.24, H*.22); burst(W*.76, H*.24); }
          else burst(W*(.15+Math.random()*.7), H*(.14+Math.random()*.3), k === 1); }
        if(el > nextR){ rocket(false); nextR = el + 1400 + Math.random()*1400; } }
      if(!gate.isConnected && el > 2500 && C.length < 90 && Math.random()<.3) paper(2);
      cx.globalCompositeOperation = 'destination-out'; cx.fillStyle = 'rgba(0,0,0,.25)'; cx.fillRect(0,0,W,H);
      cx.globalCompositeOperation = 'lighter';
      for(let i=P.length-1;i>=0;i--){ const p = P[i];
        if(p.rk){ p.x += p.vx; p.y += p.vy; p.vy += .12*DPR; cx.fillStyle = p.col; cx.beginPath(); cx.arc(p.x,p.y,p.r,0,7); cx.fill();
          if(p.y <= p.ty || p.vy >= 0){ P.splice(i,1); burst(p.x, p.y, p.big); } continue; }
        p.x += p.vx; p.y += p.vy; p.vx *= .975; p.vy = p.vy*.975 + .06*DPR; p.life -= p.dec;
        if(p.life <= 0){ P.splice(i,1); continue; }
        cx.globalAlpha = Math.max(0, p.life); cx.fillStyle = p.col; cx.beginPath(); cx.arc(p.x,p.y,p.r*(.6+p.life*.6),0,7); cx.fill(); }
      cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over'; px.clearRect(0,0,W,H);
      for(let i=C.length-1;i>=0;i--){ const c = C[i]; c.sw += .05; c.x += c.vx + Math.sin(c.sw)*.8*DPR; c.y += c.vy; c.a += c.va;
        if(c.y > H + 30*DPR){ C.splice(i,1); continue; }
        px.save(); px.translate(c.x,c.y); px.rotate(c.a); px.scale(1, Math.cos(c.sw*1.7));
        const g = px.createLinearGradient(-c.w/2,0,c.w/2,0); g.addColorStop(0,c.col); g.addColorStop(.5,'#fffbe6'); g.addColorStop(1,c.col);
        px.fillStyle = g; px.fillRect(-c.w/2,-c.h/2,c.w,c.h); px.restore(); }
      requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    const close = ()=>{ if(!alive) return; alive = false; try{ const v0 = snd.volume; let k = 0; const fd = setInterval(()=>{ k++; snd.volume = Math.max(0, v0*(1-k/10)); if(k>=10){ clearInterval(fd); snd.pause(); } }, 50); }catch(e){} store.set(KEY(d)); w.classList.remove('on'); setTimeout(()=>{ w.remove(); st.remove(); removeEventListener('resize', fit); }, 500); };
    w.querySelector('.x').onclick = close; w.querySelector('.nyc button').onclick = ()=>{ paper(70); setTimeout(close, 900); };
  }
  const ok = ()=> forced || (DIAS.includes(today()) && !store.get(KEY(today())) && (LIBERADO || (window.NOVO && NOVO.so && NOVO.so())));
  const start = ()=>{ try{ if(typeof ME!=='undefined' && ME && document.getElementById('app').style.display==='block'){ if(ok()) setTimeout(show, forced ? 300 : 1400); return; } }catch(e){} setTimeout(start, 700); };
  start(); window.NOVO && (window.NOVO.anonovo = show);
})();
