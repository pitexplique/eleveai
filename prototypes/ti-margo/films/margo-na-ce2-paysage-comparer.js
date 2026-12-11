/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 04 : « Les refuges du guide de montagne »
   (micro ce2_entier_comparer), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-comparer-paysage.json.
   Paul, guide de montagne (corde à l'épaule, carte), choisit un refuge. Je compte d'abord les chiffres (2 845 : 4, 985 : 3) ;
   même nombre de chiffres : je compare depuis la gauche (2 845 et 2 854) ; 2 845 < 2 854, la pointe montre le plus petit.
   Q1 : le plus haut : A 3 099 m, B 3 109 m, C aussi hauts → B. Q2 : le plus bas : A 4 180, B 4 810, C 4 081 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na04P).
   ============================================================ */

/* Le décor de montagne : ciel, sommets enneigés, prairie */
function montagneNa04P(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720);
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-120,430); c.lineTo(100,150); c.lineTo(300,360); c.lineTo(560,90); c.lineTo(820,330); c.lineTo(1000,170); c.lineTo(1180,380); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill();
  c.fillStyle='#fff'; for(const [x,y] of [[100,150],[560,90],[1000,170]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y+70); c.lineTo(x+25,y+58); c.lineTo(x,y+78); c.lineTo(x-25,y+58); c.lineTo(x-60,y+70); c.closePath(); c.fill(); }
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(-120,520); c.quadraticCurveTo(500,440,1180,520); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill(); }
/* Un refuge en bois : (x, yBas), w ; txt = le panneau de l'altitude ; lueur */
function refugeNa04P(c,x,yBas,w,{txt='',tz=1,lueur=0,z=1,tt=44}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*.62; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-18,-h-w*.45-18,w+36,h+w*.45+30,20); c.fill(); }
  c.fillStyle='#a0703c'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.fillRect(-w/2,-h,w,h); c.strokeRect(-w/2,-h,w,h);
  c.strokeStyle='rgba(92,61,30,.45)'; c.lineWidth=3; for(let i=1;i<5;i++){ c.beginPath(); c.moveTo(-w/2,-h+i*h/5); c.lineTo(w/2,-h+i*h/5); c.stroke(); }
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-w*.62,-h); c.lineTo(0,-h-w*.42); c.lineTo(w*.62,-h); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-w*.4,-h-w*.15); c.lineTo(0,-h-w*.42); c.lineTo(w*.4,-h-w*.15); c.closePath(); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(-w*.14,-h*.62,w*.28,h*.62); c.fillStyle='#ffe066'; c.fillRect(w*.22,-h*.7,w*.18,h*.26);
  if(txt&&tz>0){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.48,-h*.4,w*.96,h*.34,8); c.fill(); c.stroke(); ecrire(c,txt,0,-h*.23,tt*tz,'#1864ab'); }
  c.restore(); }
/* Un sommet (triangle enneigé) avec son altitude au-dessus : (x, yBas), w, h */
function sommetNa04P(c,x,yBas,w,h,{txt='',tz=1,lueur=0,tt=40,dy=0}={}){ c.save();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(x,yBas-h-24); c.lineTo(x-w/2-24,yBas+8); c.lineTo(x+w/2+24,yBas+8); c.closePath(); c.fill(); }
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x-w/2,yBas); c.lineTo(x+w/2,yBas); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x-w*.16,yBas-h*.68); c.lineTo(x,yBas-h*.74); c.lineTo(x+w*.16,yBas-h*.68); c.closePath(); c.fill();
  if(txt&&tz>0) etiquetteME(c,txt,x,yBas-h-34-dy,tt,{z:tz,coul:'#1864ab'});
  c.restore(); }
