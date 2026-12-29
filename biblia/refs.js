/* Livros da Bíblia e reconhecimento de referências (usado pela lição e pela aba Bíblia) */
window.BibliaRefs=(()=>{
const BK=[['Gênesis','Gn',50],['Êxodo','Êx',40],['Levítico','Lv',27],['Números','Nm',36],['Deuteronômio','Dt',34],['Josué','Js',24],['Juízes','Jz',21],['Rute','Rt',4],['1 Samuel','1Sm',31],['2 Samuel','2Sm',24],['1 Reis','1Rs',22],['2 Reis','2Rs',25],['1 Crônicas','1Cr',29],['2 Crônicas','2Cr',36],['Esdras','Ed',10],['Neemias','Ne',13],['Ester','Et',10],['Jó','Jó',42],['Salmos','Sl',150],['Provérbios','Pv',31],['Eclesiastes','Ec',12],['Cânticos','Ct',8],['Isaías','Is',66],['Jeremias','Jr',52],['Lamentações','Lm',5],['Ezequiel','Ez',48],['Daniel','Dn',12],['Oseias','Os',14],['Joel','Jl',3],['Amós','Am',9],['Obadias','Ob',1],['Jonas','Jn',4],['Miqueias','Mq',7],['Naum','Na',3],['Habacuque','Hc',3],['Sofonias','Sf',3],['Ageu','Ag',2],['Zacarias','Zc',14],['Malaquias','Ml',4],['Mateus','Mt',28],['Marcos','Mc',16],['Lucas','Lc',24],['João','Jo',21],['Atos','At',28],['Romanos','Rm',16],['1 Coríntios','1Co',16],['2 Coríntios','2Co',13],['Gálatas','Gl',6],['Efésios','Ef',6],['Filipenses','Fp',4],['Colossenses','Cl',4],['1 Tessalonicenses','1Ts',5],['2 Tessalonicenses','2Ts',3],['1 Timóteo','1Tm',6],['2 Timóteo','2Tm',4],['Tito','Tt',3],['Filemom','Fm',1],['Hebreus','Hb',13],['Tiago','Tg',5],['1 Pedro','1Pe',5],['2 Pedro','2Pe',3],['1 João','1Jo',5],['2 João','2Jo',1],['3 João','3Jo',1],['Judas','Jd',1],['Apocalipse','Ap',22]];
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const nk=t=>t.toLowerCase().replace(/[\s.]/g,''),FULL={},ABR={};
BK.forEach(([n,a],i)=>{FULL[nk(n)]=i+1;ABR[nk(a)]=i+1;if(n!='Jó'){FULL[plain(nk(n))]=i+1;ABR[plain(nk(a))]=i+1}});
Object.assign(FULL,{salmo:19,cantares:22,'cântico':22,habacuc:35,filemon:57,'atosdosapóstolos':44,joao:43});Object.assign(ABR,{gen:1,ex:2,sal:19,mat:40,luc:42,rom:45,apoc:66,'1ped':60,'2ped':61});
const bookOf=t=>FULL[nk(t)]||ABR[nk(t)]||FULL[plain(nk(t))]||ABR[plain(nk(t))]||0;
// Formatos aceitos: "Dn 7:13, 22", "Joel 2:28 a 31", "Nm 12:6; 24:4", "1 João 4", "Salmo 23"
const VS='\\d{1,3}(?:(?:\\s?[-–]\\s?|\\sa\\s)\\d{1,3})?(?:,\\s?\\d{1,3}(?!\\d|:|\\s?[A-ZÀ-Ý]|\\.\\d)(?:\\s?[-–]\\s?\\d{1,3})?)*';
const RX=new RegExp('((?:[1-3]\\s?)?[A-ZÀ-Ý][a-zà-ÿ]{1,14})\\.?\\s(\\d{1,3})(?::('+VS+'))?|(?:;|\\se)\\s?(\\d{1,3}):('+VS+')','g');
const limpa=t=>t?t.replace(/\sa\s/g,'-').replace(/–/g,'-').replace(/\s/g,''):'';
function refs(t){const out=[];let bk=0,end=-9;for(const m of t.matchAll(RX)){let b,c,s,i=m.index,tx=m[0];
  if(m[1]){const f=FULL[nk(m[1])]||FULL[plain(nk(m[1]))];b=f||(m[3]?bookOf(m[1]):0);c=+m[2];s=limpa(m[3])}
  else{if(end!=i)continue;b=bk;c=+m[4];s=limpa(m[5]);const k=tx.search(/\d/);i+=k;tx=tx.slice(k)}
  if(b&&BK[b-1][2]==1&&!s&&c>1){s=String(c);c=1}
  if(!b||c<1||c>BK[b-1][2])continue;bk=b;end=m.index+m[0].length;out.push({b,c,s,i,n:tx.length,tx,id:[b,c,s].join('.')})}return out}
// "13,22" ou "2-7" -> função que diz se o versículo faz parte
const tem=s=>{const p=String(s||'').split(',').filter(Boolean).map(x=>x.split('-').map(Number));return v=>p.some(([a,z])=>v>=a&&v<=(z||a))};
return{BK,bookOf,plain,refs,tem}})();
