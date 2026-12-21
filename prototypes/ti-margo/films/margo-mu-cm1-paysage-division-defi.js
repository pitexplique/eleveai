/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 50 : « Les tentes du gardien de camping » (micro division_defi), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-defi-paysage.json.
   Bastien, gardien de camping. 60 ÷ 5 = 12, puis 12 − 3 = 9 ; ? ÷ 6 = 8 → 48 ; 18 ÷ 6 = 3 et 16 ÷ 4 = 4 (prix d'une pile).
   Q1 : 56 ÷ 8 = 7, + 2 = 9 ; A 9, B 5, C 7 → A. Q2 : 38 = 12 × 3 + 2 → 13 tentes ; A 12, B 13, C 2 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu50P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu50P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisMu50P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu50P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu50P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu50P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu50P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu50P(i) */
const mineMu50P=i=>({haut:HAUTSMu50P[(i*3)%7],peau:PEAUXMu50P[(i*2)%5],cheveux:CHEVMu50P[(i*4+1)%5]});
/* Bastien, le gardien : casquette et gilet verts ; plan = [x, y] de la main qui tient le plan */
function bastienMu50P(c,x,yBas,s,{plan=null,...o}={}){ persoMu50P(c,x,yBas,s,{haut:'#e9d8a6',bas:'#5c4a2f',peau:'#f1c27d',cheveux:'#b5651d',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e2a'; c.lineWidth=4; c.beginPath(); c.roundRect(-62,-405,44,212,[30,4,4,20]); c.fill(); c.stroke(); c.beginPath(); c.roundRect(18,-405,44,212,[4,30,20,4]); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,-484,46,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-40,-486); c.quadraticCurveTo(0,-458,56,-478); c.quadraticCurveTo(44,-494,-40,-492); c.closePath(); c.fill(); c.stroke(); tenteMu50P(c,0,-496,26,20,'#fff3bf');
  if(plan){ c.save(); c.translate(plan[0],plan[1]); c.rotate(.08); c.fillStyle='#fffbe6'; c.strokeStyle='#8a6d3b'; c.lineWidth=4; c.beginPath(); c.roundRect(-8,-116,128,96,5); c.fill(); c.stroke(); c.fillStyle='#8fd17c'; c.fillRect(2,-106,46,34); c.fillRect(66,-62,44,34); c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.moveTo(4,-34); c.quadraticCurveTo(58,-40,58,-70); c.lineTo(108,-96); c.stroke(); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(0,-24,15,0,7); c.fill(); c.restore(); } c.restore(); }
/* Une TENTE : (x, yBas), w, h */
function tenteMu50P(c,x,yBas,w,h,coul,z=1){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,yBas); c.scale(k,k); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=Math.max(1.6,w*.022); c.beginPath(); c.moveTo(-w/2,0); c.lineTo(0,-h); c.lineTo(w/2,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.42)'; c.beginPath(); c.moveTo(-w*.17,0); c.lineTo(0,-h*.72); c.lineTo(w*.17,0); c.closePath(); c.fill(); c.restore(); }
/* Une BÛCHE vue de bout : (x, y), r */
function bucheMu50P(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.fillStyle='#e0b070'; c.strokeStyle='#6b3f1a'; c.lineWidth=r*.24; c.beginPath(); c.arc(x,y,r*.88,0,7); c.fill(); c.stroke(); c.lineWidth=r*.09; for(const k of [.28,.55]){ c.beginPath(); c.arc(x,y,r*k,0,7); c.stroke(); } c.restore(); }
/* Un FEU DE CAMP : (x, yBas), h ; vif = 0..1 */
function feuMu50P(c,T,x,yBas,h,vif=1,i=0){ c.save(); c.translate(x,yBas); c.strokeStyle='#a5673f'; c.lineWidth=h*.14; c.lineCap='round'; c.beginPath(); c.moveTo(-h*.4,-h*.06); c.lineTo(h*.4,-h*.18); c.moveTo(h*.4,-h*.06); c.lineTo(-h*.4,-h*.18); c.stroke(); if(vif>0) for(const [k,coul] of [[1,'#f76707'],[.66,'#ffa94d'],[.36,'#fff3bf']]){ const H=h*k*vif*(1+.06*Math.sin(T*7+i+k*5)), w=h*.34*k, b=Math.sin(T*4+i)*w*.2; c.fillStyle=coul; c.beginPath(); c.moveTo(0,-h*.16); c.quadraticCurveTo(-w*1.5,-h*.2,-w*.8,-h*.2-H*.42); c.quadraticCurveTo(-w*.3,-h*.2-H*.5,b,-h*.2-H*.86); c.quadraticCurveTo(w*.5,-h*.2-H*.55,w*.85,-h*.2-H*.36); c.quadraticCurveTo(w*1.4,-h*.2,0,-h*.16); c.closePath(); c.fill(); } c.restore(); }
/* Une PILE : (x, y) le centre, w */
function pileMu50P(c,x,y,w,z=1){ if(z<=0) return; const k=Math.min(1.06,z), h=w*2.2; c.save(); c.translate(x,y); c.scale(k,k); c.strokeStyle='#ced4da'; c.lineWidth=3; c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-w*.17,-h/2-w*.17,w*.34,w*.2,3); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.13); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h*.36,[w*.13,w*.13,0,0]); c.fill(); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=w*.09; c.beginPath(); c.moveTo(-w*.17,-h*.32); c.lineTo(w*.17,-h*.32); c.moveTo(0,-h*.32-w*.17); c.lineTo(0,-h*.32+w*.17); c.stroke(); c.restore(); }
/* Une BOUTEILLE d'eau : (x, yBas), h ; neuve = l'une des deux de plus (orange) */
function bouteilleMu50P(c,x,yBas,h,neuve=false,z=1){ if(z<=0) return; const k=Math.min(1.08,z)*h/100; c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle=neuve?'#ffc078':'#a5d8ff'; c.strokeStyle=neuve?'#d9480f':'#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(-8,-84); c.lineTo(8,-84); c.lineTo(9,-72); c.quadraticCurveTo(19,-64,19,-52); c.lineTo(19,-4); c.quadraticCurveTo(19,0,14,0); c.lineTo(-14,0); c.quadraticCurveTo(-19,0,-19,-4); c.lineTo(-19,-52); c.quadraticCurveTo(-19,-64,-9,-72); c.closePath(); c.fill(); c.stroke(); c.fillStyle=neuve?'#d9480f':'#339af0'; c.fillRect(-11,-98,22,14); c.fillStyle='#fff'; c.fillRect(-17,-46,34,18); c.restore(); }
/* Un SCOUT : buste bleu, foulard jaune, chapeau ; (x, y) le visage, r */
function scoutMu50P(c,x,y,r,i,z=1){ if(z<=0) return; const m=mineMu50P(i); busteMu50P(c,x,y,r,{haut:'#4263eb',peau:m.peau,cheveux:m.cheveux,z}); if(z<.6) return; const k=r/20; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-13,20); c.lineTo(13,20); c.lineTo(0,36); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#b08d57'; c.beginPath(); c.arc(0,-10,13,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-10,23,4.5,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une TENTE vue de près, ouverte : n scouts dedans, sur 3 places ; (x, yBas), w, h */
function abriMu50P(c,x,yBas,w,h,n,d,coul,z=1){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,yBas); c.scale(k,k); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2,0); c.lineTo(-w*.36,-h*.72); c.quadraticCurveTo(0,-h*1.22,w*.36,-h*.72); c.lineTo(w/2,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-w*.42,-h*.66,w*.84,h*.66,[h*.16,h*.16,0,0]); c.fill(); for(let i=0;i<3;i++){ const X=(i-1)*w*.27; if(i<n) busteMu50P(c,X,-h*.37,w*.105,{...mineMu50P(d+i),haut:'#4263eb'}); else { c.strokeStyle='#adb5bd'; c.lineWidth=2.5; c.setLineDash([5,5]); c.beginPath(); c.arc(X,-h*.33,w*.1,0,7); c.stroke(); c.setLineDash([]); } } c.restore(); }
/* Le CAMPING sous les arbres */
function sapinMu50P(c,x,yBas,h,v='#2f7d46'){ c.fillStyle='#7a4a1e'; c.fillRect(x-h*.04,yBas-h*.14,h*.08,h*.14); c.fillStyle=v; for(let i=0;i<3;i++){ const w=h*(.5-i*.1), y=yBas-h*(.12+i*.25); c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x,y-h*.4); c.lineTo(x+w/2,y); c.closePath(); c.fill(); } }
function campingMu50P(c){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#8bc06a'; c.fillRect(-140,430,1340,400); [[300,470,330],[640,460,360],[760,470,300],[1000,470,340],[1110,480,280]].forEach(([x,y,h],i)=>sapinMu50P(c,x,y,h,i%2?'#2f7d46':'#3d9155')); tenteMu50P(c,150,590,230,158,'#f76707'); tenteMu50P(c,690,560,170,118,'#4dabf7'); tenteMu50P(c,1066,570,170,120,'#fcc419'); c.fillStyle='#dcc393'; c.beginPath(); c.moveTo(-140,800); c.lineTo(-140,690); c.quadraticCurveTo(500,600,1200,660); c.lineTo(1200,800); c.closePath(); c.fill(); }
const COMu50P=['#f76707','#4dabf7','#f06595','#40c057','#b197fc','#fcc419','#20c997','#ff8787'];

FILMS['division-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.725, '01-deux-etapes':12.51, '02-devinette':12.445, '03-prix':16.105, '04-question':19.975, '04b-reponse':12.805, '05-question':16.185, '05b-reponse':14.785, '06-appris':11.93, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Bastien')-.08, tGa=m0('gardien'), tAc=m0('accueille'), tEm=m0('emplacements'), tVe=m0('veille');
  const t60=m1('Soixante'), t5=m1('cinq'), tAu=m1('autant'), t60b=m1('soixante',2), tDv=m1('divisé'), t5b=m1('cinq',2), t12=m1('douze'), tBr=m1('brûle'), t3=m1('trois'), t9=m1('neuf');
  const uPe=m2('pense'), uDi=m2('Divisé'), u6=m2('six'), u8=m2('huit'), uRe=m2('remonte'), uMu=m2('multiplication'), u8b=m2('huit',2), uF=m2('fois'), u6b=m2('six',2), u48=m2('quarante-huit');
  const v6=m3('six'), v18=m3('dix-huit'), v4=m3('quatre'), v16=m3('seize'), v18b=m3('Dix-huit',2), vD=m3('divisé'), v6b=m3('six',2), v3=m3('trois'), v16b=m3('Seize',2), vD2=m3('divisé',2), v4b=m3('quatre',2), v4c=m3('quatre',3), vLe=m3('Le');
  const q56=mq1('cinquante-six'), q8=mq1('huit'), q2p=mq1('deux'), qPl=mq1('plus');
  const R1=w=>lettreT('04b-reponse',w), e56=mr1('Cinquante-six'), eD=mr1('divisé'), e8=mr1('huit'), e7=mr1('sept'), ePl=mr1('Plus'), e2=mr1('deux'), e9=mr1('neuf'), eEn=mr1('enlève'), e2b=mr1('deux',2), eOu=mr1('oublie'), eEt=mr1('étape');
  const f38=mq2('Trente-huit'), fTe=mq2('tentes'), f3=mq2('trois');
  const R2=w=>lettreT('05b-reponse',w), g12=mr2('Douze'), gF=mr2('fois'), g3=mr2('trois'), g36=mr2('trente-six'), g2=mr2('deux'), gUn=mr2("d'une"), g13=mr2('treize'), gLa=mr2('laisse'), gDe=mr2('dehors'), gDo=mr2('donne'), gRe=mr2('reste',2);
  const tA1=mA('Un'), tA2=mA('Pour'), tA3=mA('Et'), tA3b=mA('prix',2), rep1=e56-.12, rep2=g12-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'les défis de division',520,62,60,ORANGE); apprisMu50P(c,T,1,-30,205,[`souvent deux étapes${NBSP}:`,'÷, puis + ou −'],tA1,{taille:70,coul:'#74c0fc'});
      apprisMu50P(c,T,2,-30,415,[`? ÷ 6 = 8${NBSP}: je remonte avec ×`],tA2,{taille:66}); apprisMu50P(c,T,3,-30,555,T>=tA3b?[`comparer des prix${NBSP}:`,`le prix d'un seul`]:[`comparer des prix${NBSP}:`],tA3,{taille:70,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 38 = 12 × 3 + 2 : treize tentes */
      for(let i=0;i<13;i++){ const t=i<12?g12+i*.14:gUn-.1; if(T>=t) abriMu50P(c,(i<10?-31+(i%5)*118:87+(i-10)*118),82+Math.floor(i/5)*82,110,68,i<12?3:2,i*3,i<12?'#2b8a3e':'#e8590c',zoom(T,t,.25)); }
      if(T>=g2-.1&&T<gUn-.1) for(let i=0;i<2;i++) scoutMu50P(c,300+i*60,206,20,36+i,zoom(T,g2-.1+i*.12,.25));
      ligneTA(c,T,205,306,[['12',g12],['×',gF,J],['3',g3],['=',g36-.05],['36',g36]],84,{maxW:550}); ligneTA(c,T,205,400,[['38',g2-.5],['−',g2-.4,J],['36',g2-.3],['=',g2-.05],['2',g2,'#ffc078']],84,{maxW:550}); ligneTA(c,T,205,494,[['12',gUn-.3],['+',gUn-.1,J],['1',gUn],['=',g13-.05],['13',g13,OK]],88,{maxW:550});
      piegeTA(c,T,'A',-54,592,['2 scouts dehors'],R2('A'),gLa,gDe+.4,{taille:58}); piegeTA(c,T,'C',-54,671,[`le reste${NBSP}: 2`],R2('C'),gDo,gRe+.4,{taille:58}); }
    else if(T>=q2){ /* 38 scouts, des tentes de 3 places */
      ligneTA(c,T,205,60,[['38',f38],['÷',f3-.15,J],['3',f3]],108,{maxW:540}); placesTA(38,10,205,250,590,268).forEach((p,i)=>{ const t=f38+i*.02; if(T>=t) scoutMu50P(c,p.x,p.y-10,20,i,zoom(T,t,.25)); });
      bastienMu50P(c,20,1006,.98); et(c,T,f38+.6,'38 scouts',330,437,48,ROSE); if(T>=fTe) abriMu50P(c,328,602,196,112,0,0,'#2b8a3e',zoom(T,fTe,.3)); et(c,T,f3,'3 places',328,658,48,BLEU); }
    else if(T>=rep1){ /* 56 ÷ 8 = 7, puis + 2 */
      for(let n=0;n<8;n++){ const x=-16+(n%4)*148, y=112+Math.floor(n/4)*116; tenteMu50P(c,x,y,104,52,COMu50P[n]); for(let i=0;i<9;i++){ const t=i<7?e56+.15+(i*8+n)*.03:ePl+(i-7)*.2; if(T>=t) bouteilleMu50P(c,x+(i-4)*15.4,y-57,38,i>6,zoom(T,t,.2)); } }
      ligneTA(c,T,205,300,[['56',e56],['÷',eD,J],['8',e8],['=',e7-.05],['7',e7]],100,{maxW:550}); ligneTA(c,T,205,410,[['7',ePl-.3],['+',ePl,J],['2',e2,'#ffc078'],['=',e9-.05],['9',e9,OK]],100,{maxW:550}); et(c,T,e9+.3,'9 bouteilles par tente',205,508,44,VERT);
      piegeTA(c,T,'B',-54,590,['7 − 2 = 5'],R1('B'),eEn,e2b+.4,{taille:58}); piegeTA(c,T,'C',-54,670,['2e étape oubliée'],R1('C'),eOu,eEt+.4,{taille:54}); }
    else if(T>=q1){ /* 56 bouteilles, 8 tentes, puis 2 de plus */
      ligneTA(c,T,205,60,[['56',q56],['÷',q8-.15,J],['8',q8]],108,{maxW:540}); placesTA(56,15,205,240,592,240).forEach((p,i)=>{ const t=q56+i*.015; if(T>=t) bouteilleMu50P(c,p.x,p.y+27,54,false,zoom(T,t,.25)); });
      for(let i=0;i<8;i++){ const t=q8+i*.06; if(T>=t) tenteMu50P(c,-55+i*74.3,428,68,54,COMu50P[i],zoom(T,t,.25)); }
      bastienMu50P(c,20,1024,.98); et(c,T,q56+.6,'56 bouteilles',330,480,46,BLEU); et(c,T,q8+.2,'8 tentes',330,568,46,ORANGE); et(c,T,qPl-.3,'+ 2 par tente',358,658,42,ROSE); if(T>=q2p) for(let i=0;i<2;i++) bouteilleMu50P(c,138+i*27,692,58,true,zoom(T,q2p+i*.1,.25)); }
    else if(T>=l3){ /* le prix d'une seule pile */
      const cadre=(x,t,coul)=>{ if(T<t) return; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.roundRect(x-288,14,576,196,24); c.stroke(); };
      cadre(207,v6,T>=vLe?'#8ce99a':'#adb5bd'); cadre(833,v4,'#adb5bd'); for(let i=0;i<6;i++) if(T>=v6+i*.05) pileMu50P(c,-13+i*88,116,62,zoom(T,v6+i*.05,.25)); for(let i=0;i<4;i++) if(T>=v4+i*.05) pileMu50P(c,701+i*88,116,62,zoom(T,v4+i*.05,.25));
      et(c,T,v18,`6 piles${NBSP}: 18${NBSP}€`,207,268,56,BLEU); et(c,T,v16,`4 piles${NBSP}: 16${NBSP}€`,833,268,56,ORANGE); ligneTA(c,T,207,400,[['18',v18b],['÷',vD,J],['6',v6b],['=',v3-.05],['3',v3,OK]],112,{maxW:560}); ligneTA(c,T,833,400,[['16',v16b],['÷',vD2,J],['4',v4b],['=',v4c-.05],['4',v4c,OK]],112,{maxW:560});
      et(c,T,v3+.2,`3${NBSP}€ la pile`,207,528,60,VERT,T>=vLe?1:0); et(c,T,v4c+.2,`4${NBSP}€ la pile`,833,528,60,ROSE); et(c,T,vLe,`le paquet de 6${NBSP}: moins cher par pile`,520,662,52,VERT); }
    else if(T>=l2){ /* la devinette : je remonte */
      bastienMu50P(c,30,1000,1.06,{brasD:[[104,-330],[72,-400]]}); et(c,T,l2+.35,`une devinette${NBSP}!`,150,64,56,ORANGE);
      const boite=(x,y,s,coul,z)=>{ if(z<=0) return; const k=Math.min(1.06,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#fff9db'; c.strokeStyle=coul; c.lineWidth=8; c.beginPath(); c.roundRect(-105,-85,210,170,28); c.fill(); c.stroke(); ecrire(c,s,0,4,120,coul); c.restore(); };
      const fleche=(x0,x1,y,h,coul,u)=>{ if(u<=0) return; u=Math.min(1,u); c.strokeStyle=c.fillStyle=coul; c.lineWidth=10; c.lineCap='round'; const N=24, P=k=>[x0+(x1-x0)*k,y-h*4*k*(1-k)]; c.beginPath(); for(let i=0;i<=N*u;i++){ const p=P(i/N); i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]); } c.stroke(); if(u>=1){ const [a,b]=P(.95), [d,e]=P(1), an=Math.atan2(e-b,d-a); c.save(); c.translate(d,e); c.rotate(an); c.beginPath(); c.moveTo(16,0); c.lineTo(-18,-20); c.lineTo(-18,20); c.closePath(); c.fill(); c.restore(); } };
      if(T>=uPe){ const s=T>=u48; boite(470,300,s?'48':'?',s?'#2b8a3e':'#e67700',s?zoom(T,u48,.4):zoom(T,uPe,.35)); } if(T>=u8) boite(960,300,'8','#1c7ed6',zoom(T,u8,.35));
      fleche(490,940,196,62,'#ffd43b',(T-uDi)/.7); if(T>=u6-.3) ecrire(c,'÷ 6',715,76,84,J); fleche(940,490,404,-62,'#8ce99a',(T-uRe)/.7); if(T>=uMu) ecrire(c,'× 6',715,522,84,OK);
      ligneTA(c,T,715,640,[['8',u8b],['×',uF,J],['6',u6b],['=',u48-.05],['48',u48,OK]],120,{maxW:640}); }
    else if(T>=l1){ /* 60 bûches, 5 feux : 12 chacun, puis 3 brûlées */
      const xf=j=>25+j*247; for(let j=0;j<5;j++){ const t=t5+j*.1; if(T>=t){ const v=T>=tBr?Math.min(1,(T-tBr)/.5):0; c.save(); c.globalAlpha=Math.min(1,zoom(T,t,.3)); feuMu50P(c,T,xf(j),714,132,v,j); c.restore(); } }
      for(let i=0;i<60;i++){ const j=i%5, n=Math.floor(i/5), t=t60+i*.012, td=tAu+i*.045; if(T<t) continue; const a=[-60+(i%20)*61,226+Math.floor(i/20)*58], b=[xf(j)+(n%4-1.5)*52,528-Math.floor(n/4)*52], u=douxMU((T-td)/.45); let x=a[0]+(b[0]-a[0])*u, y=a[1]+(b[1]-a[1])*u, r=25; if(n>=9&&T>=t3-.2){ const w=douxMU((T-t3+.2-(n-9)*.15)/.5); x+=(xf(j)-x)*w; y+=(655-y)*w; r*=1-w; if(w>=1) continue; } bucheMu50P(c,x,y,r,zoom(T,t,.2)); }
      ligneTA(c,T,190,66,[['60',t60b],['÷',tDv,J],['5',t5b],['=',t12-.05],['12',t12]],98,{maxW:540}); if(T<t60b){ et(c,T,t60+.4,'60 bûches',60,62,54,ORANGE); et(c,T,t5+.3,'5 feux de camp',480,62,54,ROSE); } if(T>=t12+.3) et(c,T,t12+.3,'12 bûches par feu',190,182,50,BLEU);
      ligneTA(c,T,845,66,[['12',tBr],['−',t3-.15,J],['3',t3,'#ffc078'],['=',t9-.05],['9',t9,OK]],98,{maxW:540}); if(T>=t9+.3) et(c,T,t9+.3,'9 bûches par feu',845,182,50,VERT); }
    else { /* l'accroche : l'entrée du camping */
      campingMu50P(c); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; for(const x of [566,1090]){ c.beginPath(); c.rect(x-14,250,28,460); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(545,200,566,86,14); c.fill(); c.stroke(); ecrire(c,'CAMPING',828,245,60,'#fff3bf');
      persoMu50P(c,735,716,.74,{haut:'#4dabf7',bas:'#343a40',peau:'#8d5524',cheveux:'#1a1008'}); persoMu50P(c,995,716,.72,{haut:'#ffa94d',bas:'#5f3dc4',peau:'#8d5524',cheveux:'#1a1008',coupe:'long'}); persoMu50P(c,866,718,.42,{haut:'#f06595',bas:'#1c7ed6',peau:'#8d5524',cheveux:'#1a1008'});
      const b=Math.sin(T*1.6)*5; bastienMu50P(c,400,722,1.14,{plan:[104,-262+b],brasD:[[104,-320],[104,-280+b]]}); et(c,T,finTitre+.08,'Bastien',40,62,58,BLEU); et(c,T,tGa,'gardien',45,160,52,VERT); if(T>=tAc) et(c,T,T>=tVe?tVe:T>=tEm?tEm:tAc,T>=tVe?'il veille sur tous':T>=tEm?'les emplacements':'les campeurs',T<tEm?62:T<tVe?104:122,256,T>=tEm&&T<tVe?34:40,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien de bouteilles',mq1('Combien'),mq1('de',2),mq1('bouteilles',3)),ph(`par tente${NBSP}?`,mq1('par'),mq1('tente',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['9','neuf'],['5','cinq'],['7','sept']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`9${NBSP}bouteilles`,e9)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien de tentes',mq2('Combien'),mq2('de'),mq2('tentes',2)),ph(`faut-il${NBSP}?`,mq2('faut-il'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['12','douze'],['13','treize'],['2','deux']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`13${NBSP}tentes`,g13)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,u48+.5,'Défis<br>de division');
  return { clips,FIN,titre:"Les tentes du gardien de camping",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
