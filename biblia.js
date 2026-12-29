/* ===== 📖 Aba Bíblia e Ano Bíblico, e textos da lição que abrem na Bíblia (teste: só o Felipe vê) =====
   Para liberar ao grupo, troque BIBLIA_PARA_TODOS para true. */
(()=>{
const BIBLIA_PARA_TODOS = false;
const pode = () => { try{ return !!ME && (BIBLIA_PARA_TODOS || NOVO.so()); }catch(e){ return false; } };
const V = '202612282100';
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
btn.onclick = () => { SFX.click(); buzz(8); go('biblia'); };
nav.insertBefore(btn, nav.querySelector('[data-s=ranking]'));

window.BibliaHost = { get id(){ return ME.id; }, sound: () => soundOn,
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
window.logout = () => { aberto = false; if(fr){ fr.remove(); fr = null; } if(current === 'biblia') current = 'hoje'; btn.style.display = 'none'; const r = oOut(); ajusta(); return r; };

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

(function liga2(){ let on = false; try{ on = pode(); }catch(e){} btn.style.display = on ? '' : 'none'; if(on) passa(); setTimeout(liga2, on ? 5000 : 600); })();
})();