/* PAUL, le guide : veste orange, bonnet, corde enroulée à l'épaule, une carte dépliée ; ≈ 460 px à s = 1 */
function paulNa04P(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-44,-210,40,196,12); c.roundRect(4,-210,40,196,12); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-56,-28,54,28,8); c.roundRect(2,-28,54,28,8); c.fill();
  c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-62,-400,124,210,28); c.fill();
  /* la corde enroulée à l'épaule */
  c.strokeStyle='#4dabf7'; c.lineWidth=9; for(let i=0;i<3;i++){ c.beginPath(); c.ellipse(-8+i*4,-320,56-i*4,80,-.6,0,7); c.stroke(); }
  /* les bras et la carte */
  c.strokeStyle='#f76707'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-380); c.lineTo(-70,-280); c.stroke(); c.beginPath(); c.moveTo(56,-380); c.lineTo(80,-280); c.stroke(); c.lineCap='butt';
  const o=.9+.1*Math.sin(T*2);
  c.fillStyle='#fff3bf'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(-90,-300); c.lineTo(-5,-286); c.lineTo(90*o,-300); c.lineTo(90*o,-220); c.lineTo(-5,-206); c.lineTo(-90,-220); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.moveTo(-70,-240); c.quadraticCurveTo(-20,-290,60*o,-250); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-76,-262,13,0,7); c.arc(82*o,-262,13,0,7); c.fill();
  c.fillRect(-15,-430,30,34); c.beginPath(); c.arc(0,-466,46,0,7); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.arc(0,-480,48,Math.PI,0); c.fill(); c.fillRect(-50,-484,100,14); c.fillStyle='#fff'; c.beginPath(); c.arc(0,-532,12,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-462,5.5,0,7); c.arc(16,-462,5.5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-446,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Des nombres en colonnes, alignés par rang : lignes = ['2845', …] (4 chiffres), X = [xm, xc, xd, xu], ys = ordonnées ;
   lu(i, col) = lueur de la case (0 → 1) ; coul(i, col) = couleur */
function colonnesNa04P(c,lignes,X,ys,t,{lu=()=>0,coul=()=>'#212529',z=1}={}){ lignes.forEach((s,i)=>{ const p=4-s.length; for(let k=0;k<s.length;k++){ const col=k+p, l=lu(i,col);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*l})`; c.beginPath(); c.roundRect(X[col]-t*.38,ys[i]-t*.6,t*.76,t*1.2,12); c.fill(); }
    ecrire(c,s[k],X[col],ys[i]+t*.04,t*z,coul(i,col)); } }); }

FILMS['comparer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.15,'01-chiffres':13.025,'02-gauche':12.85,'03-signe':8.86,'04-question':19.715,'04b-reponse':12.265,
    '05-question':15.335,'05b-reponse':11.965,'06-appris':10.285,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-chiffres':1.2,'02-gauche':1.2,'03-signe':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ch,ga,si,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPaul0=m0('Paul'), tGuide0=m0('guide'), tSommets0=m0('sommets'), tRefuge0=m0('refuge');
  const m1=(w,n=1)=>mot('01-chiffres',w,n), tChiffres1=m1('chiffres'), tDeux1=m1('Deux'), tQuatre1=m1('quatre'), tNeuf1=m1('neuf'), tTrois1=m1('trois'), tGrand1=m1('grand');
  const m2=(w,n=1)=>mot('02-gauche',w,n), tMeme2=m2('Même'), tGauche2=m2('gauche'), tDeux2=m2('Deux'), tPareil2=m2('pareil'), tHuit2=m2('Huit'), tPareil2b=m2('pareil',2), tQuatre2=m2('Quatre'), tPetit2=m2('petit');
  const m3=(w,n=1)=>mot('03-signe',w,n), tDeux3=m3('deux'), tPlus3=m3('plus'), tDeux3b=m3('deux',2), tPointe3=m3('pointe'), tPetit3=m3('petit',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tTroisQ=mq1('trois'), tTroisQb=mq1('trois',2), tHautQ=mq1('haut');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tTrois1r=mr1('Trois'), tPareil1=mr1('pareil'), tZero1=mr1('zéro'), tUn1=mr1('un'), tGrand1r=mr1('grand'), tTrois1c=mr1('Trois',3);
  const mq2=(w,n=1)=>mot('05-question',w,n), tSommetsQ2=mq2('sommets'), tBasQ2=mq2('bas'), tAQ2=mq2('A'), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tMil2=mr2('milliers'), tPareils2=mr2('pareils'), tCent2=mr2('centaines'), tUn2=mr2('un'), tHuit2r=mr2('huit'), tZero2=mr2('zéro'), tZero2b=mr2('Zéro',2), tBas2=mr2('bas');
  const mA=(w,n=1)=>mot('06-appris',w,n), tChiffresA=mA('chiffres'), tGrandA=mA('grand'), tAutantA=mA('autant'), tGaucheA=mA('gauche'), tPointeA=mA('pointe'), tPetitA=mA('petit');
  const finTitre=tPaul0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const lu=(T,a,b)=>T>=a&&T<b?.9:0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc,tt=52)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul,'left'); };
      L(tChiffresA,`plus de chiffres${NBSP}:`,90,150,CRAIE.blanc,54); L(tGrandA,'plus grand',650,150,CRAIE.jaune,54);
      L(tAutantA,`autant de chiffres${NBSP}:`,90,280,CRAIE.blanc,54); L(tGaucheA,'je compare depuis la gauche',190,365,CRAIE.jaune,54);
      L(tPointeA,'la pointe du signe <',90,500,CRAIE.blanc,54); L(tPetitA,'montre le plus petit',190,585,CRAIE.jaune,54);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois sommets ; réponse : en colonnes, milliers pareils, aux centaines 1, 8, 0 */
      montagneNa04P(c); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(-120,0,1300,720); const rep=T>=r2;
      const S=[['A','4'+NBSP+'180',tAQ2],['B','4'+NBSP+'810',tBQ2],['C','4'+NBSP+'081',tCQ2]];
      const yS=rep?690:640, hS=rep?120:300;
      if(T>=tSommetsQ2) S.forEach(([l,n,t],i)=>{ const x=50+i*175; sommetNa04P(c,x,yS,170,hS,{txt:T>=t?n:'',tz:zoom(T,t,.45),tt:rep?44:52,dy:i===1&&!rep?90:0,lueur:rep&&i===2&&T>=tBas2?1:0});
        if(T>=t) rondNombreE(c,l,x,yS-26,26,{z:zoom(T,t,.45)}); });
      if(!rep&&T>=tBasQ2) etiquetteME(c,`le plus bas${NBSP}?`,215,70,62,{z:zoom(T,tBasQ2,.45),coul:ROSE,lueur:1});
      if(rep){ const X=[60,190,290,390], ys=[110,215,320];
        c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(-40,40,500,442,22); c.fill();
        colonnesNa04P(c,['4180','4810','4081'],X,ys,88,{lu:(i,col)=>col===0&&T>=tMil2&&T<tCent2?.8:(col===1?(T>=[tUn2,tHuit2r,tZero2][i]?(i===2&&T>=tZero2b?1:.45):0):0),
          coul:(i,col)=>col===1&&i===2&&T>=tZero2b?ROUGE:'#212529'});
        if(T>=tPareils2) ecrire(c,'pareils',X[0]+35,398,52*zoom(T,tPareils2,.4),VERT);
        if(T>=tCent2) ecrire(c,'centaines',X[1]+30,452,52*zoom(T,tCent2,.4),ROSE); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : deux refuges 3 099 m et 3 109 m ; réponse : en colonnes, 3 et 3 pareil, puis 0 et 1 */
      montagneNa04P(c); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-120,0,1300,720); const rep=T>=r1;
      const mt=rep?25*entreE(T,tTrois1c,tTrois1c+.8):0;
      /* deux refuges bien séparés ; leur altitude AU-DESSUS du toit, avec du jour */
      const yR=rep?690:600, wR=rep?170:210;
      refugeNa04P(c,70,yR,wR); refugeNa04P(c,360,yR-mt,wR,{lueur:rep&&T>=tTrois1c?1:0});
      if(T>=tTroisQ) etiquetteME(c,'3'+NBSP+'099 m',70,rep?470:320,rep?46:52,{z:zoom(T,tTroisQ,.45),coul:'#1864ab'});
      if(T>=tTroisQb) etiquetteME(c,'3'+NBSP+'109 m',360,(rep?470:320)-mt,rep?46:52,{z:zoom(T,tTroisQb,.45),coul:'#1864ab'});
      if(!rep&&T>=tHautQ) etiquetteME(c,`le plus haut${NBSP}?`,215,90,62,{z:zoom(T,tHautQ,.45),coul:ROSE,lueur:1});
      if(rep){ const X=[90,210,300,390], ys=[110,215];
        c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(-30,40,490,355,22); c.fill();
        colonnesNa04P(c,['3099','3109'],X,ys,90,{lu:(i,col)=>col===0&&T>=tTrois1r&&T<tZero1?.8:(col===1&&T>=(i?tUn1:tZero1)?(i?1:.45):0),coul:(i,col)=>col===1&&i===1&&T>=tGrand1r?VERT:'#212529'});
        if(T>=tPareil1) ecrire(c,'pareil',X[0],300,52*zoom(T,tPareil1,.4),VERT);
        if(T>=tGrand1r) ecrire(c,'plus grand',X[1]+60,365,52*zoom(T,tGrand1r,.4),VERT); }
      tab.maj(); return; }

    if(T>=si){ /* 03 : 2 845 < 2 854 ; la pointe montre le plus petit */
      montagneNa04P(c); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(-120,0,1300,720);
      if(T>=tDeux3) ecrire(c,'2'+NBSP+'845',260,300,130*zoom(T,tDeux3,.4),'#212529');
      if(T>=tPlus3){ const b=T>=tPointe3?.5+.5*Math.sin(T*8):0; if(b>0){ c.fillStyle=`rgba(255,212,59,${.7*b})`; c.beginPath(); c.arc(520,300,70,0,7); c.fill(); }
        ecrire(c,'<',520,300,140*zoom(T,tPlus3,.4),ROUGE); }
      if(T>=tDeux3b) ecrire(c,'2'+NBSP+'854',780,300,130*zoom(T,tDeux3b,.4),'#212529');
      if(T>=tPointe3){ c.strokeStyle=ORANGE; c.fillStyle=ORANGE; c.lineWidth=8; c.beginPath(); c.moveTo(480,420); c.lineTo(300,420); c.stroke(); c.beginPath(); c.moveTo(280,420); c.lineTo(310,402); c.lineTo(310,438); c.closePath(); c.fill(); }
      if(T>=tPetit3) etiquetteME(c,'le plus petit',260,520,52,{z:zoom(T,tPetit3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=ga){ /* 02 : même nombre de chiffres : je compare depuis la gauche */
      montagneNa04P(c); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(-120,0,1300,720);
      const X=[250,440,580,720], ys=[240,400];
      if(T>=tGauche2){ const u=entreE(T,tGauche2,tGauche2+.6); c.strokeStyle=ORANGE; c.fillStyle=ORANGE; c.lineWidth=8; const xb=200+600*u;
        c.beginPath(); c.moveTo(200,110); c.lineTo(xb,110); c.stroke(); c.beginPath(); c.moveTo(xb+22,110); c.lineTo(xb,92); c.lineTo(xb,128); c.closePath(); c.fill(); }
      colonnesNa04P(c,['2845','2854'],X,ys,130,{lu:(i,col)=>col===0?lu(T,tDeux2,tHuit2):col===1?lu(T,tHuit2,tQuatre2):col===2&&T>=tQuatre2?(i===0?1:.45):0,
        coul:(i,col)=>col===2&&i===0&&T>=tPetit2?VERT:'#212529',z:zoom(T,tMeme2,.4)});
      if(T>=tPareil2) ecrire(c,'pareil',X[0],525,58*zoom(T,tPareil2,.4),VERT);
      if(T>=tPareil2b) ecrire(c,'pareil',X[1]+20,525,58*zoom(T,tPareil2b,.4),VERT);
      if(T>=tPetit2) etiquetteME(c,'plus petit',X[2],620,60,{z:zoom(T,tPetit2,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=ch){ /* 01 : je compte d'abord les chiffres ; 2 845 en a 4, 985 en a 3 */
      montagneNa04P(c);
      const pan=(x,txt,t,l)=>{ if(T<t) return; c.fillStyle='#8a5a2b'; c.fillRect(x-10,330,20,200);
        c.fillStyle=l>0?'#fff3bf':'#fff'; c.strokeStyle=l>0?ORANGE:'#495057'; c.lineWidth=l>0?8:5; c.beginPath(); c.roundRect(x-210,170,420,170,18); c.fill(); c.stroke();
        ecrire(c,txt,x,258,90*zoom(T,t,.4),'#1864ab'); };
      pan(280,'2'+NBSP+'845 m',tDeux1,T>=tGrand1?1:0); pan(780,'985 m',tNeuf1,0);
      if(T>=tChiffres1) etiquetteME(c,'je compte les chiffres',530,80,48,{z:zoom(T,tChiffres1,.45),coul:ROSE});
      if(T>=tQuatre1) etiquetteME(c,'4 chiffres',280,460,52,{z:zoom(T,tQuatre1,.45),coul:BLEU});
      if(T>=tTrois1) etiquetteME(c,'3 chiffres',780,460,52,{z:zoom(T,tTrois1,.45),coul:BLEU});
      if(T>=tGrand1) etiquetteME(c,'le plus grand',280,580,52,{z:zoom(T,tGrand1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* l'accroche : les montagnes ; Paul déplie sa carte ; des refuges */
    montagneNa04P(c);
    refugeNa04P(c,140,600,180); refugeNa04P(c,420,520,130);
    paulNa04P(c,820,690,1,{T});
    if(T>=tPaul0) etiquetteME(c,'Paul',495,240,56,{z:zoom(T,tPaul0,.45),coul:BLEU});
    if(T>=tGuide0) etiquetteME(c,'guide de montagne',495,345,46,{z:zoom(T,tGuide0,.45),coul:VERT});
    if(T>=tRefuge0) etiquetteME(c,'un refuge',140,245,50,{z:zoom(T,tRefuge0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Lequel'); const phrase1=[qa(`Lequel est le plus haut${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Lequel de ces'),qb('trois sommets'),qb(`est le plus bas${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3'+NBSP+'099 m',tqa('A'),tqa('quatre-vingt-dix-neuf',2)],['3'+NBSP+'109 m',tqa('B'),tqa('neuf',2)],['aussi hauts',tqa('C'),tqa('hauts')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Trois et trois,'),ra('pareil. Puis zéro'),ra(`et un${NBSP}:`),ra('un est plus grand.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['4'+NBSP+'180',tqb('A'),tqb('quatre-vingts')],['4'+NBSP+'810',tqb('B'),tqb('dix')],['4'+NBSP+'081',tqb('C'),tqb('quatre-vingt-un')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Les milliers'),rb('sont pareils.'),rb(`Aux centaines${NBSP}:`),rb('un, huit, et zéro.'),rb('Zéro est le plus petit.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-gauche')-.2,'Comparer<br>les grands<br>nombres');
  return { clips,FIN,titre:'Les refuges du guide de montagne',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ch,ga,si,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tGrand1&&T<ga)||(T>=tPetit2&&T<si)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
