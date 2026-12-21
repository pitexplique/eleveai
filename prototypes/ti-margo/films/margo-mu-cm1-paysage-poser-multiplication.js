/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 40 : « Les cahiers du directeur d'école » (micro multiplication_posee), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-poser-multiplication-paysage.json.
   Rémi, directeur d'école. 306 × 5 = 1 530 (zéro du milieu + retenue) ; 306 ≈ 300, 300 × 5 = 1 500.
   Q1 : 407 × 6 = 2 442 ; A 2 402, B 282, C 2 442 → C. Q2 : 298 × 3 = 894 ; A 894, B 674, C 1 534 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu40P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu40P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu40P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un CARTON fermé, ruban adhésif, et son nombre : (x, yBas), w */
function cartonMu40P(c,x,yBas,w,txt='',z=1){ if(z<=0) return; const k=Math.min(1.06,z), h=w*.66; c.save(); c.translate(x,yBas); c.scale(k,k); c.lineWidth=Math.max(3,w*.022); c.strokeStyle='#7a4a1a'; c.lineJoin='round'; c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(-w/2,-h,w,h,5); c.fill(); c.stroke(); c.fillStyle='#e8bc88'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(-w*.4,-h-w*.13); c.lineTo(w*.4,-h-w*.13); c.lineTo(w/2,-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f3d9b1'; c.fillRect(-w*.06,-h-w*.12,w*.12,w*.24);
  if(txt!==''){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.36,-h*.68,w*.72,h*.52,8); c.fill(); ecrire(c,String(txt),0,-h*.41,w*.27,'#212529'); } c.restore(); }
/* Rémi, le directeur : chemise bleue, cravate, badge ; caisse = il porte un carton de fournitures */
function remiMu40P(c,x,yBas,s,{caisse=true,...o}={}){ persoMu40P(c,x,yBas,s,{haut:'#339af0',bas:'#495057',peau:'#f1c27d',cheveux:'#5c3a1e',brasG:[[-100,-345],[-80,-329]],brasD:[[100,-345],[80,-329]],...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-26,-405); c.lineTo(0,-376); c.lineTo(26,-405); c.closePath(); c.fill(); c.fillStyle='#c2255c'; c.beginPath(); c.moveTo(-9,-392); c.lineTo(9,-392); c.lineTo(14,-300); c.lineTo(0,-280); c.lineTo(-14,-300); c.closePath(); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.arc(-15,-464,13,0,7); c.moveTo(28,-464); c.arc(15,-464,13,0,7); c.moveTo(-2,-464); c.lineTo(2,-464); c.stroke();
  if(caisse){ ['#fcc419','#e03131','#2b8a3e'].forEach((k,i)=>{ c.fillStyle=k; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-46+i*24,-330); c.lineTo(-46+i*24,-386); c.lineTo(-38+i*24,-404); c.lineTo(-30+i*24,-386); c.lineTo(-30+i*24,-330); c.closePath(); c.fill(); c.stroke(); }); c.fillStyle='#1c7ed6'; c.fillRect(26,-392,34,60); c.strokeRect(26,-392,34,60); c.fillStyle='#d9a066'; c.strokeStyle='#7a4a1a'; c.lineWidth=5; c.beginPath(); c.roundRect(-78,-346,156,30,6); c.fill(); c.stroke(); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(-80,-329,15,0,7); c.arc(80,-329,15,0,7); c.fill(); } c.restore(); }
