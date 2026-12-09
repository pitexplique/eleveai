/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 14 : « Le robot de l'horticulteur » (micro ce1_algo_instruction), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-programme-paysage.json.
   Théo, l'horticulteur (chapeau de paille, tablier vert, gants), programme un petit robot arroseur dans sa serre (sol quadrillé, plants en pots).
   01 le programme sur la tablette ; 02 pivoter = tourner sur place ; 03 le robot joue : 2 cases, pivote, 1 case, il arrose le plant.
   Q1 : avance 2, pivote à droite, avance 3, pivote à gauche, avance 1 : combien de cases ? A 8, B 5, C 6 → C (seules les « avance » comptent : 2 + 3 + 1 = 6).
   Q2 : le robot regarde vers le haut ; avance 2, pivote à droite, avance 1 : quel plant ? → B (chemin NON dessiné avant la réponse).
   Questions et réponses à x < 512. Ceinture blanche. Dessins locaux (suffixe Pg14P).
   ============================================================ */

/* La serre : les vitres, la charpente blanche, les tables de semis ; le sol quadrillé en bas (yS) */
function serrePg14PE(c,{yS=470}={}){ c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,yS+40);
  c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=10;
  for(let x=-170;x<1226;x+=150){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,yS); c.stroke(); }
  c.beginPath(); c.moveTo(-170,140); c.lineTo(1226,140); c.stroke();
  c.strokeStyle='rgba(134,142,150,.5)'; c.lineWidth=6; c.beginPath(); c.moveTo(-170,20); c.lineTo(528,-60); c.lineTo(1226,20); c.stroke();
  /* la table de semis du fond, des petites pousses */
  c.fillStyle='#a5703f'; c.fillRect(620,330,560,22); c.fillRect(640,352,16,yS-352); c.fillRect(1140,352,16,yS-352);
  for(let k=0;k<9;k++){ const x=650+k*60; c.fillStyle='#c0603a'; c.fillRect(x,300,40,30); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+12,292,10,16,-.5,0,7); c.ellipse(x+28,292,10,16,.5,0,7); c.fill(); }
  /* le sol */
  c.fillStyle='#dee2e6'; c.fillRect(-170,yS,1396,800-yS); }
/* Un plant en pot (terre cuite, trois feuilles), le pied du pot en (x, y) ; arrose = gouttes qui tombent */
function plantPg14PE(c,x,y,s=1,{z=1,lueur=0,arrose=0,T=0}={}){ if(z<=0) return; const k=s*Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0) lueurCP(c,0,-40,62,lueur);
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0,0,30,8,0,0,7); c.fill();
  c.fillStyle='#d9480f'; c.beginPath(); c.moveTo(-26,-40); c.lineTo(26,-40); c.lineTo(19,0); c.lineTo(-19,0); c.closePath(); c.fill();
  c.fillStyle='#e8590c'; c.fillRect(-30,-48,60,12);
  c.fillStyle='#2f9e44'; c.strokeStyle='#2b8a3e'; c.lineWidth=3;
  c.beginPath(); c.moveTo(0,-48); c.lineTo(0,-82); c.stroke();
  c.beginPath(); c.ellipse(-16,-74,16,9,-.6,0,7); c.fill(); c.beginPath(); c.ellipse(16,-78,16,9,.6,0,7); c.fill(); c.beginPath(); c.ellipse(0,-92,10,14,0,0,7); c.fill();
  if(arrose>0){ c.fillStyle='#4dabf7'; for(let n=0;n<5;n++){ const p=((T*1.6+n*.21)%1); c.globalAlpha=Math.min(1,arrose)*(1-p); c.beginPath(); c.ellipse(-20+n*10,-130+p*80,4,7,0,0,7); c.fill(); } c.globalAlpha=1; }
  c.restore(); }
