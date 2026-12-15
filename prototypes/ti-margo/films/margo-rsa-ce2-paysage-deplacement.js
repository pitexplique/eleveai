/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 75 : « Les conteneurs du docker » (micro ce2_reperage_deplacement), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-deplacement-paysage.json.
   Yanis, docker (casque et gilet orange), dans la cabine d'une grue de quai ; vu d'en haut, le quai est un quadrillage.
   Départ (1 ; 1) ; 3 → : 1 + 3 = 4 ; 2 ↑ : 1 + 2 = 3 → (4 ; 3) ; 1 ↓ : 3 − 1 = 2 → (4 ; 2).
   Q1 : de (2 ; 3), 3 → puis 1 ↓ : A (5 ; 3), B (5 ; 4), C (5 ; 2) → C. Q2 : de (1 ; 2) à (4 ; 4) : A 3 → puis 2 ↑, B 4 → puis 4 ↑, C 2 → puis 3 ↑ → A.
   Questions et réponses à x < 512 (quadrillage 82 → 508). Ceinture blanche. Suffixe De75P.
   ============================================================ */

function etiquetteLignesDe75P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Le quai vu de haut : béton gris clair, joints */
function quaiDe75PE(c){ c.fillStyle='#e9ecef'; c.fillRect(-100,-100,1260,920); c.strokeStyle='#ced4da'; c.lineWidth=3;
  for(let x=-40;x<1100;x+=160){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,720); c.stroke(); } for(let y=60;y<720;y+=160){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); } }
/* Un conteneur vu DE HAUT, centré sur un croisement (x, y) : rectangle 58 × 36, nervures */
function conteneurHautDe75P(c,x,y,coul,{lueur=0,alpha=1,pointille=false}={}){ const w=58, h=36; if(lueur>0) haloRSA(c,x,y,44,lueur);
  c.save(); c.globalAlpha=alpha;
  if(pointille){ c.setLineDash([8,6]); c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(x-w/2,y-h/2,w,h); c.setLineDash([]); c.restore(); return; }
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x-w/2+4,y-h/2+5,w,h);
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3; c.fillRect(x-w/2,y-h/2,w,h); c.strokeRect(x-w/2,y-h/2,w,h);
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(x-w/2+k*w/6,y-h/2+3); c.lineTo(x-w/2+k*w/6,y+h/2-3); c.stroke(); }
  c.restore(); }
/* Un conteneur vu de côté (accroche) : (x, y) = haut gauche */
function conteneurCoteDe75P(c,x,y,w,h,coul){ c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=4; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h);
  c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=4; for(let X=x+14;X<x+w-6;X+=14){ c.beginPath(); c.moveTo(X,y+6); c.lineTo(X,y+h-6); c.stroke(); } }
