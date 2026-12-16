/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 17 : « Les skis de la loueuse » (micro table_2), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-2-paysage.json.
   Capucine, loueuse de skis : 1 paire = 2 skis. 6 × 2 = le double de 6 = 12 ; nombres pairs ; 9 × 2 = 20 − 2 = 18.
   Q1 : 8 clients, une paire chacun ; A 10, B 16, C 14 → B. Q2 : 14 skis en tas ; A 7, B 28, C 12 → A (la moitié).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta17P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa17P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa17P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un nombre dont le DERNIER chiffre change de couleur */
function dernierTa17P(c,s,x,y,taille,coulFin,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`; const a=s.slice(0,-1), b=s.slice(-1), wa=c.measureText(a).width, wb=c.measureText(b).width, x0=x-(wa+wb)/2;
  if(a) ecrire(c,a,x0+wa/2,y,taille,coul); ecrire(c,b,x0+wa+wb/2,y,taille,coulFin); }
/* Un SKI debout : (x, yBas) le talon, h la hauteur ; spatule pointue, fixation au milieu */
function skiTa17P(c,x,yBas,h,coul){ const w=h*.115; c.save(); c.translate(x,yBas); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=Math.max(2,h*.011); c.lineJoin='round';
  c.beginPath(); c.moveTo(-w*.5,-h*.02); c.quadraticCurveTo(-w*.36,-h*.45,-w*.56,-h*.86); c.quadraticCurveTo(-w*.5,-h*.96,0,-h); c.quadraticCurveTo(w*.5,-h*.96,w*.56,-h*.86); c.quadraticCurveTo(w*.36,-h*.45,w*.5,-h*.02); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.roundRect(-w*.3,-h*.83,w*.6,h*.1,w*.2); c.fill(); c.beginPath(); c.roundRect(-w*.28,-h*.2,w*.56,h*.07,w*.2); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w*.46,-h*.6,w*.92,h*.1,w*.15); c.roundRect(-w*.46,-h*.4,w*.92,h*.09,w*.15); c.fill(); c.fillStyle='#ced4da'; c.fillRect(-w*.14,-h*.5,w*.28,h*.1);
  c.restore(); }
/* Une PAIRE de skis debout, (x, yBas) le milieu du bas ; lueur */
function paireTa17P(c,x,yBas,h,coul,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-h*.17,-h*1.04,h*.34,h*1.08,h*.06); c.fill(); }
  skiTa17P(c,-h*.078,0,h,coul); skiTa17P(c,h*.078,0,h,coul); c.restore(); }
/* Un CLIENT en buste : bonnet, écharpe, anorak ; (x, yBas) le bas du buste, h la hauteur */
function clientTa17P(c,x,yBas,h,coul,peau,{z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const s=h/200*Math.min(1.08,z); c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.moveTo(-62,0); c.lineTo(-62,-48); c.quadraticCurveTo(-60,-88,-20,-90); c.lineTo(20,-90); c.quadraticCurveTo(60,-88,62,-48); c.lineTo(62,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-80); c.lineTo(0,0); c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-124,36,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-34,-98,68,20,10); c.fill();
  c.fillStyle=coul; c.beginPath(); c.arc(0,-134,39,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-43,-146,86,17,8); c.fill(); c.beginPath(); c.arc(0,-180,13,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-120,4.5,0,7); c.arc(12,-120,4.5,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=3.5; c.beginPath(); c.arc(0,-110,9,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* L'ÉTABLI du magasin, un ski couché dessus, sa fixation au milieu : de x0 à x1, dessus à y */
function etabliTa17P(c,x0,x1,y,coul='#1c7ed6'){ c.fillStyle='#a8743f'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.rect(x0,y,x1-x0,26); c.fill(); c.stroke(); c.fillStyle='#c48a4a'; c.beginPath(); c.rect(x0+14,y+26,x1-x0-28,330); c.fill(); c.stroke();
  c.save(); c.translate((x0+x1)/2-(x1-x0)*.44,y-22); c.rotate(Math.PI/2); skiTa17P(c,0,0,(x1-x0)*.88,coul); c.restore(); }
/* Le magasin : mur clair, fenêtre sur les pistes */
function magasinTa17P(c){ c.fillStyle='#fff4e6'; c.fillRect(-140,-60,1340,860); c.strokeStyle='rgba(168,116,63,.28)'; c.lineWidth=3; for(let y=40;y<620;y+=70){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); }
  c.fillStyle='#b08968'; c.fillRect(-140,640,1340,160);
  c.fillStyle='#a5d8ff'; c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.rect(800,150,300,220); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(806,156,288,208); c.clip(); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(790,370); c.lineTo(880,205); c.lineTo(950,290); c.lineTo(1010,185); c.lineTo(1110,370); c.closePath(); c.fill();
  c.fillStyle='#2b8a3e'; for(const [x,y] of [[835,355],[872,362],[1060,358]]){ c.beginPath(); c.moveTo(x-17,y); c.lineTo(x,y-52); c.lineTo(x+17,y); c.closePath(); c.fill(); } c.restore(); }

FILMS['table-2']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.985, '01-double':9.635, '02-pairs':12.135, '03-voisin':6.81, '04-question':15.35, '04b-reponse':12.545, '05-question':15.025, '05b-reponse':12.46, '06-appris':9.055, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-2'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const COUL=['#e03131','#1c7ed6','#f08c00','#2b8a3e','#ae3ec9','#0c8599','#e64980','#5f3dc4','#e8590c','#74b816'], PEAUX=['#e0ac69','#8d5524','#f1c27d','#c68642'];
  const finTitre=m0('Capucine')-.08, tLou=m0('loueuse'), tFix=m0('fixations'), tPret=m0('prête'), tUne=m0('Une'), t2_0=m0('deux');
  const tSix=m1('Six'), tPaires1=m1('paires'), tF1=m1('Six',3), tFois1=m1('fois'), tD1=m1('deux'), tDb1=m1('double'), tP1=m1('Six',5), tPl1=m1('plus'), tP2=m1('six',6), t12=m1('douze');
  const t2=[m2('deux',3),m2('quatre'),m2('six'),m2('huit'),m2('dix'),m2('douze')], tPair=m2('pairs'), tFin2=m2('zéro'), tD2=m2('deux',4), t4b=m2('quatre',2), t6b=m2('six',2), tOu2=m2('ou'), t8b=m2('huit',2);
  const t9=m3('Neuf'), tPars=m3('pars'), tDix3=m3('dix'), tV3=m3('vingt'), tEnl=m3("j'enlève"), t18=m3('dix-huit');
  const tHuitQ=mq1('Huit'), tUneQ=mq1('une'), tCombQ=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tLeR=mr1('Le'), tHR=mr1('huit',2), tPlR=mr1('plus'), tHR2=mr1('huit',3), t16=mr1('seize'), tAj=mr1('ajoute'), tDbl=mr1('doubler'), tOub=mr1('oublie'), tSeptR=mr1('sept'), t14R=mr1('quatorze');
  const t14Q=mq2('quatorze'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tSe2=mr2('Sept'), tFo2=mr2('fois'), tDe2=mr2('deux'), t14b=mr2('quatorze'), tS2=mr2('Sept',2), tMo2=mr2('moitié'), tDou2=mr2('double'), tMo3=mr2('moitié',2), tEn2=mr2('enlève'), tSk2=mr2('skis');
  const tA1=mA('Fois'), tA2=mA('Le'), tA3=mA('Et'), rep1=tLeR-.12, rep2=tSe2-.12;
  /* le tas des 14 skis : [x, y, angle] du milieu de chacun, sans aucun rangement par deux */
  const TAS=[[180,560,1.50],[330,548,1.72],[235,512,1.30],[385,520,1.46],[150,498,1.80],[300,480,1.58],[410,468,1.24],[205,452,1.42],[345,434,1.86],[260,412,1.62],[390,398,1.40],[190,384,1.70],[315,362,1.34],[265,330,1.56]];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa17P(c,T,1,-20,150,[`fois 2${NBSP}: le double`],tA1,{taille:76,coul:'#74c0fc'});
      apprisTa17P(c,T,2,-20,350,['le résultat est toujours pair'],tA2,{taille:76,coul:'#ffd43b'});
      apprisTa17P(c,T,3,-20,550,[`à l'envers${NBSP}: la moitié`],tA3,{taille:76});
      paireTa17P(c,1040,290,230,COUL[0],{z:zoom(T,tA1,.3)}); }
    else if(T>=rep2){ /* 14 skis rangés deux par deux : 7 paires */
      for(let i=0;i<7;i++){ const t=rep2+i*.16; if(T>=t) paireTa17P(c,-35+i*80,205,190,COUL[i],{z:zoom(T,t,.3),lueur:T<tS2?0:T<R2('B')?.8:0}); }
      ligneTA(c,T,205,275,[['7',tSe2,OK],['×',tFo2,J],['2',tDe2],['=',t14b],['14',t14b]],92,{maxW:540});
      ligneTA(c,T,205,385,[['la moitié de 14',tS2,J],['=',tS2],['7',tS2,OK]],62,{maxW:560});
      piegeTA(c,T,'B',-50,505,['le double de 14',`14 + 14 = 28`],R2('B'),tDou2,tMo3,{taille:44});
      piegeTA(c,T,'C',-50,640,[`14 − 2 = 12`],R2('C'),tEn2,tSk2+.4,{taille:54}); }
    else if(T>=q2){ /* le soir : 14 skis rentrés, en tas */
      c.fillStyle='#33523f'; c.beginPath(); c.ellipse(240,600,258,44,0,0,7); c.fill();
      persoTa17P(c,5,640,.82,{haut:'#d6336c',tablier:'#1864ab',bonnet:'#f08c00',cheveux:'#8a4b08',peau:'#f1c27d',coupe:'long'});
      if(T>=t14Q) TAS.forEach(([x,y,a],i)=>{ const t=t14Q+i*.05; if(T<t) return; c.save(); c.translate(300+(x-280)*.8,y); c.rotate(a); skiTa17P(c,0,118,236*Math.min(1.05,zoom(T,t,.3)),COUL[(i*3+(i>6?1:0))%10]); c.restore(); });
      et(c,T,t14Q,'14 skis',290,60,66,ORANGE); et(c,T,tComb2,`? paires`,290,190,66,ROSE,1); }
    else if(T>=rep1){ /* 8 × 2 : le double de 8 */
      ligneTA(c,T,205,70,[['8 × 2',tLeR],['=',tHR],['8',tHR],['+',tPlR,J],['8',tHR2]],88,{maxW:560});
      ligneTA(c,T,205,185,[['8',tHR],['+',tPlR,J],['8',tHR2],['=',t16],['16',t16,OK]],100,{maxW:540});
      for(let i=0;i<8;i++){ const t=tLeR+i*.12; if(T>=t) paireTa17P(c,-40+i*70,425,165,COUL[i],{z:zoom(T,t,.3)}); }
      piegeTA(c,T,'A',-50,520,[`8 + 2 = 10`],R1('A'),tAj,tDbl,{taille:54});
      piegeTA(c,T,'C',-50,640,[`7 × 2 = 14${NBSP}:`,'un client oublié'],R1('C'),tOub,t14R+.5,{taille:46}); }
    else if(T>=q1){ /* 8 clients devant le comptoir, sans skis */
      et(c,T,tHuitQ,'8 clients',205,55,60,BLEU);
      for(let i=0;i<8;i++){ const t=tHuitQ+i*.07, n=(i*3)%10; if(T>=t) clientTa17P(c,-5+(i%4)*140,305+Math.floor(i/4)*205,190,COUL[n],PEAUX[(i+Math.floor(i/4))%4],{z:zoom(T,t,.3)}); }
      etabliTa17P(c,-99,505,570,'#f783ac'); et(c,T,tUneQ,'1 paire chacun',205,655,56,ORANGE); }
    else if(T>=l3){ /* 9 × 2 : 10 × 2 moins une paire */
      ligneTA(c,T,528,70,[['9',t9],['×',t9+.3,J],['2',t9+.5],['=',t9+.7],[T>=t18?'18':'?',T>=t18?t18:t9+.7,T>=t18?OK:RG]],108);
      const u=entreE(T,tEnl,tEnl+1.1); for(let i=0;i<10;i++){ const t=tPars+i*.06; if(T<t) continue; if(i===9&&u>=1) continue; c.save(); if(i===9){ c.globalAlpha=1-u; c.translate(u*60,-u*70); }
        paireTa17P(c,15+i*114,410,250,COUL[i],{z:zoom(T,t,.3),lueur:i===9&&T>=tEnl-.2?1:0}); c.restore(); }
      ligneTA(c,T,528,500,[['10 × 2',tDix3],['=',tV3],['20',tV3]],100);
      ligneTA(c,T,528,630,[['20',tEnl],['−',tEnl,J],['2',tEnl+.4],['=',t18],['18',t18,OK]],108); }
    else if(T>=l2){ /* compter de deux en deux : les nombres pairs */
      const X=i=>98+i*172, n=t2.filter(t=>T>=t).length;
      for(let i=0;i<6;i++){ paireTa17P(c,X(i),400,370,COUL[i],{lueur:i===n-1&&T<tPair?1:0}); if(T>=t2[i]) T>=tPair?dernierTa17P(c,String(2*i+2),X(i),480,96,J):ecrire(c,String(2*i+2),X(i),480,96*Math.min(1.08,zoom(T,t2[i],.35)),B); }
      ligneTA(c,T,528,630,[[`nombres pairs${NBSP}:`,tPair],['0,',tFin2,J],['2,',tD2,J],['4,',t4b,J],['6',t6b,J],['ou',tOu2],['8',t8b,J],['au bout',t8b+.5]],76,{maxW:1090}); }
    else if(T>=l1){ /* 6 clients, 6 paires : le double de 6 */
      const X=i=>98+i*172;
      for(let i=0;i<6;i++){ const t=tSix+i*.1, tp=tPaires1-.3+i*.1; if(T>=t) clientTa17P(c,X(i),155,150,COUL[i],PEAUX[i%4],{z:zoom(T,t,.3)}); if(T>=tp) paireTa17P(c,X(i),430,255,COUL[i],{z:zoom(T,tp,.3)}); }
      ligneTA(c,T,528,520,[['6',tF1],['×',tFois1,J],['2',tD1],['=',tDb1],['2 × 6',tDb1]],104);
      ligneTA(c,T,528,645,[['6',tP1],['+',tPl1,J],['6',tP2],['=',t12],['12',t12,OK]],112); }
    else { /* l'accroche : le magasin au pied des pistes */
      magasinTa17P(c); c.fillStyle='#8a5a2b'; c.fillRect(-90,300,390,18); c.fillRect(-90,590,390,22);
      for(let i=0;i<3;i++) paireTa17P(c,-25+i*130,592,370,COUL[i],{lueur:i===1&&T>=tUne?1:0});
      persoTa17P(c,640,760,1.06,{haut:'#d6336c',tablier:'#1864ab',bonnet:'#f08c00',cheveux:'#8a4b08',peau:'#f1c27d',coupe:'long',brasG:[[-104,-300],[-62,-232]],brasD:[[104,-290],[92+Math.sin(T*5)*7,-226]]});
      etabliTa17P(c,400,1120,545,'#1c7ed6'); /* le tournevis sur la fixation */
      c.save(); c.translate(738+Math.sin(T*5)*7,520); c.rotate(.25); c.fillStyle='#f5a50a'; c.beginPath(); c.roundRect(-9,-58,18,42,7); c.fill(); c.fillStyle='#adb5bd'; c.fillRect(-4,-18,8,30); c.restore(); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(738+Math.sin(T*5)*7,484,16,0,7); c.fill();
      et(c,T,finTitre+.08,'Capucine',400,75,62,BLEU); et(c,T,tLou,'loueuse de skis',870,75,60,VERT);
      if(T<tUne) et(c,T,tFix-.5,'elle règle les fixations',760,650,52,ORANGE); et(c,T,tUne,T>=t2_0?`1 paire = 2 skis`:'1 paire',760,650,66,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien de skis',tCombQ,mq1('de'),mq1('skis')),ph(`faut-il${NBSP}?`,mq1('faut-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['10','dix'],['16','seize'],['14','quatorze']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`16${NBSP}skis`,t16)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien',tComb2),ph(`de paires${NBSP}?`,mq2('de'),mq2('paires'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['7','sept'],['28','vingt-huit'],['12','douze']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`7${NBSP}paires`,tSe2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t12+.8,'La table<br>de 2');
  return { clips,FIN,titre:"Les skis de la loueuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
