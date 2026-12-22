/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 57 : « Les recettes du parfumeur » (micro algebre_programme_calcul), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-programme-calcul-paysage.json.
   Amir, parfumeur. Programme × 3 puis + 5 : 6 → 18 → 23 ; ordre changé : 6 + 5 = 11, 11 × 3 = 33 ; 10 → 30 → 35.
   Q1 : × 4 puis − 7, départ 9 → 36 → 29 ; A 29, B 8, C 36 → A. Q2 : 7 × 2 = 14, tache, 20 → + 6 ; A + 13, B + 6, C × 6 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al57P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl57P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAl57P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Amir, le parfumeur : blouse blanche */
function amirAl57P(c,x,yBas,s,o={}){ persoAl57P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#495057',peau:'#c68642',cheveux:'#212529',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-398); c.lineTo(0,-200); c.stroke(); c.fillStyle='#ced4da'; for(const y of [-360,-300,-240]){ c.beginPath(); c.arc(8,y,5,0,7); c.fill(); } c.restore(); }
/* Un FLACON : (x, yBas), h ; coul = le parfum */
function flaconAl57P(c,x,yBas,h,coul){ c.save(); c.translate(x,yBas); c.lineJoin='round'; c.fillStyle='rgba(255,255,255,.55)'; c.strokeStyle='#495057'; c.lineWidth=Math.max(2,h*.04);
  c.beginPath(); c.roundRect(-h*.3,-h*.72,h*.6,h*.72,h*.12); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.roundRect(-h*.26,-h*.44,h*.52,h*.4,h*.08); c.fill();
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.rect(-h*.09,-h*.92,h*.18,h*.2); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-h*.12,-h*1.04,h*.24,h*.14,h*.04); c.fill(); c.restore(); }
/* Une GOUTTE : (x, y) le centre, r */
function goutteAl57P(c,x,y,r,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2.5;
  c.beginPath(); c.moveTo(0,-r*1.6); c.quadraticCurveTo(r*1.05,-r*.2,r,r*.2); c.arc(0,r*.2,r,0,Math.PI); c.quadraticCurveTo(-r*1.05,-r*.2,0,-r*1.6); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(-r*.35,-r*.05,r*.22,0,7); c.fill(); c.restore(); }
/* Le CHAT gris qui dort, roulé en boule : (x, yBas), s */
function chatAl57P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.lineCap='round';
  c.strokeStyle='#868e96'; c.lineWidth=16; c.beginPath(); c.moveTo(60,-12); c.quadraticCurveTo(84,-6,62,10); c.quadraticCurveTo(10,18,-40,6); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=3;
  c.beginPath(); c.ellipse(10,-30,70,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-56,-30,28,0,7); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(-56+sg*8,-54); c.lineTo(-56+sg*24,-70); c.lineTo(-56+sg*24,-44); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(-56+sg*11,-30,7,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.arc(-56,-20,3.5,0,7); c.fill(); c.restore(); }
/* Un BOUQUET de lavande dans un vase : (x, yBas) */
function lavandeAl57P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.fillStyle='#9775fa';
  for(const a of [-.35,-.18,0,.18,.35]){ c.beginPath(); c.moveTo(0,-60); c.lineTo(Math.sin(a)*120,-60-Math.cos(a)*120); c.stroke(); for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(Math.sin(a)*(130-k*11),-60-Math.cos(a)*(130-k*11),6,9,a,0,7); c.fill(); } }
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(-26,-64,52,64,10); c.fill(); c.stroke(); c.restore(); }
/* L'ATELIER : étagères de flacons, la table à yT */
function atelierAl57P(c,yT){ c.fillStyle='#fff3bf'; c.fillRect(-140,-60,1340,860); const C=['#f783ac','#ffd43b','#74c0fc','#b197fc','#69db7c','#ffa94d'];
  for(const y of [170,320]){ c.fillStyle='#8a5a2b'; c.fillRect(690,y,450,16); for(let i=0;i<7;i++) flaconAl57P(c,725+i*62,y,70+(i%3)*14,C[(i+y/10)%6]); }
  c.fillStyle='#a9773f'; c.fillRect(-140,yT,1340,18); c.fillStyle='#8a5a2b'; c.fillRect(-140,yT+18,1340,400); }