/* YANIS, le docker, vu en buste (cabine ou vignette) : casque orange, gilet orange à bandes, centre de la tête (x, y), s = échelle */
function yanisDe75P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-58,38,116,90,24); c.fill(); c.fillStyle='#e9ecef'; c.fillRect(-58,74,116,12); c.fillRect(-58,100,116,10);
  c.fillStyle='#8d5524'; c.fillRect(-12,22,24,22); c.beginPath(); c.arc(0,0,36,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(0,-8,40,Math.PI,0); c.fill(); c.fillRect(-48,-10,96,10);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,4,4.5,0,7); c.arc(12,4,4.5,0,7); c.fill();
  c.strokeStyle='#3b2410'; c.lineWidth=3; c.beginPath(); c.arc(0,14,9,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Le port (accroche) : ciel, eau, quai, piles de conteneurs, grue de quai avec Yanis dans la cabine */
function portDe75PE(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-100,-100,1260,720); c.fillStyle='#adb5bd'; c.fillRect(-100,600,1260,60); c.fillStyle='#339af0'; c.fillRect(-100,660,1260,120);
  const P=[['#e03131','#1971c2','#f08c00'],['#2f9e44','#e03131'],['#7048e8','#f08c00','#1971c2']];
  P.forEach((pile,i)=>pile.forEach((k,j)=>conteneurCoteDe75P(c,40+i*165,530-j*76,150,72,k)));
  /* la grue : deux jambes, la flèche, la cabine, le chariot et son câble */
  c.fillStyle='#f59f00'; c.strokeStyle='#495057'; c.lineWidth=3; for(const X of [640,960]){ c.fillRect(X-12,110,24,490); c.strokeRect(X-12,110,24,490); }
  c.fillRect(560,96,480,26); c.strokeRect(560,96,480,26);
  c.strokeStyle='#e67700'; c.lineWidth=4; for(let X=580;X<1030;X+=40){ c.beginPath(); c.moveTo(X,98); c.lineTo(X+20,120); c.stroke(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(760,122,150,118,12); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.fillRect(772,134,126,72);
  c.save(); c.beginPath(); c.rect(772,134,126,72); c.clip(); yanisDe75P(c,835,174,.9); c.restore(); c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(772,134,126,72);
  const yC=330+Math.sin(T*1.5)*18; c.fillStyle='#495057'; c.fillRect(600,118,44,20); c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(612,138); c.lineTo(612,yC); c.moveTo(632,138); c.lineTo(632,yC); c.stroke();
  conteneurCoteDe75P(c,547,yC,150,72,'#c2255c'); }

FILMS['deplacement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.95,'01-depart':7.345,'02-ajouter':11.57,'03-enlever':8.005,'04-question':21.005,'04b-reponse':13.99,
    '05-question':22.72,'05b-reponse':16.11,'06-appris':10.17,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-depart':1.2,'02-ajouter':1.2,'03-enlever':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,aj,en,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:52px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tYanis0=m0('Yanis'), tDocker0=m0('docker'), tCont0=m0('conteneurs'), tVu0=m0('Vu'), tQuad0=m0('quadrillage');
  const m1=(w,k=1)=>mot('01-depart',w,k), tDepl1=m1('déplacement'), tPart1=m1('part'), tCont1=m1('conteneur'), tUnB1=m1('un',3);
  const m2=(w,k=1)=>mot('02-ajouter',w,k), tTrois2=m2('trois'), tDroite2=m2('droite'), tUn2=m2('un'), tPlus2=m2('plus'), tTroisB2=m2('trois',2), tQuatre2=m2('quatre'),
    tDeux2=m2('deux'), tHaut2=m2('haut'), tUnC2=m2('un',2), tPlusC2=m2('plus',2), tDeuxC2=m2('deux',2), tTroisC2=m2('trois',3), tQuatreF2=m2('quatre',2), tTroisF2=m2('trois',4);
  const m3=(w,k=1)=>mot('03-enlever',w,k), tDesc3=m3('descend'), tCase3=m3('case'), tEnl3=m3("j'enlève"), tTrois3=m3('trois'), tMoins3=m3('moins'), tUn3=m3('un',2), tDeux3=m3('deux'), tDeuxF3=m3('deux',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tTroisQ1=mq1('trois'), tTroisCQ1=mq1('trois',2), tBasQ1=mq1('bas'), tOuQ1=mq1('Où');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tDeux1=mr1('Deux'), tPlus1=mr1('plus'), tTrois1=mr1('trois'), tCinq1=mr1('cinq'), tPuis1=mr1('Puis'), tBas1=mr1('bas'),
    tTroisB1=mr1('trois',2), tMoins1=mr1('moins'), tUn1=mr1('un'), tDeuxB1=mr1('deux',2), tCinqF1=mr1('cinq',2), tDeuxF1=mr1('deux',3), tA1=mr1('A'), tB1=mr1('B');
  const mq2=(w,k=1)=>mot('05-question',w,k), tDeuxQ2=mq2('deux'), tQuatreQ2=mq2('quatre',2), tQuelQ2=mq2('Quel');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tQuatreR2=mr2('quatre',2), tMoins2=mr2('moins'), tUn2R=mr2('un',2), tTrois2R=mr2('trois'), tDroite2R=mr2('droite'),
    tDe2=mr2('De',2), tQuatreB2=mr2('quatre',4), tMoinsB2=mr2('moins',2), tDeuxB2=mr2('deux',2), tDeuxC2R=mr2('deux',3), tHaut2R=mr2('haut'), tB2=mr2('B'), tC2=mr2('C');
  const mA=(w,k=1)=>mot('06-appris',w,k), tDepartA=mA('départ'), tAjouteA=mA("j'ajoute"), tEnleveA=mA("j'enlève");
  const finTitre=tYanis0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', GRIS='#868e96';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const G={x:105,y:140,s:76,cols:5,rows:4}, TN=44, QFOND='#f1f3f5';
  const xyG=(i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];
  const pos=(a,b,u)=>[a[0]+(b[0]-a[0])*douxE(u),a[1]+(b[1]-a[1])*douxE(u)];
  const DECOR=[[0,3,'#2f9e44'],[3,4,'#f08c00'],[5,1,'#7048e8']];
  const quad=(c,o={})=>quadrillageRSA(c,G,{taille:TN,fond:QFOND,texteDepart:null,...o});
  const deco=(c,sauf=[])=>DECOR.forEach(([i,j,k])=>{ if(!sauf.some(([a,b])=>a===i&&b===j)){ const [x,y]=xyG(i,j); conteneurHautDe75P(c,x,y,k); } });

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tDepartA) ecrire(c,'je pars du point de départ',528,220,60,J);
      if(T>=tAjouteA) ecrire(c,`→ ou ↑${NBSP}: j'ajoute`,528,370,64,OR);
      if(T>=tEnleveA) ecrire(c,`← ou ↓${NBSP}: j'enlève`,528,520,64,BL);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=de){ quaiDe75PE(c); const XR=780;
      if(T<aj){ /* 01 : d'où l'on part ? le conteneur rouge en (1 ; 1) */
        quad(c); deco(c); const [x,y]=xyG(1,1); conteneurHutDe75P(c,x,y,T>=tCont1);
        if(T>=tDepl1) etiquetteME(c,'un déplacement',XR,170,56,{z:zoom(T,tDepl1,.45),coul:BLEU});
        if(T>=tPart1) etiquetteME(c,`à partir d'où${NBSP}?`,XR,310,56,{z:zoom(T,tPart1,.45),coul:ROSE});
        if(T>=tUnB1){ etiquetteME(c,'départ',XR,450,54,{z:zoom(T,tUnB1,.45),coul:VERT}); coupleRSA(c,1,1,XR,570,{taille:66,z:zoom(T,tUnB1,.45),lueur:1}); }
        tab.maj(); return; }
      if(T<en){ /* 02 : 3 → : 1 + 3 = 4 ; 2 ↑ : 1 + 2 = 3 ; arrivée (4 ; 3) */
        const ux=entreE(T,tTrois2,tDroite2+.4), uy=T>=tDeux2?entreE(T,tDeux2,tHaut2+.4):0;
        const R=quad(c,{lueurX:T>=tQuatre2?{4:1}:{},lueurY:T>=tTroisC2?{3:1}:{}}); deco(c);
        cheminRSA(c,R,3,2,{u:ux+uy,etiquettes:false,lw:9,depuis:[1,1]});
        const [x,y]=pos(pos(xyG(1,1),xyG(4,1),ux),[0,0],0), [x2,y2]=[x,y-2*G.s*douxE(uy)]; conteneurHutDe75P(c,x2,y2,T>=tTroisF2);
        if(T>=tUn2) ecrire(c,T>=tQuatre2?'1 + 3 = 4':(T>=tTroisB2?'1 + 3':(T>=tPlus2?'1 +':'1')),XR,200,80,'#e8590c');
        if(T>=tUnC2) ecrire(c,T>=tTroisC2?'1 + 2 = 3':(T>=tDeuxC2?'1 + 2':(T>=tPlusC2?'1 +':'1')),XR,340,80,BLEU);
        if(T>=tTroisF2) coupleRSA(c,4,3,XR,500,{taille:68,z:zoom(T,tTroisF2,.45),lueur:1});
        tab.maj(); return; }
      /* 03 : il descend d'une case : 3 − 1 = 2 ; (4 ; 2) ; ↓ ou ← : j'enlève */
      const ud=entreE(T,tDesc3,tCase3+.4);
      const R=quad(c,{lueurY:T>=tDeux3?{2:1}:{}}); deco(c);
      const [a,b]=R.xy(4,3), [p,qq]=R.xy(4,2); if(ud>0) flecheRD(c,a+30,b,p+30,qq,{u:ud,coul:BLEU,lw:9});
      conteneurHutDe75P(c,a,b+G.s*douxE(ud),T>=tDeuxF3);
      if(T>=tEnl3) etiquetteME(c,`↓ ou ←${NBSP}: j'enlève`,XR,180,52,{z:zoom(T,tEnl3,.45),coul:ROSE,lueur:1});
      if(T>=tTrois3) ecrire(c,T>=tDeux3?'3 − 1 = 2':(T>=tUn3?'3 − 1':(T>=tMoins3?'3 −':'3')),XR,340,80,BLEU);
      if(T>=tDeuxF3) coupleRSA(c,4,2,XR,500,{taille:68,z:zoom(T,tDeuxF3,.45),lueur:1});
      tab.maj(); return; }

    /* l'accroche : le port, la grue, Yanis dans la cabine ; « vu d'en haut » : le quai quadrillé */
    if(T<tVu0){ portDe75PE(c,T);
      if(T>=tYanis0) etiquetteME(c,'Yanis',830,300,58,{z:zoom(T,tYanis0,.45),coul:BLEU});
      if(T>=tDocker0) etiquetteME(c,'docker',830,420,58,{z:zoom(T,tDocker0,.45),coul:ORANGE});
      if(T>=tCont0) etiquetteME(c,'les conteneurs',280,180,54,{z:zoom(T,tCont0,.45),coul:ROSE});
      tab.maj(); return; }
    quaiDe75PE(c); quadrillageRSA(c,G,{taille:TN,fond:QFOND,nombres:false,depart:0,z:zoom(T,tVu0,.6)});
    if(T>=tVu0+.6){ deco(c); const [x,y]=xyG(1,1); conteneurHautDe75P(c,x,y,'#e03131'); const [x2,y2]=xyG(2,3); conteneurHautDe75P(c,x2,y2,'#1971c2'); }
    etiquetteME(c,`vu d'en haut`,780,220,56,{z:zoom(T,tVu0,.45),coul:BLEU});
    if(T>=tQuad0) etiquetteME(c,'un quadrillage',780,380,56,{z:zoom(T,tQuad0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  function conteneurHutDe75P(c,x,y,l){ conteneurHautDe75P(c,x,y,'#e03131',{lueur:l?1:0}); }

  /* Q1 (x < 512) : le conteneur bleu en (2 ; 3) ; 3 →, puis 1 ↓ ; le chemin n'est PAS dessiné avant la réponse */
  function question1(c,T){ const enR=T>=r1; quaiDe75PE(c);
    const ux=enR?entreE(T,tDeux1,tCinq1+.3):0, uy=enR&&T>=tPuis1?entreE(T,tBas1-.3,tBas1+.5):0;
    const R=quad(c,{lueurX:enR&&T>=tCinq1?{5:1}:{},lueurY:enR&&T>=tDeuxB1?{2:1}:{}}); deco(c,[[5,1]]);
    if(enR){ const [a,b]=R.xy(2,3), [m,n]=R.xy(5,3), [p,qq]=R.xy(5,2);
      if(ux>0) flecheRD(c,a,b,m,n,{u:ux,coul:'#e8590c',lw:9}); if(uy>0) flecheRD(c,m+32,n,p+32,qq,{u:uy,coul:BLEU,lw:9});
      if(T>=tA1){ const [x,y]=R.xy(5,3); conteneurHautDe75P(c,x,y,'#1971c2',{alpha:.3}); choixSurDessinRSA(c,'A',x,y,{cote:[-40,-40],coul:GRIS}); }
      if(T>=tB1){ const [x,y]=R.xy(5,4); conteneurHautDe75P(c,x,y,'#1971c2',{alpha:.3}); choixSurDessinRSA(c,'B',x,y,{cote:[-40,-40],coul:GRIS}); } }
    const [x0,y0]=xyG(2,3), x=x0+3*G.s*douxE(ux), y=y0+G.s*douxE(uy); conteneurHautDe75P(c,x,y,'#1971c2',{lueur:enR?(T>=tDeuxF1?1:0):1});
    if(!enR){
      if(T>=tTroisQ1) etiquetteME(c,T>=tBasQ1?`3${NBSP}→, puis 1${NBSP}↓`:`3${NBSP}→`,256,62,54,{z:zoom(T,tTroisQ1,.45),coul:'#e8590c'});
      yanisDe75P(c,70,598,.72);
      if(T>=mq1('trois')-1&&T<tOuQ1) coupleRSA(c,2,3,320,645,{taille:50,z:zoom(T,mq1('trois'),.45)});
      if(T>=tOuQ1) etiquetteME(c,`où arrive-t-il${NBSP}?`,310,645,40,{z:zoom(T,tOuQ1,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tDeux1) ecrire(c,T<tCinqF1?(T>=tCinq1?'2 + 3 = 5':(T>=tTrois1?'2 + 3':(T>=tPlus1?'2 +':'2'))):'',256,62,72,'#e8590c');
    if(T>=tCinqF1) coupleRSA(c,5,2,256,62,{taille:58,z:zoom(T,tDeuxF1,.45),lueur:T>=tDeuxF1?1:0});
    if(T<tA1){ if(T>=tTroisB1) ecrire(c,T>=tDeuxB1?'3 − 1 = 2':(T>=tUn1?'3 − 1':(T>=tMoins1?'3 −':'3')),256,645,72,BLEU); }
    else if(T<tB1) etiquetteLignesDe75P(c,[`✗ A${NBSP}: oublié`,'de descendre'],256,640,44,{z:zoom(T,tA1,.45),coul:ROUGE});
    else etiquetteLignesDe75P(c,[`✗ B${NBSP}: monté au`,'lieu de descendre'],256,640,44,{z:zoom(T,tB1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : le conteneur jaune en (1 ; 2), sa place libre en (4 ; 4) ; quel déplacement ? réponse : 4 − 1 = 3 →, 4 − 2 = 2 ↑ */
  function question2(c,T){ const enR=T>=r2; quaiDe75PE(c);
    const ux=enR?entreE(T,tUn2R,tDroite2R+.3):0, uy=enR&&T>=tDe2?entreE(T,tDeuxC2R-.4,tHaut2R+.3):0;
    const R=quad(c,{lueurX:enR&&T>=tQuatreR2?{1:1,4:1}:{},lueurY:enR&&T>=tQuatreB2?{2:1,4:1}:{}}); deco(c,[[3,4]]);
    const [lx,ly]=xyG(4,4); conteneurHautDe75P(c,lx,ly,'',{pointille:true});
    if(enR) cheminRSA(c,R,3,2,{u:ux+uy,etiquettes:false,lw:9,depuis:[1,2]});
    const [x0,y0]=xyG(1,2), x=x0+3*G.s*douxE(ux), y=y0-2*G.s*douxE(uy); conteneurHautDe75P(c,x,y,'#fcc419',{lueur:enR?(uy>=1?1:0):1});
    if(!enR){
      if(T>=tDeuxQ2) coupleRSA(c,1,2,130,645,{taille:46,z:zoom(T,tDeuxQ2,.45)});
      if(T>=tQuatreQ2){ ecrire(c,'→',260,645,56,'#495057'); coupleRSA(c,4,4,390,645,{taille:46,z:zoom(T,tQuatreQ2,.45)}); }
      if(T>=tQuelQ2) etiquetteME(c,`quel déplacement${NBSP}?`,256,62,48,{z:zoom(T,tQuelQ2,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tQuatreR2) ecrire(c,T>=tTrois2R?`4 − 1 = 3${NBSP}→`:(T>=tUn2R?'4 − 1':(T>=tMoins2?'4 −':'4')),256,62,68,'#e8590c');
    if(T<tB2){ if(T>=tQuatreB2) ecrire(c,T>=tDeuxC2R?`4 − 2 = 2${NBSP}↑`:(T>=tDeuxB2?'4 − 2':(T>=tMoinsB2?'4 −':'4')),256,645,68,BLEU); }
    else if(T<tC2) etiquetteLignesDe75P(c,[`✗ B${NBSP}: l'arrivée,`,'pas le déplacement'],256,640,42,{z:zoom(T,tB2,.45),coul:ROUGE});
    else etiquetteLignesDe75P(c,[`✗ C${NBSP}: nombres`,'inversés'],256,640,44,{z:zoom(T,tC2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question'), cpl=(i,j)=>`(${i}${NBSP};${NBSP}${j})`;
  qa(`Question${NBSP}!`); const phrase1=[phraseE('Un conteneur part',[mq1('Un'),mq1('conteneur'),mq1('part')]),phraseE(`de ${cpl(2,3)}.`,[mq1('de'),mq1('trois')])];
  qa.jusque('Où'); phrase1.push(qa(`Où arrive-t-il${NBSP}?`));
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb('Quel déplacement'),qb(`Yanis doit-il faire${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[cpl(5,3),tqa('A'),tqa('trois',3)],[cpl(5,4),tqa('B'),tqa('quatre')],[cpl(5,2),tqa('C'),tqa('deux',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE(cpl(5,2),[tDeuxF1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`3${NBSP}→ puis 2${NBSP}↑`,tqb('A',2),tqb('haut')],[`4${NBSP}→ puis 4${NBSP}↑`,tqb('B'),tqb('haut',2)],[`2${NBSP}→ puis 3${NBSP}↑`,tqb('C'),tqb('haut',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`3${NBSP}→ puis 2${NBSP}↑`,[tTrois2R,mr2('deux'),mr2('haut')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,aj+8.5,'Décrire un<br>déplacement');
  return { clips,FIN,titre:'Les conteneurs du docker',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,aj,en,q1,r1,q2,r2,ap,f],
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
