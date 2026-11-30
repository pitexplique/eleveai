/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 04 : « Les ampoules de l'électricienne » (micro ce2_probleme_deux_etapes), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-deux-etapes-paysage.json.
   200 ampoules (20 cartons de 10) ; 60 dans une école, puis 80 dans un gymnase : 200 − 60 = 140, 140 − 80 = 60 ;
   autre chemin : 60 + 80 = 140, 200 − 140 = 60.
   Questions : câble 120 m, + 50 m, − 90 m → A (80) ; prises 45 le matin, 25 de plus l'après-midi → C (115).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe4p(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Léa, l'électricienne (≈ 320 px de haut à s = 1) : combinaison bleue, casque jaune, ceinture à outils, tournevis */
function electricienneDe4(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-14,30,14,6); c.roundRect(4,-14,30,14,6); c.fill();
  c.fillStyle='#1864ab'; c.fillRect(-30,-120,26,108); c.fillRect(4,-120,26,108);
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-250,84,140,20); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-44,-132,88,16); c.fillStyle='#495057'; c.fillRect(20,-128,8,34); c.fillStyle='#e03131'; c.fillRect(-30,-128,10,26);
  c.fillStyle='#ffe066'; c.fillRect(-38,-210,76,10);
  c.strokeStyle='#1c7ed6'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-160); c.stroke();
  const a=-.4-1.3*bras+Math.sin(T*3)*.05*bras; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+Math.sin(a+1.6)*80,-235-Math.cos(a+1.6)*80); c.stroke(); c.lineCap='butt';
  const hx=38+Math.sin(a+1.6)*86, hy=-235-Math.cos(a+1.6)*86;
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(hx,hy,11,0,7); c.arc(-56,-156,11,0,7); c.fill();
  c.fillStyle='#fab005'; c.fillRect(hx-6,hy-34,12,26); c.fillStyle='#adb5bd'; c.fillRect(hx-2,hy-62,4,30);
  c.fillStyle='#8d5524'; c.fillRect(-10,-268,20,20); c.beginPath(); c.arc(0,-292,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(34,-292,12,22,.3,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-292,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-282,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(0,-302,40,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.fillRect(-50,-306,100,9); c.fillStyle='#e67700'; c.fillRect(-5,-342,10,40);
  c.restore(); }
/* Un carton de 10 ampoules (centre x, y ; largeur w) ; terne = déjà posé */
function cartonDe4(c,x,y,w,{z=1,terne=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), h=w*.8; c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-8,-h/2-8,w+16,h+16,12); c.fill(); }
  c.globalAlpha=terne?.22:1; c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,5); c.fill(); c.stroke();
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(0,-h*.12,w*.18,0,7); c.fill(); c.fillStyle='#868e96'; c.fillRect(-w*.08,h*.04,w*.16,h*.1);
  ecrire(c,'10',0,h*.32,h*.28,'#5c3d0a'); c.globalAlpha=1; c.restore(); }
