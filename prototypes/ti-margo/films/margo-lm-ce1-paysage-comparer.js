/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 05 : « Les barres du forgeron » (micro ce1_longueur_comparer), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-comparer-paysage.json.
   Bastien, le forgeron, cherche la barre la plus longue : même unité, je compare les nombres (5 m > 3 m) ; le piège 90 cm / 1 m :
   je mets tout en centimètres, 100 cm > 90 cm. Les barres sont dessinées à la bonne proportion.
   Questions : 7 m, 2 m, 4 m → A ; 95 cm ou 1 m → C (1 m).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp5=' ';
/* Bastien, le forgeron : grand tablier de cuir, gants, marteau ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function forgeronLmp5E(c,x,yBas,s=1,{T=0,frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#495057'; c.fillRect(-30,-140,26,130); c.fillRect(4,-140,26,130);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-38,-18,36,18,6); c.roundRect(2,-18,36,18,6); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=20; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-58,-150); c.stroke();
  const a=1.2+frappe*.6*Math.sin(T*7), hx=38+84*Math.sin(a), hy=-235+84*Math.cos(a);
  c.beginPath(); c.moveTo(38,-235); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(-58,-146,15,0,7); c.arc(hx,hy,15,0,7); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+14,hy-60); c.stroke(); c.fillStyle='#343a40'; c.fillRect(hx-14,hy-82,52,26);
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-44,-258,88,128,16); c.fill();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-222,80,190,[6,6,14,14]); c.fill(); c.stroke();
  c.strokeStyle='#5c3a1e'; c.beginPath(); c.moveTo(-40,-222); c.lineTo(-22,-258); c.moveTo(40,-222); c.lineTo(22,-258); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-292,37,0,7); c.fill();
  c.fillStyle='#7a4a2a'; c.beginPath(); c.arc(0,-300,38,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.ellipse(0,-262,28,14,0,0,Math.PI); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-294,4,5,0,0,7); c.fill(); }
  c.restore(); }
/* L'enclume : (x, yBas), s */
function enclumeLmp5E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#8a5a2b'; c.fillRect(-50,-90,100,90);
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-30,-90); c.lineTo(30,-90); c.lineTo(40,-130); c.lineTo(110,-130); c.lineTo(110,-160); c.lineTo(-80,-160); c.quadraticCurveTo(-150,-160,-170,-140); c.quadraticCurveTo(-100,-130,-50,-130); c.closePath(); c.fill();
  c.fillStyle='rgba(255,255,255,.2)'; c.fillRect(-70,-158,170,8); c.restore(); }
/* Le feu de la forge : (x, yBas), w */
function feuLmp5E(c,x,yBas,w,T=0){ c.fillStyle='#495057'; c.fillRect(x-w/2,yBas-120,w,120); c.fillStyle='#343a40'; c.fillRect(x-w/2-10,yBas-130,w+20,16);
  for(const [u,k,coul] of [[-.25,1,'#e8590c'],[.05,1.2,'#fd7e14'],[.3,.9,'#e8590c'],[0,.7,'#ffd43b']]){ const h=(80+20*Math.sin(T*6+u*9))*k;
    c.fillStyle=coul; c.beginPath(); c.moveTo(x+u*w-30,yBas-125); c.quadraticCurveTo(x+u*w-20,yBas-125-h*.6,x+u*w,yBas-125-h); c.quadraticCurveTo(x+u*w+20,yBas-125-h*.6,x+u*w+30,yBas-125); c.fill(); } }
/* Une barre de fer couchée de x à x + L, son milieu en y */
function barreLmp5E(c,x,y,L,{h=36,lueur=0,pale=0}={}){ c.save(); c.globalAlpha=1-.6*pale;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(x-14,y-h/2-14,L+28,h+28,14); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y-h/2,L,h,6); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x+6,y-h*.32,L-12,h*.2); c.fillStyle='#495057'; c.fillRect(x,y-h/2,8,h); c.fillRect(x+L-8,y-h/2,8,h); c.restore(); }
/* La forge : murs de pierre sombre, sol de terre battue */
function forgeLmp5E(c){ c.fillStyle='#5c3a1e'; c.fillRect(-170,0,1396,720); c.fillStyle='rgba(255,255,255,.07)';
  for(let j=0;j<8;j++) for(let i=0;i<16;i++){ c.beginPath(); c.roundRect(-170+i*92+(j%2)*46,j*72+6,84,62,14); c.fill(); }
  c.fillStyle='#a0522d'; c.fillRect(-170,580,1396,140); c.fillStyle='#7a3e0e'; c.fillRect(-170,580,1396,10); }
