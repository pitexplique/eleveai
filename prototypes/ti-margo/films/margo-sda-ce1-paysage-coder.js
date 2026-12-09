/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 15 : « Le chasse-neige de la déneigeuse » (micro ce1_algo_deplacement), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-coder-paysage.json.
   Odile, la déneigeuse (bonnet, gants), conduit un chasse-neige orange ; Ti Margo écrit son programme. Le plan du village en quadrillage, sous la neige :
   les cases où passe le chasse-neige deviennent grises (déneigées). 02 : il regarde vers moi, sa droite n'est pas ma droite.
   03 : la boulangerie 2 cases devant : « avance de 2 cases ». Q1 : l'école 3 cases plus haut → A « avance de 3 cases ».
   Q2 : la mairie 2 cases plus haut puis 2 à droite → B « avance de 2, pivote à droite, avance de 2 ». Questions et réponses à x < 512.
   Ceinture blanche. Dessins locaux (suffixe Cd15P).
   ============================================================ */

/* Le village sous la neige : le ciel, les montagnes, les maisons au toit blanc, la rue (yR) */
function villageCd15PE(c,{yR=520,T=0}={}){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,yR+40);
  c.fillStyle='#a5b4c4'; c.beginPath(); c.moveTo(-170,300); c.lineTo(80,40); c.lineTo(300,260); c.lineTo(520,20); c.lineTo(820,280); c.lineTo(1030,60); c.lineTo(1226,240); c.lineTo(1226,400); c.lineTo(-170,400); c.closePath(); c.fill();
  c.fillStyle='#fff'; [[80,40],[520,20],[1030,60]].forEach(([x,y])=>{ c.beginPath(); c.moveTo(x,y); c.lineTo(x+70,y+70); c.lineTo(x+20,y+56); c.lineTo(x-10,y+80); c.lineTo(x-60,y+62); c.closePath(); c.fill(); });
  const M=[[-150,'#ffc9c9'],[60,'#fff3bf'],[270,'#d3f9d8'],[640,'#e5dbff'],[860,'#ffd8a8'],[1060,'#c5f6fa']];
  M.forEach(([x,coul])=>{ c.fillStyle=coul; c.fillRect(x,330,170,yR-330); c.fillStyle='#8a5a2b'; c.fillRect(x+66,yR-80,40,80);
    c.fillStyle='#74c0fc'; c.fillRect(x+16,370,40,36); c.fillRect(x+114,370,40,36);
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-16,336); c.lineTo(x+85,262); c.lineTo(x+186,336); c.closePath(); c.fill();
    c.strokeStyle='#dee2e6'; c.lineWidth=3; c.stroke(); });
  c.fillStyle='#fff'; c.fillRect(-170,yR,1396,40); c.fillStyle='#868e96'; c.fillRect(-170,yR+40,1396,800-yR);
  c.fillStyle='#fff'; for(let k=0;k<40;k++){ const x=((k*137+T*30)%1400)-170, y=((k*89+T*60)%560)-40; c.beginPath(); c.arc(x,y,4+(k%3),0,7); c.fill(); } }