/* LE ROBOT ARROSEUR vu d'en haut, centré en (x, y), case de côté s ; ang = où il regarde (haut = -π/2) ; un réservoir d'eau bleu sur le dos */
function robotPg14PE(c,x,y,s,ang,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), r=s*.36; c.save();
  if(lueur>0) lueurCP(c,x,y,s*.62,lueur);
  c.translate(x,y); c.scale(k,k); c.rotate(ang+Math.PI/2);
  c.fillStyle='#343a40'; c.fillRect(-r*1.15,-r*.6,r*.32,r*1.2); c.fillRect(r*.83,-r*.6,r*.32,r*1.2);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(0,-r*1.38); c.lineTo(r*.46,-r*.72); c.lineTo(-r*.46,-r*.72); c.closePath(); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(-r*.55,-r*.62,r*1.1,r*.36);
  c.fillStyle='#fff'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*r*.27,-r*.44,r*.1,0,7); c.fill(); });
  c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.arc(0,r*.24,r*.42,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(-r*.12,r*.12,r*.12,0,7); c.fill();
  c.restore(); }
/* LE SOL QUADRILLÉ des explications et des questions : G = {x, y, s, cols, rows} ; carrelage gris clair, joints */
function solPg14PE(c,G,{z=1}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x+8,y+8,cols*s,rows*s); c.fillStyle='#f1f3f5'; c.fillRect(x,y,cols*s,rows*s);
  c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath();
  for(let i=0;i<=cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=0;j<=rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke();
  c.restore(); }
