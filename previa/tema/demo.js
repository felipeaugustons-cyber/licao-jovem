/* Lição Jovem · modo apresentação: banco de dados simulado, sem conexão com o app real */
(()=>{
const H = new URLSearchParams(location.hash.slice(1));
const CENA = H.get('cena') || 'dia';
try{ Object.keys(localStorage).filter(k=>k.startsWith('lj_')).forEach(k=>localStorage.removeItem(k)); }catch(e){}
const LIDER = CENA.startsWith('l-');
const DSEL = H.get('d');
const CFG = DSEL!==null ? {today: new Date(Date.UTC(2026,11,26+(+DSEL))).toISOString().slice(0,10)} : {
  login:   {today:'2027-01-12', logged:false},
  dia:     {today:'2027-01-12'},
  desafio: {today:'2027-01-13', challenge:true},
  sexta:   {today:'2027-01-15', bonus:true},
  perdi:   {today:'2027-01-14', miss:[11]},
  ranking: {today:'2027-01-12', tab:'ranking'},
}[CENA] || {today:'2027-01-12', tab:'lider', open:H.get('abrir')};
const TODAY = CFG.today;
const ME_ID = LIDER ? 'L' : 'J';
const ME_NAME = LIDER ? 'Líder' : 'Júlia';
if(H.get('v')) document.head.insertAdjacentHTML('beforeend','<style>#tira{display:none!important}</style>');
window.DEMO = {cena:CENA, tab:CFG.tab, open:CFG.open};
try{ if(CFG.logged !== false) localStorage.setItem('lj_token','demo'); localStorage.setItem('lj_photo_hint','1'); }catch(e){}
window.confirm = ()=>true;
window.prompt = (m)=> /PIN/.test(m) ? '4321' : 'ok';

const W = [
  {week_start:'2026-12-26', lesson_no:1, key_text:'Daniel 1; 2', story:'Há um Deus no céu, o qual revela os mistérios.', title:'O propósito da profecia'},
  {week_start:'2027-01-02', lesson_no:2, key_text:'(Lição 2)', story:'', title:'Lição 2'},
  {week_start:'2027-01-09', lesson_no:3, key_text:'(Lição 3)', story:'', title:'Lição 3'}];
const iso = i => new Date(Date.UTC(2026,11,26+i)).toISOString().slice(0,10);
const IDX = Math.round((Date.parse(TODAY) - Date.parse('2026-12-26'))/864e5);
const SEC = ['Abertura','comTEXTO','comPREENDA','comENTE','comPARE','comPARTILHE','comSENSO'];
const DAYT = {
  '2026-12-26':{title:'O propósito da profecia', refs:'Dn 1; 2', q:[
    ['Quem era o rei de Babilônia que teve um sonho e ficou inquieto com o futuro?',['Ciro','Nabucodonosor','Belsazar','Dario'],1,'Dn 2:1'],
    ['Segundo Daniel 2:28, quem revela os mistérios?',['Os sábios do império','Os astrólogos','O Deus que está no céu','O próprio rei'],2,'Dn 2:28'],
    ['Qual é o texto bíblico desta semana?',['Daniel 1 e 2','Apocalipse 1 e 2','Isaías 53','Daniel 7 e 8'],0,'Lição 1']]},
  '2026-12-27':{title:'Daniel em Babilônia', refs:'Dn 1; 2; Jr 27:12-17', q:[
    ['Para quem Deus revelou primeiro o sonho de Daniel 2?',['Para Daniel','Para Nabucodonosor','Para Jeremias','Para os sábios'],1,'Dn 2:1'],
    ['Por volta de que ano Daniel foi levado para Babilônia?',['586 a.C.','722 a.C.','605 a.C.','539 a.C.'],2,'Dn 1:1'],
    ['Qual profeta advertiu Judá antes do cativeiro?',['Jeremias','Elias','Jonas','Amós'],0,'Jr 27:12-17']]},
  '2027-01-12':{title:'O poder do Espírito', refs:'At 2:1-21; Jl 2:28-31', q:[
    ['Quantas pessoas foram batizadas depois do sermão de Pedro no Pentecostes?', ['Cem','Mil','Três mil','Cinco mil'], 2, 'At 2:41'],
    ['Como a lição chama o derramamento do Espírito no Pentecostes?', ['Chuva serôdia','Chuva temporã','Orvalho do céu','Fogo do altar'], 1, 'Jl 2:23'],
    ['Segundo Joel 2:28, a quem o Espírito seria derramado?', ['Só aos sacerdotes','Só aos idosos','A jovens e idosos, homens e mulheres','Só aos reis'], 2, 'Jl 2:28']]},
  '2027-01-13':{title:'Plenitude', refs:'Pv 1:23; At 2:4; Gl 5:22, 23', q:[
    ['Qual texto fala de ser “cheio do Espírito”?', ['Ef 5:18','Gn 1:1','Sl 23:1','Mt 1:1'], 0, 'Ef 5:18'],
    ['Segundo Atos 1:8, o Espírito nos dá poder para ser o quê?', ['Juízes','Testemunhas','Profetas','Reis'], 1, 'At 1:8'],
    ['Qual destes é fruto do Espírito em Gálatas 5:22?', ['Orgulho','Pressa','Alegria','Fama'], 2, 'Gl 5:22']]},
  '2027-01-14':{title:'O testemunho de Jesus', refs:'Ap 12:17; 19:10', q:[
    ['Segundo Apocalipse 19:10, o testemunho de Jesus é o quê?', ['O espírito da profecia','A lei de Moisés','O templo','O batismo'], 0, 'Ap 19:10'],
    ['Quais as duas marcas da igreja do tempo do fim em Ap 12:17?', ['Riqueza e poder','Mandamentos e testemunho de Jesus','Templos e festas','Milagres e sinais'], 1, 'Ap 12:17'],
    ['Onde João estava quando recebeu o Apocalipse?', ['Roma','Éfeso','Patmos','Jerusalém'], 2, 'Ap 1:9']]},
  '2027-01-15':{title:'Compromisso com a missão', refs:'Ef 4:11-13; Ap 12:17', q:[
    ['Segundo Efésios 4, para que servem os dons espirituais?', ['Para enfeitar o culto','Para capacitar para a missão','Para separar a igreja','Para ganhar prêmios'], 1, 'Ef 4:12'],
    ['Em que continentes Ellen White foi missionária?', ['Ásia e África','Europa e Austrália','América do Sul','Antártida'], 1, 'Lição'],
    ['Por que Satanás fica irado com o povo de Deus, segundo Ap 12:17?', ['Porque é rico','Porque guarda os mandamentos e tem o testemunho de Jesus','Porque é numeroso','Porque tem templos']  , 1, 'Ap 12:17']]},
};
const S = {logged: CFG.logged !== false, read:false, ans:{}, bonus:null, chStatus:null, reset:null, att:{}, subs:[{member_id:'A',name:'Ana Clara',challenge_id:1,title:'Lição nos Stories',day:'2027-01-13',points:10,status:'pendente',note:'@anaclara'},{member_id:'D',name:'Davi',challenge_id:1,title:'Lição nos Stories',day:'2027-01-13',points:10,status:'pendente',note:'@davi.r'}],
  prizes:[['🥇','1º lugar','Bíblia de estudo'],['🥈','2º lugar','Livro + caneca do grupo'],['🥉','3º lugar','Camiseta do grupo'],['👑','Fiel no trimestre','Certificado + marcador para quem fizer 80% dos pontos']], att_bonus:10};
const BASE = [{id:'A',name:'Ana Clara',points:160},{id:'U',name:'Lucas',points:150},{id:'B',name:'Bia',points:110},{id:ME_ID,name:ME_NAME,points:100},{id:'D',name:'Davi',points:60},{id:'P',name:'Pedro',points:40}];
S.arm = {earned:960, own:(H.has('arm')?H.get('arm'):'cinto,calcado,couraca,escudo,capacete').split(',').filter(Boolean), frame:H.get('fr')||null, trophies:[]};
const PR = {cinto:100,calcado:120,couraca:140,escudo:160,capacete:180,espada:200};
const ARMS = ()=>{ const spent = S.arm.own.reduce((t,k)=>t+PR[k],0); return {...S.arm, spent, balance:S.arm.earned-spent, full:S.arm.own.length===6}; };
const gained = ()=> (S.read?10:0) + Object.values(S.ans).filter(x=>x).length*10 + (S.bonus===true?10:0);
const ranking = ()=> S.reset ? BASE.map(r=>({...r, points: r.id===ME_ID?gained():0})) : BASE.map(r=>({...r, points: r.points + (r.id===ME_ID?gained():0)}));
const FRM = {A:'escudo', U:'couraca', B:'calcado'};
const sorted = ()=> ranking().sort((a,b)=>b.points-a.points).map(r=>({...r, frame: r.id===ME_ID ? ARMS().frame : FRM[r.id]||null, is_me:r.id===ME_ID, days_done:Math.round(r.points/45), badges:r.points>120?'🌱🔥🎯':r.points>50?'🌱🔥':'🌱'}));
const mkB = pts => { const dl=Math.min(10,Math.floor(pts/40)), ac=Math.max(0,Math.floor((pts-dl*10-10)/10)); const rest=pts-dl*10-ac*10;
  return {leitura:dl*10,dias_lidos:dl,quiz:ac*10,acertos:ac,respondidas:dl*3,bonus:0,bonus_acertos:0,semanas_completas:0,sequencia:0,presenca:Math.max(0,rest),presencas:Math.max(0,rest)/10,desafio:0,desafios:0,
    dias:[{day:iso(IDX-1),leu:true,acertos:3,respondidas:3,total:3,pontos:40},{day:iso(IDX-2),leu:true,acertos:2,respondidas:3,total:3,pontos:30},{day:iso(IDX-3),leu:false,acertos:0,respondidas:0,total:3,pontos:0}]}; };
const day = ()=>{
  const t = DAYT[TODAY] || DAYT['2026-12-27'];
  return {day:TODAY, lesson_no:1+Math.floor(IDX/7), lesson_title:W[Math.floor(IDX/7)].title, section:SEC[IDX%7], title:t.title, refs:t.refs,
    hint:'Leia a lição de hoje aqui no app ou na sua revista.', dialog_question:'O que Deus talvez esteja tentando me mostrar hoje?', my_reflection:null, is_today:true, read:S.read,
    questions:t.q.map((q,i)=>({id:i+1, prompt:q[0], options:q[1], ref:q[3], my_choice:i+1 in S.ans ? S.ansC[i+1] : null, is_correct:S.ans[i+1]??null, correct:i+1 in S.ans ? q[2] : null})),
    bonus: CFG.bonus ? {id:9, prompt:'Quem desafiou os profetas de Baal no monte Carmelo?', options:['Eliseu','Elias','Samuel','Natã'], ref:'1Rs 18', my_choice:S.bonus===null?null:1, is_correct:S.bonus, correct:S.bonus===null?null:1} : null};
};
S.ansC = {};
const CHAL = {id:1, day:'2027-01-13', headline:'Você tem coragem de mostrar ao mundo que estuda a Palavra?', title:'Lição nos Stories',
  body:'1. Tire uma foto sua com a lição do dia aberta (revista ou app).\n2. Poste nos stories do Instagram marcando a Sociedade.\n3. Volte aqui, toque em “Cumpri o desafio!” e escreva seu @.\n\nO líder confere o story e libera os pontos.', points:10};
const API = {
  login: a => /^1111$/.test(a.p_pin) ? {must_change:true, name:a.p_name||'Júlia'} : (S.logged=true, {token:'demo', id:ME_ID, name:a.p_name||ME_NAME, is_admin:LIDER}),
  change_pin: a => { if(a.p_new===a.p_old) throw 'pin_igual'; S.logged=true; return {token:'demo', id:ME_ID, name:a.p_name||ME_NAME, is_admin:LIDER}; },
  me: ()=> ({id:ME_ID, name:ME_NAME, gender:(H.get('g')||'f'), title:LIDER?'Professor':null, is_admin:LIDER, today:TODAY, avatar:null, armory:ARMS(), quarter:{quarter_label:'1º trimestre · 2027', quarter_start:'2027-01-02', quarter_end:'2027-01-22', score_from:S.reset}}),
  get_theme: ()=> ({c1:'#7E1A24', c2:'#B6405A', accent:'#4FA3D1', ink:'#1A1A22', gold:'#F5B83D'}),
  get_week: ()=> ({...W[Math.floor(IDX/7)], strip:'demo|demo'}),
  get_prizes: ()=> ({prizes:S.prizes, att_bonus:S.att_bonus}),
  get_day: ()=> day(),
  mark_read: ()=> { S.read = true; return {ok:true}; },
  answer: a => { const t = DAYT[TODAY] || DAYT['2026-12-27'];
    if(a.p_question===9){ S.bonus = a.p_choice===1; return {is_correct:S.bonus, correct:1}; }
    const q = t.q[a.p_question-1]; const ok = a.p_choice===q[2]; S.ans[a.p_question]=ok; S.ansC[a.p_question]=a.p_choice; return {is_correct:ok, correct:q[2]}; },
  ranking: ()=> sorted().map((r,k)=>({...r,pos:k+1})),
  get_week_keys: ()=> [], admin_risk: ()=> [],
  my_progress: ()=> ({streak:4, today:TODAY, quarter:{points:sorted().find(r=>r.is_me).points}, quarter_max:960, weeks:W,
    days:[...Array(21)].map((_,i)=>({day:iso(i), lesson_no:1+Math.floor(i/7), read: i<IDX && !(CFG.miss||[]).includes(i), correct: i%4?3:2, total:3}))}),
  my_breakdown: ()=> { const b = mkB(sorted().find(r=>r.is_me).points); return b; },
  get_avatars: ()=> ({}), set_avatar: ()=> ({ok:true}),
  get_challenge: ()=> CFG.challenge ? {...CHAL, status:S.chStatus, note:null} : null,
  submit_challenge: ()=> { S.chStatus='pendente'; return {ok:true}; },
  save_reflection: ()=> ({ok:true}), save_push: ()=> ({ok:true}), remove_push: ()=> ({ok:true}),
  admin_members: ()=> sorted().map(r=>({id:r.id, name:r.name, is_admin:r.id==='L', active:true, read_today:['A','U','L'].includes(r.id), present:!!S.att[r.id]})),
  admin_attendance: a => { S.att[a.p_member] = a.p_present; return {ok:true}; },
  admin_add_member: a => { BASE.push({id:'N'+BASE.length, name:a.p_name, points:0}); return {ok:true}; },
  admin_set_pin: ()=> ({ok:true}),
  admin_scores: ()=> sorted().map(r=>({id:r.id, name:r.name, b:mkB(r.points)})),
  admin_reflections: ()=> [{name:'Ana Clara', day:iso(IDX-1), question:'O que Deus talvez esteja tentando me mostrar hoje?', answer:'Que eu preciso parar e ouvir mais.'},{name:'Lucas', day:iso(IDX-2), question:'Como permanecer fiel quando a cultura está longe de Deus?', answer:'Andando com amigos que também buscam a Deus.'}],
  admin_get_day: a => { const t = DAYT[a.p_day] || DAYT['2027-01-12']; return {day:a.p_day||TODAY, lesson_no:2, section:'comENTE', title:t.title, refs:t.refs, hint:'', dialog_question:null, questions:t.q.map((q,i)=>({id:i+1, prompt:q[0], options:q[1], correct:q[2], ref:q[3]}))}; },
  admin_save_day: ()=> ({ok:true}), admin_save_question: ()=> ({ok:true}), admin_set_theme: ()=> ({ok:true}),
  admin_challenge_get: a => a.p_day==='2027-01-13' ? CHAL : null,
  admin_challenge_save: ()=> ({ok:true}),
  admin_challenge_list: ()=> ({upcoming:[{day:'2027-01-13', title:'Lição nos Stories'}], subs:S.subs}),
  admin_challenge_confirm: a => { const x = S.subs.find(s=>s.member_id===a.p_member); if(x) x.status = a.p_ok?'confirmado':'recusado'; return {ok:true}; },
  admin_save_prizes: a => { S.prizes=a.p_prizes; S.att_bonus=a.p_att; return {ok:true}; },
  admin_reset_scores: ()=> { S.reset = iso(IDX+1); return {ok:true}; },
  admin_undo_reset: ()=> { S.reset = null; return {ok:true}; },
  my_armory: ()=> ARMS(), buy_armor: a => { S.arm.own.push(a.p_piece); S.arm.frame = S.arm.own.length===6 ? 'completa' : a.p_piece; return ARMS(); }, set_frame: a => { S.arm.frame=a.p_frame; return ARMS(); },
  admin_score_history: ()=> S.reset ? [{label:'1º trimestre · 2027', from:'2027-01-02', to:TODAY, ranking:BASE.map(r=>({name:r.name, points:r.points})).sort((a,b)=>b.points-a.points)}] : [],
};
const client = {
  rpc: async (fn, a={})=>{ await new Promise(r=>setTimeout(r,120));
    if(!API[fn]) return {data:null, error:null};
    try{ return {data:JSON.parse(JSON.stringify(API[fn](a) ?? null)), error:null}; }catch(e){ return {data:null, error:{message:String(e)}}; } },
  channel(){ return {on(){return this}, subscribe(){return this}, send(){}}; }, removeChannel(){}
};
window.supabase = {createClient: ()=> client};

/* tirinha e texto de exemplo (a tirinha e o texto reais da revista não entram na apresentação) */
window.DEMO.strip = ()=>{
  const fig = (x,c,t)=>`<g transform="translate(${x},0)"><rect x="4" y="4" width="252" height="172" rx="6" fill="#dceefa" stroke="#1d3a5c" stroke-width="3"/>
    <circle cx="80" cy="112" r="22" fill="#f2c9a0" stroke="#1d3a5c" stroke-width="2.5"/><path d="M58 176c4-28 40-28 44 0" fill="${c}" stroke="#1d3a5c" stroke-width="2.5"/>
    <circle cx="176" cy="118" r="20" fill="#e8b48a" stroke="#1d3a5c" stroke-width="2.5"/><path d="M156 176c4-26 36-26 40 0" fill="#6fb8b0" stroke="#1d3a5c" stroke-width="2.5"/>
    <rect x="18" y="16" width="224" height="46" rx="20" fill="#fff" stroke="#1d3a5c" stroke-width="2"/><text x="130" y="45" text-anchor="middle" font-family="Comic Sans MS, Inter, sans-serif" font-size="15" fill="#1d3a5c">${t}</text></g>`;
  return `<svg viewBox="0 0 780 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tirinha de exemplo">${fig(0,'#f5b83d','Aqui aparece a tirinha')}${fig(260,'#524F9C','da lição da semana,')}${fig(520,'#e3524f','só para quem entrou!')}</svg>`;
};
window.DEMO.lesson = ()=>({kind:'estudo', heading:(DAYT[TODAY]||DAYT['2026-12-27']).title.toUpperCase(), paras:[
  'Prévia do layout com o tema novo. No app de verdade, aqui aparece o texto completo da lição do dia, igual ao da revista, só para quem entrou.',
  'Os dois primeiros parágrafos ficam à mostra. O resto abre ao tocar em “Continuar lendo”, para a tela não ficar pesada.',
  'Cada dia mostra só a lição daquele dia: ninguém adianta a leitura da semana.',
  'No fim vêm os quadros da revista: Pense, Comente, Discuta em classe e Mergulhe fundo, conforme o dia.'],
  pense:['Como a lição de hoje pode mudar algo concreto na minha semana?']});
})();
