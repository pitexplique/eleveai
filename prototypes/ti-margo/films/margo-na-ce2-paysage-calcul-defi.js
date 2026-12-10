/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 13 : « La vanille de la planteuse » (micro ce2_add_sous_defi), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-calcul-defi-paysage.json.
   Lucie, planteuse de vanille : lundi 1 250 gousses, mardi 875 ; d'abord j'additionne : 2 125. Elle en vend 1 600 ; ensuite je soustrais : 525.
   Je vérifie par une estimation : environ 2 100 − 1 600, environ 500 ; 525 est tout près.
   Q1 : 940 gousses, + 360 cueillies, − 500 vendues ? A 1 300, B 800, C 1 800 → B (940 + 360 = 1 300, puis 1 300 − 500 = 800).
   Q2 : une tache cache un chiffre : 3?4 + 128 = 482 ? A 5, B 6, C 3 → A (chemin inverse : 482 − 128 = 354).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na13P).
   ============================================================ */

/* Une gousse de vanille verte (ou brune) : (x, y) le haut, longueur L, angle a */
function gousseNa13PE(c,x,y,L,a=0,coul='#5c940d'){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle=coul; c.lineCap='round'; c.lineWidth=L*.11;
  c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(L*.12,L*.5,0,L); c.stroke(); c.restore(); }
/* Une liane de vanille enroulée sur un tuteur : (x, yBas), h ; des feuilles et des grappes de gousses */
function lianeNa13PE(c,x,yBas,h,T=0){ c.fillStyle='#8a5a2b'; c.fillRect(x-14,yBas-h,28,h);
  c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); for(let k=0;k<=40;k++){ const y=yBas-k/40*h, xx=x+Math.sin(k*.7)*26; k?c.lineTo(xx,y):c.moveTo(xx,y); } c.stroke();
  for(let k=1;k<8;k++){ const y=yBas-k/8*h, s=k%2?1:-1; c.fillStyle=k%3?'#40c057':'#2f9e44'; c.beginPath(); c.ellipse(x+s*44,y,34,16,s*.5,0,7); c.fill(); }
  for(const [k,s] of [[2,1],[4,-1],[6,1]]){ const y=yBas-k/8*h; for(let i=0;i<4;i++) gousseNa13PE(c,x+s*(20+i*9),y+6,70,s*(.05+i*.08)+Math.sin(T*1.3+i)*.03); } }
/* LUCIE, la planteuse : chapeau de paille, chemise, tablier ; cueille (−1 → 1) lève le bras droit vers la liane */
function lucieNa13PE(c,x,yBas,s=1,{cueille=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5a3b';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-190,34,190,8); c.roundRect(6,-190,34,190,8); c.fill();
  c.fillStyle='#f08c00'; c.beginPath(); c.roundRect(-58,-410,116,230,28); c.fill(); c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(-46,-300,92,130,14); c.fill();
  const dy=-cueille*60; c.strokeStyle='#f08c00'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(44,-385); c.lineTo(120,-420+dy); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(132,-428+dy,16,0,7); c.fill(); gousseNa13PE(c,138,-426+dy,60,.25);
  c.strokeStyle='#f08c00'; c.beginPath(); c.moveTo(-44,-385); c.lineTo(-80,-290); c.stroke(); c.fillStyle=PEAU; c.beginPath(); c.arc(-82,-284,15,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-13,-442,26,36); c.beginPath(); c.arc(0,-478,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-480,6,0,7); c.arc(16,-480,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-464,12,.15*Math.PI,.85*Math.PI); c.stroke();
  /* le chapeau de paille */
  c.fillStyle='#f2d27a'; c.beginPath(); c.ellipse(0,-508,92,20,0,0,7); c.fill(); c.beginPath(); c.roundRect(-44,-556,88,50,16); c.fill();
  c.fillStyle='#c92a2a'; c.fillRect(-44,-522,88,10); c.strokeStyle='#c9a227'; c.lineWidth=2; for(let k=-3;k<=3;k++){ c.beginPath(); c.moveTo(k*12,-554); c.lineTo(k*12,-512); c.stroke(); }
  c.restore(); }
/* Un panier de gousses : (x, yBas), w ; z */
function panierNa13PE(c,x,yBas,w,{z=1,n=7}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*.55;
  for(let i=0;i<n;i++) gousseNa13PE(c,-w*.38+i*w*.76/(n-1),-h-w*.18+(i%2)*10,w*.42,(i-n/2)*.06);
  c.fillStyle='#c68642'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.4,0); c.lineTo(-w*.4,0); c.closePath(); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=4; for(let r=1;r<4;r++){ const y=-h+r*h/4; c.beginPath(); c.moveTo(-w/2+r*w*.025,y); c.lineTo(w/2-r*w*.025,y); c.stroke(); }
  c.lineWidth=8; c.beginPath(); c.arc(0,-h,w*.42,Math.PI,2*Math.PI); c.stroke(); c.restore(); }
