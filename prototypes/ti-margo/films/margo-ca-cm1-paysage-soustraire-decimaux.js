/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 34 : « Les câbles du cascadeur » (micro calcul_decimal_soustraction), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-soustraire-decimaux-paysage.json.
   Youssef, cascadeur. 7,4 − 2,6 = 4,8 ; 6,5 − 2,25 = 4,25.
   Q1 : 8,2 − 3,5 ; A 5,3, B 4,7, C 5,7 → B. Q2 : 5 − 1,4 ; A 4,4, B 4,6, C 3,6 → C.
   Câbles, mur et matelas à l'échelle. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca34P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa34P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa34P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Youssef, le cascadeur : tee-shirt rouge, harnais, genouillères, coudières */
function youssefCa34P(c,x,yBas,s,o={}){ const G=o.brasG||[[-92,-290],[-58,-236]], D=o.brasD||[[92,-290],[62,-240]]; persoCa34P(c,x,yBas,s,{haut:'#e03131',bas:'#343a40',bottes:'#868e96',peau:'#b97a4b',cheveux:'#1a1008',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-40,-396); c.lineTo(34,-214); c.moveTo(40,-396); c.lineTo(-34,-214); c.moveTo(-56,-206); c.lineTo(56,-206); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-304,13,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.strokeStyle='#868e96'; for(const k of [-26,26]){ c.beginPath(); c.roundRect(k-26,-136,52,48,14); c.fill(); c.stroke(); } for(const [co] of [G,D]){ c.beginPath(); c.arc(co[0],co[1],19,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Un CÂBLE droit de x0 à x1 ; coul ; t = part tracée */
function cableCa34P(c,x0,x1,y,ep,coul,u=1){ if(u<=0) return; const b=x0+(x1-x0)*Math.min(1,u); c.save(); c.lineCap='butt'; c.strokeStyle='#212529'; c.lineWidth=ep+6; c.beginPath(); c.moveTo(x0-3,y); c.lineTo(b+3,y); c.stroke(); c.strokeStyle=coul; c.lineWidth=ep; c.beginPath(); c.moveTo(x0,y); c.lineTo(b,y); c.stroke(); c.strokeStyle='rgba(0,0,0,.32)'; c.lineWidth=3; for(let x=x0+8;x<b-4;x+=15){ c.beginPath(); c.moveTo(x,y+ep/2); c.lineTo(Math.min(b,x+9),y-ep/2); c.stroke(); } c.restore(); }
/* Une COTE : double flèche de (x0, y0) à (x1, y1) */
function coteCa34P(c,x0,y0,x1,y1,coul,ep=6){ c.save(); c.strokeStyle=c.fillStyle=coul; c.lineWidth=ep; c.lineCap='butt'; const a=Math.atan2(y1-y0,x1-x0), p=ep*3.4; c.beginPath(); c.moveTo(x0+Math.cos(a)*p*.8,y0+Math.sin(a)*p*.8); c.lineTo(x1-Math.cos(a)*p*.8,y1-Math.sin(a)*p*.8); c.stroke(); for(const [x,y,g] of [[x0,y0,a+Math.PI],[x1,y1,a]]){ c.save(); c.translate(x,y); c.rotate(g); c.beginPath(); c.moveTo(0,0); c.lineTo(-p,-p*.6); c.lineTo(-p,p*.6); c.closePath(); c.fill(); c.restore(); } c.restore(); }
/* Les CISEAUX à câble, pointe vers le bas : (x, y) la pointe, s */
function ciseauxCa34P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineWidth=15; for(const sg of [-1,1]){ c.strokeStyle='#adb5bd'; c.beginPath(); c.moveTo(sg*9,0); c.lineTo(-sg*6,-52); c.stroke(); c.strokeStyle='#e03131'; c.beginPath(); c.moveTo(-sg*6,-52); c.lineTo(-sg*30,-122); c.stroke(); } c.fillStyle='#495057'; c.beginPath(); c.arc(0,-38,8,0,7); c.fill(); c.restore(); }
/* Un gros MATELAS : (x, yBas) le coin bas gauche, w, h */
function matelasCa34P(c,x,yBas,w,h){ c.save(); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b2e4f'; c.lineWidth=5; c.beginPath(); c.roundRect(x,yBas-h,w,h,14); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(x+5,yBas-h+5,w-10,h*.22,10); c.fill(); c.strokeStyle='rgba(11,46,79,.55)'; c.lineWidth=4; c.beginPath(); c.moveTo(x+8,yBas-h*.42); c.lineTo(x+w-8,yBas-h*.42); c.stroke(); c.restore(); }
/* Un MUR de briques : (x, yBas) le coin bas gauche, w, h */
function murCa34P(c,x,yBas,w,h){ c.save(); c.fillStyle='#c2694a'; c.fillRect(x,yBas-h,w,h); c.beginPath(); c.rect(x,yBas-h,w,h); c.clip(); c.strokeStyle='#eec3b0'; c.lineWidth=3; const p=h/Math.round(h/28); for(let i=0;i*p<h;i++){ c.beginPath(); c.moveTo(x,yBas-h+i*p); c.lineTo(x+w,yBas-h+i*p); c.stroke(); for(let k=0;k<w/56+1;k++){ const a=x+k*56+(i%2?28:0); c.beginPath(); c.moveTo(a,yBas-h+i*p); c.lineTo(a,yBas-h+(i+1)*p); c.stroke(); } } c.restore(); c.save(); c.strokeStyle='#5c2a18'; c.lineWidth=5; c.strokeRect(x,yBas-h,w,h); c.restore(); }
/* Le PLATEAU de cinéma : mur, projecteurs, caméra */
function plateauCa34P(c){ c.fillStyle='#31405c'; c.fillRect(-140,-60,1340,860); c.fillStyle='#6b4f3a'; c.fillRect(-140,650,1340,200); c.strokeStyle='#868e96'; c.lineWidth=10; c.beginPath(); c.moveTo(560,-60); c.lineTo(1140,-60); c.stroke();
  c.save(); c.translate(1010,650); c.lineCap='round'; c.strokeStyle='#adb5bd'; c.lineWidth=12; c.beginPath(); c.moveTo(0,-190); c.lineTo(-62,0); c.moveTo(0,-190); c.lineTo(62,0); c.moveTo(0,-190); c.lineTo(0,-4); c.stroke(); c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(-68,-288,150,98,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-112,-268,46,58,6); c.fill(); c.stroke(); for(const [a,b,r] of [[-22,-322,36],[52,-318,30]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(a,b,r*.3,0,7); c.stroke(); } c.restore(); }
/* Un câble ENROULÉ : (x, y) le centre, r */
function rouleauCa34P(c,x,y,r){ c.save(); for(const q of [1,.82,.64]){ c.strokeStyle='#212529'; c.lineWidth=r*.2; c.beginPath(); c.ellipse(x,y,r*q,r*q*.5,0,0,7); c.stroke(); c.strokeStyle='#ffa94d'; c.lineWidth=r*.12; c.beginPath(); c.ellipse(x,y,r*q,r*q*.5,0,0,7); c.stroke(); } c.restore(); }
/* 6,5 → 6,50 : le nombre, « = », puis le même avec le 0 rouge (et sa virgule, si entier) */
function zeroCa34P(c,T,cx,y,n,aj,t1,t2,t0,taille,maxW=1000){ c.save(); c.font='800 100px "Segoe UI"'; const l=s=>c.measureText(s).width/100, a=l(n), e=l('='), z=l(aj), W=2*a+e+z+.6, t=Math.min(taille,maxW/W); let x=cx-W*t/2; if(T>=t1) ecrire(c,n,x+a*t/2,y,t); x+=(a+.3)*t; if(T>=t2){ ecrire(c,'=',x+e*t/2,y,t,CRAIE.jaune); x+=(e+.3)*t; ecrire(c,n,x+a*t/2,y,t); x+=a*t; if(T>=t0) ecrire(c,aj,x+z*t/2,y,t*Math.min(1.1,zoom(T,t0,.4)),'#ff6b6b'); } c.restore(); }
/* Une DIXAINE de dixièmes : une unité qui se casse en 10 ; (x, y) le coin, w, h ; u = écartement */
function casseCa34P(c,x,y,w,h,u){ c.save(); const p=w/10; c.lineWidth=3; c.strokeStyle='#212529'; for(let i=0;i<10;i++){ c.fillStyle='#ffa94d'; c.beginPath(); c.rect(x+i*p+u*(i-4.5)*9,y,p,h); c.fill(); if(u>0) c.stroke(); } if(u<=0) c.strokeRect(x,y,w,h); c.restore(); }
const ORGCa34P='#ffa94d', GRISCa34P='#adb5bd';

FILMS['soustraire-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':15.31, '01-aligner':13.39, '02-casser':12.785, '03-zero':19.62, '04-question':19.395, '04b-reponse':17.32, '05-question':19.8, '05b-reponse':17.875, '06-appris':15.63, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['soustraire-decimaux'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Youssef')-.08, tCa=m0('cascadeur'), tCi=m0('cinéma'), tMe=m0('mesure'), tSur=m0('Surtout');
  const n74=m1('sept'), tCo=m1('coupe'), n26=m1('deux'), tVir=m1('pose'), tQ=m1('Quatre',2), tMo=m1('moins'), tSi=m1('six',2), tImp=m1('Impossible');
  const bC=m2('casse'), bU=m2('unité'), bD=m2('dix'), b14=m2('Quatorze'), bM=m2('moins'), b6=m2('six'), b8=m2('huit'), b6b=m2('six',3), bM2=m2('moins',2), b2=m2('deux'), b4=m2('quatre'), t48=m2('Quatre',2);
  const n65=m3('six'), n225=m3('deux'), d65=m3('Six',2), dC=m3("c'est"), d50=m3('cinquante'), tCd=m3('casse'), e10=m3('dix'), eM=m3('moins',2), e5=m3('cinq',3), e5r=m3('cinq',4), f4=m3('Quatre'), fM=m3('moins',3), f2=m3('deux',2), f2r=m3('deux',3), g6=m3('Six',4), gM=m3('moins',4), g2=m3('deux',4), g4=m3('quatre',2), t425=m3('Quatre',3);
  const q82=mq1('huit'), qCo=mq1('coupe'), q35=mq1('trois'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), rC=mr1('casse'), r12=mr1('douze'), rM=mr1('moins'), r5=mr1('cinq'), r7=mr1('sept'), s7=mr1('sept',3), sM=mr1('moins',2), s3=mr1('trois'), s4=mr1('quatre'), t47=mr1('Quatre',2), tCal=mr1('calcule'), tEnv=mr1("l'envers"), tOu=mr1('oublie'), tCas=mr1('cassée');
  const qMu=mq2('mur'), q5=mq2('cinq'), qMa=mq2('matelas'), q14=mq2('un',2), tComb2=mq2('quelle');
  const R2=w=>lettreT('05b-reponse',w), v5=mr2('Cinq'), vC=mr2("c'est"), v0=mr2('zéro'), vCa=mr2('casse'), u10=mr2('dix'), uM=mr2('moins'), u4=mr2('quatre'), u6=mr2('six'), w4=mr2('Quatre',2), wM=mr2('moins',2), w1=mr2('un'), w3=mr2('trois'), t36=mr2('Trois',2), tRec=mr2('recopie'), tRq=mr2('quatre',3), tOu2=mr2('oublie'), tCas2=mr2('cassée');
  const tA1=mA('virgule'), tA2=mA('Cinq'), tA2b=mA('zéro'), tA3=mA('trop'), tA3b=mA('casse'), tA3c=mA('dix'), tA4=mA('vérifie'), tA36=mA('trois'), tA14=mA('un'), tA5=mA('cinq',3);
  const rep1=rC-.5, rep2=v5-.15, tA=R1('A')-.1, tAA=R2('A')-.1, E74=66, E82=62, M5=84;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa34P(c,T,1,-20,86,['virgule sous virgule'],tA1,{taille:78,coul:'#74c0fc'}); if(T>=tA2){ apprisCa34P(c,T,2,-20,226,[],tA2,{taille:78}); zeroCa34P(c,T,220,226,'5',',0',tA2,tA2+.4,tA2b-.4,84); }
      apprisCa34P(c,T,3,-20,366,['trop petit ? je casse une unité :'],tA3,{taille:68,coul:'#ffd43b'}); if(T>=tA3c) ecrire(c,'10 dixièmes',46,456,68,'#ffd43b','left');
      apprisCa34P(c,T,4,-20,606,[`je vérifie${NBSP}:`],tA4,{taille:78,coul:'#ffa8d4'}); ligneTA(c,T,500,608,[['3,6',tA36],['+',tA14-.2,J],['1,4',tA14],['=',tA5],['5',tA5,OK]],88,{align:'left',maxW:600}); }
    else if(T>=rep2){ /* 5 − 1,4 */
      poseeCA(c,T,130,142,['5','1,4'],{taille:108,signe:'−',zeros:[{l:0,r:'di',t:v0}],casses:[{r:'u',t:vCa,v:'4'},{r:'di',t:vCa+.5,v:'10'}],res:'3,6',tRes:{di:u6,u:w3}});
      murCa34P(c,330,400,44,300); matelasCa34P(c,386,400,104,84); if(T>=w3){ coteCa34P(c,438,102,438,312,OK); } ligneTA(c,T,405,50,[['3,6 m',t36,OK]],56);
      if(T<tAA){ zeroCa34P(c,T,200,506,'5',',0',v5,vC,v0,70); ligneTA(c,T,200,594,[['10',u10],['−',uM,J],['4',u4],['=',u6],['6',u6]],70); ligneTA(c,T,200,680,[['4',w4],['−',wM,J],['1',w1],['=',w3],['3',w3]],70); }
      piegeTA(c,T,'A',-38,520,['4 recopié'],R2('A'),tRec,tRq+.3,{taille:50}); piegeTA(c,T,'B',-38,640,['unité cassée,','pas enlevée'],R2('B'),tOu2,tCas2,{taille:50}); }
    else if(T>=q2){ /* le mur de 5 m, le matelas de 1,4 m, à l'échelle */
      const yS=668, yM=yS-5*M5; c.save(); c.fillStyle='#6b4f3a'; c.fillRect(-99,yS,620,70); c.restore(); murCa34P(c,52,yS,116,5*M5); youssefCa34P(c,108,yM,.36,{brasG:[[-96,-330],[-122,-388]],brasD:[[96,-330],[122,-388]]});
      if(T>=q5){ coteCa34P(c,20,yM,20,yS,J); ecrire(c,'5 m',-36,yM+210,50,J); } if(T>=qMa) matelasCa34P(c,206,yS,210,1.4*M5); if(T>=q14) ligneTA(c,T,311,yS-48,[['1,4 m',q14]],66);
      if(T>=tComb2){ c.save(); c.setLineDash([14,10]); c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(172,yM); c.lineTo(420,yM); c.stroke(); c.restore(); coteCa34P(c,300,yM+6,300,yS-1.4*M5-6,'#ff8787',8); ecrire(c,'? m',396,(yM+yS-1.4*M5)/2,76,J); ligneTA(c,T,340,84,[['5',tComb2],['−',tComb2+.15,J],['1,4',tComb2+.3],['=',tComb2+.45],['?',tComb2+.45,J]],74,{maxW:310}); } }
    else if(T>=rep1){ /* 8,2 − 3,5 */
      poseeCA(c,T,220,142,['8,2','3,5'],{taille:112,signe:'−',casses:[{r:'u',t:rC,v:'7'},{r:'di',t:r12,v:'12'}],res:'4,7',tRes:{di:r7,u:s4}});
      if(T<tA){ ligneTA(c,T,200,514,[['12',r12],['−',rM,J],['5',r5],['=',r7],['7',r7]],70); ligneTA(c,T,200,604,[['7',s7],['−',sM,J],['3',s3],['=',s4],['4',s4]],70); ligneTA(c,T,200,688,[['4,7 m',t47,OK]],64); }
      piegeTA(c,T,'A',-38,520,["dixièmes à l'envers"],R1('A'),tCal,tEnv+.3,{taille:46}); piegeTA(c,T,'C',-38,640,['unité cassée,','pas enlevée'],R1('C'),tOu,tCas,{taille:50}); }
    else if(T>=q1){ /* le câble de 8,2 m, à l'échelle */
      const x0=-30, xF=x0+8.2*E82, xC=xF-3.5*E82; if(T>=q82){ coteCa34P(c,x0,150,xF,150,J); et(c,T,q82,`8,2${NBSP}m`,x0+1.8*E82,84,58,BLEU); } cableCa34P(c,x0,xF,220,34,ORGCa34P,T>=q82?(T-q82)/.8:0);
      if(T>=q35){ cableCa34P(c,xC,xF,220,34,GRISCa34P); coteCa34P(c,xC,286,xF,286,'#ff8787'); } et(c,T,q35,`3,5${NBSP}m`,(xC+xF)/2,346,54,ROSE); if(T>=qCo) ciseauxCa34P(c,xC,208,.82); youssefCa34P(c,6,1010,1,{brasD:[[96,-330],[112,-392]]});
      if(T>=tComb){ coteCa34P(c,x0,286,xC-8,286,CRAIE.blanc); ecrire(c,'? m',(x0+xC)/2,342,66,J); ligneTA(c,T,320,540,[['8,2',tComb],['−',tComb+.15,J],['3,5',tComb+.3],['=',tComb+.45],['?',tComb+.45,J]],84,{maxW:360}); } }
    else if(T>=l3){ /* 6,5 − 2,25 : le zéro ajouté */
      if(T>=n65) poseeCA(c,T,150,210,['6,5','2,25'],{taille:136,signe:'−',tNb:[n65,n225],zeros:[{l:0,r:'ce',t:d50+.3}],casses:[{r:'di',t:tCd,v:'4'},{r:'ce',t:e10,v:'10'}],res:'4,25',tRes:{ce:e5r,di:f2r,u:g4},lueurs:{ce:T>=e10&&T<f4-.1?1:0,di:T>=f4-.1&&T<g6-.1?1:0,u:T>=g6-.1&&T<t425?1:0}});
      zeroCa34P(c,T,820,100,'6,5','0',d65,dC,d50+.3,108); ligneTA(c,T,820,240,[['10',e10],['−',eM,J],['5',e5],['=',e5r],['5',e5r]],92); ligneTA(c,T,820,350,[['4',f4],['−',fM,J],['2',f2],['=',f2r],['2',f2r]],92); ligneTA(c,T,820,460,[['6',g6],['−',gM,J],['2',g2],['=',g4],['4',g4]],92); ligneTA(c,T,820,610,[['4,25 m',t425,OK]],112); }
    else if(T>=l1){ /* 7,4 − 2,6 : je casse une unité */
      const x0=560, xF=x0+7.4*E74, xC=xF-2.6*E74; if(T>=n74) poseeCA(c,T,240,210,['7,4','2,6'],{taille:140,signe:'−',tNb:[n74,n26],casses:[{r:'u',t:bC,v:'6'},{r:'di',t:b14,v:'14'}],res:'4,8',tRes:{di:b8,u:b4},lueurs:{di:T>=tQ&&T<b6-.1?1:0,u:T>=b6-.1&&T<t48?1:0}});
      if(T<tQ-.1) et(c,T,tVir,'virgule sous virgule',212,610,52,ORANGE);
      if(T<l2){ if(T>=n74) coteCa34P(c,x0,150,xF,150,J); et(c,T,n74,`7,4${NBSP}m`,x0+2.1*E74,74,64,BLEU); cableCa34P(c,x0,xF,226,38,ORGCa34P,T>=n74?(T-n74)/.8:0); if(T>=n26){ cableCa34P(c,xC,xF,226,38,GRISCa34P); coteCa34P(c,xC,296,xF,296,'#ff8787'); } if(T>=tCo) ciseauxCa34P(c,xC,212,.9); et(c,T,n26,`2,6${NBSP}m`,(xC+xF)/2,362,64,ROSE);
        ligneTA(c,T,810,520,[['4',tQ,RG],['−',tMo,RG],['6',tSi,RG],['?',tSi+.3,RG]],140); et(c,T,tImp,'impossible',810,650,64,ROSE); }
      else { ligneTA(c,T,810,70,[['1 unité',bU,J],['=',bD],['10 dixièmes',bD,J]],70,{maxW:590}); casseCa34P(c,640,130,340,96,T>=bD?Math.min(1,(T-bD)/.6):0); ligneTA(c,T,810,310,[['14',b14],['−',bM,J],['6',b6-.0],['=',b8],['8',b8]],98); ligneTA(c,T,810,430,[['6',b6b],['−',bM2,J],['2',b2],['=',b4],['4',b4]],98);
        if(T>=t48) cableCa34P(c,810-2.4*E74,810+2.4*E74,528,32,ORGCa34P,(T-t48)/.5); ligneTA(c,T,810,630,[['4,8 m',t48,OK]],112); } }
    else { /* l'accroche : le plateau de cinéma */
      c.save(); c.translate(0,-40); plateauCa34P(c); c.fillStyle='#6b4f3a'; c.fillRect(-140,780,1340,200); matelasCa34P(c,370,652,520,104); rouleauCa34P(c,150,694,74); c.restore(); const b=Math.sin(T*1.3)*5; c.save(); c.strokeStyle=ORGCa34P; c.lineWidth=9; c.beginPath(); c.moveTo(630,-60); c.lineTo(630,200+b); c.stroke(); c.restore(); youssefCa34P(c,630,488+b,.72,{brasG:[[-104,-330],[-160,-380]],brasD:[[104,-330],[160,-380]]});
      c.save(); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6a00'; c.lineWidth=5; c.beginPath(); c.roundRect(20,520,112,92,16); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(70,566,22,0,7); c.fill(); if(T>=tMe){ c.fillStyle='#ffec99'; c.beginPath(); c.rect(132,592,170,18); c.fill(); c.stroke(); c.lineWidth=3; for(let i=1;i<12;i++){ c.beginPath(); c.moveTo(132+i*14,610); c.lineTo(132+i*14,i%5?602:596); c.stroke(); } } c.restore();
      et(c,T,finTitre+.08,'Youssef',60,66,62,BLEU); et(c,T,tCa,'cascadeur',425,66,62,VERT); et(c,T,tCi,'au cinéma',920,66,58,ORANGE); et(c,T,tMe,'il mesure tout',130,440,54,BLEU); et(c,T,tSur,'ne fais jamais ça chez toi !',660,668,52,'#c92a2a',1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`de mètres${NBSP}?`,mq1('reste-t-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`5,3${NBSP}m`,'cinq',2],[`4,7${NBSP}m`,'quatre'],[`5,7${NBSP}m`,'cinq',3]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`4,7${NBSP}mètres`,t47)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('De quelle hauteur',mq2('De',3),tComb2,mq2('hauteur')),ph(`tombe-t-il${NBSP}?`,mq2('tombe-t-il'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`4,4${NBSP}m`,'quatre',2],[`4,6${NBSP}m`,'quatre',4],[`3,6${NBSP}m`,'trois']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`3,6${NBSP}mètres`,t36)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t48+.8,'7,4 − 2,6<br>= ?');
  return { clips,FIN,titre:"Les câbles du cascadeur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