/* LE CHASSE-NEIGE vu de côté, roues sur yBas, face vers la droite ; Odile dans la cabine (bonnet rouge) */
function chasseNeigeCd15PE(c,x,yBas,s=1,{T=0,roule=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-230,-190,330,130,14); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(40,-330,170,270,20); c.fill();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(64,-310,122,110,12); c.fill();
  /* Odile : visage, bonnet rouge à pompon, écharpe */
  const PEAU='#f1c27d'; c.fillStyle=PEAU; c.beginPath(); c.arc(120,-246,32,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(130,-250,4,0,7); c.arc(146,-250,4,0,7); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=3; c.beginPath(); c.arc(138,-236,8,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(120,-262,33,Math.PI,2*Math.PI); c.fill(); c.fillRect(86,-266,68,12);
  c.fillStyle='#fff'; c.beginPath(); c.arc(118,-300,10,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(96,-218,52,14);
  /* le gyrophare, la lame jaune devant */
  c.fillStyle=Math.sin(T*8)>0?'#ffd43b':'#fab005'; c.beginPath(); c.roundRect(110,-356,40,26,8); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(230,-150); c.quadraticCurveTo(310,-120,300,-10); c.lineTo(250,-10); c.quadraticCurveTo(262,-110,214,-130); c.closePath(); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.moveTo(210,-110); c.lineTo(250,-90); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(300,-14,40,18,0,0,7); c.fill();
  /* roues */
  const a=roule?T*6:0; [-150,140].forEach(rx=>{ c.fillStyle='#212529'; c.beginPath(); c.arc(rx,-50,50,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(rx,-50,20,0,7); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(rx+Math.cos(a)*20,-50+Math.sin(a)*20); c.lineTo(rx+Math.cos(a)*46,-50+Math.sin(a)*46); c.stroke(); });
  c.restore(); }
/* LE CHASSE-NEIGE vu d'en haut, centré en (x, y), case de côté s ; ang = où il regarde (haut = -π/2) ; la lame jaune devant */
function chasseHautCd15PE(c,x,y,s,ang,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z)*s/84; c.save();
  if(lueur>0) lueurCP(c,x,y,s*.62,lueur);
  c.translate(x,y); c.scale(k,k); c.rotate(ang+Math.PI/2);
  c.fillStyle='#212529'; [[-34,-20],[34,-20],[-34,24],[34,24]].forEach(([a,b])=>{ c.beginPath(); c.roundRect(a-8,b-12,16,24,4); c.fill(); });
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-28,-14,56,52,8); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-26,-34,52,26,8); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(-18,-30,36,10);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-6,7,0,7); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(-44,-42); c.quadraticCurveTo(0,-58,44,-42); c.lineTo(44,-36); c.quadraticCurveTo(0,-50,-44,-36); c.closePath(); c.fill(); c.stroke();
  c.restore(); }
/* LE PLAN DU VILLAGE quadrillé, sous la neige : G = {x, y, s, cols, rows} ; nettes = cases déjà déneigées (grises) */
function planCd15PE(c,G,{z=1,nettes=[]}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x+8,y+8,cols*s,rows*s); c.fillStyle='#f8f9fa'; c.fillRect(x,y,cols*s,rows*s);
  c.fillStyle='#adb5bd'; nettes.forEach(([i,j])=>c.fillRect(x+i*s+3,y+j*s+3,s-6,s-6));
  c.strokeStyle='#74c0fc'; c.lineWidth=4; c.beginPath();
  for(let i=0;i<=cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=0;j<=rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke();
  c.restore(); }
/* UN BÂTIMENT dans une case (vu de face, toit enneigé) : centré en (x, y) ; type 'boul' (pain), 'ecole' (cloche), 'mairie' (drapeau) */
function batimentCd15PE(c,x,y,s,type,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s/100; c.save();
  if(lueur>0) lueurCP(c,x,y,s*.7,lueur);
  c.translate(x,y); c.scale(k,k);
  const coul={boul:'#ffd8a8',ecole:'#d3f9d8',mairie:'#e5dbff'}[type];
  c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=3; c.fillRect(-36,-10,72,50); c.strokeRect(-36,-10,72,50);
  c.fillStyle='#8a5a2b'; c.fillRect(-10,14,20,26);
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-46,-8); c.lineTo(0,-42); c.lineTo(46,-8); c.closePath(); c.fill(); c.stroke();
  if(type==='boul'){ c.fillStyle='#e8a33d'; c.beginPath(); c.ellipse(0,2,20,8,-.3,0,7); c.fill(); c.strokeStyle='#a0522d'; c.lineWidth=2; for(let n=-1;n<=1;n++){ c.beginPath(); c.moveTo(n*8-3,-2); c.lineTo(n*8+3,6); c.stroke(); } }
  if(type==='ecole'){ c.fillStyle='#fab005'; c.beginPath(); c.moveTo(-8,-20); c.quadraticCurveTo(0,-36,8,-20); c.lineTo(10,-14); c.lineTo(-10,-14); c.closePath(); c.fill(); }
  if(type==='mairie'){ c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-42); c.lineTo(0,-70); c.stroke();
    c.fillStyle='#1c7ed6'; c.fillRect(0,-70,12,16); c.fillStyle='#fff'; c.fillRect(12,-70,12,16); c.fillStyle='#e03131'; c.fillRect(24,-70,12,16);
    c.fillStyle='#74c0fc'; c.fillRect(-28,-2,14,12); c.fillRect(14,-2,14,12); }
  c.restore(); }