/* La plantation : ombre des arbres, sol */
function plantationNa13PE(c){ c.fillStyle='#d3f9d8'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#8ce99a'; for(const [x,y,r] of [[-40,40,170],[260,0,190],[620,20,180],[980,30,200]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#a9785a'; c.fillRect(-120,610,1300,150); }
/* Le carnet de Lucie : (x, y) coin haut gauche, w, h */
function carnetNa13PE(c,x,y,w,h){ c.fillStyle='#fffdf3'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let yy=y+60;yy<y+h-10;yy+=50){ c.beginPath(); c.moveTo(x+16,yy); c.lineTo(x+w-16,yy); c.stroke(); }
  c.fillStyle='#868e96'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(x+26+k*(w-52)/5,y,8,0,7); c.fill(); } }
/* Une tache d'encre bleu-gris (opaque) : (x, y), r ; a = opacité */
function tacheNa13PE(c,x,y,r,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle='#4c6ef5';
  c.beginPath(); for(let k=0;k<=24;k++){ const an=k/24*Math.PI*2, rr=r*(1+.13*Math.sin(an*3+.6)+.08*Math.sin(an*5)); const px=x+Math.cos(an)*rr*.82, py=y+Math.sin(an)*rr; k?c.lineTo(px,py):c.moveTo(px,py); } c.closePath(); c.fill();
  c.beginPath(); c.arc(x+r*.9,y-r*.7,r*.14,0,7); c.arc(x-r*.95,y+r*.55,r*.11,0,7); c.fill(); c.restore(); }
/* Une rangée « morceaux » centrée en (xc, y) ; '#' = le nombre taché {ch, vu, iCache, revele} ; ts = instants ; cols = couleurs */
function rangeeNa13PE(c,T,xc,y,taille,morceaux,ts,{tache=null,cols=null,zoomFin=true}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  const pas=taille*.78, w=morceaux.map(s=>s==='#'?pas*3:c.measureText(s).width), gap=taille*.3, L=w.reduce((a,b)=>a+b,0)+gap*(w.length-1); c.restore();
  let x=xc-L/2; morceaux.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]+gap; if(T<ts[k]) return; const col=cols?cols[k]:(s==='+'||s==='−'||s==='='||s==='≈'?'#e67700':'#212529');
    if(s==='#'){ tache.ch.forEach((d,i)=>{ if(T<tache.vu[i]) return; const px=cx+(i-1)*pas;
        if(i===tache.iCache){ const rv=tache.revele||0; if(rv>0){ c.fillStyle=`rgba(255,212,59,${.5*rv})`; c.beginPath(); c.arc(px,y,taille*.55,0,7); c.fill(); ecrire(c,d,px,y,taille,'#2b8a3e'); }
          tacheNa13PE(c,px,y,taille*.4,(1-rv)*zoom(T,tache.vu[i],.35)); }
        else ecrire(c,d,px,y,taille,col); }); }
    else ecrire(c,s,cx,y,taille*(zoomFin&&k===morceaux.length-1?zoom(T,ts[k],.4):1),col); }); }