function fondClairLmp5E(c){ c.fillStyle='#fff4e6'; c.fillRect(-170,0,1396,720); c.fillStyle='#e9ecef'; c.fillRect(-170,600,1396,120); }

FILMS['comparer']=function(outils){
  const DUR={'00-accroche':8.725,'01-meme-unite':7.88,'02-piege':9.21,'03-convertir':10.53,'04-question':12.475,'04b-reponse':6.82,
    '05-question':13.22,'05b-reponse':7.88,'06-appris':7.43,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-meme-unite':1.2,'02-piege':1.4,'03-convertir':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mu,pg,cv,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBastien0=m0('Bastien'), tPortail0=m0('portail'), tBarre0=m0('barre'), tLongue0=m0('longue');
  const m1=(w,n=1)=>mot('01-meme-unite',w,n), tUnite1=m1('unité'), tNombres1=m1('nombres'), tCinq1=m1('Cinq'), tTrois1=m1('trois');
  const m2=(w,n=1)=>mot('02-piege',w,n), tAtt2=m2('attention'), t90a=m2('Quatre-vingt-dix'), tM2=m2('mètre'), t90b=m2('Quatre-vingt-dix',2), tGrand2=m2('grand'), tUn2=m2('un',2), tPourtant2=m2('pourtant');
  const m3=(w,n=1)=>mot('03-convertir',w,n), tCm3=m3('centimètres'), tMetre3=m3('mètre'), tCent3=m3('cent'), tCent3b=m3('cent',2), tPlus3=m3('plus'), t90c=m3('quatre-vingt-dix'), tLongue3=m3('longue');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBarreQ1=mq1('barre');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tSept1=mr1('Sept');
  const mq2=(w,n=1)=>mot('05-question',w,n), t95Q2=mq2('quatre-vingt-quinze'), tMetreQ2=mq2('mètre');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCent2=mr2('cent'), tCent2b=mr2('Cent',2), tPlus2=mr2('plus'), t95b=mr2('quatre-vingt-quinze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tUniteA=mA('unité'), tNombresA=mA('nombres');
  const finTitre=Math.max(tBastien0-.08,3); /* le titre et la ceinture restent au moins 3 s */
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      c.fillStyle='#fff9db'; c.fillRect(-170,0,1396,720);
      if(T>=tUniteA){ etiquetteME(c,'même unité',528,170,92,{z:zz(T,tUniteA),coul:'#1864ab'});
        bandeauE(c,528,350,780,160,1); ecrire(c,`1${NBp5}m = 100${NBp5}cm`,528,354,100,CRAIE.ok); }
      if(T>=tNombresA) etiquetteME(c,'je compare les nombres',528,550,84,{z:zz(T,tNombresA),coul:'#c92a2a'});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 95 cm ou 1 m ? (1 m = 400 px) */
      fondClairLmp5E(c); const x0=-60, M=480, enR=T>=r2;
      barreLmp5E(c,x0,200,.95*M,{h:44,pale:enR&&T>=tC2?1:0});
      barreLmp5E(c,x0,400,M,{h:44,lueur:enR&&T>=tC2?1:0});
      repereME(c,x0+.95*M,150,460,1,'#e8590c'); repereME(c,x0+M,350,460,1,'#e8590c');
      if(T>=t95Q2) ecrire(c,'95',40,120,96*zz(T,t95Q2),'#c92a2a');
      if(T>=t95Q2) ecrire(c,'cm',140,132,52,'#c92a2a');
      if(T>=tMetreQ2) etiquetteME(c,`1${NBp5}m`,60,320,58,{z:zz(T,tMetreQ2)});
      if(enR&&T>=tCent2){ bandeauE(c,215,527,600,100,1); ecrire(c,`1${NBp5}m = 100${NBp5}cm`,215,531,64*zz(T,tCent2),'#74c0fc'); }
      if(enR&&T>=tCent2b){ bandeauE(c,215,637,600,100,1); ecrire(c,`100${NBp5}cm`,68,641,62,'#74c0fc');
        if(T>=tPlus2) ecrire(c,'>',212,641,66*zz(T,tPlus2),CRAIE.ok); if(T>=t95b) ecrire(c,`95${NBp5}cm`,350,641,62*zz(T,t95b),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois barres à la bonne taille (1 m = 55 px) */
      fondClairLmp5E(c); const M=62, x0=0, enR=T>=r1;   /* GRANDES barres dans la zone visible (x -100 à 535) : 1 m = 62 px, 7 m = 434 */
      [[7,150],[2,345],[4,540]].forEach(([n,y],i)=>{ const tp=q1+.3+i*.15; if(T<tp) return;
        barreLmp5E(c,x0,y,n*M,{h:64,lueur:enR&&T>=tA1&&i===0?1:0,pale:enR&&T>=tA1&&i!==0?1:0});
        rondNombreE(c,'ABC'[i],-55,y,42,{z:zz(T,tp),coul:enR&&T>=tA1&&i===0?CRAIE.ok:CRAIE.jaune});
        etiquetteME(c,`${n}${NBp5}m`,Math.max(x0+n*M/2,80),y-82,58,{z:zz(T,tp)}); });
      if(enR&&T>=tSept1){ bandeauE(c,300,650,400,90,1); ecrire(c,'7 > 4 > 2',300,654,60*zz(T,tSept1),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=cv){ /* je mets tout en centimètres : 100 cm > 90 cm */
      fondClairLmp5E(c); const x0=110, M=800;
      barreLmp5E(c,x0,260,.9*M,{h:50});
      barreLmp5E(c,x0,430,M,{h:50,lueur:T>=tLongue3?1:0});
      repereME(c,x0+.9*M,210,500,1,'#e8590c'); repereME(c,x0+M,380,500,1,'#e8590c');
      etiquetteME(c,`90${NBp5}cm`,x0+.45*M,196,58);
      etiquetteME(c,T>=tCent3?`100${NBp5}cm`:`1${NBp5}m`,x0+.5*M,360,58,{z:T>=tCent3?zz(T,tCent3):1,lueur:T>=tCent3?1:0});
      if(T>=tMetre3){ bandeauE(c,300,66,500,100,1); ecrire(c,`1${NBp5}m = 100${NBp5}cm`,300,70,62*zz(T,tMetre3),'#74c0fc'); }
      if(T>=tCent3b){ bandeauE(c,528,620,640,120,1); ecrire(c,`100${NBp5}cm`,350,624,74,'#74c0fc');
        if(T>=tPlus3) ecrire(c,'>',520,624,80*zz(T,tPlus3),CRAIE.ok); if(T>=t90c) ecrire(c,`90${NBp5}cm`,690,624,74*zz(T,t90c),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=pg){ /* le piège : 90 cm ou 1 m ? (1 m = 800 px) */
      fondClairLmp5E(c); const x0=110, M=800;
      if(T>=t90a){ barreLmp5E(c,x0,260,.9*M,{h:50}); ecrire(c,'90',x0+.45*M-50,180,110*zz(T,t90a),'#c92a2a'); ecrire(c,'cm',x0+.45*M+70,194,56,'#c92a2a'); }
      if(T>=tM2){ barreLmp5E(c,x0,430,M,{h:50}); etiquetteME(c,`1${NBp5}m`,x0+.5*M,360,58,{z:zz(T,tM2)}); }
      if(T>=tAtt2&&T<t90a) etiquetteME(c,'Attention !',528,330,80,{z:zz(T,tAtt2),coul:'#c92a2a'});
      if(T>=t90b){ bandeauE(c,400,600,420,120,1); ecrire(c,'90',300,604,80,CRAIE.blanc); if(T>=tGrand2) ecrire(c,'>',400,604,80*zz(T,tGrand2),'#ffa94d'); if(T>=tUn2) ecrire(c,'1',490,604,80*zz(T,tUn2),CRAIE.blanc); }
      if(T>=tPourtant2) rondNombreE(c,'?',800,600,62,{z:zz(T,tPourtant2),coul:'#e8590c'});
      tab.maj(); return; }

    if(T>=mu){ /* même unité : je compare les nombres (1 m = 170 px) */
      fondClairLmp5E(c); const x0=90, M=170;
      barreLmp5E(c,x0,240,3*M,{h:50,lueur:0}); etiquetteME(c,`3${NBp5}m`,x0+1.5*M,170,60);
      barreLmp5E(c,x0,430,5*M,{h:50,lueur:T>=tCinq1?1:0}); etiquetteME(c,`5${NBp5}m`,x0+2.5*M,360,60,{lueur:T>=tCinq1?1:0});
      if(T>=tUnite1) etiquetteME(c,'même unité : m',780,170,52,{z:zz(T,tUnite1),fond:'#e7f5ff'});
      if(T>=tCinq1){ bandeauE(c,528,610,560,120,1); ecrire(c,`5${NBp5}m`,380,614,80,CRAIE.ok); if(T>=tTrois1-.6) ecrire(c,'>',528,614,80*zz(T,tTrois1-.6),CRAIE.blanc); if(T>=tTrois1) ecrire(c,`3${NBp5}m`,680,614,80*zz(T,tTrois1),CRAIE.blanc); }
      tab.maj(); return; }

    /* la forge : le feu, l'enclume, Bastien, le râtelier de barres étiquetées */
    forgeLmp5E(c); feuLmp5E(c,90,580,230,T); enclumeLmp5E(c,420,590,1.2);
    c.fillStyle='#8a5a2b'; c.fillRect(560,150,14,430); c.fillRect(1075,150,14,430);
    /* les barres du râtelier À L'ÉCHELLE : 1 m = 62 px (90 cm = 56, 3 m = 186, 5 m = 310) */
    /* 2e relecture : l'étiquette se pose APRÈS le bout de sa barre (la barre de 90 cm se voit en entier) */
    [['3 m',180,3],['90 cm',270,.9],['1 m',360,1],['5 m',450,5]].forEach(([s,y,n],i)=>{ const L=62*n, t=s.replace(' ',NBp5); barreLmp5E(c,600,y,L,{h:44});
      c.font='800 52px "Segoe UI"'; const hw=(c.measureText(t).width+52*.8)/2; etiquetteME(c,t,600+L+18+hw,y,52,{}); });
    forgeronLmp5E(c,240,705,1.6,{T,frappe:T<tPortail0+.6?1:0});
    if(T>=tLongue0) etiquetteME(c,'la plus longue ?',790,90,56,{z:zz(T,tLongue0),fond:'#fff4e6'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Quelle barre'),qa(`est la plus longue${NBp5}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBp5}!`)];
  qb('Question !'); const phrase2=[qb('Quelle barre'),qb(`est la plus longue${NBp5}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBp5}!`)];
  ra(`Réponse A${NBp5}!`); const rep1=[ra(`Même unité${NBp5}:`),ra('je compare'),ra('les nombres.'),ra('Sept est le plus grand.')];
  rb(`Réponse C${NBp5}!`); const rep2=[rb("Un mètre, c'est"),rb('cent centimètres.'),rb("Cent, c'est plus"),rb('que'),rb('quatre-vingt-quinze.')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`7${NBp5}m`,tqa('A'),tqa('mètres')],[`2${NBp5}m`,tqa('B'),tqa('mètres',2)],[`4${NBp5}m`,tqa('C'),tqa('mètres',3)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`95${NBp5}cm`,tqb('A'),tqb('centimètres')],['pareil',tqb('B'),tqb('pareil')],[`1${NBp5}m`,tqb('C'),tqb('mètre')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-piege')-.4,'90 cm<br>ou 1 m ?');
  return { clips,FIN,titre:'Les barres du forgeron',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mu,pg,cv,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=pg&&T<cv)?g.reflechit():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