/* La camionnette blanche, portes arrière ouvertes (le coffre : x0 + 30 → x0 + 330, yBas − 300 → yBas − 70) */
function camionnetteDe4(c,x0,yBas){ c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=5;
  c.beginPath(); c.roundRect(x0,yBas-330,370,280,16); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x0+370,yBas-250); c.lineTo(x0+440,yBas-250); c.lineTo(x0+480,yBas-170); c.lineTo(x0+480,yBas-50); c.lineTo(x0+370,yBas-50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(x0+385,yBas-236); c.lineTo(x0+432,yBas-236); c.lineTo(x0+462,yBas-176); c.lineTo(x0+385,yBas-176); c.closePath(); c.fill();
  c.fillStyle='#5c3d0a'; c.fillRect(x0+18,yBas-312,334,250);
  c.fillStyle='#fcc419'; c.fillRect(x0+374,yBas-120,104,14);
  for(const xr of [x0+90,x0+400]){ c.fillStyle='#212529'; c.beginPath(); c.arc(xr,yBas-40,40,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(xr,yBas-40,16,0,7); c.fill(); } }
/* Un bâtiment (école ou gymnase) : fenêtres qui s'allument (allume 0 → 1) */
function batimentDe4(c,x0,yBas,w,h,coul,{allume=0,toitRond=false,lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x0-14,yBas-h-60,w+28,h+74,20); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(x0,yBas-h,w,h); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); if(toitRond){ c.ellipse(x0+w/2,yBas-h,w/2+10,50,0,Math.PI,0); } else { c.moveTo(x0-14,yBas-h); c.lineTo(x0+w/2,yBas-h-60); c.lineTo(x0+w+14,yBas-h); } c.closePath(); c.fill();
  const nc=toitRond?3:2, nr=toitRond?2:3, fw=w/(nc*1.6);
  for(let i=0;i<nc;i++) for(let j=0;j<nr;j++){ const fx=x0+w*(i+.5)/nc-fw/2, fy=yBas-h+22+j*(h-70)/nr; const on=allume>=(i*nr+j+1)/(nc*nr);
    c.fillStyle=on?'#ffe066':'#495057'; c.fillRect(fx,fy,fw,(h-70)/nr-18); if(on){ c.fillStyle='rgba(255,224,102,.35)'; c.fillRect(fx-6,fy-6,fw+12,(h-70)/nr-6); } }
  c.fillStyle='#8a5a2b'; c.fillRect(x0+w/2-20,yBas-46,40,46); }
/* Un rouleau de câble (centre x, y ; rayon r) */
function rouleauDe4(c,x,y,r,{z=1,coul='#e8590c',lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(0,0,r*1.35,0,7); c.fill(); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.strokeStyle=coul; c.lineWidth=r*.11;
  for(let i=0;i<5;i++){ c.beginPath(); c.arc(0,0,r*(.38+i*.12),0,7); c.stroke(); }
  c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(0,0,r*.25,0,7); c.fill();
  c.strokeStyle=coul; c.lineWidth=r*.1; c.beginPath(); c.moveTo(r*.9,r*.3); c.quadraticCurveTo(r*1.4,r*.9,r*.9,r*1.15); c.stroke(); c.restore(); }
/* Une prise électrique (centre x, y ; côté w) */
function priseDe4p(c,x,y,w){ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-w/2,w,w,w*.18); c.fill(); c.stroke();
  c.fillStyle='#dee2e6'; c.beginPath(); c.arc(x,y,w*.34,0,7); c.fill(); c.fillStyle='#343a40'; for(const sx of [-1,1]){ c.beginPath(); c.arc(x+sx*w*.13,y,w*.06,0,7); c.fill(); } }

