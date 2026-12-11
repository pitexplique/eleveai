/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 07 : « Les fers du maréchal-ferrant »
   (micro ce2_entier_defi), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-nombre-defi-paysage.json.
   Karim, maréchal-ferrant, fabrique et pose les fers des chevaux ; son armoire à outils a un cadenas à 4 chiffres.
   Nombre mystère : 2 milliers, 1 centaine, 6 dizaines, 4 unités → 2 164. Plus grand nombre avec 4, 1, 7, 2 → 7 421. Un indice « 0 » garde sa case.
   Q1 : 3 unités, 7 milliers, 5 dizaines, 0 centaine : A 3 750, B 7 530, C 7 053 → C. Q2 : avec 3, 8, 0, 5, le plus grand : A 8 503, B 8 530, C 5 830 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na07P).
   ============================================================ */

/* KARIM, le maréchal-ferrant : tablier de cuir, chemise bleue, marteau ; ≈ 440 px à s = 1 */
function karimNa07P(c,x,yBas,s=1,{T=0,frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-50,-26,48,26,8); c.roundRect(2,-26,48,26,8); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-58,-380,116,200,28); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-46,-330,92,250,12); c.fill(); c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.moveTo(-40,-330); c.lineTo(-24,-372); c.moveTo(40,-330); c.lineTo(24,-372); c.stroke();
  const d=frappe*Math.max(0,Math.sin(T*7))*40;
  c.strokeStyle='#1971c2'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-54,-362); c.lineTo(-74,-270); c.stroke(); c.beginPath(); c.moveTo(54,-362); c.lineTo(110,-330-d); c.stroke(); c.lineCap='butt';
  c.save(); c.translate(110,-330-d); c.rotate(-.5); c.fillStyle='#8a5a2b'; c.fillRect(-5,-60,10,64); c.fillStyle='#495057'; c.fillRect(-22,-78,44,24); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-74,-270,13,0,7); c.arc(110,-330-d,13,0,7); c.fill();
  c.fillRect(-14,-410,28,34); c.beginPath(); c.arc(0,-446,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-458,43,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.arc(0,-424,30,.1*Math.PI,.9*Math.PI); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-14,-450,7,0,7); c.arc(14,-450,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-449,4,0,7); c.arc(14,-449,4,0,7); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.arc(0,-428,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un cheval calme, de profil (regarde à gauche) : (x, yBas), s */
function chevalNa07P(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const B='#a0522d', F='#5c2d12';
  c.fillStyle=B; for(const lx of [-110,-70,80,120]){ c.fillRect(lx-12,-150,24,150); } c.fillStyle='#212529'; for(const lx of [-110,-70,80,120]) c.fillRect(lx-14,-16,28,16);
  c.fillStyle=B; c.beginPath(); c.ellipse(5,-190,155,70,0,0,7); c.fill();
  c.save(); c.translate(-130,-230); c.rotate(-.7+Math.sin(T*1.2)*.04); c.fillRect(-28,-120,64,130); c.beginPath(); c.ellipse(-20,-130,40,70,1.1,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-150,6,0,7); c.fill();
  c.fillStyle=F; c.beginPath(); c.ellipse(30,-60,14,70,0,0,7); c.fill(); c.restore();
  c.strokeStyle=F; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(155,-210); c.quadraticCurveTo(190,-160+Math.sin(T*2)*10,175,-100); c.stroke(); c.lineCap='butt';
  c.restore(); }
/* Un fer à cheval, un chiffre dedans : (x, y) = centre, r = rayon */
function ferNa07P(c,x,y,r,chiffre,{lueur=0,coul='#ffd43b'}={}){ c.save(); c.translate(x,y);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.arc(0,0,r*1.35,0,7); c.fill(); }
  c.strokeStyle='#868e96'; c.lineWidth=r*.36; c.beginPath(); c.arc(0,0,r*.82,Math.PI*.78,Math.PI*2.22,false); c.stroke();
  c.strokeStyle='#ced4da'; c.lineWidth=r*.08; c.beginPath(); c.arc(0,0,r*.92,Math.PI*.82,Math.PI*2.18,false); c.stroke();
  c.fillStyle='#343a40'; for(let i=0;i<6;i++){ const a=Math.PI*(.9+i*.24); c.beginPath(); c.arc(Math.cos(a)*r*.82,Math.sin(a)*r*.82,r*.06,0,7); c.fill(); }
  if(chiffre!=null) ecrire(c,String(chiffre),0,r*.08,r*1.05,coul);
  c.restore(); }
