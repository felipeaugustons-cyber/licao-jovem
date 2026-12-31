/* ===== 📖 Aba Bíblia e Ano Bíblico, e textos da lição que abrem na Bíblia =====
   Até a data abaixo só o Felipe abre; os outros veem um aviso. Depois abre sozinha para todos.
   Para adiar ou antecipar, mude a data (ano-mês-dia, 0h de Santarém). */
(()=>{
const ABRE_EM = '2026-12-31';
const liberada = () => { let d; try{ d = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Santarem'}).format(new Date()); }catch(e){ d = new Date(Date.now() - 108e5).toISOString().slice(0,10); } return d >= ABRE_EM; };
const pode = () => { try{ return !!ME && (liberada() || NOVO.so()); }catch(e){ return false; } };
const V = '202612302254';
const css = document.createElement('style');
css.textContent = `#bibF{position:fixed;left:0;right:0;top:0;bottom:0;width:100%;height:100%;border:0;z-index:5;background:#F2F3F8;display:none}
#bibF.aba{display:block}#bibF.licao{display:block;z-index:45;background:#fffaf4}
body.bibOn{overflow:hidden}
a.bref{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;cursor:pointer}
#bibSt{position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top)}`;
document.head.appendChild(css);
const st = document.createElement('i'); st.id = 'bibSt'; document.body.appendChild(st);
const nav = document.getElementById('nav'), app = document.getElementById('app');
let fr = null, pronto = null, ok = null, dono = null, aberto = false;

const btn = document.createElement('button');
btn.dataset.s = 'biblia'; btn.innerHTML = '<span class="i">🌅</span>Bíblia'; btn.style.display = 'none';
btn.onclick = () => { SFX.click(); buzz(8); if(pode()) go('biblia'); else if(ME) aviso(); };
nav.insertBefore(btn, nav.querySelector('[data-s=ranking]'));

window.BibliaHost = { get id(){ return ME.id; }, teste: () => !liberada(), sound: () => soundOn,
  get: () => rpc('bible_get'), save: d => rpc('bible_save', {p_data:d}),
  tema: () => { const c = getComputedStyle(document.documentElement); const o = {'--st': getComputedStyle(st).paddingTop};
    ['--c1','--c2'].forEach(k => o[k] = c.getPropertyValue(k).trim()); return o; },
  pronto: () => ok && ok(),
  fechar: msg => { aberto = false; ajusta(); if(msg) toast(msg); } };

function moldura(){
  if(fr && dono === ME.id) return pronto;
  if(fr) fr.remove();
  dono = ME.id; pronto = new Promise(r => ok = r);
  fr = document.createElement('iframe'); fr.id = 'bibF'; fr.title = 'Bíblia'; fr.src = 'biblia/index.html?v=' + V; app.appendChild(fr);
  return pronto;
}
function ajusta(){
  const aba = current === 'biblia' && pode();
  if(fr){ fr.className = aberto ? 'licao' : aba ? 'aba' : ''; fr.style.height = aberto || !aba ? '100%' : `calc(100% - ${nav.offsetHeight}px)`; }
  document.body.classList.toggle('bibOn', aberto || aba);
}
addEventListener('resize', ajusta);

const oGo = window.go;
window.go = s => {
  if(s !== 'biblia' || !pode()){ aberto = false; const r = oGo(s === 'biblia' ? 'hoje' : s); ajusta(); return r; }
  const ja = current === 'biblia'; current = 'biblia';
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.s === 'biblia'));
  moldura().then(() => { const B = fr.contentWindow.Biblia; if(ja) B.topo(); else B.mostra(); });
  ajusta();
};
const oOut = window.logout;
window.logout = () => { aberto = false; fechaAviso(); if(fr){ fr.remove(); fr = null; } if(current === 'biblia') current = 'hoje'; btn.style.display = 'none'; const r = oOut(); ajusta(); return r; };

/* Enquanto não abre para o grupo: aviso discreto ao tocar em Bíblia */
const cssA = document.createElement('style');
cssA.textContent = `#nav [data-s=biblia]{position:relative}#nav .nvDot{position:absolute;top:5px;left:calc(50% + 9px);width:9px;height:9px;border-radius:50%;background:#F5B83D;box-shadow:0 0 0 2px #fff}
#bavV{position:fixed;inset:0;z-index:30;background:rgba(20,8,14,.42);opacity:0;transition:opacity .3s}#bavV.on{opacity:1}
#bav{position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom));z-index:31;width:min(calc(100% - 24px),440px);transform:translate(-50%,130%);opacity:0;transition:transform .5s cubic-bezier(.2,1,.3,1),opacity .3s;border-radius:24px;overflow:hidden;background:#24101c;color:#fff;box-shadow:0 20px 50px rgba(20,5,12,.45);text-align:center}#bav.on{transform:translate(-50%,0);opacity:1}
#bav svg{display:block;width:100%}#bav .tx{padding:4px 22px 18px}#bav h2{font:400 31px/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.02em;margin:0}#bav p{margin:8px 0 0;font-size:15px;line-height:1.5;color:#ecdde2}
#bav button{min-height:46px;margin-top:10px;padding:0 26px;border:0;background:none;font:700 16px Inter,sans-serif;color:#F5B83D}
#bav .luz{animation:bavL 4s ease-in-out infinite}@keyframes bavL{0%,100%{opacity:.5}50%{opacity:1}}@media(prefers-reduced-motion:reduce){#bav,#bav .luz{animation:none;transition:none}}`;
document.head.appendChild(cssA);
const LIVRO = `<svg viewBox="0 0 360 150" aria-hidden="true"><defs><radialGradient id="bavG"><stop stop-color="#ffdf8f"/><stop offset="1" stop-color="#ffdf8f" stop-opacity="0"/></radialGradient><linearGradient id="bavC" x2="1"><stop stop-color="#7E1A24"/><stop offset="1" stop-color="#b03a50"/></linearGradient></defs><g class="luz"><ellipse cx="180" cy="96" rx="170" ry="80" fill="url(#bavG)" opacity=".55"/><path d="M96 92L52 6h34zM150 88L132 0h30zM210 88l-12-88h30zM264 92L274 6h34z" fill="#ffe9b0" opacity=".2"/></g><path d="M88 128l12 8h176l-4-10z" fill="#000" opacity=".35"/><path d="M92 100h178v26H98q-10-2-10-13t4-13z" fill="#fff3d2"/><path d="M98 106h172M98 112h172M98 118h172" stroke="#d9bd84" stroke-width="1.5"/><path d="M84 90l18-10h174l-6 20H94q-10 0-10 13t12 15h176v5H96q-20-2-20-20 0-16 8-23z" fill="url(#bavC)"/><path d="M102 80h174l-6 20H94z" fill="#c9566b" opacity=".45"/><path d="M180 83h7l-1 4h7l-1 3h-7l-2 7h-6l2-7h-7l1-3h7z" fill="#F5B83D"/><path d="M232 124h12v20l-6-6-6 6z" fill="#F5B83D"/></svg>`;
function fechaAviso(){ ['bav','bavV'].forEach(i => { const e = document.getElementById(i); if(e){ e.classList.remove('on'); setTimeout(() => e.remove(), 400); } }); }
function aviso(){
  if(document.getElementById('bav')) return fechaAviso();
  const v = document.createElement('div'), c = document.createElement('div'); v.id = 'bavV'; c.id = 'bav';
  c.setAttribute('role','dialog'); c.setAttribute('aria-label','Bíblia em atualização');
  c.innerHTML = LIVRO + `<div class="tx"><h2>Tem algo sendo preparado para você</h2><p>${esc((ME.name||'').trim().split(/\s+/)[0])}, este espaço está em atualização. Em breve ele abre primeiro para quem é da nossa classe.</p><button>Combinado</button></div>`;
  document.body.append(v, c); v.onclick = fechaAviso; c.querySelector('button').onclick = () => { SFX.click(); fechaAviso(); };
  c.offsetWidth; v.classList.add('on'); c.classList.add('on');
}

/* Sublinha as referências e abre na Bíblia. Só envolve o texto: destaques e anotações continuam iguais. */
const ALVO = '#s-hoje .ltxt, #s-hoje .refs, #s-hoje #keyTxt';
function frase(t, i){ const a = Math.max(t.lastIndexOf('. ', i), t.lastIndexOf('? ', i), t.lastIndexOf('! ', i)) + 1; let z = t.slice(i).search(/[.?!](\s|$)/); return [a, z < 0 ? t.length : i + z]; }
function liga(el){
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), N = []; let n;
  while(n = w.nextNode()) if(!n.parentElement.closest('a,button,textarea,svg')) N.push(n);
  N.forEach(n => { const t = n.nodeValue, L = BibliaRefs.refs(t); if(!L.length) return;
    const f = document.createDocumentFragment(); let p = 0;
    L.forEach(x => { const [a, z] = frase(t, x.i), G = L.filter(y => y.i >= a && y.i < z);
      const l = document.createElement('a'); l.className = 'bref'; l.href = '#'; l.setAttribute('role','button'); l.textContent = x.tx; l.dataset.r = x.id;
      if(G.length > 1 && /compar(e|em|ar|ando)\b/i.test(t.slice(a, z))) l.dataset.c = G.map(y => y.id).join('|');
      f.append(t.slice(p, x.i), l); p = x.i + x.n; });
    f.append(t.slice(p)); n.replaceWith(f); });
}
let T = 0;
const passa = () => { T = 0; if(pode()) document.querySelectorAll(ALVO).forEach(liga); };
new MutationObserver(() => { if(!T) T = setTimeout(passa, 120); }).observe(document.getElementById('s-hoje'), {childList:true, subtree:true, characterData:true});
document.addEventListener('click', e => { const l = e.target.closest && e.target.closest('a.bref'); if(!l) return; e.preventDefault(); e.stopPropagation();
  if(!pode()) return; const sl = getSelection(); if(sl && !sl.isCollapsed) return;
  SFX.click(); moldura().then(() => { aberto = true; ajusta(); fr.contentWindow.Biblia.abre(l.dataset.r, l.dataset.c); }); }, true);

/* ===== 💡 Dica: "toque no texto bíblico" — demonstração rápida com o fundo desfocado =====
   Prévia: só o Felipe (ou ?dica=1). Para liberar para todos, mude DICA_TODOS para true. */
const DICA_TODOS = false, DK = 'lj_dica_bref';
const dicaOk = () => { const f = /[?&]dica=1/.test(location.search); let visto = false; try{ visto = !!localStorage.getItem(DK); }catch(e){}
  return f || (!visto && pode() && (DICA_TODOS || (window.NOVO && NOVO.so && NOVO.so()))); };
let dicaFeita = false;
function dica(l){
  if(dicaFeita || document.getElementById('dkW') || document.getElementById('nyW') || document.getElementById('nvW') || document.querySelector('#modal.show')) return;
  dicaFeita = true; try{ localStorage.setItem(DK, '1'); }catch(e){}
  l.scrollIntoView({block:'center', behavior:'smooth'});
  setTimeout(() => {
    const r = l.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2, rw = r.width/2 + 18, rh = r.height/2 + 14;
    const st = document.createElement('style'); st.id = 'dkS'; st.textContent = `
#dkW{position:fixed;inset:0;z-index:9000;opacity:0;transition:opacity .35s}#dkW.on{opacity:1}
#dkW .bg{position:absolute;inset:0;background:rgba(20,6,12,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);
  -webkit-mask:radial-gradient(${rw}px ${rh}px at ${cx}px ${cy}px,transparent 92%,#000 100%);mask:radial-gradient(${rw}px ${rh}px at ${cx}px ${cy}px,transparent 92%,#000 100%)}
#dkW .ring{position:absolute;left:${cx-rw}px;top:${cy-rh}px;width:${rw*2}px;height:${rh*2}px;border-radius:999px;border:2.5px solid #ffd66b;box-shadow:0 0 18px rgba(255,214,107,.8);animation:dkR 1.2s ease-in-out infinite}
@keyframes dkR{50%{transform:scale(1.07);box-shadow:0 0 30px rgba(255,214,107,1)}}
#dkW .bl{position:absolute;left:16px;right:16px;${cy > innerHeight*.55 ? `bottom:${innerHeight - (cy - rh) + 16}px` : `top:${cy + rh + 16}px`};background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 14px 40px rgba(0,0,0,.35);
  opacity:0;transform:translateY(10px) scale(.96);transition:all .45s cubic-bezier(.2,1.4,.4,1)}#dkW .bl.in{opacity:1;transform:none}
#dkW .bl b{display:block;font:800 16px system-ui;color:#7E1A24;margin-bottom:4px}#dkW .bl p{margin:0;font-size:14.5px;line-height:1.4;color:#333}
#dkW .bl button{margin-top:10px;border:0;border-radius:999px;padding:9px 18px;font:800 14px system-ui;color:#fff;background:#7E1A24;opacity:0;transition:opacity .4s}#dkW .bl button.in{opacity:1}
#dkW .hd{position:absolute;left:${cx}px;top:${cy}px;font-size:42px;transform:translate(120px,160px);opacity:0;transition:transform .8s cubic-bezier(.3,.9,.4,1),opacity .3s;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4))}
#dkW .hd.in{opacity:1;transform:translate(-6px,4px)}#dkW .hd.tap{animation:dkT .35s ease}
@keyframes dkT{50%{transform:translate(-6px,4px) scale(.82)}}
#dkW .rp{position:absolute;left:${cx}px;top:${cy}px;width:16px;height:16px;margin:-8px;border-radius:50%;background:rgba(255,214,107,.7);opacity:0}
#dkW .rp.go{animation:dkP .7s ease-out}@keyframes dkP{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(7)}}
#dkW .bk{position:absolute;left:50%;bottom:-120px;transform:translateX(-50%);width:min(320px,86vw);background:linear-gradient(180deg,#fffaf2,#f6ead8);border-radius:20px 20px 14px 14px;
  padding:14px 16px;box-shadow:0 -10px 40px rgba(0,0,0,.35);transition:bottom .5s cubic-bezier(.2,1.2,.4,1);text-align:center}
#dkW .bk.in{bottom:28px}#dkW .bk .ic{font-size:30px;display:block;animation:dkB 1s ease-in-out infinite}@keyframes dkB{50%{transform:rotateY(180deg)}}
#dkW .bk b{display:block;font:800 15px system-ui;color:#5b2a1a;margin-top:4px}#dkW .bk small{color:#8a6a55}`;
    document.head.appendChild(st);
    const w = document.createElement('div'); w.id = 'dkW';
    w.innerHTML = `<div class="bg"></div><div class="ring"></div><div class="rp"></div><div class="hd">👆</div>
      <div class="bl"><b>📖 Novidade na lição!</b><p>Toque no texto bíblico <u>sublinhado</u> e ele abre direto na Bíblia do app.</p><button>Entendi 👍</button></div>
      <div class="bk"><span class="ic">📖</span><b>${l.textContent}</b><small>abrindo na Bíblia…</small></div>`;
    document.body.appendChild(w); requestAnimationFrame(() => w.classList.add('on'));
    const q = c => w.querySelector(c), T = (ms, f) => setTimeout(() => { if(w.isConnected) f(); }, ms);
    T(350, () => q('.bl').classList.add('in'));
    T(1000, () => q('.hd').classList.add('in'));
    T(1900, () => { q('.hd').classList.add('tap'); q('.rp').classList.add('go'); try{ SFX.click(); }catch(e){} if(navigator.vibrate) try{ navigator.vibrate(12); }catch(e){} });
    T(2300, () => q('.bk').classList.add('in'));
    T(3900, () => { q('.bk').classList.remove('in'); q('.bl button').classList.add('in'); });
    const fecha = () => { w.classList.remove('on'); setTimeout(() => { w.remove(); st.remove(); }, 380); };
    T(9000, fecha); w.onclick = fecha;
  }, 550);
}
const dkIO = new IntersectionObserver(es => { es.forEach(e => { if(e.isIntersecting && e.intersectionRatio > .9 && dicaOk()) { dkIO.disconnect(); setTimeout(() => dica(e.target), 700); } }); }, {threshold:[.9, 1]});
new MutationObserver(() => { if(dicaFeita || !dicaOk()) return; document.querySelectorAll('#s-hoje a.bref:not([data-dk])').forEach(a => { a.dataset.dk = 1; dkIO.observe(a); }); })
  .observe(document.getElementById('s-hoje'), {childList:true, subtree:true});

(function liga2(){ let on = false; try{ on = pode(); }catch(e){} const log = !!ME; btn.style.display = log ? '' : 'none'; const pt = btn.querySelector('.nvDot'); if(log && !on && !pt) btn.insertAdjacentHTML('beforeend','<b class="nvDot"></b>'); if(on && pt) pt.remove(); if(on) passa(); setTimeout(liga2, log ? 5000 : 600); })();
})();