FILMS['coder']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.14,'01-ecrire':6.8,'02-sa-place':7.44,'03-exemple':5.02,'04-question':20.39,'04b-reponse':5.205,
    '05-question':18.48,'05b-reponse':6.89,'06-appris':9.775,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ecrire':1.2,'02-sa-place':1.4,'03-exemple':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ec,sp,ex,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:40px!important;min-height:84px;line-height:1.08;margin:6px 4px!important;} #carte .q{font-size:46px!important;line-height:1.1;} body.repCd15P #carte .q{margin-bottom:30px;font-size:40px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tOdile0=m0('Odile'), tDeneig0=m0('déneigeuse'), tRues0=m0('rues'), tChasse0=m0('chasse-neige'), tMoi0=m0('moi'), tProg0=m0('programme');
  const m1=(w,n=1)=>mot('01-ecrire',w,n), tEcrire1=m1('Écrire'), tDire1=m1('dire'), tInstr1=m1('instruction'), tFois1=m1('fois'), tOrdre1=m1("l'ordre");
  const m2=(w,n=1)=>mot('02-sa-place',w,n), tAtt2=m2('Attention'), tPlace2=m2('place'), tMoi2=m2('moi'), tSaDr2=m2('droite'), tMaDr2=m2('droite',2);
  const m3=(w,n=1)=>mot('03-exemple',w,n), tBoul3=m3('boulangerie'), tDeux3=m3('deux'), tDevant3=m3('devant'), tEcris3=m3("j'écris"), tAvance3=m3('avance');
  const mq1=(w,n=1)=>mot('04-question',w,n), tHautQ1=mq1('haut'), tEcoleQ1=mq1("L'école"), tTroisQ1=mq1('trois'), tQuelQ1=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tEcoleR=mr1("L'école"), tDroitR=mr1('droit'), tAvR=mr1('avance'), tTroisR=mr1('trois');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuelQ2=mq2('Quel'), tMairieQ2=mq2('mairie');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tDeux2=mr2('Deux'), tPivote2=mr2('pivote'), tDeux2b=mr2('deux'), tMairie2=mr2('mairie');
  const mA=(w,n=1)=>mot('06-appris',w,n), tEcrisA=mA("J'écris"), tPlaceA=mA('place'), tJoueA=mA('joue'), tVerifA=mA('vérifier');
  const finTitre=tOdile0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', HAUT=-Math.PI/2, BAS=Math.PI/2;
  const centre=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  /* une carte d'instruction (même dessin qu'au 14) */
  function carte(c,x,y,w,h,txt,{icone='a',dos=false,lueur=0,z=1,taille=36}={}){ if(z<=0) return; const k=Math.min(1.08,z); c.save();
    c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.65*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-12,-12,w+24,h+24,20); c.fill(); }
    c.fillStyle=dos?'#1971c2':'#fff9db'; c.strokeStyle=dos?'#a5d8ff':'#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(0,0,w,h,14); c.fill(); c.stroke();
    if(dos){ ecrire(c,'?',w/2,h/2,h*.6,'#fff'); c.restore(); return; }
    const ix=Math.min(h*.42,44), iy=h/2, L=Math.min(h*.26,30); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=L*.32; c.lineCap='round';
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.4); } else { c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.2); c.quadraticCurveTo(ix,iy-L*.7,ix+(icone==='d'?L*.5:-L*.5),iy-L*.7); } c.stroke();
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy-L*1.1); c.lineTo(ix-L*.45,iy-L*.35); c.lineTo(ix+L*.45,iy-L*.35); }
    else { const sx=icone==='d'?1:-1, px=ix+sx*L*.95; c.moveTo(px,iy-L*.7); c.lineTo(px-sx*L*.6,iy-L*1.15); c.lineTo(px-sx*L*.6,iy-L*.25); } c.closePath(); c.fill();
    const lignes=txt.split('|'); lignes.forEach((s,n)=>ecrire(c,s,ix*2,h/2+(n-(lignes.length-1)/2)*taille*1.1,taille,'#343a40','left'));
    c.restore(); }
  function etat(T,[i0,j0],ang0,prog,d=.38){ let i=i0, j=j0, ang=ang0; const vues=[];
    for(const [t,o] of prog){ if(T<t) break; const u=douxE(entreE(T,t,t+d));
      if(o==='a'){ const di=Math.round(Math.cos(ang)), dj=Math.round(Math.sin(ang)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,ang,vues}; }
      else { const da=o==='d'?Math.PI/2:-Math.PI/2; if(u>=1) ang+=da; else return {i,j,ang:ang+da*u,vues}; } }
    return {i,j,ang,vues}; }
  const fondNeige=c=>{ c.fillStyle='#e7f5ff'; c.fillRect(-170,-40,1396,800); };

  /* 01 et 03 : le plan à droite, le programme à gauche */
  const GH={x:600,y:150,s:112,cols:4,rows:4}, DEPH=[1,3];
  const progH=[[tAvance3,'a'],[tAvance3+.45,'a']];
  /* questions : à gauche (x < 512) */
  const G1={x:120,y:150,s:104,cols:3,rows:5}, DEP1=[1,4], ECOLE=[1,1];
  const prog1=[[tAvR,'a'],[tAvR+.42,'a'],[tAvR+.84,'a']];
  const G2={x:30,y:180,s:110,cols:4,rows:4}, DEP2=[0,3], MAIRIE=[2,1];
  const prog2=[[tDeux2,'a'],[tDeux2+.45,'a'],[tPivote2,'d'],[tDeux2b,'a'],[tDeux2b+.45,'a']];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tEcrisA,'une instruction à la fois, dans l\'ordre',230],[tPlaceA,'je me mets à sa place',370],[tJoueA,'je joue mon programme pour vérifier',510]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(20,y,13,0,7); c.fill(); ecrire(c,s,55,y,50*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la mairie, 2 cases plus haut puis 2 à droite */
      fondNeige(c); const enR=T>=r2;
      const e=enR?etat(T,DEP2,HAUT,prog2):{i:DEP2[0],j:DEP2[1],ang:HAUT,vues:[]};
      planCd15PE(c,G2,{z:zoom(T,q2+.1,.4),nettes:[DEP2,...e.vues]});
      batimentCd15PE(c,...centre(G2,...MAIRIE),G2.s,'mairie',{z:zoom(T,tMairieQ2,.5),lueur:enR&&T>=tMairie2?1:0});
      if(!enR&&T>=tMairieQ2) etiquetteME(c,'la mairie',260,110,46,{z:zoom(T,tMairieQ2,.45),coul:'#7048e8'});
      if(enR&&T>=tDeux2&&T<tPivote2){ const n=[tDeux2,tDeux2+.45].filter(t=>T>=t).length; if(n>0) rondNombreE(c,String(n),G2.x-34,centre(G2,0,3-n)[1],28,{z:zoom(T,tDeux2+(n-1)*.45,.5)}); }
      if(enR&&T>=tDeux2b&&T<tMairie2){ const n=[tDeux2b,tDeux2b+.45].filter(t=>T>=t).length; if(n>0) rondNombreE(c,String(n),centre(G2,n,0)[0],centre(G2,0,0)[1]+10,28,{z:zoom(T,tDeux2b+(n-1)*.45,.5)}); }
      const [x,y]=centre(G2,e.i,e.j); chasseHautCd15PE(c,x,y,G2.s,e.ang);
      if(enR&&T>=tMairie2) etiquetteME(c,`la mairie${NBSP}!`,260,110,50,{z:zoom(T,tMairie2,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : l'école 3 cases plus haut */
      fondNeige(c); const enR=T>=r1;
      const e=enR?etat(T,DEP1,HAUT,prog1):{i:DEP1[0],j:DEP1[1],ang:HAUT,vues:[]};
      planCd15PE(c,G1,{z:zoom(T,q1+.1,.4),nettes:[DEP1,...e.vues]});
      batimentCd15PE(c,...centre(G1,...ECOLE),G1.s,'ecole',{z:zoom(T,tEcoleQ1,.5),lueur:enR&&T>=tEcoleR&&T<tAvR?1:(enR&&e.vues.length===3?1:0)});
      if(T>=tEcoleQ1) etiquetteME(c,`l'école`,G1.x+G1.s*G1.cols+30,centre(G1,0,1)[1],40,{z:zoom(T,tEcoleQ1,.45),coul:VERT});
      if(enR&&T>=tAvR){ const n=prog1.filter(([t])=>T>=t).length; if(n>0) rondNombreE(c,String(n),G1.x-46,centre(G1,0,4-n)[1],30,{z:zoom(T,prog1[n-1][0],.5)}); }
      const [x,y]=centre(G1,e.i,e.j); chasseHautCd15PE(c,x,y,G1.s,e.ang,{lueur:!enR&&T>=tHautQ1&&T<tEcoleQ1?1:0});
      if(!enR&&T>=tHautQ1){ flecheRD(c,G1.x-40,centre(G1,0,4)[1]+30,G1.x-40,centre(G1,0,4)[1]-80,{u:entreE(T,tHautQ1,tHautQ1+.4),coul:ORANGE,lw:9}); }
      if(!enR&&T>=tTroisQ1) rondNombreE(c,'3',G1.x-46,centre(G1,0,2)[1],30,{z:zoom(T,tTroisQ1,.5)});
      tab.maj(); return; }

    if(T>=ex){ /* 03 : la boulangerie 2 cases devant ; j'écris « avance de 2 cases » ; il y va */
      fondNeige(c);
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-40,140,520,420,20); c.fill(); c.stroke();
      ecrire(c,'mon programme',220,190,40,'#495057');
      if(T>=tEcris3) carte(c,-20,250,480,110,`avance de 2${NBSP}cases`,{icone:'a',taille:44,z:zoom(T,tEcris3,.4),lueur:T>=tAvance3?1:0});
      const e=etat(T,DEPH,HAUT,progH);
      planCd15PE(c,GH,{nettes:[DEPH,...e.vues]});
      batimentCd15PE(c,...centre(GH,1,1),GH.s,'boul',{z:zoom(T,tBoul3,.5),lueur:e.vues.length===2?1:0});
      if(T>=tBoul3) etiquetteME(c,'la boulangerie',820,95,44,{z:zoom(T,tBoul3,.45),coul:'#d9480f'});
      if(T>=tDeux3&&T<tEcris3) rondNombreE(c,'2',GH.x-40,centre(GH,0,2)[1],30,{z:zoom(T,tDeux3,.5)});
      const [x,y]=centre(GH,e.i,e.j); chasseHautCd15PE(c,x,y,GH.s,e.ang,{lueur:T>=tDevant3&&T<tEcris3?1:0});
      tab.maj(); return; }

    if(T>=sp){ /* 02 : il regarde vers moi : sa droite est de MON côté gauche */
      fondNeige(c);
      const tourne=douxE(entreE(T,tMoi2-.2,tMoi2+.4)), ang=HAUT+tourne*Math.PI;
      chasseHautCd15PE(c,400,330,280,ang);
      if(T>=tPlace2) etiquetteME(c,'je me mets à sa place',400,70,48,{z:zoom(T,tPlace2,.45),coul:BLEU});
      if(T>=tSaDr2){ flecheRD(c,250,330,40,330,{u:entreE(T,tSaDr2,tSaDr2+.4),coul:ROSE,lw:12}); etiquetteME(c,'sa droite',150,450,48,{z:zoom(T,tSaDr2,.45),coul:ROSE}); }
      if(T>=tMaDr2){ flecheRD(c,560,330,770,330,{u:entreE(T,tMaDr2,tMaDr2+.4),coul:BLEU,lw:12}); etiquetteME(c,'ma droite',660,450,48,{z:zoom(T,tMaDr2,.45),coul:BLEU}); }
      tab.maj(); return; }

    if(T>=ec){ /* 01 : écrire un programme */
      fondNeige(c);
      planCd15PE(c,GH); chasseHautCd15PE(c,...centre(GH,...DEPH),GH.s,HAUT);
      if(T>=tEcrire1) etiquetteME(c,'écrire un programme',220,70,46,{z:zoom(T,tEcrire1,.45),coul:BLEU});
      const P=[[`avance de …${NBSP}cases`,'a'],['pivote à droite','d'],['pivote à gauche','g']];
      P.forEach(([txt,ic],k)=>carte(c,-30,150+k*126,500,104,txt,{icone:ic,taille:44,z:zoom(T,tDire1+k*.2,.4),lueur:T>=tInstr1+k*.35&&T<tInstr1+(k+1)*.35+.2?1:0}));
      if(T>=tInstr1) etiquetteME(c,'une instruction à la fois',210,560,40,{z:zoom(T,tInstr1,.45),coul:VERT});
      if(T>=tOrdre1) etiquetteME(c,`dans l'ordre`,210,650,40,{z:zoom(T,tOrdre1,.45),coul:ROSE});
      tab.maj(); return; }

    /* l'accroche : le village sous la neige, Odile dans son chasse-neige */
    villageCd15PE(c,{T});
    const av=entreE(T,tRues0-.4,tChasse0+1.2);
    chasseNeigeCd15PE(c,100+av*360,690,.95,{T,roule:av>0&&av<1});
    if(T>=tOdile0) etiquetteME(c,'Odile',140,80,60,{z:zoom(T,tOdile0,.45),coul:BLEU});
    if(T>=tDeneig0) etiquetteME(c,'déneigeuse',140,180,52,{z:zoom(T,tDeneig0,.45),coul:'#d9480f'});
    if(T>=tProg0) etiquetteME(c,'son programme',860,140,50,{z:zoom(T,tProg0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quel'); const phrase1=[qa(`Quel programme écrire${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quel programme'),qb(`l'amène à la mairie${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`avance de 3${NBSP}cases`,tqa('A'),tqa('cases',2)],[`pivote à droite,<br>avance de 3${NBSP}cases`,tqa('B'),tqa('cases',3)],[`avance de 2${NBSP}cases`,tqa('C'),tqa('cases',4)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra(`L'école est droit devant${NBSP}:`),ra('avance de trois cases.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`avance de 2,<br>avance de 2`,tqb('A'),tqb('deux',2)],[`avance de 2,<br>pivote à droite,<br>avance de 2`,tqb('B'),tqb('deux',4)],[`avance de 2,<br>pivote à gauche,<br>avance de 2`,tqb('C'),tqb('deux',6)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Deux cases vers le haut,'),rb('il pivote vers la droite,'),rb(`deux cases${NBSP}:`),rb(`la mairie${NBSP}!`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tAvance3+1.2,`Écrire<br>un programme`);
  return { clips,FIN,titre:'Le chasse-neige de la déneigeuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ec,sp,ex,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repCd15P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); dessiner(T);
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