/* Le cadenas à 4 roues : (x, y) = centre du corps, w = largeur ; code = 4 chiffres (ou « ? ») ; ouvert 0 → 1 */
function cadenasNa07P(c,x,y,w,code,{ouvert=0,lueur=0}={}){ c.save(); c.translate(x,y); const h=w*.62;
  c.strokeStyle='#adb5bd'; c.lineWidth=w*.08; c.beginPath(); const lev=ouvert*w*.22; c.moveTo(-w*.3,-h/2); c.lineTo(-w*.3,-h*.9-lev); c.arc(0,-h*.9-lev,w*.3,Math.PI,0); c.lineTo(w*.3,-h/2-(ouvert>0?lev+w*.06:0)); c.stroke();
  if(lueur>0){ c.fillStyle=`rgba(105,219,124,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-14,-h/2-14,w+28,h+28,24); c.fill(); }
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.08); c.fill();
  const rw=w*.19; for(let i=0;i<4;i++){ const cx=-w*.33+i*w*.22; c.fillStyle='#212529'; c.beginPath(); c.roundRect(cx-rw/2,-h*.32,rw,h*.64,6); c.fill();
    ecrire(c,String(code[i]),cx,h*.02,rw*.95,code[i]==='?'?'#868e96':'#fff'); }
  c.restore(); }
/* La forge : murs de briques, le foyer rougeoyant, l'enclume, l'armoire à outils au cadenas */
function forgeNa07P(c,T){ c.fillStyle='#e9c46a'; c.fillRect(-120,0,1300,720); c.fillStyle='#d4a373'; c.fillRect(-120,560,1300,160);
  c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let y=40;y<560;y+=50){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); for(let x=-120+((y/50)%2)*50;x<1180;x+=100){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+50); c.stroke(); } }
  c.fillStyle='#6c757d'; c.beginPath(); c.roundRect(-80,300,260,260,12); c.fill(); const g=.75+.25*Math.sin(T*5); c.fillStyle=`rgba(255,${120+60*g|0},40,1)`; c.beginPath(); c.roundRect(-40,380,180,130,40); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(50,470,60*g,30*g,0,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(760,180,300,380,10); c.fill(); c.strokeStyle='#5c3d1e'; c.lineWidth=6; c.beginPath(); c.moveTo(910,180); c.lineTo(910,560); c.stroke();
  c.fillStyle='#495057'; c.fillRect(480,520,160,40); c.beginPath(); c.moveTo(460,470); c.lineTo(660,470); c.lineTo(620,520); c.lineTo(500,520); c.closePath(); c.fill(); }

FILMS['nombre-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.115,'01-indices':11.165,'02-plus-grand':11.79,'03-zero':4.01,'04-question':20.99,'04b-reponse':10.99,
    '05-question':17.88,'05b-reponse':11.54,'06-appris':8.93,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-indices':1.2,'02-plus-grand':1.2,'03-zero':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ind,pg,ze,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);
  const N=s=>s.replace(' ',NBSP);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tKarim0=m0('Karim'), tMar0=m0('maréchal-ferrant'), tFers0=m0('fers'), tDefis0=m0('défis');
  const m1=(w,n=1)=>mot('01-indices',w,n), tRange1=m1('range'), tM1=m1('deux'), tC1=m1('centaine'), tD1=m1('dizaines'), tU1=m1('unités'), tNb1=m1('deux',2);
  const m2=(w,n=1)=>mot('02-plus-grand',w,n), tGros2=m2('gros'), tForte2=m2('forte'), tF2=[m2('quatre'),m2('un'),m2('sept'),m2('deux')], tRes2=m2('sept',2);
  const m3=(w,n=1)=>mot('03-zero',w,n), tZero3=m3('zéro'), tCase3=m3('case');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCadQ=mq1('cadenas'), tI1=[mq1('trois'),mq1('sept'),mq1('cinq'),mq1('zéro')], tQuelQ=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1r=mr1('C'), tR1=[mr1('sept'),mr1('zéro'),mr1('cinq'),mr1('trois')], tRes1=mr1('sept',2), tOuvre=mr1("s'ouvre");
  const mq2=(w,n=1)=>mot('05-question',w,n), tF2q=[mq2('trois'),mq2('huit'),mq2('zéro'),mq2('cinq')], tGrandQ2=mq2('grand');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tGros2r=mr2('gros'), tR2=[mr2('huit'),mr2('cinq'),mr2('trois'),mr2('zéro')], tRes2r=mr2('huit',2), tZero2r=mr2('zéro',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tRangeA=mA('range'), tGrosA=mA('gros'), tGaucheA=mA('gauche');
  const finTitre=tKarim0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const lerp=(a,b,u)=>a+(b-a)*u;
  /* une carte-indice qui file vers sa case : de (x0, y0) vers (x1, y1) entre t et t + .7, puis disparaît (le chiffre prend le relais) */
  const indice=(c,T,tApp,t,txt,x0,y0,x1,y1,tt,coul)=>{ if(T<tApp) return; const u=entreE(T,t,t+.7); if(u>=1) return;
    etiquetteME(c,txt,lerp(x0,x1,u),lerp(y0,y1,u),tt*(1-.5*u),{z:zoom(T,tApp,.45),coul}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc,tt=52)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul,'left'); };
      L(tRangeA,'1. je range chaque indice',90,160,CRAIE.jaune,54); L(tRangeA+.6,'à sa place',150,260,CRAIE.blanc,54);
      L(tGrosA,'2. le plus grand nombre :',90,440,CRAIE.jaune,54); L(tGaucheA,'le plus gros chiffre à gauche',150,550,CRAIE.ok,54);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : les fers 3, 8, 0, 5 ; réponse : rangés 8, 5, 3, 0 */
      ardoise(c); const rep=T>=r2; const ch=['3','8','0','5'], slot=[2,0,3,1], X=i=>-37+i*146;
      if(!rep&&T>=tGrandQ2) etiquetteME(c,`le plus grand${NBSP}?`,215,110,62,{z:zoom(T,tGrandQ2,.45),coul:ROSE,lueur:1});
      if(rep&&T>=tGros2r){ etiquetteME(c,'du plus gros',215,68,52,{z:zoom(T,tGros2r,.45),coul:ORANGE}); etiquetteME(c,'au plus petit',215,165,52,{z:zoom(T,tGros2r,.45),coul:ORANGE}); }
      ch.forEach((s,i)=>{ if(T<tF2q[i]) return; const u=rep?entreE(T,tR2[slot[i]],tR2[slot[i]]+.6):0;
        ferNa07P(c,lerp(X(i)+40,X(slot[i])+40,u),340-Math.sin(u*Math.PI)*90,64*zoom(T,tF2q[i],.4),s,{lueur:rep&&T>=tZero2r&&s==='0'?1:(rep&&u>0&&u<1?1:0)}); });
      if(rep&&T>=tRes2r) etiquetteME(c,N('8 530'),215,618,80,{z:zoom(T,tRes2r,.45),coul:VERT,lueur:1});
      if(rep&&T>=tZero2r) etiquetteME(c,'0 aux unités',280,496,52,{z:zoom(T,tZero2r,.45),coul:'#e67700'});
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : le cadenas et ses quatre indices ; réponse : M C D U = 7, 0, 5, 3 */
      ardoise(c); const rep=T>=r1;
      const pos=[[80,68],[370,68],[80,165],[370,165]], txt=['3 unités','7 milliers','5 dizaines','0 centaine'], col=[CRAIE.r0,CRAIE.r3,CRAIE.r1,CRAIE.r2];
      const X=mcduNA(c,T,215,rep?300:-999,128,['7','0','5','3'],{tCh:[tR1[0]+.7,tR1[1]+.7,tR1[2]+.7,tR1[3]+.7],z:rep?1:0,
        lueurs:rep?{m:T>=tR1[0]&&T<tR1[1]?1:0,c:T>=tR1[1]&&T<tR1[2]?1:0,d:T>=tR1[2]&&T<tR1[3]?1:0,u:T>=tR1[3]&&T<tRes1?1:0}:{}});
      const cible={0:'u',1:'m',2:'d',3:'c'}, ordre={0:3,1:0,2:2,3:1};
      txt.forEach((s,i)=>{ if(!rep){ if(T>=tI1[i]) etiquetteME(c,s,pos[i][0],pos[i][1],48,{z:zoom(T,tI1[i],.45),coul:col[i]}); }
        else indice(c,T,r1,tR1[ordre[i]],s,pos[i][0],pos[i][1],X[cible[i]],300,48,col[i]); });
      const code=rep?['7','0','5','3'].map((s,i)=>T>=tR1[i]+.7?s:'?'):['?','?','?','?'];
      if(T>=tCadQ) cadenasNa07P(c,rep?120:215,rep?600:470,rep?230:260,code,{ouvert:rep?entreE(T,tOuvre,tOuvre+.6):0,lueur:rep&&T>=tOuvre?1:0});
      if(rep&&T>=tRes1) etiquetteME(c,N('7 053'),392,600,64,{z:zoom(T,tRes1,.45),coul:VERT,lueur:1});
      if(!rep&&T>=tQuelQ) etiquetteME(c,`le code${NBSP}?`,215,645,60,{z:zoom(T,tQuelQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=ze){ /* 03 : un indice « 0 centaine » garde sa case */
      ardoise(c);
      if(T>=tZero3) etiquetteME(c,'0 centaine',510,110,56,{z:zoom(T,tZero3,.45),coul:CRAIE.r2});
      mcduNA(c,T,510,420,190,['','0','',''],{tCh:[0,tCase3,0,0],lueurs:{c:T>=tZero3?1:0}});
      if(T>=tCase3) etiquetteME(c,'la case garde son 0',510,645,58,{z:zoom(T,tCase3,.45),coul:CRAIE.ok});
      tab.maj(); return; }

    if(T>=pg){ /* 02 : les fers 4, 1, 7, 2 se rangent : 7, 4, 2, 1 */
      ardoise(c); const ch=['4','1','7','2'], slot=[1,3,0,2], X=i=>180+i*220;
      if(T>=pg+.6) etiquetteME(c,'le plus grand nombre',510,55,56,{z:zoom(T,pg+.6,.45),coul:ROSE,lueur:1});
      if(T>=tGros2) etiquetteME(c,'le plus gros chiffre',510,145,50,{z:zoom(T,tGros2,.45),coul:ORANGE});
      if(T>=tForte2) etiquetteME(c,'à la place la plus forte',510,230,50,{z:zoom(T,tForte2,.45),coul:BLEU});
      ch.forEach((s,i)=>{ if(T<tF2[i]) return; const u=entreE(T,tRes2-.2+slot[i]*.15,tRes2+.5+slot[i]*.15);
        ferNa07P(c,lerp(X(i),X(slot[i]),u),450-Math.sin(u*Math.PI)*90,100*zoom(T,tF2[i],.4),s,{lueur:T<tRes2&&T<tF2[i]+.8?1:0}); });
      if(T>=tRes2) etiquetteME(c,N('7 421'),510,635,94,{z:zoom(T,tRes2+.6,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=ind){ /* 01 : quatre indices en désordre ; chacun file dans sa case M C D U → 2 164 */
      ardoise(c);
      const X=mcduNA(c,T,510,452,200,['2','1','6','4'],{tCh:[tM1+.7,tC1+.7,tD1+.7,tU1+.7],
        lueurs:{m:T>=tM1&&T<tC1?1:0,c:T>=tC1&&T<tD1?1:0,d:T>=tD1&&T<tU1?1:0,u:T>=tU1&&T<tNb1?1:0}});
      const cartes=[['6 dizaines',120,62,'d',tD1,CRAIE.r1],['2 milliers',390,172,'m',tM1,CRAIE.r3],['4 unités',650,62,'u',tU1,CRAIE.r0],['1 centaine',900,172,'c',tC1,CRAIE.r2]];
      cartes.forEach(([s,x,y,r,t,coul],i)=>indice(c,T,ind+.3+i*.25,t,s,x,y,X[r],452,58,coul));
      if(T>=tRange1&&T<tM1) etiquetteME(c,'chaque indice à sa place',510,655,58,{z:zoom(T,tRange1,.45),coul:BLEU});
      if(T>=tNb1) etiquetteME(c,N('2 164'),510,655,90,{z:zoom(T,tNb1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* l'accroche : la forge, Karim et un cheval calme, l'armoire au cadenas */
    forgeNa07P(c,T);
    cadenasNa07P(c,920,420,150,['?','?','?','?']);
    chevalNa07P(c,430,690,1,T);
    karimNa07P(c,150,700,.95,{T,frappe:T<tFers0+1.5?1:0});
    if(T>=tKarim0) etiquetteME(c,'Karim',560,90,56,{z:zoom(T,tKarim0,.45),coul:BLEU});
    if(T>=tMar0) etiquetteME(c,'maréchal-ferrant',560,175,48,{z:zoom(T,tMar0,.45),coul:VERT});
    if(T>=tFers0) ferNa07P(c,690,300,70,null,{lueur:T<tFers0+1.2?1:0});
    if(T>=tDefis0) etiquetteME(c,`2 défis${NBSP}!`,910,120,56,{z:zoom(T,tDefis0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa(`Le code du cadenas${NBSP}:`),qa('trois unités,'),qa('sept milliers,'),qa('cinq dizaines,'),qa('zéro centaine.'),qa(`Quel est le code${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Avec les chiffres'),qb('trois, huit,'),qb('zéro et cinq,'),qb('quel est le plus'),qb(`grand nombre${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  /* deux morceaux sur UNE ligne de la carte (pas de nombre seul sur sa ligne) */
  const lie07=(a,b)=>[a[0],b[1],a[2]+' '+b[2],a[3].concat(b[3])];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`);
  const rep1=[ra('Sept aux milliers,'),ra('zéro aux centaines,'),ra('cinq aux dizaines,'),ra(`trois aux unités${NBSP}:`)]; const r1_053=phraseE(N('7 053.'),[tRes1]);
  ra.saute(3); rep1.push(lie07(r1_053,ra('Le cadenas')),ra(`s'ouvre${NBSP}!`));
  const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const rep2=[rb('Du plus gros'),rb(`au plus petit${NBSP}:`)]; const r2_8530=phraseE('8, 5, 3, 0'+NBSP+':',tR2); rb.saute(4);
  rep2.push(lie07(r2_8530,phraseE(N('8 530.'),[tRes2r]))); rb.saute(5); rep2.push(rb('Le zéro va aux unités.'));
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[[N('3 750'),tqa('A'),tqa('cinquante')],[N('7 530'),tqa('B'),tqa('trente')],[N('7 053'),tqa('C'),tqa('cinquante-trois')]],
      tete:[[r1+.1,'Réponse '],[tC1r,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[N('8 503'),tqb('A'),tqb('trois',2)],[N('8 530'),tqb('B'),tqb('trente')],[N('5 830'),tqb('C'),tqb('trente',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-plus-grand')-.2,'Défi&nbsp;:<br>le nombre<br>mystère');
  return { clips,FIN,titre:'Les fers du maréchal-ferrant',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ind,pg,ze,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) ((T>=tNb1&&T<pg)||(T>=tRes2&&T<ze))?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
