/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 78 : « Les miroirs de la miroitière » (micro ce2_symetrie_axe), 15/12/2026.
   Voix : manim/voix/margo-rsa-ce2-axe-symetrie-paysage.json.
   Clémence, miroitière (gants épais, lunettes de protection), découpe un miroir ; ses patrons en papier.
   Leçon : plier le long de l'axe, les 2 moitiés se superposent ; le miroir posé sur l'axe refait la figure ; le rectangle a 2 axes.
   Q1 : le patron rectangle plié le long de sa diagonale, est-ce un axe ? A oui, 2 moitiés égales ; B oui, comme le carré ; C non → C (2 coins dépassent).
   Q2 : un miroir carré, combien d'axes ? A 2, B 4, C 1 → B (2 par les milieux des côtés, 2 par les coins).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Ax78P.
   ============================================================ */

/* Une étiquette à plusieurs lignes (lignes centrées) */
function etiquetteLignesAx78P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* L'atelier de la miroitière : mur clair, grande fenêtre de lumière, établi */
function atelierAx78PE(c){ c.fillStyle='#eef3f8'; c.fillRect(-100,-100,1260,820); c.fillStyle='#ced4da'; c.fillRect(-100,600,1260,120);
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(-100,-100); c.lineTo(160,-100); c.lineTo(420,600); c.lineTo(160,600); c.fill(); }
/* Un patron en papier (rectangle crème, ombre) */
function papierAx78P(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(x+6,y+8,w,h); c.fillStyle='#fff8e1'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h); }
/* Le patron RECTANGLE : papier crème, bord orangé */
function patronRectAx78P(c,R,{coul='#ffe8cc',bord='#e8590c'}={}){ c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=6; c.fillRect(R.x,R.y,R.w,R.h); c.strokeRect(R.x,R.y,R.w,R.h); }
/* Le cœur, exactement symétrique par rapport à x = cx ; s = échelle (1 → 300 de large) */
function coeurAx78P(c,cx,cy,s=1,{coul='#ff8787',bord='#c92a2a'}={}){ c.save(); c.translate(cx,cy); c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=6; c.beginPath(); c.moveTo(0,-70);
  c.bezierCurveTo(30,-150,150,-150,150,-50); c.bezierCurveTo(150,30,60,90,0,150); c.bezierCurveTo(-60,90,-150,30,-150,-50); c.bezierCurveTo(-150,-150,-30,-150,0,-70); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-80,-70,26,14,-.6,0,7); c.ellipse(80,-70,26,14,.6,0,7); c.fill(); c.restore(); }
/* Un miroir (verre bleuté, reflets en biais, cadre gris) */
function miroirAx78P(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+6,y+8,w,h); const g=c.createLinearGradient(x,y,x+w,y+h); g.addColorStop(0,'#e7f5ff'); g.addColorStop(1,'#a5d8ff');
  c.fillStyle=g; c.strokeStyle='#868e96'; c.lineWidth=8; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h);
  c.save(); c.globalAlpha=.7; c.strokeStyle='#fff'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x+w*.15,y+h*.45); c.lineTo(x+w*.35,y+h*.15); c.moveTo(x+w*.3,y+h*.6); c.lineTo(x+w*.5,y+h*.3); c.stroke(); c.restore(); }