/* THÉO, l'horticulteur, debout (pieds en yBas) : chapeau de paille, tee-shirt blanc, tablier vert, gants jaunes ; il tient la tablette devant lui */
function theoPg14PE(c,x,yBas,s=1,{T=0,tape=0,lueurTab=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#a0673e';
  /* jambes, bottes */
  c.fillStyle='#495057'; c.fillRect(-46,-210,38,180); c.fillRect(8,-210,38,180);
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-54,-70,50,70,10); c.roundRect(4,-70,50,70,10); c.fill();
  /* corps : tee-shirt, tablier vert avec sa poche */
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-70,-400,140,200,34); c.fill();
  c.fillStyle='#37b24d'; c.beginPath(); c.roundRect(-58,-350,116,250,12); c.fill();
  c.strokeStyle='#37b24d'; c.lineWidth=10; c.beginPath(); c.moveTo(-50,-350); c.lineTo(-34,-398); c.moveTo(50,-350); c.lineTo(34,-398); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-34,-250,68,50,8); c.fill();
  c.fillStyle='#fab005'; c.fillRect(-20,-268,6,30); c.fillStyle='#e03131'; c.fillRect(-8,-262,6,24);
  /* bras : les deux mains tiennent la tablette */
  c.strokeStyle='#f8f9fa'; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(-60,-380); c.lineTo(-80,-300); c.moveTo(60,-380); c.lineTo(80,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=24; c.beginPath(); c.moveTo(-80,-300); c.lineTo(-54,-250); c.moveTo(80,-300); c.lineTo(54+(tape?Math.sin(T*10)*6:0),-256); c.stroke();
  /* la tablette */
  if(lueurTab>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueurTab)})`; c.beginPath(); c.roundRect(-82,-318,164,116,22); c.fill(); }
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-70,-306,140,92,12); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(-60,-298,120,76);
  c.fillStyle='#fff9db'; for(let n=0;n<3;n++) c.fillRect(-52,-292+n*24,104,18);
  c.fillStyle='#e8590c'; for(let n=0;n<3;n++) c.fillRect(-48,-288+n*24,10,10);
  c.fillStyle='#fab005'; c.beginPath(); c.arc(-54,-246,16,0,7); c.arc(54+(tape?Math.sin(T*10)*6:0),-252,16,0,7); c.fill();
  /* tête, moustache, chapeau de paille */
  c.fillStyle=PEAU; c.fillRect(-16,-430,32,36); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-476,6,0,7); c.arc(18,-476,6,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.ellipse(0,-452,22,7,0,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-446,10,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#f2c94c'; c.beginPath(); c.ellipse(0,-506,96,20,0,0,7); c.fill();
  c.beginPath(); c.roundRect(-52,-560,104,58,[26,26,6,6]); c.fill(); c.fillStyle='#2b8a3e'; c.fillRect(-52,-524,104,14);
  c.strokeStyle='rgba(166,120,30,.5)'; c.lineWidth=2; for(let n=-80;n<=80;n+=16){ c.beginPath(); c.moveTo(n,-512); c.lineTo(n*.9,-500); c.stroke(); }
  c.restore(); }

FILMS['programme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.235,'01-programme':4.715,'02-pivoter':8.07,'03-jouer':6.65,'04-question':20.01,'04b-reponse':9.435,
    '05-question':15.425,'05b-reponse':7.06,'06-appris':9.505,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-programme':1.2,'02-pivoter':1.2,'03-jouer':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pr,pv,jo,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} body.repPg14 #carte .q{margin-bottom:30px;font-size:40px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTheo0=m0('Théo'), tHorti0=m0('horticulteur'), tPlantes0=m0('plantes'), tSerre0=m0('serre'), tRobot0=m0('robot'), tProg0=m0('programme');
  const m1=(w,n=1)=>mot('01-programme',w,n), tLit1=m1('lit'), tOrdre1=m1("l'ordre"), tUne1=m1('une'), tInstr1=m1('instruction'), tFois1=m1('fois');
  const m2=(w,n=1)=>mot('02-pivoter',w,n), tPivoter2=m2('Pivoter'), tTourner2=m2('tourner'), tPlace2=m2('place'), tChange2=m2('change'), tAvance2=m2("n'avance"), tCase2=m2('case');
  const m3=(w,n=1)=>mot('03-jouer',w,n), tJoue3=m3('joue'), tDeux3=m3('deux'), tPivote3=m3('pivote'), tUne3=m3('une'), tArrose3=m3('arrose'), tPlant3=m3('plant');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ1c=[mq1('deux'),mq1('pivote'),mq1('trois'),mq1('pivote',2),mq1("d'une")], tCombienQ1=mq1('combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCompte1=mr1('compte'), tDeuxR=mr1('deux'), tPlus1=mr1('plus'), tTroisR=mr1('trois'), tPlus2=mr1('plus',2), tUnR=mr1('un'), tSixR=mr1('six'), tPivR=mr1('Pivoter');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRobotQ2=mq2('robot'), tHautQ2=mq2('haut'), tQ2c=[mq2('deux'),mq2('pivote'),mq2("d'une")], tQuelQ2=mq2('Quel'), tAq=mq2('A'), tBq=mq2('B'), tCq=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tDeux2=mr2('Deux'), tPivote2=mr2('pivote'), tUne2=mr2('une'), tPlant2=mr2('plant'), tB2b=mr2('B',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tLisA=mA('lis'), tPivA=mA('Pivoter'), tCompteA=mA('compte');
  const finTitre=tTheo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', HAUT=-Math.PI/2;
  const centre=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  const caseT=(c,G,i,j,coul,a=1)=>{ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle=coul; c.fillRect(G.x+i*G.s+4,G.y+j*G.s+4,G.s-8,G.s-8); c.restore(); };
  /* une carte d'instruction : lignes séparées par « | », icône 'a' (avance), 'd' / 'g' (pivote à droite / à gauche) ; dos = retournée (« ? ») ; pale = grisée */
  function carte(c,x,y,w,h,txt,{icone='a',dos=false,lueur=0,pale=0,z=1,taille=36}={}){ if(z<=0) return; const k=Math.min(1.08,z); c.save();
    c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2); if(pale>0) c.globalAlpha=1-.6*Math.min(1,pale);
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

  /* le programme de l'histoire (01, 03) : à gauche, dans la tablette */
  const PH=[[`avance de 2${NBSP}cases`,'a'],[`pivote d'un quart|de tour à droite`,'d'],[`avance de 1${NBSP}case`,'a']];
  const GH={x:560,y:60,s:124,cols:4,rows:5}, DEPH=[1,4], PLANTH=[[2,2],[0,1],[3,0],[3,3]];
  const progH=[[tDeux3,'a'],[tDeux3+.45,'a'],[tPivote3,'d'],[tUne3,'a']];
  /* question 1 : cinq cartes à gauche */
  const P1=[[`avance de 2${NBSP}cases`,'a'],['pivote à droite','d'],[`avance de 3${NBSP}cases`,'a'],['pivote à gauche','g'],[`avance de 1${NBSP}case`,'a']];
  /* question 2 : trois cartes à gauche, le sol à droite (x < 512) */
  const P2=[[`avance de 2${NBSP}cases`,'a'],['pivote à droite','d'],[`avance de 1${NBSP}case`,'a']];
  const GQ={x:84,y:250,s:110,cols:3,rows:4}, DEPQ=[1,3], PL2=[[0,1,'A',tAq],[2,1,'B',tBq],[1,0,'C',tCq]];
  const prog2=[[tDeux2,'a'],[tDeux2+.45,'a'],[tPivote2,'d'],[tUne2,'a']];

  function tablette(c,T,lu=[]){ /* la tablette de Théo, en grand, et ses trois cartes */
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,120,530,500,34); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(-16,146,482,448);
    PH.forEach(([txt,ic],k)=>carte(c,4,166+k*144,442,124,txt,{icone:ic,taille:40,z:zoom(T,pr+.1+k*.15,.4),lueur:lu[k]||0})); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tLisA,'je lis dans l\'ordre',230],[tPivA,`pivoter${NBSP}: je tourne sur place`,370],[tCompteA,`je ne compte que les «${NBSP}avance${NBSP}»`,510]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(20,y,13,0,7); c.fill(); ecrire(c,s,55,y,56*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : quel plant ? */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      P2.forEach(([txt,ic],k)=>{ const lu=enR?[[tDeux2,tPivote2],[tPivote2,tUne2],[tUne2,tPlant2+.6]][k]:[0,0];
        carte(c,-70,8+k*78,560,70,txt,{icone:ic,taille:46,dos:T<tQ2c[k],lueur:enR&&T>=lu[0]&&T<lu[1]?1:0,z:zoom(T,q2+.2+k*.12,.4)}); });
      solPg14PE(c,GQ,{z:zoom(T,q2+.1,.4)});
      const e=enR?etat(T,DEPQ,HAUT,prog2):{i:DEPQ[0],j:DEPQ[1],ang:HAUT,vues:[]};
      if(enR) e.vues.forEach(([i,j])=>caseT(c,GQ,i,j,'#ffd43b',.5));
      PL2.forEach(([i,j,l,t],k)=>{ const [x,y]=centre(GQ,i,j), bon=enR&&k===1&&T>=tPlant2;
        if(bon) caseT(c,GQ,i,j,'#8ce99a',1);
        plantPg14PE(c,x-8,y+48,1,{z:zoom(T,q2+.35+k*.1,.5),arrose:bon?1:0,T});
        if(T>=t) rondNombreE(c,l,x+34,y-30,28,{z:zoom(T,t,.5),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      const [xr,yr]=centre(GQ,e.i,e.j); robotPg14PE(c,xr,yr,GQ.s,e.ang,{z:zoom(T,tRobotQ2-.1,.4),lueur:!enR&&T>=tHautQ2?entreE(T,tHautQ2,tHautQ2+.4)*.7:0});
      if(!enR&&T>=tHautQ2){ flecheRD(c,xr+56,yr+24,xr+56,yr-60,{u:entreE(T,tHautQ2,tHautQ2+.4),coul:ORANGE,lw:9}); }
      tab.maj(); return; }

    if(T>=q1){ /* HD 09/12 : texte 44 px et ronds à x = 480 (ils mordaient sur « cases ») */
      /* question 1 : cinq cartes ; à la réponse, seules les « avance » comptent */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const tNb=[tDeuxR,null,tTroisR,null,tUnR];
      P1.forEach(([txt,ic],k)=>{ const av=ic==='a';
        carte(c,-70,14+k*112,500,100,txt,{icone:ic,taille:44,dos:T<tQ1c[k],z:zoom(T,q1+.2+k*.1,.4),
          lueur:enR&&av&&T>=tCompte1?1:0,pale:enR&&!av?entreE(T,tCompte1,tCompte1+.4):0});
        if(enR&&av&&T>=tNb[k]) rondNombreE(c,['2','','3','','1'][k],480,14+k*112+50,29,{z:zoom(T,tNb[k],.5)}); });
      if(!enR&&T>=tCombienQ1) rondNombreE(c,'?',480,290,30,{z:zoom(T,tCombienQ1,.5),coul:ORANGE});
      if(enR){ const parts=[['2',tDeuxR,40],['+',tPlus1,105],['3',tTroisR,170],['+',tPlus2,235],['1',tUnR,300],['=',tSixR,365],['6',tSixR,430]];
        parts.forEach(([s,t,x])=>{ if(T>=t) ecrire(c,s,x,665,80*zoom(T,t,.45),s==='6'?'#2b8a3e':'#212529'); });
        if(T>=tSixR) { c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.arc(430,665,52,0,7); c.stroke(); } }
      tab.maj(); return; }

    if(T>=jo){ /* 03 : le robot joue le programme sur le sol de la serre */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
      const lu=[T>=tDeux3&&T<tPivote3?1:0,T>=tPivote3&&T<tUne3?1:0,T>=tUne3&&T<tPlant3+.6?1:0];
      tablette(c,T,lu);
      solPg14PE(c,GH);
      const e=etat(T,DEPH,HAUT,progH); e.vues.forEach(([i,j])=>caseT(c,GH,i,j,'#ffd43b',.5));
      PLANTH.forEach(([i,j],k)=>{ const [x,y]=centre(GH,i,j); plantPg14PE(c,x,y+48,1,{arrose:k===0&&T>=tArrose3?1:0,T,lueur:k===0&&T>=tPlant3?1:0}); });
      const nb=[tDeux3,tDeux3+.45].filter(t=>T>=t).length;
      if(nb>0&&T<tPivote3) rondNombreE(c,String(nb),GH.x-34,centre(GH,0,4-nb)[1],28,{z:zoom(T,tDeux3+(nb-1)*.45,.5)});
      if(T>=tUne3&&T<tArrose3) rondNombreE(c,'1',centre(GH,2,0)[0],GH.y-0+GH.s*1.5,28,{z:zoom(T,tUne3,.5)});
      const [xr,yr]=centre(GH,e.i,e.j); robotPg14PE(c,xr,yr,GH.s,e.ang);
      tab.maj(); return; }

    if(T>=pv){ /* 02 : pivoter, c'est tourner sur place */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
      const GP={x:120,y:200,s:260,cols:1,rows:1}; solPg14PE(c,{x:-140,y:200-260,s:260,cols:3,rows:3});
      caseT(c,{x:-140,y:-60,s:260},1,1,'#ffd43b',T>=tAvance2?.6:0);
      const u=douxE(entreE(T,tTourner2,tTourner2+.9)), ang=HAUT+u*Math.PI/2;
      if(T>=tTourner2){ c.strokeStyle=ORANGE; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.arc(250,330,150,-Math.PI/2+.15,-Math.PI/2+.15+u*(Math.PI/2-.3)); c.stroke(); }
      robotPg14PE(c,250,330,260,ang,{lueur:T>=tChange2&&T<tAvance2?1:0});
      if(T>=tPivoter2) etiquetteME(c,'pivoter',800,140,64,{z:zoom(T,tPivoter2,.45),coul:ROSE});
      if(T>=tTourner2) etiquetteME(c,'je tourne sur place',800,260,48,{z:zoom(T,tTourner2,.45),coul:BLEU,lueur:T>=tPlace2&&T<tChange2?1:0});
      if(T>=tChange2) etiquetteME(c,'je change de direction',800,380,44,{z:zoom(T,tChange2,.45),coul:'#495057'});
      if(T>=tAvance2) etiquetteME(c,`je n'avance pas`,800,500,56,{z:zoom(T,tAvance2,.45),coul:'#c92a2a',lueur:T>=tCase2?1:0});
      tab.maj(); return; }

    if(T>=pr){ /* 01 : le programme sur la tablette, lu dans l'ordre */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
      const lu=[0,1,2].map(k=>T>=tUne1+k*.45&&T<tUne1+(k+1)*.45+.2?1:0);
      tablette(c,T,lu);
      if(T>=tOrdre1&&T<tUne1) [0,1].forEach(k=>flecheRD(c,520,250+k*144,520,320+k*144,{u:entreE(T,tOrdre1+k*.2,tOrdre1+k*.2+.3),coul:ORANGE,lw:9}));
      if(T>=tLit1) etiquetteME(c,'le programme',820,200,56,{z:zoom(T,tLit1,.45),coul:BLEU});
      if(T>=tOrdre1) etiquetteME(c,`dans l'ordre`,820,330,56,{z:zoom(T,tOrdre1,.45),coul:ROSE});
      if(T>=tInstr1) etiquetteME(c,'une instruction',820,460,48,{z:zoom(T,tInstr1,.45),coul:VERT});
      if(T>=tFois1) etiquetteME(c,'à la fois',820,550,48,{z:zoom(T,tFois1,.45),coul:VERT});
      tab.maj(); return; }

    /* l'accroche : la serre, les plants sur le sol, le robot ; Théo avec sa tablette */
    serrePg14PE(c);
    const GA={x:-60,y:470,s:110,cols:6,rows:2}; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath();
    for(let i=0;i<=GA.cols;i++){ c.moveTo(GA.x+i*GA.s,GA.y); c.lineTo(GA.x+i*GA.s,GA.y+GA.rows*GA.s); } for(let j=0;j<=GA.rows;j++){ c.moveTo(GA.x,GA.y+j*GA.s); c.lineTo(GA.x+GA.cols*GA.s,GA.y+j*GA.s); } c.stroke();
    [[0,0],[2,0],[4,0],[1,1],[3,1]].forEach(([i,j],k)=>{ const [x,y]=centre(GA,i,j); plantPg14PE(c,x,y+44,.9,{z:zoom(T,tPlantes0+k*.1,.5)}); });
    robotPg14PE(c,...centre(GA,5,1),GA.s,HAUT,{z:zoom(T,tRobot0-.1,.4),lueur:T>=tRobot0&&T<tProg0?1:0});
    theoPg14PE(c,850,690,1.08,{T,tape:T>=tProg0,lueurTab:T>=tProg0?1:0});
    if(T>=tTheo0) etiquetteME(c,'Théo',250,70,60,{z:zoom(T,tTheo0,.45),coul:BLEU});
    if(T>=tHorti0) etiquetteME(c,'horticulteur',250,170,52,{z:zoom(T,tHorti0,.45),coul:VERT});
    if(T>=tProg0) etiquetteME(c,'un programme',250,290,52,{z:zoom(T,tProg0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('combien').saute(-1); const phrase1=[qa('De combien de cases'),qa('le robot avance-t-il'),qa(`en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb(`Quel plant arrose-t-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit')],['5',tqa('B'),tqa('cinq')],['6',tqa('C'),tqa('six')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Je ne compte que'),ra(`les «${NBSP}avance${NBSP}»${NBSP}:`),ra('deux plus trois plus un,'),ra('six cases.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tqb('A'),tqb('A')],['',tqb('B'),tqb('B')],['',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[phraseE(`le plant B${NBSP}!`,[mr2('le',2),tPlant2,tB2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tPlant3+.4,`Suivre<br>un programme`);
  return { clips,FIN,titre:`Le robot de l'horticulteur`,ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pr,pv,jo,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repPg14',(T>=r1&&T<q2)||(T>=r2&&T<ap)); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;  /* comme au lot 6 : le poing de Ti Margo ne touche pas le bord */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tArrose3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
