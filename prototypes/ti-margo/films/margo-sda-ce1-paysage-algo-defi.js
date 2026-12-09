/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 17 : « Le robot de la gardienne du littoral » (micro ce1_algo_defi), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-algo-defi-paysage.json.
   Mila, gardienne du littoral (chapeau, gilet), et son robot ramasseur de déchets ; un nid de tortue protégé par une petite barrière.
   01 : je joue le programme case par case avec le doigt ; 02 : pivoter = tourner sur place ; répète : je compte chaque tour ; 03 : l'instruction qui cloche.
   Q1 : avance 2, pivote à GAUCHE, avance 1 : le robot va vers le nid au lieu de la bouteille → B (pivote à gauche) ; il fallait pivoter à droite.
   Q2 : répète 3 fois : avance de 2 cases, ramasse → C 6 (et 3 déchets). Questions et réponses à x < 512. Ceinture blanche. Dessins locaux (suffixe Ad17P).
   ============================================================ */

/* La plage : le ciel, la mer, le sable */
function plageAd17PE(c,T=0){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,180);
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(980,40,50,0,7); c.fill();
  c.fillStyle='#339af0'; c.fillRect(-170,140,1396,170); c.fillStyle='#74c0fc';
  for(let n=0;n<10;n++){ const x=((n*160+T*25)%1500)-170; c.beginPath(); c.ellipse(x,150+(n%3)*50,70,10,0,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-170,300); for(let x=-170;x<=1226;x+=40) c.quadraticCurveTo(x+20,290+Math.sin(x*.05+T*2)*6,x+40,300); c.lineTo(1226,320); c.lineTo(-170,320); c.fill();
  c.fillStyle='#ffe8a3'; c.fillRect(-170,316,1396,500); }
/* LE NID DE TORTUE : un petit tas de sable, des œufs, la petite barrière en bois autour ; centré en (x, y) */
function nidAd17PE(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0) lueurCP(c,0,0,95,lueur);
  c.fillStyle='#f4d58d'; c.beginPath(); c.ellipse(0,10,62,30,0,0,7); c.fill();
  c.fillStyle='#fff9f0'; c.strokeStyle='#ced4da'; c.lineWidth=2; [[-20,2],[0,-6],[20,2],[-8,14],[12,14]].forEach(([a,b])=>{ c.beginPath(); c.ellipse(a,b,11,9,0,0,7); c.fill(); c.stroke(); });
  c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.lineCap='round';
  for(let k=0;k<10;k++){ const a=k/10*Math.PI*2, px=Math.cos(a)*80, py=Math.sin(a)*46+10; c.beginPath(); c.moveTo(px,py); c.lineTo(px,py-34); c.stroke(); }
  c.lineWidth=5; c.beginPath(); c.ellipse(0,-12,80,46,0,0,7); c.stroke();
  c.restore(); }
/* UNE BOUTEILLE en plastique (déchet), couchée, centrée en (x, y) */
function bouteilleAd17PE(c,x,y,s=1,{z=1,lueur=0,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.globalAlpha=Math.min(1,a);
  if(lueur>0) lueurCP(c,x,y,56*s,lueur);
  c.translate(x,y); c.scale(k,k); c.rotate(-.3);
  c.fillStyle='rgba(165,216,255,.9)'; c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,-14,56,28,10); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(22,-9); c.lineTo(32,-5); c.lineTo(32,5); c.lineTo(22,9); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(32,-6,8,12); c.fillStyle='#fff'; c.fillRect(-20,-14,20,28);
  c.restore(); }
/* UNE CANETTE écrasée (déchet), centrée en (x, y) */
function canetteAd17PE(c,x,y,s=1,{z=1,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); c.scale(k,k); c.rotate(.4);
  c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-14); c.lineTo(22,-12); c.lineTo(26,0); c.lineTo(22,12); c.lineTo(-26,14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.fillRect(-30,-14,6,28); c.fillStyle='#fff'; c.fillRect(-12,-5,22,10); c.restore(); }
