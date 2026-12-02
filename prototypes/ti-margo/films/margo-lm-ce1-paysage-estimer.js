/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 07 : « Les vases de la potière » (micro ce1_longueur_estimer), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-estimer-paysage.json.
   Awa, la potière : estimer, c'est trouver à peu près, sans mesurer. Le bol fait à peu près une main (10 cm) ;
   la grande jarre arrive à sa taille (1 m) ; un vase de 30 m, plus haut qu'une maison : impossible.
   Questions : la tasse → B (8 cm) ; la grande table → C (2 m, deux grands pas).
   ⚠ « à peu près » se normalise en « a » : le choix A de la question 1 est le 2e « A ». Dessins des questions à x < 480. Ceinture blanche.
   ============================================================ */

const PEAU_LM7='#8d5524', ARGILE_LM7='#c0703a', ARGILE_F_LM7='#8a4b22';
/* Awa, la potière : foulard orange, tablier brun taché d'argile ; (x, yBas) = les pieds ; tend (0 → 1) tend le bras droit */
function potiereLm7PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.strokeStyle='#f76707'; c.lineWidth=17; c.lineCap='round';
  const a=.35+tend*1.1+Math.sin(T*2.2)*.05, hx=38+82*Math.sin(a), hy=-232+82*Math.cos(a);
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-56,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU_LM7; c.beginPath(); c.arc(-56,-148,10,0,7); c.arc(hx,hy,10,0,7); c.fill();
  c.fillStyle='#f76707'; c.strokeStyle='#c2410c'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  /* le tablier, taché d'argile */
  c.fillStyle='#a47148'; c.beginPath(); c.roundRect(-34,-215,68,118,10); c.fill();
  c.fillStyle=ARGILE_LM7; for(const [dx,dy,r] of [[-14,-170,7],[12,-140,9],[-4,-120,6]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle=PEAU_LM7; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  /* le foulard */
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,38,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(30,-316,16,11,.6,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; for(const dx of [-20,0,20]){ c.beginPath(); c.arc(dx,-312,4,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#ffc9c9'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le tour de potier qui tourne, une poterie dessus ; (x, yBas) */
function tourLm7PE(c,x,yBas,T){ c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-70,yBas-110,140,110,14); c.fill();
  c.fillStyle='#495057'; c.fillRect(x-10,yBas-140,20,32);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-142,105,20,0,0,7); c.fill(); c.stroke();
  c.fillStyle=ARGILE_LM7; c.strokeStyle=ARGILE_F_LM7; c.beginPath(); c.moveTo(x-40,yBas-146); c.quadraticCurveTo(x-58,yBas-210,x-24,yBas-246); c.lineTo(x+24,yBas-246); c.quadraticCurveTo(x+58,yBas-210,x+40,yBas-146); c.closePath(); c.fill(); c.stroke();
  /* les traits qui tournent */
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; const d=(T*90)%40;
  for(let k=0;k<2;k++){ const yy=yBas-160-((d+k*20)%40)*1.9; c.beginPath(); c.moveTo(x-34,yy); c.lineTo(x+34,yy); c.stroke(); } }
/* Un bol en terre cuite : (x, yBas), w = la largeur */
function bolLm7PE(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; w*=Math.min(1.15,z); const h=w*.5;
  if(lueur>0) lueurE(c,x,yBas-h/2,w*.75,h*.95,lueur);
  c.fillStyle=ARGILE_LM7; c.strokeStyle=ARGILE_F_LM7; c.lineWidth=5;
  c.beginPath(); c.moveTo(x-w/2,yBas-h); c.quadraticCurveTo(x-w/2,yBas,x-w*.18,yBas); c.lineTo(x+w*.18,yBas); c.quadraticCurveTo(x+w/2,yBas,x+w/2,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e8a87c'; c.beginPath(); c.ellipse(x,yBas-h,w/2,h*.16,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#ffd8a8'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w*.4,yBas-h*.55); c.quadraticCurveTo(x,yBas-h*.42,x+w*.4,yBas-h*.55); c.stroke(); }
/* Un vase (ou la grande jarre) : (x, yBas), h = la hauteur */
function vaseLm7PE(c,x,yBas,h,{coul=ARGILE_LM7,bord=ARGILE_F_LM7,z=1,lueur=0,raie='#ffd8a8'}={}){ if(z<=0) return; h*=Math.min(1.15,z); const w=h*.62;
  if(lueur>0) lueurE(c,x,yBas-h/2,w*.8,h*.62,lueur);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=Math.max(3,h*.018);
  c.beginPath(); c.moveTo(x-w*.22,yBas-h); c.lineTo(x-w*.18,yBas-h*.82); c.bezierCurveTo(x-w*.62,yBas-h*.62,x-w*.55,yBas-h*.08,x-w*.22,yBas);
  c.lineTo(x+w*.22,yBas); c.bezierCurveTo(x+w*.55,yBas-h*.08,x+w*.62,yBas-h*.62,x+w*.18,yBas-h*.82); c.lineTo(x+w*.22,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=raie; c.lineWidth=Math.max(3,h*.03); c.beginPath(); c.moveTo(x-w*.42,yBas-h*.5); c.quadraticCurveTo(x,yBas-h*.42,x+w*.42,yBas-h*.5); c.stroke(); }
/* Une tasse avec son anse : (x, yBas), h = la hauteur */
function tasseLm7PE(c,x,yBas,h,{z=1,lueur=0}={}){ if(z<=0) return; h*=Math.min(1.15,z); const w=h*.9;
  if(lueur>0) lueurE(c,x,yBas-h/2,w*.9,h*.8,lueur);
  c.strokeStyle='#1864ab'; c.lineWidth=Math.max(4,h*.08); c.beginPath(); c.arc(x+w/2,yBas-h*.55,h*.24,-Math.PI/2,Math.PI/2); c.stroke();
  c.fillStyle='#74c0fc'; c.lineWidth=Math.max(3,h*.03); c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.42,yBas); c.lineTo(x-w*.42,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; c.beginPath(); c.arc(x,yBas-h*.5,h*.14,0,7); c.fill(); }
/* Une main ouverte, doigts en haut : (x, yBas) = le bas du poignet, h = la hauteur du poignet au bout du majeur */
function mainLm7PE(c,x,yBas,h,{z=1}={}){ if(z<=0) return; h*=Math.min(1.15,z); const u=h/100;
  c.fillStyle='#f1c27d'; c.strokeStyle='#a0703c'; c.lineWidth=Math.max(3,u*2.5);
  c.beginPath(); c.roundRect(x-20*u,yBas-14*u,40*u,16*u,4*u); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(x-26*u,yBas-56*u,52*u,46*u,14*u); c.fill(); c.stroke();
  [[-19,30],[-6.5,44],[6.5,40],[19,32]].forEach(([dx,L])=>{ c.beginPath(); c.roundRect(x+dx*u-6*u,yBas-50*u-L*u,12*u,L*u+12*u,6*u); c.fill(); c.stroke(); });
  c.save(); c.translate(x-26*u,yBas-36*u); c.rotate(-.7); c.beginPath(); c.roundRect(-30*u,-6*u,32*u,13*u,6.5*u); c.fill(); c.stroke(); c.restore(); }
/* La grande table de travail couverte d'argile : (x, yHaut), w = la longueur */
function tableLm7PE(c,x,yHaut,w,{lueur=0}={}){ const x0=x-w/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x0-16,yHaut-56,w+32,90,18); c.fill(); }
  c.fillStyle='#6b3a10'; c.fillRect(x0+20,yHaut+24,26,200); c.fillRect(x0+w-46,yHaut+24,26,200);
  c.fillStyle='#a0522d'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,yHaut,w,28,8); c.fill(); c.stroke();
  c.fillStyle=ARGILE_LM7; c.strokeStyle=ARGILE_F_LM7; c.lineWidth=3;
  for(const [k,r] of [[.16,26],[.42,20],[.7,30]]){ c.beginPath(); c.ellipse(x0+w*k,yHaut-r*.55,r*1.3,r*.7,0,0,7); c.fill(); c.stroke(); }
  bolLm7PE(c,x0+w*.88,yHaut,48); }
/* Une empreinte de grand pas */
function pasLm7PE(c,x,y,s=1,coul='#495057',a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle=coul;
  c.beginPath(); c.ellipse(0,0,13,22,0,0,7); c.fill(); for(let i=0;i<4;i++){ c.beginPath(); c.arc(-9+i*6,-28+Math.abs(i-1.5)*2,4.5,0,7); c.fill(); } c.restore(); }
/* L'atelier : le mur, le sol, une étagère de poteries */
function atelierLm7PE(c,{etagere=true}={}){ c.fillStyle='#fff4e6'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#e9c8a0'; c.fillRect(-170,600,1396,160); c.fillStyle='#d4a373'; c.fillRect(-170,596,1396,8);
  if(etagere){ etagereE(c,560,250,560); etagereE(c,560,430,560);
    bolLm7PE(c,610,250,70); vaseLm7PE(c,710,250,110); bolLm7PE(c,810,250,60); vaseLm7PE(c,900,250,140,{coul:'#e8a87c'}); bolLm7PE(c,1050,250,74);
    vaseLm7PE(c,640,430,120,{coul:'#e8a87c'}); bolLm7PE(c,760,430,64); vaseLm7PE(c,860,430,100); bolLm7PE(c,960,430,60); } }

FILMS['estimer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.615,'01-estimer':7.905,'02-jarre':4.27,'03-possible':8.63,'04-question':13.515,'04b-reponse':6.56,
    '05-question':13.155,'05b-reponse':5.49,'06-appris':7.365,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-estimer':1.2,'02-jarre':1.2,'03-possible':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,es,ja,po,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); } /* « Ce que tu as appris » centré sur le tableau, au-dessus de son cadre */
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;margin-left:52px!important;margin-right:52px!important;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAwa0=m0('Awa'), tBols0=m0('bols'), tVases0=m0('vases'), tRegle0=m0('règle'), tTaille0=m0('taille');
  const m1=(w,n=1)=>mot('01-estimer',w,n), tEst1=m1('Estimer'), tPres1=m1('près'), tBol1=m1('bol'), tMain1=m1('main'), tDix1=m1('dix');
  const m2=(w,n=1)=>mot('02-jarre',w,n), tJarre2=m2('jarre'), tTaille2=m2('taille'), tUn2=m2('un'), tMetre2=m2('mètre');
  const m3=(w,n=1)=>mot('03-possible',w,n), tPoss3=m3('possible'), tVase3=m3('vase'), tTrente3=m3('trente'), tMaison3=m3('maison'), tImp3=m3('Impossible');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTasseQ1=mq1('tasse'), tHautQ1=mq1('haut');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tTasse1r=mr1('tasse'), tMain1r=mr1('main'), tHuit1r=mr1('huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tLongQ2=mq2('longueur'), tTableQ2=mq2('table');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDeux2r=mr2('deux'), tPas2r=mr2('pas'), tDeux2rb=mr2('deux',2), tMetres2r=mr2('mètres');
  const mA=(w,n=1)=>mot('06-appris',w,n), tEstA=mA('Estimer'), tPresA=mA('près'), tReperesA=mA('repères'), tPossA=mA('possible');
  const finTitre=tAwa0-.08;

  const ORANGE='#e67700';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tEstA) ecrire(c,'estimer = à peu près',528,250,84*zoom(T,tEstA,.4),CRAIE.jaune);
      if(T>=tReperesA){ const z=zoom(T,tReperesA,.45); mainLm7PE(c,400,530,200,{z}); pasLm7PE(c,600,430,3.2*Math.min(1.1,z),CRAIE.blanc,.2); pasLm7PE(c,720,490,3.2*Math.min(1.1,z),CRAIE.blanc,.2); }
      if(T>=tPossA) ecrire(c,`est-ce possible${NBSP}?`,528,630,76*zoom(T,tPossA,.4),'#8ce99a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la grande table d'Awa */
      atelierLm7PE(c,{etagere:false}); const enR=T>=r2, TX=235, TY=380, TW=500;
      if(T>=tTableQ2-.3) tableLm7PE(c,TX,TY,TW,{lueur:enR&&T>=tMetres2r?.8:0});
      if(T>=tLongQ2){ const u=entreE(T,tLongQ2,tLongQ2+.6), x0=TX-TW/2, y=190; c.strokeStyle=ORANGE; c.lineWidth=8;
        c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+TW*u,y); c.stroke();
        if(u>=1){ c.fillStyle=ORANGE; for(const [xx,sg] of [[x0,1],[x0+TW,-1]]){ c.beginPath(); c.moveTo(xx,y); c.lineTo(xx+sg*28,y-17); c.lineTo(xx+sg*28,y+17); c.closePath(); c.fill(); } } }
      if(!enR){ if(T>=tLongQ2+.4) rondNombreE(c,'?',TX,105,56,{z:zoom(T,tLongQ2+.4,.5),coul:ORANGE}); }
      else {
        /* deux grands pas le long de la table */
        for(let k=0;k<2;k++){ const t=tDeux2r+k*.25; if(T>=t){ const xx=TX-TW/2+(k+.5)*TW/2;
          pasLm7PE(c,xx,645,2.8*Math.min(1.1,zoom(T,t,.4)),'#5c3d1e',Math.PI/2);
          c.strokeStyle=ORANGE; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.arc(xx,700,TW/4-12,Math.PI*1.08,Math.PI*1.92); c.stroke(); c.setLineDash([]); } }
        if(T>=tDeux2r&&T<tDeux2rb) ecrire(c,'2 grands pas',TX,105,58*zoom(T,tDeux2r,.4),ORANGE);
        if(T>=tDeux2rb) etiquetteME(c,`à peu près 2${NBSP}m`,TX,105,56,{z:zoom(T,tDeux2rb,.45),coul:ORANGE,lueur:T>=tMetres2r?.8:0}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la tasse, en grand */
      atelierLm7PE(c,{etagere:false}); const enR=T>=r1;
      etagereE(c,40,560,400);
      if(!enR){ if(T>=tTasseQ1-.3) tasseLm7PE(c,230,560,300,{z:zoom(T,tTasseQ1-.3,.45)});
        if(T>=tHautQ1){ const x=60, y0=560, y1=260; c.strokeStyle=ORANGE; c.lineWidth=8; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0-(y0-y1)*entreE(T,tHautQ1,tHautQ1+.5)); c.stroke(); }
        if(T>=tHautQ1+.3) rondNombreE(c,'?',230,150,56,{z:zoom(T,tHautQ1+.3,.5),coul:ORANGE}); }
      else { /* la tasse à côté d'une main : plus petite */
        tasseLm7PE(c,110,560,220,{lueur:T>=tHuit1r?.8:0});
        if(T>=tMain1r-.2) mainLm7PE(c,435,560,330,{z:zoom(T,tMain1r-.2,.45)});
        if(T>=tMain1r){ c.strokeStyle='#ffd43b'; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.moveTo(30,340); c.lineTo(480,340); c.stroke(); c.setLineDash([]); }
        if(T>=tHuit1r) etiquetteME(c,`à peu près 8${NBSP}cm`,250,120,58,{z:zoom(T,tHuit1r,.45),coul:ORANGE}); }
      tab.maj(); return; }

    if(T>=po){ /* est-ce possible ? un vase plus haut qu'une maison */
      atelierLm7PE(c,{etagere:false});
      if(T>=tPoss3) ecrire(c,`est-ce possible${NBSP}?`,528,58,66*zoom(T,tPoss3,.4),'#2b8a3e');
      vaseLm7PE(c,740,640,500,{z:zoom(T,po,.45)});
      if(T>=tMaison3-.2) maisonE(c,250,640,190,'#ffe8cc');
      if(T>=tTrente3){ const hw=etiquetteME(c,`un vase de 30${NBSP}m${NBSP}?`,250,152,58,{z:zoom(T,tTrente3,.45),coul:'#c92a2a'});
        if(T>=tImp3){ /* toute la phrase barrée d'un trait */ const u=entreE(T,tImp3,tImp3+.5); c.strokeStyle=CRAIE.faux; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(250-hw-12,152); c.lineTo(250-hw-12+(2*hw+24)*u,152); c.stroke(); c.lineCap='butt';
          ecrire(c,`impossible${NBSP}!`,250,272,66*zoom(T,tImp3,.4),'#c92a2a'); } }
      tab.maj(); return; }

    if(T>=ja){ /* la grande jarre arrive à la taille d'Awa */
      atelierLm7PE(c,{etagere:false});
      potiereLm7PE(c,330,700,2.0,{T});
      if(T>=tJarre2-.3) vaseLm7PE(c,700,700,270,{z:zoom(T,tJarre2-.3,.45),coul:'#e8a87c'});
      if(T>=tTaille2){ const y=700-2.0*135; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.moveTo(250,y); c.lineTo(250+560*entreE(T,tTaille2,tTaille2+.5),y); c.stroke(); c.setLineDash([]); }
      if(T>=tUn2) etiquetteME(c,`à peu près 1${NBSP}m`,835,250,62,{z:zoom(T,tUn2,.45),coul:ORANGE,lueur:T>=tMetre2?.7:0});
      tab.maj(); return; }

    if(T>=es){ /* estimer : le bol fait à peu près une main */
      atelierLm7PE(c,{etagere:false});
      if(T>=tEst1) ecrire(c,'estimer = à peu près',528,80,70*zoom(T,tEst1,.4),'#2b8a3e');
      if(T>=tBol1-.2) bolLm7PE(c,360,600,400,{z:zoom(T,tBol1-.2,.45),lueur:T>=tDix1?.7:0});
      if(T>=tMain1-.2) mainLm7PE(c,770,600,245,{z:zoom(T,tMain1-.2,.45)});
      if(T>=tMain1){ c.strokeStyle='#ffd43b'; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.moveTo(130,370); c.lineTo(900,370); c.stroke(); c.setLineDash([]); }
      if(T>=tDix1) etiquetteME(c,`à peu près 10${NBSP}cm`,528,240,64,{z:zoom(T,tDix1,.45),coul:ORANGE});
      tab.maj(); return; }

    /* l'atelier d'Awa : son tour qui tourne, ses bols et ses vases */
    atelierLm7PE(c);
    potiereLm7PE(c,80,700,1.95,{T,tend:T>=tBols0?1:0});
    c.save(); c.translate(350,700); c.scale(1.35,1.35); tourLm7PE(c,0,0,T); c.restore();
    vaseLm7PE(c,540,700,330,{coul:'#e8a87c'});
    if(T>=tRegle0){ /* sans règle : une règle barrée */
      regleME(c,720,540,46,{n:8,z:zoom(T,tRegle0,.45)}); croixE(c,904,573,120,entreE(T,tRegle0+.3,tRegle0+.8)); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('À peu près combien'),qa('mesure cette tasse'),qa('de haut\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Et la longueur'),qb('de sa grande table\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse C\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`1${NBSP}m`,tqa('A',2),tqa('un')],[`8${NBSP}cm`,tqa('B'),tqa('huit')],[`8${NBSP}m`,tqa('C'),tqa('huit',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B\u00a0!']],
      reponse:[ra('Une tasse,'),ra('c\'est plus petit'),ra('qu\'une main\u00a0:'),ra('à peu près'),ra('huit centimètres.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`2${NBSP}cm`,tqb('A'),tqb('deux')],[`20${NBSP}m`,tqb('B'),tqb('vingt')],[`2${NBSP}m`,tqb('C'),tqb('deux',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C\u00a0!']],
      reponse:[rb('La table fait'),rb('deux grands pas\u00a0:'),rb('à peu près'),rb('deux mètres.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,4,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-estimer')-.3,'Estimer,<br>c\'est trouver<br>à peu près');
  return { clips,FIN,titre:'Les vases de la potière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,es,ja,po,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<po) g.montre();
      else if(T<q1) T>=tImp3?g.oups():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