/* Un CAHIER : (x, y) le centre, w */
function cahierMu40P(c,x,y,w,coul,z=1){ if(z<=0) return; const k=Math.min(1.06,z), h=w*1.3; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,7); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(-w/2+3,-h/2+3,w*.13,h-6); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.22,-h*.3,w*.6,h*.26,4); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.14,-h*.17); c.lineTo(w*.3,-h*.17); c.stroke(); c.restore(); }
/* Un CRAYON debout, la pointe en haut : (x, yBas), h */
function crayonMu40P(c,x,yBas,h,coul,z=1){ if(z<=0) return; const k=Math.min(1.06,z), w=h*.2; c.save(); c.translate(x,yBas); c.scale(k,k); c.strokeStyle='#212529'; c.lineWidth=2.5; c.lineJoin='round'; c.fillStyle='#ffd8a8'; c.beginPath(); c.moveTo(-w/2,-h*.76); c.lineTo(0,-h); c.lineTo(w/2,-h*.76); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-w*.17,-h*.92); c.lineTo(0,-h); c.lineTo(w*.17,-h*.92); c.closePath(); c.fill(); c.fillStyle=coul; c.fillRect(-w/2,-h*.76,w,h*.64); c.strokeRect(-w/2,-h*.76,w,h*.64); c.fillStyle='#ff8fab'; c.beginPath(); c.roundRect(-w/2,-h*.12,w,h*.12,4); c.fill(); c.stroke(); c.restore(); }
/* Un rond qui se trace autour d'un chiffre */
function rondMu40P(c,x,y,r,u){ if(u<=0) return; c.save(); c.strokeStyle=CRAIE.ret; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.arc(x,y,r,-Math.PI/2,-Math.PI/2+2*Math.PI*Math.min(1,u)); c.stroke(); c.restore(); }
/* La COUR de l'école */
function courMu40P(c){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff'; for(const [x,y] of [[560,90],[610,74],[660,92]]){ c.beginPath(); c.arc(x,y,34,0,7); c.fill(); } c.fillStyle='#dee2e6'; c.fillRect(-140,440,1340,400); c.strokeStyle='#fff'; c.lineWidth=9; c.beginPath(); c.moveTo(-140,690); c.lineTo(420,690); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(30,374,72,0,7); c.arc(96,390,56,0,7); c.fill(); c.fillStyle='#8a5a2b'; c.fillRect(46,424,24,48);
  c.fillStyle='#ffe3a3'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.fillRect(720,120,520,350); c.strokeRect(720,120,520,350); c.fillStyle='#c9713f'; c.beginPath(); c.moveTo(690,124); c.lineTo(760,34); c.lineTo(1240,34); c.lineTo(1240,124); c.closePath(); c.fill(); c.stroke(); for(const x of [752,1010]){ c.fillStyle='#74c0fc'; c.strokeStyle='#fff'; c.lineWidth=8; c.fillRect(x,200,106,110); c.strokeRect(x,200,106,110); c.beginPath(); c.moveTo(x+53,200); c.lineTo(x+53,310); c.stroke(); }
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4884'; c.lineWidth=5; c.fillRect(888,236,96,234); c.strokeRect(888,236,96,234); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(968,360,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(852,142,170,48,10); c.fill(); ecrire(c,'ÉCOLE',937,167,36,'#0b4884'); }

FILMS['poser-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.56, '01-zero':12.05, '02-zero-milieu':14.485, '03-possible':14.5, '04-question':19.825, '04b-reponse':25.11, '05-question':21.46, '05b-reponse':15.56, '06-appris':12.61, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['poser-multiplication'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Rémi')-.08, tDi=m0('directeur'), tEl=m0('élèves'), tCo=m0('commande');
  const t306=m1('Trois'), t5c=m1('cinq'), tPo=m1('pose'), tPx=m1('cinq',2), a6=m1('Six',3), af=m1('fois',2), a5=m1('cinq',3), t30=m1('trente'), tE0=m1('zéro'), tR3=m1('trois',3);
  const tZ=m2('zéro'), b0=m2('Zéro',2), bf=m2('fois'), b5=m2('cinq'), b00=m2('zéro',3), tAj=m2("j'ajoute"), b0b=m2('zéro',4), bp=m2('plus'), b3=m2('trois'), b33=m2('trois',2), c3=m2('Trois',3), cf=m2('fois',2), c5=m2('cinq',2), t15=m2('quinze'), t1530=m2('Mille');
  const d306=m3('Trois'), dPr=m3('presque'), d300=m3('trois',2), e300=m3('Trois',3), ef=m3('fois'), e5=m3('cinq'), t1500=m3('mille'), f1530=m3('Mille',2), fPr=m3('près'), fPo=m3('possible',2);
  const t407=mq1('quatre'), t6Q=mq1('six'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), r7=mr1('Sept'), r7f=mr1('fois'), r76=mr1('six'), r42=mr1('quarante-deux'), r2u=mr1('deux'), rR4=mr1('quatre'), s0=mr1('Zéro'), s0f=mr1('fois',2), s6=mr1('six',2), s00=mr1('zéro',2), sp=mr1('plus'), s4=mr1('quatre',2), s44=mr1('quatre',3), u4=mr1('Quatre',4), u4f=mr1('fois',3), u6=mr1('six',3), u24=mr1('vingt-quatre'), t2442=mr1('Deux',2), tOu=mr1('oublie'), tReO=mr1('retenue'), tOu2=mr1('oublie',2), v400=mr1('quatre',6), v2400=mr1('deux',3);
  const t3C=mq2('trois'), t298=mq2('deux'), tSa=mq2('Sans'), tQuel=mq2('quel');
  const R2=w=>lettreT('05b-reponse',w), w298=mr2('Deux'), wPr=mr2('presque'), w300=mr2('trois'), x300=mr2('Trois',2), xf=mr2('fois'), x3=mr2('trois',3), t900=mr2('neuf'), t894=mr2('huit'), xPr=mr2('près'), yOu=mr2('oublie'), yRe=mr2('retenues'), yAj=mr2('ajoute'), yAv=mr2('avant');
  const tA1=mA('Un'), tA2=mA('vérifier'), tA2b=mA('trois'), rep1=r7-.12, rep2=w298-.12;
  const CAH=['#1c7ed6','#e03131','#2b8a3e','#e67700','#9c36b5'], CRA=['#fcc419','#e03131','#2b8a3e','#1c7ed6','#e67700','#9c36b5'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'la multiplication posée',520,62,58,ORANGE); apprisMu40P(c,T,1,-30,215,['un zéro au milieu :','0 × 5 = 0, plus la retenue'],tA1,{taille:66,coul:'#74c0fc'});
      apprisMu40P(c,T,2,-30,470,T>=tA2b?['306 ≈ 300 :','le résultat est-il possible ?']:["j'arrondis pour vérifier"],tA2,{taille:66}); }
    else if(T>=rep2){ /* 298 ≈ 300 ; 894 est tout près de 900 */
      ligneTA(c,T,205,80,[['298',w298],['≈',wPr,J],['300',w300]],108,{maxW:550}); ligneTA(c,T,205,215,[['300',x300],['×',xf,J],['3',x3],['=',t900-.05],['900',t900]],104,{maxW:550});
      ligneTA(c,T,205,345,[['894',t894,OK],['≈',xPr-.15,J],['900',xPr]],108,{maxW:550});
      piegeTA(c,T,'B',-54,470,['retenues oubliées'],R2('B'),yOu,yRe+.3,{taille:54}); piegeTA(c,T,'C',-54,610,['retenues ajoutées','avant de multiplier'],R2('C'),yAj,yAv+.3,{taille:50}); }
    else if(T>=q2){ /* 3 cartons de 298 gommes */
      ligneTA(c,T,205,70,[['298',t298],['×',t298+1.2,J],['3',t298+1.3],['=',tQuel],['?',tQuel+.1,J]],104,{maxW:540});
      for(let i=0;i<3;i++){ const t=t3C+i*.14; if(T>=t) cartonMu40P(c,18+i*186,300,168,T>=t298?'298':'',zoom(T,t,.25)); }
      et(c,T,t298+.9,'298 gommes par carton',205,385,42,BLEU); remiMu40P(c,28,1016,1); et(c,T,tSa,`sans poser${NBSP}!`,345,580,56,ROSE); }
    else if(T>=rep1){ /* 407 × 6 = 2 442 */
      poseeCA(c,T,330,112,['407','6'],{taille:96,signe:'×',retenues:[{r:'d',t:rR4,v:4}],res:'2442',tRes:{u:r2u,d:s44,c:u24,m:u24+.15},lueurs:{u:T<s0-.1?1:0,d:T>=s0-.1&&T<u4-.1?1:0,c:T>=u4-.1&&T<t2442?1:0}});
      if(T<s0-.1) ligneTA(c,T,205,500,[['7',r7],['×',r7f,J],['6',r76],['=',r42-.05],['42',r42,CRAIE.ret]],100,{maxW:540});
      else if(T<u4-.1){ ligneTA(c,T,205,490,[['0',s0],['×',s0f,J],['6',s6],['=',s00-.05],['0',s00]],96,{maxW:540}); ligneTA(c,T,205,610,[['0',sp-.2],['+',sp,J],['4',s4,CRAIE.ret],['=',s44-.05],['4',s44,OK]],96,{maxW:540}); }
      else if(T<R1('A')-.12){ ligneTA(c,T,205,500,[['4',u4],['×',u4f,J],['6',u6],['=',u24-.05],['24',u24,OK]],100,{maxW:540}); et(c,T,t2442,`2${NBSP}442 crayons`,205,635,58,VERT); }
      else { piegeTA(c,T,'A',-54,470,['retenue oubliée','sur le zéro'],R1('A'),tOu,tReO+.4,{taille:50}); piegeTA(c,T,'B',-54,602,['zéro oublié'],R1('B'),tOu2,tOu2+.8,{taille:50}); if(T>=v400) ligneTA(c,T,-6,680,[['400',v400],['×',v400+.6,J],['6',v400+.9],['=',v2400-.05],[`2${NBSP}400`,v2400]],56,{maxW:500,align:'left'}); } }
    else if(T>=q1){ /* 407 élèves, 6 crayons chacun */
      if(T>=t407) poseeCA(c,T,350,66,['407','6'],{taille:104,signe:'×',tNb:[t407,t6Q]});
      for(let i=0;i<6;i++){ const t=t6Q+.15+i*.07; if(T>=t) crayonMu40P(c,30+i*70,478,104,CRA[i],zoom(T,t,.25)); }
      remiMu40P(c,14,996,.9); et(c,T,t407+.7,'407 élèves',354,560,50,BLEU); et(c,T,t6Q+.5,'6 crayons chacun',320,662,40,ORANGE); if(T>=tComb) ecrire(c,'?',268,312,104,J); }
    else if(T>=l3){ /* 306 ≈ 300 : est-ce possible ? */ if(T<d306-.1){ ligneTA(c,T,520,250,[['306',l3-1],['×',l3-1,J],['5',l3-1],['=',l3-1],[`1${NBSP}530`,l3-1]],130); et(c,T,m3('possible')-.3,`est-ce possible${NBSP}?`,520,450,72,ORANGE,1); }
      ligneTA(c,T,520,90,[['306',d306],['≈',dPr,J],['300',d300]],124); ligneTA(c,T,520,235,[['300',e300],['×',ef,J],['5',e5],['=',t1500-.05],[`1${NBSP}500`,t1500]],116);
      if(T>=t1500){ const X=v=>520+(v-1500)*.9, y=475; c.strokeStyle=B; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-40,y); c.lineTo(1080,y); for(let v=1000;v<=2000;v+=100){ const h=v%500?14:26; c.moveTo(X(v),y-h); c.lineTo(X(v),y+h); } c.stroke(); ecrire(c,`1${NBSP}000`,X(1000),y+68,50,'#adb5bd'); ecrire(c,`2${NBSP}000`,X(2000)-14,y+68,50,'#adb5bd'); ecrire(c,`1${NBSP}500`,X(1500),y+70,62,B);
        if(T>=f1530){ c.fillStyle=OK; c.beginPath(); c.arc(X(1530),y,17*Math.min(1.1,zoom(T,f1530,.4)),0,7); c.fill(); ecrire(c,`1${NBSP}530`,X(1530)+72,y-68,78,OK); } }
      et(c,T,fPr,`tout près${NBSP}: c'est possible${NBSP}!`,520,660,58,VERT,T>=fPo?1:0); }
    else if(T>=l1){ /* 306 × 5, posée */
      const o=T>=tPo?poseeCA(c,T,420,190,['306','5'],{taille:134,signe:'×',tNb:[tPo+.3,tPx],retenues:[{r:'d',t:tR3,v:3}],res:'1530',tRes:{u:tE0,d:b33,c:t15,m:t15+.15},lueurs:{u:T>=a6-.1&&T<l2?1:0,d:T>=b0-.1&&T<c3-.1?1:0,c:T>=c3-.1&&T<t1530?1:0}}):null;
      if(o&&T>=tZ&&T<t1530) rondMu40P(c,o.X.d,190,62,(T-tZ)/.5);
      if(T<l2){ et(c,T,t306,'306 élèves',820,70,58,BLEU); et(c,T,t5c,'5 cahiers chacun',820,172,54,ORANGE); for(let i=0;i<5;i++){ const t=t5c+.2+i*.1; if(T>=t) cahierMu40P(c,620+i*100,310,80,CAH[i],zoom(T,t,.25)); }
        ligneTA(c,T,820,470,[['6',a6],['×',af,J],['5',a5],['=',t30-.05],['30',t30]],112,{maxW:600}); if(T>=tR3) et(c,T,tR3,'je retiens 3',820,610,54,ORANGE); }
      else { if(T<b0) et(c,T,tZ,`le zéro du milieu${NBSP}!`,825,90,52,ORANGE,1); ligneTA(c,T,825,90,[['0',b0],['×',bf,J],['5',b5],['=',b00-.05],['0',b00]],108,{maxW:590});
        if(T>=tAj&&T<b0b) et(c,T,tAj,'+ la retenue',825,235,54,ORANGE); ligneTA(c,T,825,235,[['0',b0b],['+',bp,J],['3',b3,CRAIE.ret],['=',b33-.05],['3',b33,OK]],108,{maxW:590});
        ligneTA(c,T,825,385,[['3',c3],['×',cf,J],['5',c5],['=',t15-.05],['15',t15,OK]],108,{maxW:590}); et(c,T,t1530,`1${NBSP}530 cahiers`,825,560,66,VERT); } }
    else { /* l'accroche : la cour de l'école */
      courMu40P(c); persoMu40P(c,30,650,.56,{haut:'#f06595',bas:'#5f3dc4',coupe:'long',brasG:[[-90,-420],[-104,-500]],brasD:[[92,-300],[120,-250]]}); persoMu40P(c,330,640,.54,{haut:'#69db7c',peau:'#8d5524',cheveux:'#1a1008',brasD:[[92,-420],[108,-500]]}); persoMu40P(c,180,600,.48,{haut:'#ffa94d',peau:'#5c3a1e',cheveux:'#1a1008',brasG:[[-92,-400],[-130,-440]],brasD:[[92,-400],[130,-440]]});
      const bx=180+Math.sin(T*1.5)*70, by=664-Math.abs(Math.sin(T*3))*46; c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.arc(bx,by,25,0,7); c.fill(); c.stroke();
      cartonMu40P(c,1000,640,190); cartonMu40P(c,1000,498,160); cartonMu40P(c,1020,770,230); remiMu40P(c,650,775,1.18,{caisse:false,brasG:[[-104,-320],[-150,-390]],brasD:[[96,-300],[70,-240]]});
      et(c,T,finTitre+.08,'Rémi',20,62,58,BLEU); et(c,T,tDi,"directeur d'école",134,160,48,VERT); if(T<tCo) et(c,T,tEl,'il accueille les élèves',140,254,38,ORANGE); else et(c,T,tCo,'il commande le matériel',154,254,38,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`de crayons${NBSP}?`,mq1('de'),mq1('crayons',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`2${NBSP}402`,'deux'],['282','deux',3],[`2${NBSP}442`,'deux',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`2${NBSP}442${NBSP}crayons`,t2442)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Quel résultat',tQuel,mq2('résultat')),ph(`est possible${NBSP}?`,mq2('est'),mq2('possible'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['894','huit'],['674','six'],[`1${NBSP}534`,'mille']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`894${NBSP}gommes`,t894)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t1530+1,'Le zéro<br>du milieu');
  return { clips,FIN,titre:"Les cahiers du directeur d'école",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