/* LE ROBOT RAMASSEUR vu d'en haut, centré en (x, y), case de côté s ; ang = où il regarde (haut = -π/2) ; une pince devant, un bac vert */
function robotAd17PE(c,x,y,s,ang,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), r=s*.36; c.save();
  if(lueur>0) lueurCP(c,x,y,s*.62,lueur);
  c.translate(x,y); c.scale(k,k); c.rotate(ang+Math.PI/2);
  c.fillStyle='#343a40'; c.fillRect(-r*1.15,-r*.6,r*.32,r*1.2); c.fillRect(r*.83,-r*.6,r*.32,r*1.2);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(0,-r*1.38); c.lineTo(r*.46,-r*.72); c.lineTo(-r*.46,-r*.72); c.closePath(); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(-r*.55,-r*.62,r*1.1,r*.36);
  c.fillStyle='#fff'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*r*.27,-r*.44,r*.1,0,7); c.fill(); });
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.roundRect(-r*.45,-r*.05,r*.9,r*.7,6); c.fill(); c.stroke();
  c.restore(); }
/* MILA, la gardienne du littoral, debout (pieds en yBas) : grand chapeau, gilet vert à bandes, jumelles au cou ; elle montre (bras gauche) */
function milaAd17PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#868e96'; c.fillRect(-44,-210,38,166); c.fillRect(6,-210,38,166);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-54,-48,50,48,10); c.roundRect(4,-48,50,48,10); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-70,-400,140,200,34); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-66,-386,50,186,12); c.roundRect(16,-386,50,186,12); c.fill();
  c.fillStyle='#ffd43b'; c.fillRect(-66,-290,50,10); c.fillRect(16,-290,50,10);
  /* le bras gauche montre, le droit le long du corps */
  const b=Math.sin(T*2)*5; c.strokeStyle='#fff'; c.lineWidth=28; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-130,-320+b); c.moveTo(60,-380); c.lineTo(80,-290); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(-130,-320+b); c.lineTo(-200,-300+b); c.moveTo(80,-290); c.lineTo(78,-214); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-208,-298+b,15,0,7); c.arc(78,-206,15,0,7); c.fill();
  /* jumelles */
  c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(-20,-400); c.lineTo(-10,-330); c.moveTo(20,-400); c.lineTo(10,-330); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-26,-336,22,30,6); c.roundRect(4,-336,22,30,6); c.fill();
  /* tête, tresse, chapeau */
  c.fillStyle=PEAU; c.fillRect(-15,-430,30,36); c.beginPath(); c.arc(0,-468,48,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-472,6,0,7); c.arc(17,-472,6,0,7); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.arc(0,-454,13,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#2b1a0e'; c.beginPath(); c.ellipse(46,-430,12,40,.2,0,7); c.fill();
  c.fillStyle='#d9b26f'; c.beginPath(); c.ellipse(0,-500,100,22,0,0,7); c.fill();
  c.beginPath(); c.roundRect(-50,-550,100,54,[26,26,6,6]); c.fill(); c.fillStyle='#2f9e44'; c.fillRect(-50,-518,100,12);
  c.restore(); }

