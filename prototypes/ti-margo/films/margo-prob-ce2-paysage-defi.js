/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 10 : « Les défis du concert » (micro ce2_probleme_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-defi-paysage.json.
   Défi 1 : 6 rangées de 20 chaises, 6 × 20 = 120. La méthode : je lis deux fois, je dessine, étape par étape, je vérifie.
   Défi 2 : 135 spectateurs, 120 chaises : 135 − 120 = 15 chaises de plus.
   Questions : 5 rouleaux de 30 m, 80 m utilisés → B (70) ; 48 bouteilles en packs de 6, 2 packs bus → A (6).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe10p(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Noé, le technicien du son (≈ 320 px à s = 1) : tee-shirt noir, casque sur les oreilles */
function noeDe10p(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-14,30,14,6); c.roundRect(4,-14,30,14,6); c.fill();
  c.fillStyle='#495057'; c.fillRect(-30,-120,26,108); c.fillRect(4,-120,26,108);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-42,-250,84,140,20); c.fill(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-190,14,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-235); c.lineTo(-58,-165); c.stroke();
  const a=-.4-1.3*bras+Math.sin(T*3)*.05*bras; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+Math.sin(a+1.6)*80,-235-Math.cos(a+1.6)*80); c.stroke(); c.lineCap='butt';
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(38+Math.sin(a+1.6)*86,-235-Math.cos(a+1.6)*86,11,0,7); c.arc(-60,-162,11,0,7); c.fill();
  c.fillStyle='#8d5524'; c.fillRect(-10,-268,20,20); c.beginPath(); c.arc(0,-292,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-300,37,Math.PI*1.1,Math.PI*1.9); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-292,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-282,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=8; c.beginPath(); c.arc(0,-296,44,Math.PI*1.05,Math.PI*1.95); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-52,-312,18,34,8); c.roundRect(34,-312,18,34,8); c.fill();
  c.restore(); }
/* Une chaise vue de face (x, yBas ; h) */
function chaiseDe10p(c,x,yBas,h,coul='#e03131'){ c.fillStyle=coul; c.fillRect(x-h*.3,yBas-h,h*.6,h*.5); c.fillRect(x-h*.34,yBas-h*.52,h*.68,h*.14);
  c.fillStyle='#495057'; c.fillRect(x-h*.3,yBas-h*.4,h*.08,h*.4); c.fillRect(x+h*.22,yBas-h*.4,h*.08,h*.4); }
/* Une enceinte (x, yBas ; w) */
function enceinteDe10p(c,x,yBas,w){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,yBas-w*1.6,w,w*1.6,10); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x,yBas-w*1.1,w*.32,0,7); c.arc(x,yBas-w*.4,w*.2,0,7); c.fill(); c.fillStyle='#868e96'; c.beginPath(); c.arc(x,yBas-w*1.1,w*.12,0,7); c.fill(); }
/* Un rouleau de câble (centre x, y ; r) */
function rouleauDe10p(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(0,0,r*1.35,0,7); c.fill(); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.strokeStyle='#1c7ed6'; c.lineWidth=r*.11;
  for(let i=0;i<5;i++){ c.beginPath(); c.arc(0,0,r*(.38+i*.12),0,7); c.stroke(); }
  c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(0,0,r*.25,0,7); c.fill(); c.restore(); }