/* CLÉMENCE, la miroitière : lunettes de protection, gants épais, tablier ; coupe-verre à la main ; (x, yBas), s */
function clemenceAx78PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d', TAB='#495057';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-50,-34,44,34,8); c.roundRect(6,-34,44,34,8); c.fill();
  c.fillStyle='#364fc7'; c.fillRect(-46,-220,38,190); c.fillRect(8,-220,38,190);
  c.fillStyle='#5c7cfa'; c.beginPath(); c.roundRect(-64,-420,128,230,26); c.fill();
  c.fillStyle=TAB; c.beginPath(); c.roundRect(-52,-360,104,190,14); c.fill(); c.fillStyle='#868e96'; c.fillRect(-26,-320,52,34);
  c.strokeStyle='#5c7cfa'; c.lineWidth=28; c.lineCap='round';
  c.beginPath(); c.moveTo(-56,-395); c.lineTo(-110,-320); c.lineTo(-150,-360); c.stroke(); c.beginPath(); c.moveTo(56,-395); c.lineTo(84,-300); c.lineTo(70,-230); c.stroke();
  /* les gants épais (gris-vert) et le coupe-verre */
  c.fillStyle='#94d82d'; c.beginPath(); c.roundRect(-176,-382,48,44,14); c.roundRect(48,-252,46,46,14); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.moveTo(-160,-380); c.lineTo(-176,-430); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-178,-436,8,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-13,-450,26,34); c.beginPath(); c.arc(0,-488,46,0,7); c.fill();
  c.fillStyle='#e67700'; c.beginPath(); c.arc(0,-500,48,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(-44,-470,14,40,-.3,0,7); c.ellipse(44,-470,14,40,.3,0,7); c.fill();
  /* les lunettes de protection */
  c.fillStyle='rgba(116,192,252,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.roundRect(-42,-506,84,34,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-489,5,0,7); c.arc(16,-489,5,0,7); c.fill();
  c.strokeStyle='#7a3e1d'; c.lineWidth=4; c.beginPath(); c.arc(0,-462,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function clemenceBusteAx78P(c,x,y,s){ c.save(); c.beginPath(); c.rect(x-90*s,y-80*s,180*s,160*s); c.clip(); clemenceAx78PE(c,x,y+470*s,s); c.restore(); }
/* Le pliage le long d'un axe HORIZONTAL y = cy (on tourne le repère et on réutilise pliageRSA) */
function pliageHorizAx78P(c,cx,cy,dessin,{p=0}={}){ c.save(); c.translate(cx,cy); c.rotate(Math.PI/2); c.translate(-cx,-cy);
  pliageRSA(c,cx,k=>{ k.save(); k.translate(cx,cy); k.rotate(-Math.PI/2); k.translate(-cx,-cy); dessin(k); k.restore(); },{p,cote:'droite'});
  c.restore(); }
/* Le pliage d'un rectangle R le long de sa DIAGONALE (du coin bas gauche au coin haut droit) : le triangle du bas se replie par-dessus */
function pliDiagAx78P(c,R,dessin,{p=0}={}){ p=Math.max(0,Math.min(1,p)); const x0=R.x, y0=R.y+R.h, th=Math.atan2(-R.h,R.w), sy=Math.cos(Math.PI*p);
  c.save(); c.beginPath(); c.moveTo(R.x,R.y); c.lineTo(R.x+R.w,R.y); c.lineTo(x0,y0); c.closePath(); c.clip(); dessin(c); c.restore();
  c.save(); c.globalAlpha=p>.5?.78:1; c.translate(x0,y0); c.rotate(th); c.scale(1,sy||1e-3); c.rotate(-th); c.translate(-x0,-y0);
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(R.x+R.w,R.y+R.h); c.lineTo(R.x+R.w,R.y); c.closePath(); c.clip(); dessin(c); c.restore(); }
/* Le coin bas droit du rectangle, une fois replié le long de la diagonale */
function coinReplieAx78P(R){ const L=Math.hypot(R.w,R.h), dx=R.w/L, dy=-R.h/L, pr=R.w*dx; return [R.x+2*pr*dx-R.w, R.y+R.h+2*pr*dy]; }

FILMS['axe-symetrie']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.075,'01-pliage':8.095,'02-miroir':6.205,'03-plusieurs':8.405,'04-question':19.605,'04b-reponse':16.12,
    '05-question':14.65,'05b-reponse':11.43,'06-appris':9.95,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pliage':1.2,'02-miroir':1.2,'03-plusieurs':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pl,mi,pu,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:40px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tClem0=m0('Clémence'), tMiro0=m0('miroitière'), tMiroirs0=m0('miroirs'), tPatrons0=m0('patrons');
  const m1=(w,k=1)=>mot('01-pliage',w,k), tAxe1=m1('axe'), tPliant1=m1('pliant'), tDeux1=m1('deux'), tSup1=m1('superposent');
  const m2=(w,k=1)=>mot('02-miroir',w,k), tMiroir2=m2('miroir'), tReflet2=m2('reflet'), tEntiere2=m2('entière');
  const m3=(w,k=1)=>mot('03-plusieurs',w,k), tPlus3=m3('plusieurs'), tDeux3=m3('deux'), tLarg3=m3('largeur'), tHaut3=m3('hauteur');
  const mq1=(w,k=1)=>mot('04-question',w,k), tDiagQ1=mq1('diagonale'), tAxeQ1=mq1('axe');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tPlie1=mr1('Plié'), tCoins1=mr1('coins'), tDep1=mr1('dépassent'), tEgales1=mr1('égales'),
    tCarre1=mr1('carré'), tPasCarre1=mr1('carré',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tCarreQ2=mq2('carré'), tAxesQ2=mq2("d'axes");
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tMil2=mr2('milieux'), tCoins2=mr2('coins'), tUn2=mr2('un'), tDeuxN2=mr2('deux',3), tTrois2=mr2('trois'),
    tQuatre2=mr2('quatre'), tAxes2=mr2('axes'), tDeuxR2=mr2('deux',4), tRect2=mr2('rectangle');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPliageA=mA('pliage'), tRectA=mA('rectangle'), tCarreA=mA('carré');
  const finTitre=tClem0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', VIOLET='#7048e8';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const CX=528, CY=360, coeur=k=>coeurAx78P(k,CX,CY,1.05);
  const RG={x:308,y:230,w:440,h:260}, rectG=k=>patronRectAx78P(k,RG);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPliageA) ecrire(c,`axe${NBSP}: les 2 moitiés se superposent`,528,250,54,OR);
      if(T>=tRectA) ecrire(c,`rectangle${NBSP}: 2 axes`,528,400,62,BL);
      if(T>=tCarreA) ecrire(c,`carré${NBSP}: 4 axes`,528,550,66,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pu){ /* 03 : le patron rectangle, plié dans la largeur, puis dans la hauteur */
      atelierAx78PE(c);
      const pV=T<tHaut3-.35?douxE(entreE(T,tLarg3,tLarg3+.8)):1-douxE(entreE(T,tHaut3-.35,tHaut3)), pH=douxE(entreE(T,tHaut3,tHaut3+.8));
      if(T<tHaut3) pliageRSA(c,RG.x+RG.w/2,rectG,{p:pV,cote:'droite'}); else pliageHorizAx78P(c,RG.x+RG.w/2,RG.y+RG.h/2,rectG,{p:pH});
      if(T>=tLarg3) axeRSA(c,RG.x+RG.w/2,RG.y-30,RG.x+RG.w/2,RG.y+RG.h+30,{u:entreE(T,tLarg3,tLarg3+.4)});
      if(T>=tHaut3) axeRSA(c,RG.x-30,RG.y+RG.h/2,RG.x+RG.w+30,RG.y+RG.h/2,{u:entreE(T,tHaut3,tHaut3+.4),coul:VIOLET});
      if(T>=tPlus3) etiquetteME(c,'plusieurs axes',528,110,58,{z:zoom(T,tPlus3,.45),coul:ROSE});
      if(T>=tDeux3) etiquetteME(c,`rectangle${NBSP}: 2 axes`,528,625,58,{z:zoom(T,tDeux3,.45),coul:VERT,lueur:T>=tHaut3?1:0});
      tab.maj(); return; }
    if(T>=mi){ /* 02 : un demi-cœur ; le petit miroir sur l'axe ; le reflet refait le cœur */
      atelierAx78PE(c);
      c.save(); c.beginPath(); c.rect(-100,-100,CX+100,900); c.clip(); coeur(c); c.restore();
      if(T>=tReflet2){ c.save(); c.globalAlpha=.75*douxE(entreE(T,tReflet2,tReflet2+.6)); c.beginPath(); c.rect(CX,-100,700,900); c.clip(); coeurAx78P(c,CX,CY,1.05,{coul:'#ffc9c9',bord:'#e03131'}); c.restore(); }
      if(T>=tMiroir2){ const u=douxE(entreE(T,tMiroir2,tMiroir2+.5)); c.save(); c.globalAlpha=u; c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(CX-6,CY-200,18,400);
        const g=c.createLinearGradient(CX-10,0,CX+10,0); g.addColorStop(0,'#dee2e6'); g.addColorStop(.5,'#fff'); g.addColorStop(1,'#a5d8ff'); c.fillStyle=g; c.strokeStyle='#495057'; c.lineWidth=3;
        c.fillRect(CX-10,CY-205,20,410); c.strokeRect(CX-10,CY-205,20,410); c.restore(); }
      if(T>=tMiroir2) etiquetteME(c,"un miroir sur l'axe",528,95,56,{z:zoom(T,tMiroir2,.45),coul:BLEU});
      if(T>=tReflet2) etiquetteME(c,T>=tEntiere2?'la moitié + son reflet = la figure entière':'la moitié + son reflet',528,640,48,{z:zoom(T,tReflet2,.45),coul:VERT,lueur:T>=tEntiere2?1:0});
      tab.maj(); return; }
    if(T>=pl){ /* 01 : le patron cœur ; l'axe ; le pliage ; les moitiés se superposent */
      atelierAx78PE(c);
      const p=douxE(entreE(T,tPliant1,tSup1+.4));
      if(T>=tPliant1) pliageRSA(c,CX,coeur,{p,cote:'droite'}); else coeur(c);
      if(T>=tAxe1) axeRSA(c,CX,CY-200,CX,CY+200,{u:entreE(T,tAxe1,tAxe1+.5),lueur:T>=tSup1?1:0});
      if(T>=tAxe1) etiquetteME(c,'axe de symétrie',528,95,60,{z:zoom(T,tAxe1,.45),coul:ROUGE});
      if(T>=tDeux1) etiquetteME(c,T>=tSup1?'les 2 moitiés se superposent':'les 2 moitiés',528,640,52,{z:zoom(T,tDeux1,.45),coul:VERT,lueur:T>=tSup1?1:0});
      tab.maj(); return; }
    /* l'accroche : l'atelier, le grand miroir, les patrons au mur, Clémence */
    atelierAx78PE(c);
    papierAx78P(c,70,120,170,150); coeurAx78P(c,155,195,.38);
    papierAx78P(c,270,140,190,120); patronRectAx78P(c,{x:290,y:160,w:150,h:80});
    c.fillStyle='#b07a3f'; c.fillRect(60,470,620,26); c.fillStyle='#8a5a2b'; c.fillRect(90,496,24,110); c.fillRect(626,496,24,110);
    miroirAx78P(c,150,300,420,170);
    clemenceAx78PE(c,850,640,.9);
    if(T>=tClem0) etiquetteME(c,'Clémence',868,70,56,{z:zoom(T,tClem0,.45),coul:BLEU});
    if(T>=tMiro0) etiquetteME(c,'miroitière',545,70,54,{z:zoom(T,tMiro0,.45),coul:ORANGE});
    if(T>=tMiroirs0) etiquetteME(c,'des miroirs',360,555,52,{z:zoom(T,tMiroirs0,.45),coul:BLEU});
    if(T>=tPatrons0) etiquetteME(c,'des patrons en papier',360,648,50,{z:zoom(T,tPatrons0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : le patron rectangle et sa diagonale ; en réponse, plié : 2 coins dépassent */
  function question1(c,T){ const enR=T>=r1, R={x:56,y:200,w:400,h:240}, rect=k=>patronRectAx78P(k,R);
    atelierAx78PE(c); clemenceBusteAx78P(c,64,62,.6);
    const p=enR?douxE(entreE(T,tPlie1,tPlie1+1.2)):0;
    if(p>0) pliDiagAx78P(c,R,rect,{p}); else rect(c);
    axeRSA(c,R.x-14,R.y+R.h+8,R.x+R.w+14,R.y-8,{u:T>=tDiagQ1||enR?entreE(T,tDiagQ1,tDiagQ1+.5):0,coul:VIOLET,lueur:!enR&&T>=tAxeQ1?1:0});
    if(!enR){
      if(T>=tDiagQ1) etiquetteME(c,'la diagonale',256,520,50,{z:zoom(T,tDiagQ1,.45),coul:VIOLET});
      if(T>=tAxeQ1) etiquetteME(c,`un axe${NBSP}?`,256,620,56,{z:zoom(T,tAxeQ1,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tCoins1){ const [qx,qy]=coinReplieAx78P(R), l=T>=tDep1?1:.5; haloRSA(c,qx,qy+26,44,l); haloRSA(c,R.x+26,R.y+16,44,l); }
    if(T>=tCoins1&&T<tEgales1) etiquetteME(c,'2 coins dépassent',256,520,50,{z:zoom(T,tCoins1,.45),coul:ROUGE,lueur:T>=tDep1?1:0});
    else if(T>=tEgales1) etiquetteLignesAx78P(c,[`✗ A${NBSP}: égales,`,'mais pas superposées'],256,530,40,{z:zoom(T,tEgales1,.45),coul:ROUGE});
    if(T>=tPasCarre1) etiquetteLignesAx78P(c,[`✗ B${NBSP}: un rectangle`,"n'est pas un carré"],256,650,40,{z:zoom(T,tPasCarre1,.45),coul:ROUGE});
    else if(T>=tCarre1) etiquetteME(c,`carré${NBSP}: oui`,256,650,44,{z:zoom(T,tCarre1,.45),coul:VERT});
  }
  /* Q2 (x < 512) : le miroir carré, codé ; ses 4 axes s'allument un à un */
  function question2(c,T){ const enR=T>=r2, S={x:106,y:150,w:300,h:300}, mx=S.x+150, my=S.y+150, d=26;
    atelierAx78PE(c); clemenceBusteAx78P(c,64,62,.6);
    miroirAx78P(c,S.x,S.y,S.w,S.h);
    /* le codage : 4 côtés égaux, 4 angles droits */
    c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.moveTo(mx,S.y-12); c.lineTo(mx,S.y+12); c.moveTo(mx,S.y+S.h-12); c.lineTo(mx,S.y+S.h+12);
    c.moveTo(S.x-12,my); c.lineTo(S.x+12,my); c.moveTo(S.x+S.w-12,my); c.lineTo(S.x+S.w+12,my); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=3; for(const [x,y,sx,sy] of [[S.x,S.y,1,1],[S.x+S.w,S.y,-1,1],[S.x,S.y+S.h,1,-1],[S.x+S.w,S.y+S.h,-1,-1]]){ c.strokeRect(Math.min(x,x+sx*22),Math.min(y,y+sy*22),22,22); }
    if(!enR){
      if(T>=tCarreQ2) etiquetteME(c,'un miroir carré',256,530,50,{z:zoom(T,tCarreQ2,.45),coul:BLEU});
      if(T>=tAxesQ2) etiquetteME(c,`combien d'axes${NBSP}?`,256,625,52,{z:zoom(T,tAxesQ2,.45),coul:ROSE,lueur:1});
      return; }
    const AX=[[mx,S.y-d,mx,S.y+S.h+d,'1',mx,S.y-d-26],[S.x-d,my,S.x+S.w+d,my,'2',S.x+S.w+d+24,my],
      [S.x-d*.7,S.y-d*.7,S.x+S.w+d*.7,S.y+S.h+d*.7,'3',S.x+S.w+d+16,S.y+S.h+d+14],[S.x-d*.7,S.y+S.h+d*.7,S.x+S.w+d*.7,S.y-d*.7,'4',S.x+S.w+d+16,S.y-d-14]];
    const tA=[tMil2,tMil2,tCoins2,tCoins2], tN=[tUn2,tDeuxN2,tTrois2,tQuatre2];
    AX.forEach(([x1,y1,x2,y2,n,nx,ny],k)=>{ if(T<tA[k]) return; axeRSA(c,x1,y1,x2,y2,{u:entreE(T,tA[k]+(k%2)*.35,tA[k]+(k%2)*.35+.5),lw:6,coul:k<2?'#e03131':VIOLET,lueur:T>=tN[k]&&T<tN[k]+.6?1:0});
      if(T>=tN[k]) texteRSA(c,n,nx,ny,44,k<2?'#c92a2a':'#5f3dc4'); });
    if(T>=tMil2&&T<tCoins2) etiquetteME(c,'par les milieux des côtés',256,560,40,{z:zoom(T,tMil2,.45),coul:ROUGE});
    else if(T>=tCoins2&&T<tAxes2) etiquetteME(c,'par les coins',256,560,48,{z:zoom(T,tCoins2,.45),coul:VIOLET});
    else if(T>=tAxes2) etiquetteME(c,'4 axes',256,560,64,{z:zoom(T,tAxes2,.45),coul:VERT,lueur:1});
    if(T>=tRect2) etiquetteME(c,`✗ A${NBSP}: 2, c'est le rectangle`,256,660,38,{z:zoom(T,tRect2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Clémence plie le patron'),qa('rectangle le long'),qa('de sa diagonale.'),qa('Est-ce un axe'),qa(`de symétrie${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Clémence découpe'),qb('un miroir carré.'),qb('Combien a-t-il'),qb(`d'axes de symétrie${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const qr1=dit('04b-reponse'); qr1.jusque('les');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['oui, ça coupe en<br>deux moitiés égales',tqa('A'),tqa('égales')],['oui, comme<br>pour le carré',tqa('B'),tqa('carré')],['non, les moitiés ne<br>se superposent pas',tqa('C'),tqa('pas')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[qr1('les moitiés ne se superposent pas')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['4',tqb('B'),tqb('quatre')],['1',tqb('C'),tqb('un',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('4 axes',[tQuatre2,tAxes2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,pl+4,'Axes de<br>symétrie');
  return { clips,FIN,titre:'Les miroirs de la miroitière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pl,mi,pu,q1,r1,q2,r2,ap,f],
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