FILMS['deux-etapes']=function(outils){
  const DUR={'00-accroche':15.835,'01-etape1':5.7,'02-etape2':7.135,'03-autre':12.865,'04-question':21.34,'04b-reponse':14.26,
    '05-question':20.645,'05b-reponse':16.2,'06-appris':9.455,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1.2,'02-etape2':1.2,'03-autre':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,e1,e2,au,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tLea=m0('Léa'), t200=m0('deux'), tAmp0=m0('ampoules'), t60_0=m0('soixante'), tEcole0=m0('école'), t80_0=m0('quatre-vingts'), tGym0=m0('gymnase'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-etape1',w,n), tEt1=m1('Étape'), t200_1=m1('Deux'), tMoins1=m1('moins'), t60_1=m1('soixante'), t140_1=m1('cent');
  const m2=(w,n=1)=>mot('02-etape2',w,n), tEt2=m2('Étape'), tPars=m2('pars'), t140_2=m2('cent',2), tMoins2=m2('moins'), t80_2=m2('quatre-vingts'), t60_2=m2('soixante');
  const m3=(w,n=1)=>mot('03-autre',w,n), tAutre=m3('autre'), t60_3=m3('Soixante'), tPlus3=m3('plus'), t80_3=m3('quatre-vingts'), t140_3=m3('cent'),
    t200_3=m3('Deux'), tMoins3=m3('moins'), t140_3b=m3('cent',2), t60_3b=m3('soixante',2), tMeme=m3('Même');
  const mq1=(w,n=1)=>mot('04-question',w,n), t120Q=mq1('cent'), t50Q=mq1('cinquante'), t90Q=mq1('quatre-vingt-dix'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), t120r=mr1('cent'), tPlusR1=mr1('plus'), t50r=mr1('cinquante'), t170r=mr1('cent',2),
    t170rb=mr1('cent',3), tMoinsR1=mr1('moins'), t90r=mr1('quatre-vingt-dix'), t80r=mr1('quatre-vingts'), tB1=mr1('B');
  const mq2=(w,n=1)=>mot('05-question',w,n), tMatin=mq2('matin'), t45Q=mq2('quarante-cinq'), tAprem=mq2("L'après-midi"), t25Q=mq2('vingt-cinq'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), t45r=mr2('quarante-cinq'), tPlusR2=mr2('plus'), t25r=mr2('vingt-cinq'), t70r=mr2('soixante-dix'),
    t45rb=mr2('quarante-cinq',2), tPlusR2b=mr2('plus',2), t70rb=mr2('soixante-dix',2), t115r=mr2('cent'), tA2=mr2('A');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSavoir=mA('savoir'), tCalcule=mA('calcule'), tUnA=mA('un'), tSers=mA('sers'), tDeuxA=mA('deux');
  const finTitre=tJe-.08;

  /* les 20 cartons dans le coffre : 5 colonnes × 4 rangées ; 6 posés à l'école, puis 8 au gymnase */
  const VX=30, VY=640, CART=[]; for(let j=0;j<4;j++) for(let i=0;i<5;i++) CART.push([VX+58+i*64,VY-282+j*58]);
  const ECOLE=[0,1,2,3,4,5], GYM=[6,7,8,9,10,11,12,13];
  function decorDe4(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,600,1056,120); c.fillStyle='#adb5bd'; c.fillRect(0,640,1056,80);
    camionnetteDe4(c,VX,VY);
    const pose1=T>=e1&&T>=tMoins1, pose2=T>=e2&&T>=tMoins2, reste=T>=e2&&T>=t60_2&&T<au;
    CART.forEach(([x,y],k)=>{ const t=t200+k*.05; if(T<t) return; const terne=(pose1&&ECOLE.includes(k))||(pose2&&GYM.includes(k));
      cartonDe4(c,x,y,56,{z:T>=e1?1:zoom(T,t,.4),terne,lueur:reste&&!terne?.8:0}); });
    const ae=T>=e1?entreE(T,tMoins1,tMoins1+1.2):0, ag=T>=e2?entreE(T,tMoins2,tMoins2+1.2):0;
    batimentDe4(c,640,640,190,250,'#ffd8a8',{allume:ae,lueur:T<e1&&T>=tEcole0&&T<tEcole0+1.5?1:0});
    batimentDe4(c,860,640,180,210,'#d0bfff',{allume:ag,toitRond:true,lueur:T<e1&&T>=tGym0&&T<tGym0+1.5?1:0});
    electricienneDe4(c,560,690,.95,{T,bras:T>=tLea&&T<tLea+1.5?1:0});
  }
  /* question 1 : un rouleau de 120 m, un rouleau acheté de 50 m ; 90 m utilisés */
  function cable(c,T){
    if(T>=t120Q){ rouleauDe4(c,120,190,105,{z:zoom(T,t120Q,.4),lueur:T>=r1&&T>=t120r&&T<t170r?.7:0}); pastilleDe4p(c,'120 m',120,345,74,{z:zoom(T,t120Q,.5)}); }
    if(T>=t50Q){ rouleauDe4(c,340,210,70,{z:zoom(T,t50Q,.4),coul:'#2f9e44',lueur:T>=r1&&T>=t50r&&T<t170r?.7:0}); pastilleDe4p(c,'+ 50 m',340,345,74,{z:zoom(T,t50Q,.5),coul:CRAIE.ok}); }
    if(T>=t90Q){ const z=zoom(T,t90Q,.4); c.strokeStyle='#e8590c'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(40,430); c.bezierCurveTo(140,380,200,480,300,430); c.stroke(); c.lineCap='butt';
      pastilleDe4p(c,'− 90 m',400,430,74,{z,coul:'#ff8787'}); }
    if(T<r1){ if(T>=tCombienQ1) ecrire(c,'?',240,590,150*zoom(T,tCombienQ1,.5),CRAIE.jaune); }
    else {
      if(T>=t120r){ formuleE(c,T,245,530,['120','+','50','=','170'],[t120r,tPlusR1,t50r,t170r,t170r],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=t170rb){ formuleE(c,T,245,620,['170','−','90','=','80'],[t170rb,tMoinsR1,t90r,t80r,t80r],64,[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]); }
      if(T>=tB1) ecrire(c,'B : arrêté trop tôt !',245,694,42*zoom(T,tB1,.4),CRAIE.gris);
    }
  }
  /* question 2 : deux barres ; le matin 45, l'après-midi 45 et 25 de plus */
  function prises(c,T){ const X0=110, U=5, H=96;
    if(T>=tMatin){ priseDe4p(c,105,110,64); ecrire(c,'matin',150,110,48*zoom(T,tMatin,.4),CRAIE.blanc,'left'); }
    if(T>=t45Q){ c.fillStyle='rgba(116,192,252,.35)'; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(X0,150,45*U,H,8); c.fill(); c.stroke();
      ecrire(c,'45',X0+45*U/2,150+H/2+3,66*zoom(T,t45Q,.4)); }
    if(T>=tAprem){ priseDe4p(c,105,290,64); ecrire(c,'après-midi',150,290,48*zoom(T,tAprem,.4),CRAIE.blanc,'left');
      c.fillStyle='rgba(116,192,252,.35)'; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(X0,330,45*U,H,8); c.fill(); c.stroke();
      c.setLineDash([10,8]); c.beginPath(); c.moveTo(X0,246); c.lineTo(X0,330); c.moveTo(X0+45*U,246); c.lineTo(X0+45*U,330); c.stroke(); c.setLineDash([]);
      ecrire(c,'45',X0+45*U/2,330+H/2+3,66,CRAIE.blanc); }
    if(T>=t25Q){ const u=entreE(T,t25Q,t25Q+.6); c.fillStyle='rgba(105,219,124,.35)'; c.strokeStyle=CRAIE.ok; c.lineWidth=5; c.beginPath(); c.roundRect(X0+45*U,330,25*U*u,H,8); c.fill(); c.stroke();
      if(u>=1) ecrire(c,'25',X0+45*U+25*U/2,330+H/2+3,60,CRAIE.ok); ecrire(c,'de plus',X0+45*U+25*U/2,456,40*zoom(T,t25Q,.4),CRAIE.ok); }
    if(T<r2){ if(T>=tCombienQ2) ecrire(c,'journée : ?',245,580,80*zoom(T,tCombienQ2,.5),CRAIE.jaune); }
    else {
      if(T>=t45r){ formuleE(c,T,245,540,['45','+','25','=','70'],[t45r,tPlusR2,t25r,t70r,t70r],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=t45rb){ formuleE(c,T,245,630,['45','+','70','=','115'],[t45rb,tPlusR2b,t70rb,t115r,t115r],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tA2) ecrire(c,'A : l’après-midi seulement',245,700,38*zoom(T,tA2,.4),CRAIE.gris);
    }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* étape 1 → étape 2 */
      if(T>=tSavoir){ ecrire(c,'?',528,180,110*zoom(T,tSavoir,.4),CRAIE.jaune); ecrire(c,'d’abord',528,262,46*zoom(T,tSavoir,.4),CRAIE.jaune); }
      for(const [x,t,txt,sous,ts] of [[300,tUnA,'étape 1','je le calcule',tCalcule],[756,tDeuxA,'étape 2','je m’en sers',tSers]]){
        if(T>=ts) ecrire(c,sous,x,570,56*zoom(T,ts,.4),CRAIE.blanc);
        if(T>=t){ const z=zoom(T,t,.4); c.save(); c.translate(x,440); c.scale(Math.min(1.1,z),Math.min(1.1,z)); c.fillStyle='rgba(255,212,59,.18)'; c.strokeStyle=CRAIE.jaune; c.lineWidth=7;
          c.beginPath(); c.roundRect(-170,-62,340,124,30); c.fill(); c.stroke(); ecrire(c,txt,0,4,72,CRAIE.jaune); c.restore(); } }
      if(T>=tDeuxA){ const u=entreE(T,tDeuxA,tDeuxA+.5); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=8; c.beginPath(); c.moveTo(482,440); c.lineTo(482+90*u,440); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(586,440); c.lineTo(562,424); c.lineTo(562,456); c.closePath(); c.fill(); } }
      tab.maj(); return; }
    if(T>=q2){ prises(c,T); tab.maj(); return; }
    if(T>=q1){ cable(c,T); tab.maj(); return; }

    decorDe4(c,T);
    if(T<e1){
      if(T>=t200) pastilleDe4p(c,'200',215,70,96,{z:zoom(T,t200,.5)});
      if(T>=t60_0) pastilleDe4p(c,'60',735,70,96,{z:zoom(T,t60_0,.5),coul:'#ff8787'});
      if(T>=t80_0) pastilleDe4p(c,'80',950,70,96,{z:zoom(T,t80_0,.5),coul:'#ff8787'});
      if(T>=tCombien0) ecrire(c,'?',420,80,120*zoom(T,tCombien0,.5),'#e8590c');
    } else {
      bandeauE(c,528,100,1040,190,1);
      if(T<au){
        if(T>=tEt1) ecrire(c,'étape 1',140,55,44,CRAIE.jaune);
        formuleE(c,T,580,55,['200','−','60','= ','140'],[t200_1,tMoins1,t60_1,t140_1,t140_1],70,[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]);
        if(T>=e2){ if(T>=tEt2) ecrire(c,'étape 2',140,145,44,CRAIE.jaune);
          if(T>=tPars){ const u=entreE(T,tPars,tPars+.4); c.save(); c.globalAlpha=u; c.strokeStyle=CRAIE.jaune; c.lineWidth=6; for(const [x,y,w] of [[781,55,170],[396,145,166]]){ c.beginPath(); c.roundRect(x-w/2,y-42,w,84,40); c.stroke(); } c.restore(); }
          formuleE(c,T,580,145,['140 ','−','80','=','60'],[t140_2,tMoins2,t80_2,t60_2,t60_2],70,[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]); }
      } else {
        if(T>=tAutre) ecrire(c,'autre façon',150,55,40,CRAIE.jaune);
        formuleE(c,T,580,55,['60','+','80','=','140'],[t60_3,tPlus3,t80_3,t140_3,t140_3],70,['#ff8787',CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]);
        formuleE(c,T,580,145,['200','−','140','=','60'],[t200_3,tMoins3,t140_3b,t60_3b,t60_3b],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
        if(T>=tMeme) pastilleDe4p(c,'même réponse !',790,262,70,{z:zoom(T,tMeme,.4),coul:CRAIE.ok});
      }
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de mètres lui reste‑t‑il ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de prises dans la journée ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['80',tqa('A',2),tqa('quatre-vingts')],['170',tqa('B'),tqa('soixante-dix')],['260',tqa('C'),tqa('soixante')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('120 + 50 = 170',[t120r,tPlusR1,t50r,t170r,t170r]),phraseE('170 − 90 = 80',[t170rb,tMoinsR1,t90r,t80r,t80r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['70',tqb('A'),tqb('soixante-dix')],['90',tqb('B'),tqb('quatre-vingt-dix')],['115',tqb('C'),tqb('quinze')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('45 + 25 = 70',[t45r,tPlusR2,t25r,t70r,t70r]),phraseE('45 + 70 = 115',[t45rb,tPlusR2b,t70rb,t115r,t115r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-etape2')-.3,'Deux<br>étapes');
  return { clips,FIN,titre:"Les ampoules de l'électricienne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,e1,e2,au,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tMeme&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