/* Un pack de 6 bouteilles d'eau (x, yBas ; w) ; bu = barré */
function packDe10p(c,x,yBas,w,{z=1,terne=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-8,-w*1.05-8,w+16,w*1.05+16,12); c.fill(); }
  c.globalAlpha=terne?.25:1; const bw=w/3;
  for(let i=0;i<3;i++){ const bx=-w/2+bw*i+bw/2; c.fillStyle='rgba(165,216,255,.9)'; c.strokeStyle='#1c7ed6'; c.lineWidth=2; c.beginPath(); c.roundRect(bx-bw*.38,-w,bw*.76,w,8); c.fill(); c.stroke();
    c.fillStyle='#1864ab'; c.fillRect(bx-bw*.16,-w-bw*.24,bw*.32,bw*.26); }
  c.fillStyle='#1c7ed6'; c.fillRect(-w/2,-w*.55,w,w*.25); ecrire(c,'6',0,-w*.42,w*.24,'#fff'); c.globalAlpha=1; c.restore(); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':9.455,'01-defi1':7.0,'02-methode':10.205,'03-defi2':12.9,'04-question':19.72,'04b-reponse':12.49,
    '05-question':19.03,'05b-reponse':8.005,'06-appris':9.67,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi1':1.2,'02-methode':1.2,'03-defi2':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,d1,me,d2,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCe=m0('Ce'), tConcert=m0('concert'), tNoe=m0('Noé'), tDefis0=m0('défis');
  const m1=(w,n=1)=>mot('01-defi1',w,n), tDefi1=m1('Défi'), t6_1=m1('Six'), t20_1=m1('vingt'), t6_1b=m1('Six',2), tFois1=m1('fois'), t20_1b=m1('vingt',2), t120_1=m1('cent');
  const m2=(w,n=1)=>mot('02-methode',w,n), tLis=m2('lis'), tDessine=m2('dessine'), tEtape=m2('étape'), tVerifie=m2('vérifie');
  const m3=(w,n=1)=>mot('03-defi2',w,n), tDefi2=m3('Défi'), t135=m3('Cent'), t120_3=m3('cent',2), t135b=m3('Cent',3), tMoins3=m3('moins'), t120_3b=m3('cent',4), t15=m3('quinze'), t15b=m3('quinze',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tCinqQ=mq1('cinq'), tTrenteQ=mq1('trente'), t80Q=mq1('quatre-vingts'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), t5r=mr1('Cinq'), tFoisR=mr1('fois'), t30r=mr1('trente'), t150r=mr1('cent'), t150rb=mr1('Cent',2), tMoinsR=mr1('moins'), t80r=mr1('quatre-vingts'), t70r=mr1('soixante-dix'), tA1=mr1('A');
  const mq2=(w,n=1)=>mot('05-question',w,n), t48Q=mq2('Quarante-huit'), tSixQ=mq2('six'), tBoivent=mq2('boivent'), tDeuxQ=mq2('deux'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), t48r=mr2('Quarante-huit'), tDiv=mr2('divisé'), t6r=mr2('six'), t8r=mr2('huit'), t8rb=mr2('Huit',2), tMoinsR2=mr2('moins'), t2r=mr2('deux'), t6rb=mr2('six',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tLisA=mA('lis'), tDessineA=mA('dessine'), tEtapeA=mA('étape'), tVerifieA=mA('vérifie');
  const finTitre=tCe-.08;

  function methode(c,T,ts,taille=56){ const L=['1. je lis deux fois','2. je dessine','3. étape par étape','4. je vérifie : c’est possible ?'];
    L.forEach((txt,i)=>{ if(T>=ts[i]) ecrire(c,txt,120,170+i*125,taille*zoom(T,ts[i],.4),i===3?CRAIE.ok:CRAIE.blanc,'left'); }); }
  /* 6 rangées de 20 chaises (2 groupes de 10 par rangée) */
  function chaises(c,T,t0,y0=250){ for(let r=0;r<6;r++){ const t=t0+r*.12; if(T<t) continue;
    for(let i=0;i<20;i++) chaiseDe10p(c,125+i*40+(i>=10?40:0),y0+r*72,58,['#e03131','#1c7ed6'][r%2]); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ methode(c,T,[tLisA,tDessineA,tEtapeA,tVerifieA]); tab.maj(); return; }
    if(T>=q2){ /* 48 bouteilles : 8 packs de 6 ; 2 packs bus */
      for(let i=0;i<8;i++){ const t=t48Q+i*.06; if(T<t) continue; const bu=i>=6&&T>=tBoivent;
        packDe10p(c,100+(i%4)*104,215+Math.floor(i/4)*140,86,{z:zoom(T,t,.4),terne:bu,lueur:T>=r2&&T>=t6rb&&!bu?.7:0});
        if(bu) croixE(c,100+(i%4)*104,172+Math.floor(i/4)*140,90,entreE(T,tDeuxQ,tDeuxQ+.5)); }
      if(T>=t48Q) pastilleDe10p(c,'48 bouteilles',250,420,52,{z:zoom(T,t48Q,.5)});
      if(T>=tSixQ) pastilleDe10p(c,'packs de 6',250,492,52,{z:zoom(T,tSixQ,.5)});
      if(T<r2){ if(T>=tDeuxQ) pastilleDe10p(c,'−2 packs',250,564,52,{z:zoom(T,tDeuxQ,.5),coul:'#ff8787'}); if(T>=tCombienQ2) ecrire(c,'?',250,660,90*zoom(T,tCombienQ2,.5),CRAIE.jaune); }
      else {
        if(T>=t48r) formuleE(c,T,250,580,['48','÷','6','=','8'],[t48r,tDiv,t6r,t8r,t8r],80,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
        if(T>=t8rb) formuleE(c,T,250,668,['8','−','2','=','6'],[t8rb,tMoinsR2,t2r,t6rb,t6rb],80,[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]);
      }
      tab.maj(); return; }
    if(T>=q1){ /* 5 rouleaux de 30 m ; 80 m utilisés */
      for(let i=0;i<5;i++){ const t=tCinqQ+i*.12; if(T>=t) rouleauDe10p(c,88+i*80,175,40,{z:zoom(T,t,.4),lueur:T>=r1&&T>=t5r&&T<t150rb?.7:0}); }
      if(T>=tTrenteQ) pastilleDe10p(c,'5 rouleaux de 30 m',250,270,48,{z:zoom(T,tTrenteQ,.5)});
      if(T>=t80Q) pastilleDe10p(c,'− 80 m',245,365,64,{z:zoom(T,t80Q,.5),coul:'#ff8787'});
      if(T<r1){ if(T>=tCombienQ1) ecrire(c,'?',245,530,140*zoom(T,tCombienQ1,.5),CRAIE.jaune); }
      else {
        if(T>=t5r) formuleE(c,T,245,490,['5','×','30','= ','150'],[t5r,tFoisR,t30r,t150r,t150r],76,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
        if(T>=t150rb) formuleE(c,T,245,590,['150','−','80','=','70'],[t150rb,tMoinsR,t80r,t70r,t70r],76,[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]);
        if(T>=tA1){ c.strokeStyle=CRAIE.jaune; c.lineWidth=4; c.beginPath(); c.roundRect(331,449,194,82,38); c.stroke(); ecrire(c,'A : 1re étape seulement',245,680,40*zoom(T,tA1,.4),CRAIE.gris); }
      }
      tab.maj(); return; }

    if(T<d1){ /* la salle : la scène, les projecteurs, les enceintes, Noé à sa table de mixage */
      c.fillStyle='#1b1340'; c.fillRect(0,0,1056,720);
      for(const [x,coul] of [[200,'rgba(255,212,59,.25)'],[528,'rgba(229,153,247,.22)'],[856,'rgba(116,192,252,.25)']]){ c.fillStyle=coul; c.beginPath(); c.moveTo(x-20,0); c.lineTo(x+20,0); c.lineTo(x+160,430); c.lineTo(x-160,430); c.closePath(); c.fill(); }
      c.fillStyle='#5c3d0a'; c.fillRect(0,430,1056,50); c.fillStyle='#343a40'; c.fillRect(0,480,1056,240);
      enceinteDe10p(c,110,430,110); enceinteDe10p(c,946,430,110);
      c.fillStyle='#495057'; c.beginPath(); c.roundRect(560,560,330,110,14); c.fill(); c.fillStyle='#212529'; c.fillRect(580,575,290,40);
      for(let i=0;i<8;i++){ c.fillStyle='#adb5bd'; c.fillRect(592+i*35,630,10,30); c.fillStyle=['#e03131','#fcc419','#51cf66'][i%3]; c.fillRect(588+i*35,628+(i*13)%22,18,8); }
      noeDe10p(c,470,700,.95,{T,bras:T>=tNoe&&T<tNoe+1.5?1:0});
      if(T>=tConcert) ecrire(c,'concert !',528,120,90*zoom(T,tConcert,.4),'#ffd43b');
      if(T>=tDefis0) pastilleDe10p(c,'défis',780,300,90,{z:zoom(T,tDefis0,.5),coul:'#e599f7'});
      tab.maj(); return; }
    if(T<me){ /* défi 1 : 6 rangées de 20 chaises */
      if(T>=tDefi1) ecrire(c,'défi 1',130,90,52,'#e599f7');
      chaises(c,T,t6_1);
      if(T>=t6_1) pastilleDe10p(c,'6 rangées',330,170,58,{z:zoom(T,t6_1,.5)});
      if(T>=t20_1) pastilleDe10p(c,'20 chaises',720,170,58,{z:zoom(T,t20_1,.5)});
      if(T>=t6_1b) formuleE(c,T,600,90,['6','×','20','=','120'],[t6_1b,tFois1,t20_1b,t120_1,t120_1],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T<d2){ methode(c,T,[tLis,tDessine,tEtape,tVerifie]); tab.maj(); return; }
    /* défi 2 : 135 spectateurs, 120 chaises ; deux barres */
    if(T>=tDefi2) ecrire(c,'défi 2',130,90,52,'#e599f7');
    const X0=150, U=5.6;
    if(T>=t135){ const u=entreE(T,t135,t135+.6); c.fillStyle='rgba(229,153,247,.3)'; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(X0,170,135*U*u,90,8); c.fill(); c.stroke();
      if(u>=1) ecrire(c,'135 spectateurs',X0+135*U/2,218,48,CRAIE.blanc); }
    if(T>=t120_3){ const u=entreE(T,t120_3,t120_3+.6); c.fillStyle='rgba(116,192,252,.3)'; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(X0,290,120*U*u,90,8); c.fill(); c.stroke();
      if(u>=1) ecrire(c,'120 chaises',X0+120*U/2,338,48,CRAIE.blanc); }
    if(T>=t15){ c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.roundRect(X0+120*U,290,15*U,90,8); c.stroke(); c.setLineDash([]); ecrire(c,'15',X0+127.5*U,338,46*zoom(T,t15,.4),CRAIE.jaune); }
    if(T>=t135b) formuleE(c,T,528,500,['135','−','120','=','15'],[t135b,tMoins3,t120_3b,t15,t15],96,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=t15b) ecrire(c,'15 chaises de plus !',528,630,64*zoom(T,t15b,.4),CRAIE.ok);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de mètres lui reste‑t‑il ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de packs reste‑t‑il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['150',tqa('A',2),tqa('cinquante')],['70',tqa('B'),tqa('soixante-dix')],['25',tqa('C'),tqa('vingt-cinq')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('5 × 30 = 150',[t5r,tFoisR,t30r,t150r,t150r]),phraseE('150 − 80 = 70',[t150rb,tMoinsR,t80r,t70r,t70r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['6',tqb('A'),tqb('six',2)],['8',tqb('B'),tqb('huit')],['46',tqb('C'),tqb('quarante-six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('48 ÷ 6 = 8',[t48r,tDiv,t6r,t8r,t8r]),phraseE('8 − 2 = 6',[t8rb,tMoinsR2,t2r,t6rb,t6rb])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-defi1')-.3,'Les<br>défis');
  return { clips,FIN,titre:'Les défis du concert',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,d1,me,d2,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t15b&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