FILMS['calcul-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.68,'01-etape1':10.605,'02-etape2':9.705,'03-verifier':10.98,'04-question':20.565,'04b-reponse':14.23,
    '05-question':20.88,'05b-reponse':10.945,'06-appris':10.285,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1.2,'02-etape2':1.2,'03-verifier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,e1,e2,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;min-height:84px;line-height:1.05;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const N=s=>s.replace(' ',NBSP);
  const CR={b:'#f8f9fa',j:'#ffd43b',v:'#8ce99a',o:'#ffa94d'};

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLucie0=m0('Lucie'), tPlanteuse0=m0('planteuse'), tCueille0=m0('cueille'), tDefis0=m0('défis');
  const m1=(w,k=1)=>mot('01-etape1',w,k), tLundi1=m1('Lundi'), t1250=m1('mille'), tMardi1=m1('mardi'), t875=m1('huit'), tAbord1=m1("D'abord"), tAdd1=m1("j'additionne"), t2125=m1('deux',2), tGousses1=m1('gousses',2);
  const m2=(w,k=1)=>mot('02-etape2',w,k), tVend2=m2('vend'), t1600=m2('mille'), tEnsuite2=m2('Ensuite'), tSous2=m2('soustrais'), t2125b=m2('deux'), tMoins2=m2('moins'), t1600b=m2('mille',3), tReste2=m2('reste'), t525=m2('cinq');
  const m3=(w,k=1)=>mot('03-verifier',w,k), tVerif3=m3('vérifie'), tEstim3=m3('estimation'), tEnv3=m3('environ'), t2100=m3('deux'), tMoins3=m3('moins'), t1600c=m3('mille',2), tEnv3b=m3('environ',2), t500=m3('cinq'), t525c=m3('cinq',2), tPres3=m3('près'), tBon3=m3('bon');
  const mq1=(w,k=1)=>mot('04-question',w,k), tMerQ=mq1('Mercredi'), t940Q=mq1('neuf'), tCueQ=mq1('cueille'), t360Q=mq1('trois'), tVendQ=mq1('vend'), t500Q=mq1('cinq'), tResteQ=mq1('reste-t-il');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), t940R=mr1('neuf'), tPlusR=mr1('plus'), t360R=mr1('trois'), t1300R=mr1('mille'), t1300S=mr1('mille',2), tMoinsR=mr1('moins'), t500R=mr1('cinq'), t800R=mr1('huit'), tMiChemin=mr1('mille',3);
  const mq2=(w,k=1)=>mot('05-question',w,k), tCarnetQ=mq2('carnet'), tTacheQ=mq2('tache'), t3Q=mq2('trois'), tQuelqueQ=mq2('quelque'), t4Q=mq2('quatre'), tPlusQ=mq2('plus'), t128Q=mq2('cent',2), tEgaleQ=mq2('égale'), t482Q=mq2('quatre',2), tCacheQ=mq2('caché');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tChemin2=mr2('Chemin'), t482R=mr2('quatre'), tMoinsR2=mr2('moins'), t128R=mr2('cent',2), t354R=mr2('trois'), tCacheR2=mr2('caché'), t5R=mr2('cinq');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCalcA=mA('calcul'), tVerifA=mA('vérifie'), tCacheA=mA('caché'), tCheminA=mA('chemin');
  const finTitre=tLucie0-.08;

  function lecon(c,T){
    if(T<e2){ /* étape 1 : d'abord j'additionne */
      if(T>=tLundi1) etiquetteME(c,T>=t1250?N('lundi : ')+N('1 250'):'lundi',250,110,62,{z:zoom(T,tLundi1,.45),coul:'#c92a2a'});
      if(T>=tMardi1) etiquetteME(c,T>=t875?N('mardi : ')+'875':'mardi',790,110,62,{z:zoom(T,tMardi1,.45),coul:'#c92a2a'});
      if(T>=tAbord1) etiquetteME(c,`1. d${'’'}abord, j${'’'}additionne`,528,270,58,{z:zoom(T,tAbord1,.45),coul:'#1c7ed6',lueur:T>=tAdd1?1:0});
      if(T>=tAdd1) rangeeNa13PE(c,T,528,440,100,[N('1 250'),'+','875','=',N('2 125')],[tAdd1,tAdd1,tAdd1,t2125,t2125],{cols:[CR.b,CR.j,CR.b,CR.j,CR.v]});
      if(T>=tGousses1) etiquetteME(c,N('2 125')+' gousses',528,600,56,{z:zoom(T,tGousses1,.45),coul:'#2b8a3e'});
      return; }
    if(T<ve){ /* étape 2 : ensuite je soustrais */
      etiquetteME(c,N('2 125')+' gousses',250,110,58,{coul:'#2b8a3e'});
      if(T>=tVend2) etiquetteME(c,T>=t1600?N('vendues : ')+N('1 600'):'vendues',790,110,58,{z:zoom(T,tVend2,.45),coul:'#c92a2a'});
      if(T>=tEnsuite2) etiquetteME(c,'2. ensuite, je soustrais',528,270,58,{z:zoom(T,tEnsuite2,.45),coul:'#1c7ed6',lueur:T>=tSous2?1:0});
      if(T>=t2125b) rangeeNa13PE(c,T,528,440,100,[N('2 125'),'−',N('1 600'),'=','525'],[t2125b,tMoins2,t1600b,t525,t525],{cols:[CR.b,CR.j,CR.b,CR.j,CR.v]});
      if(T>=tReste2) etiquetteME(c,T>=t525?'il en reste 525':'il en reste',528,600,56,{z:zoom(T,tReste2,.45),coul:'#2b8a3e',lueur:T>=t525?1:0});
      return; }
    /* je vérifie avec une estimation */
    if(T>=tEstim3) etiquetteME(c,'je vérifie : une estimation'.replace(' :',NBSP+':'),528,100,56,{z:zoom(T,tEstim3,.45),coul:'#e67700'});
    if(T>=tEnv3) ecrire(c,'environ',528,230,56*zoom(T,tEnv3,.4),CR.o);
    if(T>=t2100) rangeeNa13PE(c,T,528,340,96,[N('2 100'),'−',N('1 600'),'≈','500'],[t2100,tMoins3,t1600c,tEnv3b,t500],{cols:[CR.b,CR.j,CR.b,CR.j,CR.v]});
    if(T>=t525c){ ecrire(c,'525',400,530,110*zoom(T,t525c,.4),CR.v); }
    if(T>=tPres3) etiquetteME(c,'tout près',700,530,56,{z:zoom(T,tPres3,.45),coul:'#1c7ed6'});
    if(T>=tBon3) coche(c,520,600,.8);
  }

  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      if(T>=tMerQ) panierNa13PE(c,60,690,210,{z:zoom(T,tMerQ,.4)});
      if(T>=t940Q) etiquetteME(c,N('940 gousses'),280,120,58,{z:zoom(T,t940Q,.45),coul:'#212529'});
      if(T>=t360Q) etiquetteME(c,N('+ 360 cueillies'),280,270,54,{z:zoom(T,t360Q,.45),coul:'#2b8a3e'});
      if(T>=t500Q) etiquetteME(c,N('− 500 vendues'),280,420,54,{z:zoom(T,t500Q,.45),coul:'#c92a2a'});
      if(T>=tResteQ) ecrire(c,'?',330,580,130*(.92+.08*Math.sin(T*4))*zoom(T,tResteQ,.5),CRAIE.jaune);
      return; }
    /* d'abord + ; puis − */
    rangeeNa13PE(c,T,215,110,84,['940','+','360'],[t940R,tPlusR,t360R],{cols:[CR.b,CR.j,CR.b],zoomFin:false});
    if(T>=t1300R) rangeeNa13PE(c,T,215,215,84,['=',N('1 300')],[t1300R,t1300R],{cols:[CR.j,CR.o],zoomFin:false});
    rangeeNa13PE(c,T,215,370,84,[N('1 300'),'−','500'],[t1300S,tMoinsR,t500R],{cols:[CR.b,CR.j,CR.b],zoomFin:false});
    if(T>=t800R) rangeeNa13PE(c,T,215,475,84,['=','800'],[t800R,t800R],{cols:[CR.j,CR.v],zoomFin:false});
    if(T>=tMiChemin) etiquetteME(c,N('1 300 : à mi-chemin'),215,610,46,{z:zoom(T,tMiChemin,.45),coul:'#e67700'});
  }

  function question2(c,T){ const enR=T>=r2;
    carnetNa13PE(c,-60,40,560,290);
    const tache={ch:['3','5','4'],vu:enR?[0,0,0]:[t3Q,tQuelqueQ,t4Q],iCache:1,revele:enR?entreE(T,t5R-.15,t5R+.5):0};
    rangeeNa13PE(c,T,220,130,84,['#','+','128'],enR?[0,0,0]:[t3Q,tPlusQ,t128Q],{tache,cols:['#212529','#e67700','#212529'],zoomFin:!enR});
    if(enR||T>=tEgaleQ) rangeeNa13PE(c,T,220,250,84,['=','482'],enR?[0,0]:[tEgaleQ,t482Q],{cols:['#e67700','#212529'],zoomFin:!enR});
    if(!enR){ if(T>=tCacheQ) etiquetteME(c,`chiffre caché${NBSP}?`,220,450,58,{z:zoom(T,tCacheQ,.45),coul:'#c2255c',lueur:.6+.4*Math.sin(T*4)}); return; }
    if(T>=tChemin2) etiquetteME(c,'chemin inverse',220,385,52,{z:zoom(T,tChemin2,.45),coul:'#1c7ed6'});
    if(T>=t482R) rangeeNa13PE(c,T,215,500,70,['482','−','128','=','354'],[t482R,tMoinsR2,t128R,t354R,t354R],{cols:[CR.b,CR.j,CR.b,CR.j,CR.v]});
    if(T>=t5R) etiquetteME(c,`chiffre caché${NBSP}: 5`,220,625,52,{z:zoom(T,t5R,.45),coul:'#2b8a3e',lueur:1});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCalcA) ecrire(c,'un calcul à la fois',0,210,58*zoom(T,tCalcA,.4),'#74c0fc','left');
      if(T>=tVerifA) ecrire(c,'je vérifie par une estimation',0,330,58*zoom(T,tVerifA,.4),CRAIE.ok,'left');
      if(T>=tCacheA){ ecrire(c,`chiffre caché${NBSP}:`,0,460,58*zoom(T,tCacheA,.4),CRAIE.jaune,'left'); }
      if(T>=tCheminA) ecrire(c,'le chemin inverse',0,550,58*zoom(T,tCheminA,.4),CRAIE.jaune,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=e1){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : la plantation ; Lucie cueille les gousses */
    plantationNa13PE(c); lianeNa13PE(c,560,620,520,T); lianeNa13PE(c,980,620,520,T+1);
    lucieNa13PE(c,800,690,1.05,{cueille:.5+.5*Math.sin(T*2.2)});
    panierNa13PE(c,600,690,150);
    if(T>=tLucie0) etiquetteME(c,'Lucie',220,110,62,{z:zoom(T,tLucie0,.45),coul:'#1c7ed6'});
    if(T>=tPlanteuse0) etiquetteME(c,'planteuse de vanille',220,240,52,{z:zoom(T,tPlanteuse0,.45),coul:'#2b8a3e'});
    if(T>=tDefis0) etiquetteME(c,'deux défis',220,400,58,{z:zoom(T,tDefis0,.45),coul:'#e67700',lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa(`Combien en reste-t-il${NBSP}?`)]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb(`Quel chiffre est caché${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[N('1 300'),tqa('A'),tqa('mille')],['800',tqa('B'),tqa('huit')],[N('1 800'),tqa('C'),tqa('mille',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('800 gousses'.replace(' ',NBSP),[t800R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5',tqb('A'),tqb('cinq')],['6',tqb('B'),tqb('six')],['3',tqb('C'),tqb('trois',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`c'est 5`.replace(' ',NBSP),[t5R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tGousses1+.6,'Défi<br>calcul');
  return { clips,FIN,titre:'La vanille de la planteuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,e1,e2,ve,q1,r1,q2,r2,ap,f],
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
