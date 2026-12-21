/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 25 : « Le camion du déménageur » (notion « Résoudre des problèmes »,
   micro gs_pb_ajout), 20/12/2026. Voix (« Go » du 16/12) : manim/voix/margo-gs-ajout-paysage.json.
   Fabien est déménageur. Le camion se ferme : on ne voit plus, mais on garde le nombre dans sa tête, et on continue.
   Q1 : cinq chaises, il en rajoute trois ? A 8, B 3, C 7 → A. Q2 : sept peluches, une petite fille en apporte deux ? A 8, B 9, C 7 → B.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Ce qui est caché ne se voit pas avant la réponse.
   Pendant une question : caméra proche, dessins à gauche de la carte (x < 730) ; la main qui compte est SOUS la carte, à droite (MAINQ).
   ============================================================ */
FILMS['ajout']=function(outils){
  const zoomB=(T,t,d)=>Math.min(1.08,zoom(T,t,d)); /* une bulle grossit à peine : sa lueur ne mord ni sur le bord ni sur un objet */
  const NBSP=' ', GRIS='#868e96';
  /* ---------- places (avant le kit : les décors les lisent) ---------- */
  /* le grand camion des scènes ; ses six cartons (deux rangées de trois) */
  const GC={x0:290,yBas:560,w:740,h:296}, SLOTC=[[392,502],[547,502],[702,502],[392,397],[547,397],[702,397]], ATTC=[[305,692],[495,692]];
  const GT=[78,116,93,-66,292], GB=[545,108,58];
  /* le camion des questions (la cabine est sous la carte) ; huit places de chaises */
  const PC={x0:-80,yBas:600,w:1000,h:380}, SLOTQ=k=>85+(k%4)*148, YCHQ=k=>k<4?484:320, ATTQ=[176,270,364], PT=[122,86,64,-80,124], PB=[310,82,52], PQ=[665,105,44], MAINQ=[1000,660];
  /* la caisse de la question 2 : cinq peluches devant, quatre derrière */
  const CA={x0:-85,yBas:600,w:560,h:290}, OURS=[[-15,0],[89,0],[193,0],[297,0],[401,0],[37,1],[141,1],[245,1],[349,1]], RANGO=135, FILLE=593, PQ2=[640,150,62];

  const DUR={'00-accroche':14.255,'01-ferme':22.18,'02-ouvre':9.845,'03-question':22.55,'03b-reponse':20.295,'04-question':21.87,'04b-reponse':16.73,'05-appris':10.43,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-ferme':1.2,'02-ouvre':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tFab2=m0('Fabien',2), tMeubles=m0('meubles'), tCamion0=m0('camion'), tFerme0=m0('fermé');
  const m1=m('01-ferme'), t4=m1('quatre'), tFerme=m1('ferme'), tVois=m1('vois'), tLa=m1('là'), t4b=m1('quatre',2), tTete=m1('tête'), tEncore=m1('encore'), tDeux=m1('deux'),
    t4c=m1('Quatre',3), D1=[m1('cinq'),m1('six')], tSix2=m1('six',2);
  const m2=m('02-ouvre'), tOuvre=m2('ouvre'), tSix=m2('Six'), tRajoute=m2('rajoute'), tPlus=m2('plus');
  const mq1=m('03-question'), tC5=mq1('cinq'), tFermeQ=mq1('ferme'), tRaj=mq1('rajoute'), tTrois=mq1('trois'), tComb1=mq1('Combien'), tMets1=mq1('Mets'), tTete1=mq1('tête'), tDoigts1=mq1('doigts');
  const mr1=m('03b-reponse'), tCinqR=mr1('Cinq'), R1=[mr1('six'),mr1('sept'),mr1('huit')], tHuit2=mr1('Huit',2), tTroisF=mr1('Trois'), tSeptF=mr1('sept',2), tOub1=mr1('oublié');
  const mq2=m('04-question'), tS7=mq2('sept'), tOh=mq2('Oh'), tFille=mq2('petite'), tDeuxQ=mq2('deux'), tComb2=mq2('Combien'), tMets2=mq2('Mets'), tTete2=mq2('tête');
  const mr2=m('04b-reponse'), tSeptR=mr2('Sept'), R2=[mr2('huit'),mr2('neuf')], tNeuf2=mr2('Neuf',2), tSeptF2=mr2('Sept',2), tHuitF2=mr2('huit',2), tOub2=mr2('oublié');
  const mA=m('05-appris'), tAf=mA('fermée'), tAt=mA('tête'), tAr=mA('rajoute'), tAc=mA('continue');
  const finTitre=tFab2-.2;

  /* ---------- dessins locaux (suffixe AJ) ---------- */
  /* la lueur d'un objet posé : elle s'arrête au sol ou à l'étagère (y), et ne touche jamais celle du voisin ; rects = plusieurs objets collés, une seule lueur */
  function lueurSolAJ(c,x,y,rx,h,l){ if(l<=0) return; c.save(); c.beginPath(); c.rect(x-rx-2,y-h-2,rx*2+4,h+2); c.clip(); haloCT(c,x,y-h/2+6,rx,h/2+6,l); c.restore(); }
  function lueurRectAJ(c,rects,r,l){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,l)})`; c.beginPath(); for(const [x,y,w,h] of rects) c.roundRect(x,y,w,h,r); c.fill(); }
  const lueurPileAJ=(c,pos,s,l)=>lueurRectAJ(c,pos.map(([x,y])=>[x-66*s-10,y-100*s-10,132*s+20,100*s+10]),8,l);
  /* la rue : le ciel, une maison, le trottoir (yT = le haut du trottoir) */
  function rueAJ(c,yT,{maison=true}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#fff'; for(const [x,y,r] of [[860,70,26],[896,60,34],[932,72,24]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    if(maison){ c.save(); c.translate(90,yT); c.scale(.68,.68); c.translate(-90,-yT); /* plus basse que la bulle de pensée */ c.fillStyle='#ffe066'; c.strokeStyle='#8f6a00'; c.lineWidth=5; c.beginPath(); c.rect(-50,yT-330,280,330); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-80,yT-326); c.lineTo(90,yT-470); c.lineTo(260,yT-326); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(-20,yT-280,90,80); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(110,yT-170,80,170,[30,30,0,0]); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#868e96'; c.fillRect(-200,yT-6,1456,10); c.fillStyle='#ced4da'; c.fillRect(-200,yT+4,1456,900); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let x=-160;x<1256;x+=130){ c.beginPath(); c.moveTo(x,yT+4); c.lineTo(x-40,900); c.stroke(); } }
  /* le camion : la caisse à gauche (ferme = le rideau descendu, 0 → 1), la cabine à droite ; contenu(c) se dessine dans la caisse ; petite = la petite porte de côté ouverte */
  function camionAJ(c,{x0,yBas,w,h},{ferme=0,contenu=null,petite=0,lp=0,pw=.13}={}){ const yF=yBas-w*.06, X1=x0+w*.7, yH=yF-h, rw=w*.055;
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x0+w/2,yBas+4,w*.52,12,0,0,7); c.fill();
    c.fillStyle='#495057'; c.fillRect(x0+10,yF-4,w-20,w*.03);
    /* la cabine */
    const cx=x0+w*.72, ch=h*.72; c.fillStyle='#e03131'; c.strokeStyle='#7d1414'; c.lineWidth=5; c.beginPath(); c.moveTo(cx,yF); c.lineTo(cx,yF-ch); c.lineTo(x0+w*.9,yF-ch); c.lineTo(x0+w-4,yF-ch*.5); c.lineTo(x0+w-4,yF); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x0+w*.8,yF-ch+16); c.lineTo(x0+w*.89,yF-ch+16); c.lineTo(x0+w-18,yF-ch*.52); c.lineTo(x0+w*.8,yF-ch*.52); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(x0+w-22,yF-ch*.3,16,26,5); c.fill(); c.stroke();
    /* la caisse */
    c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,yH,X1-x0,h,12); c.fill(); c.stroke();
    const ix=x0+14, iy=yH+14, iw=X1-x0-28, ih=h-28; c.save(); c.beginPath(); c.rect(ix,iy,iw,ih); c.clip(); c.fillStyle='#fff3bf'; c.fillRect(ix,iy,iw,ih); c.fillStyle='#e9d8a6'; c.fillRect(ix,iy+ih-16,iw,16); if(contenu) contenu(c);
    /* le rideau qui descend */
    if(ferme>0){ const hh=ih*Math.min(1,ferme); c.fillStyle='#1c7ed6'; c.fillRect(ix,iy,iw,hh); c.strokeStyle='#1864ab'; c.lineWidth=4; for(let y=iy+22;y<iy+hh;y+=26){ c.beginPath(); c.moveTo(ix,y); c.lineTo(ix+iw,y); c.stroke(); } c.fillStyle='#0b3d73'; c.fillRect(ix,iy+hh-10,iw,10); }
    c.restore(); c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.rect(ix,iy,iw,ih); c.stroke();
    /* la petite porte de côté (seulement quand le rideau est fermé) */
    if(ferme>=1){ const dx=ix+w*.03, dw=w*pw, dh=ih*.5, dy=iy+ih-dh-6; lueurRectAJ(c,[[dx-14,dy-14,dw+28,dh+18]],10,lp);
      if(petite>0){ c.fillStyle='#343a40'; c.fillRect(dx,dy,dw,dh); c.fillStyle='#4dabf7'; c.strokeStyle='#0b3d73'; c.lineWidth=4; c.beginPath(); c.moveTo(dx,dy); c.lineTo(dx-dw*.35*petite,dy+10); c.lineTo(dx-dw*.35*petite,dy+dh-10); c.lineTo(dx,dy+dh); c.closePath(); c.fill(); c.stroke(); }
      else { c.fillStyle='#339af0'; c.fillRect(dx,dy,dw,dh); }
      c.strokeStyle='#0b3d73'; c.lineWidth=5; c.strokeRect(dx,dy,dw,dh); if(!petite){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(dx+dw-12,dy+dh/2,6,0,7); c.fill(); } }
    for(const p of [.15,.55,.86]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x0+w*p,yF+rw*.4,rw,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+w*p,yF+rw*.4,rw*.42,0,7); c.fill(); } }
  /* où est la petite porte (le milieu) */
  /* (le milieu en x, le bas de la porte en y : un objet y entre à sa hauteur) */
  const porteAJ=({x0,w,h,yBas},pw=.13)=>{ const yF=yBas-w*.06; return [x0+14+w*.03+w*pw/2,yF-14-6-3]; };
  /* un carton fermé : (x, yBas) = le bas du milieu */
  function cartonAJ(c,x,yBas,s=1,{l=0,a=1}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); lueurPileAJ(c,[[x,yBas]],s,l); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#d19a5b'; c.strokeStyle='#7a4a1e'; c.lineWidth=4; c.beginPath(); c.rect(-66,-100,132,100); c.fill(); c.stroke(); c.fillStyle='#c4884a'; c.fillRect(-66,-100,132,16); c.strokeRect(-66,-100,132,16);
    c.fillStyle='#f4e1b5'; c.fillRect(-12,-100,24,48); c.strokeStyle='#7a4a1e'; c.lineWidth=2; c.strokeRect(-12,-100,24,48); c.restore(); }
  /* une chaise de profil, orange : (x, yBas) = le bas du milieu */
  function chaiseAJ(c,x,yBas,s=1,{l=0,a=1}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); lueurSolAJ(c,x,yBas,56*s,152*s,l); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#f08c00'; c.strokeStyle='#8a4b00'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*34-6,-140,12,140,4); c.fill(); c.stroke(); }
    c.fillStyle='#ffa94d'; c.beginPath(); c.roundRect(-34,-136,68,50,8); c.fill(); c.stroke(); c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(-44,-62); c.lineTo(44,-62); c.lineTo(38,-78); c.lineTo(-38,-78); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-44,-64,88,10,4); c.fill(); c.stroke(); for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*38-5,-56,10,56,4); c.fill(); c.stroke(); } c.restore(); }
  /* une peluche (un ours) : (x, yBas) = le bas du milieu */
  const COURS=['#a0522d','#f3c98b','#ff8fab','#74c0fc','#c0eb75','#b197fc','#ffd43b','#e8590c','#63e6be'];
  function oursAJ(c,x,yBas,s,k,{l=0,a=1}={}){ if(a<=0) return; const co=COURS[k%9]; c.save(); c.globalAlpha=Math.min(1,a); lueurSolAJ(c,x,yBas,60*s,152*s,l); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=3.5; c.fillStyle=co;
    c.beginPath(); c.ellipse(0,-34,36,34,0,0,7); c.fill(); c.stroke(); for(const g of [-1,1]){ c.beginPath(); c.arc(g*36,-44,13,0,7); c.fill(); c.stroke(); }
    for(const g of [-1,1]){ c.beginPath(); c.arc(g*36,-122,14,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,-96,38,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.65)'; c.beginPath(); c.ellipse(0,-84,17,13,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-104,4.5,0,7); c.arc(13,-104,4.5,0,7); c.fill(); c.beginPath(); c.ellipse(0,-90,6,4.5,0,0,7); c.fill(); c.restore(); }
  /* la caisse en bois : on voit dedans ; ferme = le couvercle qui descend */
  function caisseAJ(c,{x0,yBas,w,h},{ferme=0,contenu=null,l=0}={}){ const yH=yBas-h; haloCT(c,x0+w/2,yBas-h/2,w*.62,h*.7,l);
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x0+w/2,yBas+4,w*.54,12,0,0,7); c.fill();
    c.fillStyle='#c08552'; c.strokeStyle='#6b4420'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,yH,w,h,10); c.fill(); c.stroke();
    const ix=x0+18, iy=yH+18, iw=w-36, ih=h-36; c.save(); c.beginPath(); c.rect(ix,iy,iw,ih); c.clip(); c.fillStyle='#7a4a2a'; c.fillRect(ix,iy,iw,ih); if(contenu) contenu(c);
    if(ferme>0){ const hh=ih*Math.min(1,ferme); c.fillStyle='#d4a373'; c.fillRect(ix,iy,iw,hh); c.strokeStyle='#8a5a2b'; c.lineWidth=4; for(let y=iy+40;y<iy+hh;y+=48){ c.beginPath(); c.moveTo(ix,y); c.lineTo(ix+iw,y); c.stroke(); } c.fillStyle='#8a5a2b'; c.fillRect(ix,iy+hh-8,iw,8); }
    c.restore(); c.strokeStyle='#6b4420'; c.lineWidth=6; c.beginPath(); c.rect(ix,iy,iw,ih); c.stroke(); }
  /* Fabien, le déménageur : casquette et gilet orange */
  function fabienAJ(c,x,yBas,s,{carton=false,bras=.1}={}){ personneGS(c,x,yBas,s,{haut:'#1971c2',tablier:false,cheveux:'#343a40',peau:'#c68642',bras:carton?.45:bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#ff922b'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-286); c.lineTo(-14,-286); c.lineTo(-10,-112); c.lineTo(-54,-112); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(40,-286); c.lineTo(14,-286); c.lineTo(10,-112); c.lineTo(54,-112); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-356,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-362,72,14,6); c.fill(); c.stroke(); c.restore();
    if(carton) cartonAJ(c,x,yBas-130*s,s*.95); }
  /* une petite fille (deux couettes) */
  function filleAJ(c,x,yBas,s,T,{marche=0}={}){ enfantE(c,x,yBas-(marche?Math.abs(Math.sin(T*9))*6:0),s,{k:1,bras:0}); }
  /* la bulle du nombre vole dans la tête : avant t0 en (x, y, r) ; après t0+.9, une pensée en (X, Y, R) */
  function voleAJ(c,T,t0,n,[x,y,r],[X,Y,R,qx,qy],{lueur=0,pouls=null}={}){ const u=douxE(entreE(T,t0,t0+.9)); if(u<1) bulleNbGS(c,x+(X-x)*u,y+(Y-y)*u,n,{r:r+(R*.8-r)*u,lueur:u>0?.9:lueur});
    else penseeCT(c,X,Y,R,n,qx,qy,{z:pouls!==null?1+.14*Math.max(0,1-Math.abs(T-pouls-.3)*3):zoom(T,t0+.9,.35)}); }
  const croixAJ=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  /* l'objet oublié : un cadre rouge en pointillés, posé juste au-dessus du sol ou de l'étagère (y) */
  function oublieAJ(c,x,y,rx,h){ c.save(); c.strokeStyle='#e03131'; c.lineWidth=5; c.setLineDash([13,9]); c.beginPath(); c.roundRect(x-rx,y-h,rx*2,h-4,24); c.stroke(); c.restore(); }
  /* un objet qui va jusqu'à la petite porte et entre : u de 0 à 1 */
  const entreAJ=(depart,porte,u,arc=80)=>{ const a=douxE(Math.min(1,u/.85)), ax=douxE(Math.min(1,u/.6)); return [depart[0]+(porte[0]-depart[0])*ax,depart[1]+(porte[1]-depart[1])*a-arc*Math.sin(Math.PI*a),u>.85?1-(u-.85)/.15:1]; };
  const flecheBasAJ=(c,x,y,l)=>{ c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+l); c.stroke(); c.lineCap='butt'; c.beginPath(); c.moveTo(x-22,y+l-6); c.lineTo(x+22,y+l-6); c.lineTo(x,y+l+22); c.closePath(); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    /* ---- ce que tu as appris : trois dessins, sans texte ---- */
    if(T>=ap){ rueAJ(c,640,{maison:false}); const X=[180,528,876], Y=360, z=i=>douxE(entreE(T,ap-.25+i*.15,ap+.15+i*.15)), lum=[T>=tAf-.3&&T<tAt-.3,T>=tAt-.3&&T<tAr-.3,T>=tAr-.3];
      X.forEach((x,i)=>{ const u=z(i); if(u<=0) return; c.save(); c.translate(x,Y); c.scale(u,u); c.translate(-x,-Y); lueurRectAJ(c,[[x-171,Y-231,342,462]],36,lum[i]?1:0);
        c.fillStyle='rgba(255,255,255,.85)'; c.strokeStyle='#74c0fc'; c.lineWidth=5; c.beginPath(); c.roundRect(x-160,Y-220,320,440,26); c.fill(); c.stroke();
        if(i===0){ const v=douxE(entreE(T,ap+.8,tAf)); camionAJ(c,{x0:x-135,yBas:Y+150,w:270,h:162},{ferme:v,contenu:cc=>{ cartonAJ(cc,x-81,Y+118,.54); cartonAJ(cc,x+1,Y+118,.54); }}); flecheBasAJ(c,x-40,Y-180,70); }
        if(i===1){ penseeCT(c,x+2,Y-30,108,'',x-112,Y+170,{z:1}); for(let k=0;k<4;k++) cartonAJ(c,x-44+(k%2)*92,Y-42+Math.floor(k/2)*70,.5); }
        if(i===2){ const CV={x0:x-58,yBas:Y+150,w:200,h:140}, v=entreE(T,tAr-.2,tAc+.4), [cx2,cy2,a]=entreAJ([x-114,Y+150],porteAJ(CV,.25),v,25); camionAJ(c,CV,{ferme:1,petite:1,pw:.25}); cartonAJ(c,cx2,cy2,.34,{a}); }
        c.restore(); });
      tab.maj(); return; }
    /* ---- question 2 et sa réponse : la caisse de peluches ---- */
    if(T>=q2){ const enR=T>=r2; rueAJ(c,600,{maison:false}); c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,800); c.fillStyle='#ffe8cc'; for(let x=-180;x<1256;x+=120) c.fillRect(x,-200,60,800); c.fillStyle='#e3b778'; c.fillRect(-200,600,1456,300); c.fillStyle='#c4925f'; c.fillRect(-200,600,1456,8);
      const ouvre=enR?douxE(entreE(T,tNeuf2-.5,tNeuf2+.2)):0, ferme=enR?1-ouvre:douxE(entreE(T,tOh-.9,tOh-.1)), nIn=enR?(T>=R2[1]-.05?9:T>=R2[0]-.05?8:7):7;
      const lumO=i=>{ if(!enR) return T>=tS7-.1&&T<tOh-.9&&i<7?.8:0; if(T>=tSeptF2&&T<tHuitF2) return i<7?.8:0; if(T>=tHuitF2) return i<8?.7:0; if(T>=tNeuf2-.1) return .9; return 0; };
      const aO=i=>enR&&T>=tHuitF2&&i===8?.35:1;
      caisseAJ(c,CA,{ferme,contenu:cc=>{ const yb=CA.yBas-18-4; /* l'étagère du haut */ cc.fillStyle='#c08552'; cc.strokeStyle='#4a2c12'; cc.lineWidth=3; cc.fillRect(CA.x0,yb-RANGO,CA.w,13); cc.strokeRect(CA.x0,yb-RANGO,CA.w,13); [5,6,7,8,0,1,2,3,4].forEach(i=>{ if(i>=nIn) return; const [ox,ar]=OURS[i]; oursAJ(cc,ox,yb-ar*RANGO,.68,i,{l:lumO(i),a:aO(i)}); }); }});
      if(enR&&T>=tHuitF2){ const [ox,ar]=OURS[8]; oublieAJ(c,ox,CA.yBas-22-ar*RANGO,44,104); }
      /* la petite fille et ses deux peluches */
      const fx=enR?FILLE:FILLE+90*(1-douxE(entreE(T,tFille-.6,tFille+.6))), marche=!enR&&T>=tFille-.6&&T<tFille+.6;
      if(T>=tFille-.6&&!(enR&&T>=tNeuf2-.5)){ c.save(); c.globalAlpha=enR?1-entreE(T,tNeuf2-.5,tNeuf2):entreE(T,tFille-.6,tFille); filleAJ(c,fx,688,1.4,T,{marche}); c.restore(); }
      for(let k=0;k<2;k++){ const dep=[fx+(k?46:-46),688-120*1.4+66], t1=enR?R2[k]:1e9, u=entreE(T,t1-1.5,t1-.05);
        if(T<tFille-.6||u>=1) continue; const lt=!enR&&T>=tDeuxQ-.1&&T<tComb2-.2?.8:0; if(u<=0) oursAJ(c,dep[0],dep[1],.7,7+k,{l:lt}); else { /* elle glisse d'abord vers la caisse, sous le visage de la fille, puis monte et passe par-dessus le bord */
          const a=douxE(u), F=k?.4:.12, Xc=478, Yc=606; let X,Y; if(a<F){ const w=a/F; X=dep[0]+(Xc-dep[0])*w; Y=dep[1]+(Yc-dep[1])*Math.min(1,w*2.5); } else { const w=(a-F)/(1-F), v=1-w; X=v*v*v*Xc+3*v*v*w*(Xc-20)+3*v*w*w*200+w*w*w*195; Y=v*v*v*Yc+3*v*v*w*250+3*v*w*w*200+w*w*w*340; }
          oursAJ(c,X,Y,.7-.02*a,7+k,{a:u>.85?1-(u-.85)/.15:1}); } }
      /* les bulles */
      if(!enR){ if(T>=tS7) voleAJ(c,T,tTete2-.8,7,PB,PT); if(T>=tComb2) demandeCT(c,...PQ2,zoomB(T,tComb2,.4)); }
      else { penseeCT(c,PT[0],PT[1],PT[2],7,PT[3],PT[4],{z:1+.14*Math.max(0,1-Math.abs(T-tSeptR-.3)*3)});
        const n=nbDitGS(T,R2); if(T<tSeptF2){ if(n) bulleNbGS(c,...PQ2.slice(0,2),7+n,{r:PQ2[2],z:zoomB(T,T>=tNeuf2?tNeuf2:R2[n-1],.4),lueur:n===2?1:0}); if(n&&T<tNeuf2) mainLeveeE(c,...MAINQ,.95,n,'#1c7ed6',{lueur:.8}); }
        else if(T<tHuitF2){ bulleNbGS(c,...PQ2.slice(0,2),7,{r:PQ2[2],z:zoomB(T,tSeptF2,.4),coul:GRIS}); croixAJ(c,PQ2[0],PQ2[1],48,zoom(T,tSeptF2+.5,.4)); }
        else { bulleNbGS(c,...PQ2.slice(0,2),8,{r:PQ2[2],z:zoomB(T,tHuitF2,.4),coul:GRIS}); croixAJ(c,PQ2[0],PQ2[1],48,zoom(T,tHuitF2+.5,.4)); } }
      tab.maj(); return; }
    /* ---- question 1 et sa réponse : les chaises ---- */
    if(T>=q1){ const enR=T>=r1; rueAJ(c,PC.yBas,{maison:false}); const porte=porteAJ(PC,.12);
      const ouvre=enR?douxE(entreE(T,tHuit2-.4,tHuit2+.3)):0, ferme=enR?1-ouvre:douxE(entreE(T,tFermeQ-.2,tFermeQ+.6)), nIn=enR?5+nbDitGS(T,R1.map(t=>t-.05)):5;
      const lumC=k=>{ if(!enR) return T>=tC5-.1&&T<tFermeQ-.3&&k<5?.8:0; if(T>=tTroisF&&T<tSeptF) return k>=5?.9:0; if(T>=tSeptF) return k<7?.7:0; if(T>=tHuit2-.1) return .9; return 0; };
      const entr=k=>enR?entreE(T,R1[k]-1.3,R1[k]-.05):0, petite=enR&&R1.some(t=>T>=t-1.5&&T<t+.1)?1:0;
      camionAJ(c,PC,{ferme,petite,pw:.12,contenu:cc=>{ cc.fillStyle='#b07040'; cc.strokeStyle='#6b4420'; cc.lineWidth=4; cc.fillRect(-70,320,680,12); cc.strokeRect(-70,320,680,12); cc.fillStyle='#c08a5a'; cc.fillRect(-70,496,680,40); cc.strokeRect(-70,496,680,40); for(let k=0;k<nIn;k++) chaiseAJ(cc,SLOTQ(k),YCHQ(k)+12-(k<4?0:12),.95,{l:lumC(k),a:enR&&T>=tSeptF&&k===7?.35:1}); }});
      if(enR&&T>=tSeptF) oublieAJ(c,SLOTQ(7),YCHQ(7),56,142);
      for(let k=0;k<3;k++){ if(T<tRaj-.3) continue; const u=entr(k); if(u>=1) continue; const z=enR?1:Math.min(1,entreE(T,tRaj-.3+k*.2,tRaj+.2+k*.2)); if(z<=0) continue; const [x,y,a]=entreAJ([ATTQ[k],692],porte,u);
        chaiseAJ(c,x,y,.75*(u>0?1-.3*u:1)*z,{a,l:!enR&&T>=tTrois-.1&&T<tComb1-.2?.8:0}); }
      if(!enR){ if(T>=tC5) voleAJ(c,T,tTete1-.8,5,PB,PT); if(T>=tComb1) demandeCT(c,...PQ,zoomB(T,tComb1,.4)); if(T>=tDoigts1-.2) mainLeveeE(c,...MAINQ,.95,0,'#1c7ed6'); }
      else { penseeCT(c,PT[0],PT[1],PT[2],5,PT[3],PT[4],{z:1+.14*Math.max(0,1-Math.abs(T-tCinqR-.3)*3)});
        const n=nbDitGS(T,R1); if(T<tTroisF){ if(n) bulleNbGS(c,...PQ.slice(0,2),5+n,{r:PQ[2],z:zoomB(T,T>=tHuit2?tHuit2:R1[n-1],.4),lueur:n===3?1:0}); if(n&&T<tHuit2) mainLeveeE(c,...MAINQ,.95,n,'#1c7ed6',{lueur:.8}); }
        else if(T<tSeptF){ bulleNbGS(c,...PQ.slice(0,2),3,{r:PQ[2],z:zoomB(T,tTroisF,.4),coul:GRIS}); croixAJ(c,PQ[0],PQ[1],40,zoom(T,tTroisF+.5,.4)); }
        else { bulleNbGS(c,...PQ.slice(0,2),7,{r:PQ[2],z:zoomB(T,tSeptF,.4),coul:GRIS}); croixAJ(c,PQ[0],PQ[1],40,zoom(T,tSeptF+.5,.4)); } }
      tab.maj(); return; }
    /* ---- 02 : la porte s'ouvre, six cartons ---- */
    if(T>=s2){ rueAJ(c,GC.yBas); const o=douxE(entreE(T,tOuvre-.2,tOuvre+.7)), lc=T>=tSix-.1&&T<tRajoute-.2?.7:0;
      camionAJ(c,GC,{ferme:1-o,contenu:cc=>{ lueurPileAJ(cc,SLOTC,1.05,lc); SLOTC.forEach(([x,y])=>cartonAJ(cc,x,y,1.05)); }}); fabienAJ(c,135,690,1.12);
      if(T>=tSix){ const g=1+.15*douxE(entreE(T,tPlus-.3,tPlus+.5)); bulleNbGS(c,GB[0],GB[1]+10*(g-1),6,{r:GB[2]*g,z:zoomB(T,tSix,.4),lueur:1}); }
      tab.maj(); return; }
    /* ---- 01 : quatre cartons, la porte se ferme, je garde quatre dans ma tête, et on en met encore deux ---- */
    if(T>=s1){ rueAJ(c,GC.yBas); const porte=porteAJ(GC), ferme=douxE(entreE(T,tFerme-.2,tFerme+.7)), n=nbDitGS(T,D1);
      const entr=k=>entreE(T,D1[k]-1.3,D1[k]-.05), petite=D1.some(t=>T>=t-1.5&&T<t+.1)?1:0;
      camionAJ(c,GC,{ferme,petite,lp:T>=tLa-1.4&&T<tLa+.6?.9:0,contenu:cc=>{ lueurPileAJ(cc,SLOTC.slice(0,4),1.05,T>=t4-.1&&T<tFerme-.3?.7:0); for(let k=0;k<4;k++) cartonAJ(cc,...SLOTC[k],1.05); }});
      fabienAJ(c,135,690,1.12);
      for(let k=0;k<2;k++){ if(T<tEncore-.4) continue; const u=entr(k); if(u>=1) continue; const [x,y,a]=entreAJ(ATTC[k],porte,u); cartonAJ(c,x,y,1.05*(1-.4*u)*Math.min(1,entreE(T,tEncore-.4+k*.2,tEncore+.1+k*.2)),{a,l:T>=tDeux-.1&&T<t4c-.3?.8:0}); }
      if(T>=t4) voleAJ(c,T,tTete-.8,4,GB,GT,{lueur:T>=t4b-.1?1:0,pouls:T>=t4c?t4c:null});
      if(n) bulleNbGS(c,...GB.slice(0,2),4+n,{r:GB[2],z:zoomB(T,T>=tSix2?tSix2:D1[n-1],.4),lueur:n===2?1:0});
      tab.maj(); return; }
    /* ---- l'accroche : la rue, le camion ouvert, Fabien et son carton ---- */
    rueAJ(c,GC.yBas); const lF=T>=tCamion0-.1&&T<tFerme0+.6?.6:0;
    lueurRectAJ(c,[[GC.x0-14,GC.yBas-GC.w*.06-GC.h-14,GC.w*.7+28,GC.h+14]],20,lF);
    camionAJ(c,GC,{ferme:T>=tFerme0-.3?.5*douxE(entreE(T,tFerme0-.3,tFerme0+.4)):0,contenu:cc=>{ cartonAJ(cc,...SLOTC[0],1.05); cartonAJ(cc,...SLOTC[3],1.05); chaiseAJ(cc,560,502,1.25); oursAJ(cc,700,502,1.1,1); }});
    fabienAJ(c,140,690,1.15,{carton:true});
    tab.maj(); }

  const E=`…${NBSP}?`;
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:0,phrase:phraseCT(`🪑 ${E}`,[tComb1,tComb1+.6]),pause:phraseCT('💭',[tTete1]),
      choix:[[mainsSvgGS(8),mq1('huit')],[mainsSvgGS(3),mq1('trois',2)],[mainsSvgGS(7),mq1('sept')]],reponse:phraseCT(`🪑${NBSP}${NBSP}8`,[R1[2]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`🧸 ${E}`,[tComb2,tComb2+.6]),pause:phraseCT('💭',[tTete2]),
      choix:[[mainsSvgGS(8),mq2('huit')],[mainsSvgGS(9),mq2('neuf')],[mainsSvgGS(7),mq2('sept',3)]],reponse:phraseCT(`🧸${NBSP}${NBSP}9`,[R2[1]])})];
  /* la miniature : le camion fermé, quatre dans la tête, deux cartons qui attendent (pas la réponse) */
  const ca=(x,y)=>`<g transform="translate(${x} ${y}) scale(.85)"><rect x="-66" y="-100" width="132" height="100" fill="#d19a5b" stroke="#7a4a1e" stroke-width="5"/><rect x="-66" y="-100" width="132" height="16" fill="#c4884a" stroke="#7a4a1e" stroke-width="4"/><rect x="-12" y="-100" width="24" height="48" fill="#f4e1b5" stroke="#7a4a1e" stroke-width="2"/></g>`;
  miniPaysageGS(outils,s1+3,`Combien de cartons${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="900" height="432" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#d0ebff"/><path d="M0 400 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#ced4da"/><rect x="330" y="96" width="420" height="270" rx="14" fill="#1c7ed6" stroke="#495057" stroke-width="8"/>${[130,160,190,220,250,280,310,340].map(y=>`<path d="M342 ${y} H738" stroke="#1864ab" stroke-width="5"/>`).join('')}<path d="M760 366 V200 H860 L940 290 V366 Z" fill="#e03131" stroke="#7d1414" stroke-width="7"/><path d="M800 214 H856 L920 288 H800 Z" fill="#a5d8ff" stroke="#495057" stroke-width="5"/><rect x="320" y="364" width="640" height="16" fill="#495057"/>${[400,640,880].map(x=>`<circle cx="${x}" cy="390" r="38" fill="#343a40"/><circle cx="${x}" cy="390" r="15" fill="#adb5bd"/>`).join('')}<g fill="#fff" stroke="#495057" stroke-width="8" transform="translate(4 20) scale(.8)"><circle cx="70" cy="320" r="16"/><circle cx="104" cy="272" r="24"/><path d="M90 230 C20 230 10 120 90 108 C80 30 200 10 230 70 C290 10 380 60 340 140 C400 170 360 250 290 240 C250 290 150 290 90 230 Z"/></g><text x="166" y="190" font-family="Segoe UI" font-weight="900" font-size="124" text-anchor="middle" fill="#1c7ed6">4</text>${ca(92,450)+ca(240,450)}</svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  /* Pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ ; visible à gauche de la carte : x de -95 à 730 */
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Le camion du déménageur',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