FILMS['algo-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.73,'01-doigt':4.975,'02-rappel':6.59,'03-erreur':5.465,'04-question':18.7,'04b-reponse':8.015,
    '05-question':16.945,'05b-reponse':8.415,'06-appris':9.805,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-doigt':1.4,'02-rappel':1.2,'03-erreur':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dg,rp,er,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} body.repAd17P #carte .q{margin-bottom:30px;font-size:40px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMila0=m0('Mila'), tGard0=m0('gardienne'), tPlage0=m0('plage'), tRobot0=m0('robot'), tDechets0=m0('déchets'), tNids0=m0('nids'), tDefis0=m0('défis');
  const m1=(w,n=1)=>mot('01-doigt',w,n), tDefi1=m1('défi'), tJoue1=m1('joue'), tCase1=m1('case'), tPar1=m1('par'), tCase1b=m1('case',2), tDoigt1=m1('doigt');
  const m2=(w,n=1)=>mot('02-rappel',w,n), tPiv2=m2('Pivoter'), tTourner2=m2('tourner'), tRepet2=m2('répétition'), tCompte2=m2('compte'), tTour2=m2('tour');
  const m3=(w,n=1)=>mot('03-erreur',w,n), tArrive3=m3("n'arrive"), tEndroit3=m3('endroit'), tCherche3=m3('cherche'), tCloche3=m3('cloche');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBout1=mq1('bouteille'), tAlle1=mq1('allé'), tNid1=mq1('nid'), tQ1c=[mq1('deux'),mq1('pivote'),mq1("d'une")];
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tBoutR=mr1('bouteille'), tDroite1=mr1('droite'), tPivoter1=mr1('pivoter'), tDroite2=mr1('droite',2), tNidR=mr1('nid'), tProt=mr1('protégé');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRepQ2=mq2('Répète'), tTroisQ2=mq2('trois'), tAvQ2=mq2('avance'), tRamQ2=mq2('ramasse'), tCombQ2=mq2('combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDeux2=mr2('Deux'), tB2s=[mr2('deux',2),mr2('deux',3),mr2('deux',4)], tPl2=[mr2('plus'),mr2('plus',2)], tSix2=mr2('six'), tDechets2=mr2('déchets');
  const mA=(w,n=1)=>mot('06-appris',w,n), tJoueA=mA('joue'), tChercheA=mA('cherche'), tCompteA=mA('compte');
  const finTitre=tMila0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', HAUT=-Math.PI/2, DROITE=0;
  const centre=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  const caseT=(c,G,i,j,coul,a=1)=>{ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle=coul; c.fillRect(G.x+i*G.s+4,G.y+j*G.s+4,G.s-8,G.s-8); c.restore(); };
  const sable=c=>{ c.fillStyle='#ffe8a3'; c.fillRect(-170,-40,1396,800); c.fillStyle='rgba(217,165,91,.25)'; for(let k=0;k<60;k++){ c.beginPath(); c.arc(-150+(k*197)%1380,(k*113)%760,4,0,7); c.fill(); } };
  function grille(c,G,{z=1}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+8,y+8,cols*s,rows*s); c.fillStyle='#fff3bf'; c.fillRect(x,y,cols*s,rows*s);
    c.strokeStyle='#d9a55b'; c.lineWidth=4; c.beginPath();
    for(let i=0;i<=cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=0;j<=rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke(); c.restore(); }
  /* une carte d'instruction ; icône 'a', 'd', 'g', ou 'r' (ramasse : une pince) ; barre = barrée en rouge ; lignes séparées par « | » */
  function carte(c,x,y,w,h,txt,{icone='a',dos=false,lueur=0,z=1,taille=40,rouge=0}={}){ if(z<=0) return; const k=Math.min(1.08,z); c.save();
    c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.65*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-12,-12,w+24,h+24,20); c.fill(); }
    if(rouge>0){ c.fillStyle=`rgba(255,135,135,${.7*Math.min(1,rouge)})`; c.beginPath(); c.roundRect(-12,-12,w+24,h+24,20); c.fill(); }
    c.fillStyle=dos?'#1971c2':'#fff9db'; c.strokeStyle=dos?'#a5d8ff':'#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(0,0,w,h,14); c.fill(); c.stroke();
    if(dos){ ecrire(c,'?',w/2,h/2,h*.6,'#fff'); c.restore(); return; }
    const ix=Math.min(h*.42,44), iy=h/2, L=Math.min(h*.26,28); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=L*.32; c.lineCap='round';
    if(icone==='r'){ c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.moveTo(ix,iy-L); c.lineTo(ix,iy); c.moveTo(ix-14,iy+L); c.lineTo(ix,iy); c.lineTo(ix+14,iy+L); c.stroke(); }
    else { c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.4); } else { c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.2); c.quadraticCurveTo(ix,iy-L*.7,ix+(icone==='d'?L*.5:-L*.5),iy-L*.7); } c.stroke();
      c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy-L*1.1); c.lineTo(ix-L*.45,iy-L*.35); c.lineTo(ix+L*.45,iy-L*.35); }
      else { const sx=icone==='d'?1:-1, px=ix+sx*L*.95; c.moveTo(px,iy-L*.7); c.lineTo(px-sx*L*.6,iy-L*1.15); c.lineTo(px-sx*L*.6,iy-L*.25); } c.closePath(); c.fill(); }
    const lignes=txt.split('|'); lignes.forEach((s,n)=>ecrire(c,s,ix*2,h/2+(n-(lignes.length-1)/2)*taille*1.1,taille,'#343a40','left'));
    c.restore(); }
  function etat(T,[i0,j0],ang0,prog,d=.36){ let i=i0, j=j0, ang=ang0; const vues=[];
    for(const [t,o] of prog){ if(T<t) break; const u=douxE(entreE(T,t,t+d));
      if(o==='a'){ const di=Math.round(Math.cos(ang)), dj=Math.round(Math.sin(ang)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,ang,vues}; }
      else { const da=o==='d'?Math.PI/2:-Math.PI/2; if(u>=1) ang+=da; else return {i,j,ang:ang+da*u,vues}; } }
    return {i,j,ang,vues}; }
  /* LE DOIGT qui montre (vu de dessus), la pointe en (x, y) */
  function doigt(c,x,y,{z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k); c.rotate(.5);
    c.fillStyle='#f1c27d'; c.strokeStyle='#a0673e'; c.lineWidth=3; c.beginPath(); c.roundRect(-13,0,26,80,13); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-34,60,68,70,22); c.fill(); c.stroke(); c.fillStyle='#ffe3e3'; c.beginPath(); c.roundRect(-8,6,16,16,6); c.fill(); c.restore(); }

  /* Q1 : la plage quadrillée à gauche ; le nid hors du quadrillage, à gauche de la case [0, 1] ; la bouteille en [2, 1] */
  const G1={x:150,y:250,s:110,cols:3,rows:4}, DEP1=[1,3], BOUT=[2,1];
  const P1=[[`avance de 2${NBSP}cases`,'a'],['pivote à gauche','g'],[`avance de 1${NBSP}case`,'a']];
  const progFaux=[[tAlle1-.3,'a'],[tAlle1+.1,'a'],[tAlle1+.5,'g'],[tAlle1+.9,'a']];
  const progBon=[[tDroite2+.2,'a'],[tDroite2+.6,'a'],[tDroite2+1,'d'],[tDroite2+1.4,'a']];
  /* 01, 03 : la plage à droite */
  const GH={x:600,y:140,s:115,cols:4,rows:4}, DEPH=[0,3];
  const progD=[[tCase1,'a'],[tPar1,'a'],[tCase1b,'d'],[tDoigt1,'a']];
  const progE=[[er+.3,'a'],[er+.7,'a'],[er+1.1,'g'],[er+1.5,'a']];
  /* Q2 : une bande de 7 cases, les déchets en 2, 4, 6 */
  const S2=82, X2=-70, Y2=336;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tJoueA,'je joue le programme case par case',230],[tChercheA,`je cherche l'instruction qui cloche`,370],[tCompteA,`répète${NBSP}: je compte chaque tour`,510]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(20,y,13,0,7); c.fill(); ecrire(c,s,55,y,50*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : répète 3 fois : avance de 2 cases, ramasse */
      sable(c); const enR=T>=r2;
      /* le bloc « répète » */
      const bw=560, bx=-70, by=14; c.fillStyle='#fff4e6'; c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.roundRect(bx,by,bw,262,20); c.fill(); c.stroke();
      c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(bx,by,bw,70,[20,20,0,0]); c.fill();
      if(T>=tRepQ2) ecrire(c,T>=tTroisQ2?`répète 3 fois${NBSP}:`:'répète',bx+30,by+36,48,'#fff','left');
      const lc=enR&&tB2s.some(t=>T>=t&&T<t+.5)?1:0, lr=enR&&tB2s.some(t=>T>=t+.5&&T<t+.9)?1:0;
      carte(c,bx+24,by+86,bw-48,76,`avance de 2${NBSP}cases`,{taille:42,dos:T<tAvQ2,lueur:lc});
      carte(c,bx+24,by+174,bw-48,76,'ramasse',{icone:'r',taille:42,dos:T<tRamQ2,lueur:lr});
      /* la bande */
      let p=0; if(enR) tB2s.forEach(t=>{ if(T>=t) p+=2*douxE(entreE(T,t,t+.45)); });
      c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(X2+6,Y2+6,7*S2,S2); c.fillStyle='#fff3bf'; c.fillRect(X2,Y2,7*S2,S2);
      for(let i=1;i<=Math.floor(p+.01);i++) caseT(c,{x:X2,y:Y2,s:S2},i,0,'#ffd43b',.5);
      c.strokeStyle='#d9a55b'; c.lineWidth=4; c.beginPath(); for(let i=0;i<=7;i++){ c.moveTo(X2+i*S2,Y2); c.lineTo(X2+i*S2,Y2+S2); } c.moveTo(X2,Y2); c.lineTo(X2+7*S2,Y2); c.moveTo(X2,Y2+S2); c.lineTo(X2+7*S2,Y2+S2); c.stroke();
      [2,4,6].forEach((i,n)=>{ const pris=enR&&T>=tB2s[n]+.5; if(pris) return; const x=X2+(i+.5)*S2, y=Y2+S2/2; n===1?canetteAd17PE(c,x,y,1.05):bouteilleAd17PE(c,x,y,1); });
      robotAd17PE(c,X2+(p+.5)*S2,Y2+S2/2,S2*1.05,DROITE);
      if(enR) tB2s.forEach((t,n)=>{ if(T>=t+.25) rondNombreE(c,'2',X2+(n*2+1.5)*S2,Y2-32,24,{z:zoom(T,t+.25,.5)}); });
      if(!enR&&T>=tCombQ2) rondNombreE(c,'?',215,520,50,{z:zoom(T,tCombQ2,.5),coul:ORANGE});
      if(enR){ const parts=[['2',tB2s[0],0],['+',tPl2[0],65],['2',tB2s[1],130],['+',tPl2[1],195],['2',tB2s[2],260],['=',tSix2,325],['6',tSix2,395]];
        parts.forEach(([s,t,x])=>{ if(T>=t) ecrire(c,s,x,520,76*zoom(T,t,.45),s==='6'?VERT:'#212529'); });
        if(T>=tSix2){ c.strokeStyle=VERT; c.lineWidth=6; c.beginPath(); c.arc(395,520,48,0,7); c.stroke(); }
        if(T>=tDechets2) etiquetteME(c,'3 déchets ramassés',215,620,44,{z:zoom(T,tDechets2,.45),coul:VERT}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le robot va vers le nid ; quelle instruction changer ? */
      sable(c); const enR=T>=r1;
      const fixe=enR&&T>=tPivoter1;
      P1.forEach(([txt,ic],k)=>{ const k1=k===1;
        carte(c,-70,8+k*78,560,70,k1&&fixe?'pivote à droite':txt,{icone:k1&&fixe?'d':ic,taille:46,dos:T<tQ1c[k],
          rouge:k1&&enR&&T<tPivoter1?1:0,lueur:k1&&fixe&&T<tDroite2+.2?1:0}); });
      grille(c,G1,{z:zoom(T,q1+.1,.4)});
      const prot=enR&&T>=tProt;
      nidAd17PE(c,G1.x-62,centre(G1,0,1)[1]+6,.8,{lueur:(!enR&&T>=tNid1)||prot?1:0});
      const e=enR&&T>=tDroite2?etat(T,DEP1,HAUT,progBon):(enR?{i:0,j:1,ang:Math.PI,vues:[]}:(T>=tAlle1-.3?etat(T,DEP1,HAUT,progFaux):{i:1,j:3,ang:HAUT,vues:[]}));
      e.vues.forEach(([i,j])=>caseT(c,G1,i,j,enR&&T>=tDroite2?'#ffd43b':'#ffc9c9',.6));
      const pris=enR&&T>=tDroite2+1.7;
      bouteilleAd17PE(c,...centre(G1,...BOUT),1.1,{z:zoom(T,tBout1,.5),lueur:(!enR&&T>=tBout1&&T<tAlle1)||(enR&&T>=tBoutR&&T<tPivoter1)?1:0,a:pris?1-entreE(T,tDroite2+1.7,tDroite2+2.1):1});
      const [x,y]=centre(G1,e.i,e.j); robotAd17PE(c,x,y,G1.s,e.ang);
      if(!enR&&T>=tNid1) rondNombreE(c,'!',G1.x-62,centre(G1,0,1)[1]-80,30,{z:zoom(T,tNid1,.5),coul:ROUGE});
      tab.maj(); return; }

    if(T>=er){ /* 03 : le robot n'arrive pas au bon endroit : l'instruction qui cloche */
      sable(c);
      const P=[[`avance de 2${NBSP}cases`,'a'],['pivote à gauche','g'],[`avance de 1${NBSP}case`,'a']];
      P.forEach(([txt,ic],k)=>carte(c,-40,160+k*120,500,100,txt,{icone:ic,taille:42,rouge:k===1&&T>=tCloche3?1:0}));
      grille(c,GH); const e=etat(T,DEPH,HAUT,progE); e.vues.forEach(([i,j])=>caseT(c,GH,i,j,'#ffc9c9',.6));
      bouteilleAd17PE(c,...centre(GH,1,1),1.1,{lueur:T>=tEndroit3?1:0});
      const [x,y]=centre(GH,e.i,e.j); robotAd17PE(c,x,y,GH.s,e.ang);
      if(T>=tArrive3) rondNombreE(c,'?',x,y-80,36,{z:zoom(T,tArrive3,.5),coul:ROUGE});
      if(T>=tCherche3) etiquetteME(c,`l'instruction qui cloche`,220,560,40,{z:zoom(T,tCherche3,.45),coul:ROUGE});
      tab.maj(); return; }

    if(T>=rp){ /* 02 : rappels */
      sable(c);
      const u=douxE(entreE(T,tTourner2,tTourner2+.9));
      grille(c,{x:60,y:200,s:180,cols:1,rows:1}); robotAd17PE(c,150,290,180,HAUT+u*Math.PI/2);
      if(T>=tTourner2){ c.strokeStyle=ORANGE; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.arc(150,290,120,-Math.PI/2+.15,-Math.PI/2+.15+u*(Math.PI/2-.3)); c.stroke(); }
      if(T>=tPiv2) etiquetteME(c,`pivoter${NBSP}: je tourne sur place`,700,250,44,{z:zoom(T,tPiv2,.45),coul:BLEU});
      if(T>=tRepet2){ c.save(); c.translate(150,520); const z=zoom(T,tRepet2,.4); c.scale(z,z); c.strokeStyle='#e8590c'; c.lineWidth=12; c.beginPath(); c.arc(0,0,60,.4,5.5); c.stroke();
        c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(60,-30); c.lineTo(76,10); c.lineTo(36,0); c.closePath(); c.fill(); c.restore(); }
      if(T>=tRepet2) etiquetteME(c,`répète${NBSP}: je compte chaque tour`,700,520,44,{z:zoom(T,tRepet2,.45),coul:ORANGE,lueur:T>=tTour2?1:0});
      tab.maj(); return; }

    if(T>=dg){ /* 01 : je joue le programme case par case, avec le doigt */
      sable(c);
      const P=[[`avance de 2${NBSP}cases`,'a'],['pivote à droite','d'],[`avance de 1${NBSP}case`,'a']];
      const lu=[T>=tCase1&&T<tCase1b,T>=tCase1b&&T<tDoigt1,T>=tDoigt1];
      P.forEach(([txt,ic],k)=>carte(c,-40,170+k*120,500,100,txt,{icone:ic,taille:42,lueur:lu[k]?1:0}));
      grille(c,GH); const e=etat(T,DEPH,HAUT,progD); e.vues.forEach(([i,j])=>caseT(c,GH,i,j,'#ffd43b',.5));
      bouteilleAd17PE(c,...centre(GH,1,1),1.1);
      const [x,y]=centre(GH,e.i,e.j); robotAd17PE(c,x,y,GH.s,e.ang);
      if(T>=tJoue1) doigt(c,x+30,y+30,{z:zoom(T,tJoue1,.4)});
      if(T>=tDefi1) etiquetteME(c,'case par case',220,90,50,{z:zoom(T,tCase1,.45),coul:BLEU});
      tab.maj(); return; }

    /* l'accroche : la plage, Mila, le robot, le nid protégé, des déchets */
    plageAd17PE(c,T);
    nidAd17PE(c,560,560,1,{lueur:T>=tNids0&&T<tDefis0?1:0});
    bouteilleAd17PE(c,180,640,1.2,{z:zoom(T,tDechets0,.5)}); canetteAd17PE(c,330,470,1.1,{z:zoom(T,tDechets0+.15,.5)});
    robotAd17PE(c,40,520,150,DROITE,{z:zoom(T,tRobot0-.1,.4),lueur:T>=tRobot0&&T<tDechets0?1:0});
    milaAd17PE(c,900,700,1.02,{T});
    if(T>=tMila0) etiquetteME(c,'Mila',200,70,60,{z:zoom(T,tMila0,.45),coul:BLEU});
    if(T>=tGard0) etiquetteME(c,'gardienne du littoral',280,190,46,{z:zoom(T,tGard0,.45),coul:VERT});
    if(T>=tNids0) etiquetteME(c,'un nid de tortues',560,420,42,{z:zoom(T,tNids0,.45),coul:'#8a5a2b'});
    if(T>=tDefis0) etiquetteME(c,`des défis${NBSP}!`,660,80,52,{z:zoom(T,tDefis0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quelle'); const phrase1=[qa('Quelle instruction'),qa(`faut-il changer${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('combien').saute(-1); const phrase2=[qb('De combien de cases'),qb('le robot avance-t-il'),qb(`en tout${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`avance de 2${NBSP}cases`,tqa('A'),tqa('cases')],['pivote à gauche',tqa('B'),tqa('gauche')],[`avance de 1${NBSP}case`,tqa('C'),tqa('case')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('La bouteille est à droite,'),ra('il fallait pivoter à droite.'),ra('Et le nid est protégé'+NBSP+'!')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5',tqb('A'),tqb('cinq')],['3',tqb('B'),tqb('trois',2)],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb(`Deux, trois fois${NBSP}:`),rb('deux plus deux plus deux,'),rb('six cases.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDefis0+.4,`Défi${NBSP}:<br>les programmes`);
  return { clips,FIN,titre:'Le robot de la gardienne du littoral',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dg,rp,er,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repAd17P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); dessiner(T);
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