/* Une TACHE d'encre : (x, y), r */
function tacheAl57P(c,x,y,r,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#1b2a6b'; c.beginPath(); for(let i=0;i<=16;i++){ const a=i/16*2*Math.PI, q=r*(1+.22*Math.sin(i*2.7)); c.lineTo(Math.cos(a)*q,Math.sin(a)*q*.8); } c.fill();
  for(const [a,b,e] of [[r*1.2,-r*.4,r*.16],[-r*1.15,r*.5,r*.12],[r*.4,r*.95,r*.1]]){ c.beginPath(); c.arc(a,b,e,0,7); c.fill(); } c.restore(); }

FILMS['programme-calcul']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.75, '01-programme':16.365, '02-ordre':11.62, '03-autre':11.06, '04-question':19.075, '04b-reponse':14.485, '05-question':22.645, '05b-reponse':15.055, '06-appris':11.45, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['programme-calcul'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Amir')-.08, tPa=m0('parfumeur'), tGo=m0('goutte'), tPr=m0('programme');
  const tRose=m1('rose'), tMu=m1('multiplie'), t3=m1('trois'), tAj=m1("j'ajoute"), t5=m1('cinq'), tCit=m1('citron'), t6=m1('six'), t6b=m1('six',2), tF=m1('fois'), t3b=m1('trois',2), t18=m1('dix-huit'), tPl=m1('Plus'), t5b=m1('cinq',2), t23=m1('vingt-trois');
  const tOr=m2("l'ordre"), t6o=m2('Six'), tPo=m2('plus'), t5o=m2('cinq'), t11=m2('onze'), t11b=m2('Onze',2), tFo=m2('fois'), t3o=m2('trois'), t33=m2('trente-trois'), tTrop=m2('trop'), tOr2=m2("L'ordre",2);
  const tDep=m3('départ'), t10=m3('dix'), t10b=m3('Dix',2), tFa=m3('fois'), t3a=m3('trois'), t30=m3('trente'), tPla=m3('Plus'), t5a=m3('cinq'), t35=m3('trente-cinq');
  const tNouv=mq1('Nouveau'), tM4=mq1('multiplie'), t4Q=mq1('quatre'), tEn=mq1("j'enlève"), t7Q=mq1('sept'), t9Q=mq1('neuf'), tQuel=mq1('Quel');
  const R1=w=>lettreT('04b-reponse',w), tN9=mr1('Neuf'), tNf=mr1('fois'), tN4=mr1('quatre'), t36=mr1('trente-six'), tMo=mr1('Moins'), t7r=mr1('sept'), t29=mr1('vingt-neuf'), tCh=mr1('change'), tQ4=mr1('quatre',2), tOub=mr1('oublie'), tEt=mr1('étape');
  const tTa=mq2('tache'), t7q=mq2('sept'), tM2=mq2('multiplie'), t2q=mq2('deux'), tMy=mq2('mystère'), t20q=mq2('vingt'), tQue=mq2('Quelle');
  const R2=w=>lettreT('05b-reponse',w), tS7=mr2('Sept'), tSf=mr2('fois'), tS2=mr2('deux'), t14=mr2('quatorze'), t14b=mr2('quatorze',2), t20=mr2('vingt'), tAj6=mr2("j'ajoute"), t6r=mr2('six'), tOu2=mr2('oublie'), tD2=mr2('deux',2), tObt=mr2('obtient'), t84=mr2('quatre-vingt-quatre'), tTr2=mr2('trop');
  const tA1=mA('suis'), tA2=mA("J'écris"), tA3=mA('attention'), rep1=tN9-.12, rep2=tS7-.12;
  const croixAl57P=(c,T,t,x,y)=>{ if(T<t) return; const u=Math.min(1,(T-t)/.4); barreTA(c,x-30,y-30,x+30,y+30,u,12); barreTA(c,x+30,y-30,x-30,y+30,u,12); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'dans l\'ordre !',520,66,62,ORANGE); apprisAl57P(c,T,1,-30,200,['je suis les étapes',"dans l'ordre, une par une"],tA1,{taille:72,coul:'#74c0fc'});
      apprisAl57P(c,T,2,-30,420,["j'écris chaque résultat"],tA2,{taille:72});
      apprisAl57P(c,T,3,-30,580,["l'ordre change tout !"],tA3,{taille:72,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 7 × 2 = 14 ; 14 + 6 = 20 */
      ligneTA(c,T,205,90,[['7',tS7],['×',tSf,J],['2',tS2],['=',t14-.05],['14',t14]],100,{maxW:520});
      ligneTA(c,T,205,215,[['14',t14b],['+',tAj6,OK],['6',t6r,OK],['=',t20-.05],['20',t20]],100,{maxW:520});
      piegeTA(c,T,'A',-54,410,['7 + 13 = 20 :','× 2 oublié'],R2('A'),tOu2,tD2+.5,{taille:54}); piegeTA(c,T,'C',-54,600,['14 × 6 = 84'],R2('C'),tObt,tTr2+.4,{taille:58}); }
    else if(T>=q2){ /* la fiche tachée */
      machineCA(c,T,205,200,560,[['7',t7q],['',0],['20',t20q]],[['× 2',t2q],['?',tMy]],{taille:80}); tacheAl57P(c,318,106,58,zoom(T,tTa,.3));
      ligneTA(c,T,205,400,[['Quelle',tQue],['étape',tQue+.2],['?',tQue+.4,J]],76,{maxW:500});
      amirAl57P(c,40,1010,.8); }
    else if(T>=rep1){ /* 9 × 4 = 36 ; 36 − 7 = 29 */
      ligneTA(c,T,205,90,[['9',tN9],['×',tNf,J],['4',tN4],['=',t36-.05],['36',t36]],100,{maxW:520});
      ligneTA(c,T,205,215,[['36',tMo-.2],['−',tMo,J],['7',t7r],['=',t29-.05],['29',t29,OK]],100,{maxW:520});
      piegeTA(c,T,'B',-54,410,['9 − 7, puis × 4 :','ordre changé'],R1('B'),tCh,tQ4+.5,{taille:54}); piegeTA(c,T,'C',-54,600,['dernière étape','oubliée'],R1('C'),tOub,tEt+.4,{taille:54}); }
    else if(T>=q1){ /* nouveau programme : × 4, − 7 ; départ 9 */
      et(c,T,tNouv,'nouveau programme',205,62,52,VERT);
      machineCA(c,T,205,235,560,[['9',t9Q],['',0],['?',tQuel]],[['× 4',t4Q],['− 7',t7Q]],{taille:80});
      for(let i=0;i<9;i++) goutteAl57P(c,205+(i-4)*54,390,18,'#f783ac',zoom(T,t9Q+i*.05,.25)); if(T>=t9Q+.4) ecrire(c,'9 gouttes',205,470,50,'#f783ac');
      amirAl57P(c,40,1010,.8); }
    else if(T>=l3){ /* 10 → 30 → 35 */
      machineCA(c,T,520,190,1000,[['',0],['',0],['',0]],[['× 3',l3],['+ 5',l3]],{taille:84,trouves:[['10',t10],['30',t30],['35',t35]]});
      ligneTA(c,T,520,410,[['10',t10b],['×',tFa,J],['3',t3a],['=',t30-.05],['30',t30]],104); ligneTA(c,T,520,540,[['30',tPla-.2],['+',tPla,J],['5',t5a],['=',t35-.05],['35',t35,OK]],104);
      et(c,T,t35+.6,'35 gouttes de citron',520,660,56,VERT); }
    else if(T>=l2){ /* l'ordre changé : + 5 puis × 3 */
      machineCA(c,T,520,190,1000,[['',0],['',0],['',0]],[['+ 5',l2+.3],['× 3',l2+.3]],{taille:84,trouves:[['6',t6o],['11',t11],['33',t33]]}); croixAl57P(c,T,tTrop,1060,190);
      ligneTA(c,T,520,410,[['6',t6o],['+',tPo,J],['5',t5o],['=',t11-.05],['11',t11]],104); ligneTA(c,T,520,540,[['11',t11b],['×',tFo,J],['3',t3o],['=',t33-.05],['33',t33,RG]],104);
      if(T<tOr2) et(c,T,tTrop,'trop de citron !',520,655,56,ROSE); else et(c,T,tOr2,"l'ordre des étapes compte !",520,655,54,ORANGE,1); }
    else if(T>=l1){ /* le programme : × 3 puis + 5 ; 6 → 18 → 23 */
      machineCA(c,T,520,190,1000,[['',l1],['',0],['',0]],[['× 3',t3],['+ 5',t5]],{taille:84,trouves:[['6',t6],['18',t18],['23',t23]]});
      if(T>=tRose){ flaconAl57P(c,40,360,70,'#f783ac'); et(c,T,tRose,'rose',150,326,50,ROSE); } if(T>=tCit){ flaconAl57P(c,800,360,70,'#ffd43b'); et(c,T,tCit,'citron',920,326,50,ORANGE); }
      ligneTA(c,T,520,470,[['6',t6b],['×',tF,J],['3',t3b],['=',t18-.05],['18',t18]],104); ligneTA(c,T,520,600,[['18',tPl-.2],['+',tPl,J],['5',t5b],['=',t23-.05],['23',t23,OK]],104); }
    else { /* l'accroche : l'atelier du parfumeur */
      atelierAl57P(c,560); amirAl57P(c,520,820,1.2,{brasD:[[118,-330],[84,-420]]});
      c.save(); c.translate(520+84*1.2,820-420*1.2); c.rotate(.35); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.fillRect(-6,-90,14,92); c.strokeRect(-6,-90,14,92); c.restore();
      c.fillStyle='#a9773f'; c.fillRect(-140,560,1340,18); c.fillStyle='#8a5a2b'; c.fillRect(-140,578,1340,300);
      flaconAl57P(c,300,562,90,'#f783ac'); flaconAl57P(c,380,562,70,'#ffd43b'); flaconAl57P(c,690,562,80,'#b197fc'); lavandeAl57P(c,800,562,.9); chatAl57P(c,920,560,1); lavandeAl57P(c,1060,562,.9);
      et(c,T,finTitre+.08,'Amir',20,62,58,BLEU); et(c,T,tPa,'parfumeur',90,160,52,VERT); if(T<tPr) et(c,T,tGo,'goutte après goutte',200,262,46,ROSE); else et(c,T,tPr,'il suit un programme',200,262,46,ORANGE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Quel nombre',tQuel,mq1('nombre')),ph(`j'obtiens${NBSP}?`,mq1("j'obtiens"))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['29','vingt-neuf'],['8','huit'],['36','trente-six']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`29`,t29)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Quelle étape',tQue,mq2('étape')),ph(`sous la tache${NBSP}?`,mq2('sous'),mq2('la'),mq2('tache',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['+ 13',"j'ajoute"],['+ 6',"j'ajoute",2],['× 6','multiplie',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`+ 6`,t6r)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t23+.5,'Un programme<br>de calcul');
  return { clips,FIN,titre:"Les recettes du parfumeur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
