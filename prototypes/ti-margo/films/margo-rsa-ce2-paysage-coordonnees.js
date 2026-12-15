/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 74 : « Les jeunes arbres du sylviculteur » (micro ce2_reperage_coordonnees), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-coordonnees-paysage.json.
   Bastien, sylviculteur (bottes, gants, bêche), plante de jeunes arbres sur un quadrillage de ficelles ; vu de haut, chaque arbre est sur un croisement.
   Je pars du coin en bas à gauche : → d'abord, ↑ ensuite ; « (3 ; 2) ≠ (2 ; 3) ».
   Q1 : le hêtre ? A (1 ; 4), B (4 ; 1), C (4 ; 4) → B. Q2 : le bouleau en (2 ; 3) : croisement A (3 ; 2), B (2 ; 1), C (2 ; 3) → C.
   Questions et réponses à x < 512 (quadrillage 82 → 508). Ceinture blanche. Suffixe Co74P.
   ============================================================ */

function etiquetteLignesCo74P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* La clairière : herbe claire, quelques touffes */
function clairiereCo74PE(c){ c.fillStyle='#d3f9d8'; c.fillRect(-100,-100,1260,920);
  c.strokeStyle='#8ce99a'; c.lineWidth=3; for(let k=0;k<26;k++){ const x=(k*197+40)%1056, y=40+(k*131)%660; c.beginPath(); c.moveTo(x-8,y+8); c.lineTo(x-2,y-6); c.moveTo(x+2,y+8); c.lineTo(x+8,y-6); c.stroke(); } }
/* Un arbre vu DE HAUT, sur un croisement (x, y) : couronne en lobes ; espece = 'chene' | 'hetre' | 'bouleau' | 'autre' */
const COUL_ARBRE_CO74P={chene:['#2b8a3e','#1b5e20'],hetre:['#c4622d','#8a3c14'],bouleau:['#a9e34b','#5c940d'],autre:['#69db7c','#2f9e44']};
function arbreHautCo74P(c,x,y,r,espece='autre',{lueur=0,z=1,alpha=1}={}){ if(z<=0) return; r*=Math.min(1.15,z); const [a,b]=COUL_ARBRE_CO74P[espece];
  if(lueur>0) haloRSA(c,x,y,r*1.7,lueur); c.save(); c.globalAlpha=alpha;
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.arc(x+4,y+5,r,0,7); c.fill();
  c.fillStyle=a; c.strokeStyle=b; c.lineWidth=3; c.beginPath();
  for(let k=0;k<=7;k++){ const t=k/7*Math.PI*2; const R=r*(k%2?.86:1); k?c.lineTo(x+Math.cos(t)*R,y+Math.sin(t)*R):c.moveTo(x+R,y); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle=b; c.beginPath(); c.arc(x,y,r*.22,0,7); c.fill(); c.restore(); }
/* Un jeune arbre vu de côté (tronc fin, petite couronne), pied en (x, yBas) ; bouleau = tronc blanc */
function jeuneArbreCo74P(c,x,yBas,h,{espece='autre',godet=false}={}){ const [a,b]=COUL_ARBRE_CO74P[espece];
  c.fillStyle=espece==='bouleau'?'#f8f9fa':'#8a5a2b'; c.strokeStyle='#495057'; c.lineWidth=2; c.fillRect(x-h*.04,yBas-h*.62,h*.08,h*.62); c.strokeRect(x-h*.04,yBas-h*.62,h*.08,h*.62);
  c.fillStyle=a; c.strokeStyle=b; c.lineWidth=3; c.beginPath(); c.ellipse(x,yBas-h*.72,h*.26,h*.3,0,0,7); c.fill(); c.stroke();
  if(godet){ c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x-h*.16,yBas-h*.16); c.lineTo(x+h*.16,yBas-h*.16); c.lineTo(x+h*.12,yBas); c.lineTo(x-h*.12,yBas); c.closePath(); c.fill(); } }
/* BASTIEN, le sylviculteur : casquette, chemise à carreaux, gants de travail, bottes vertes ; bêche à sa droite (à gauche de l'image)
   ou un petit arbre en godet dans la main (tient) ; (x, yBas) = pieds, s = échelle (hauteur ≈ 520 × s) */
function bastienCo74PE(c,x,yBas,s=1,{T=0,beche=true,tient=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d', GANT='#e8a849';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-48,-110,40,110,8); c.roundRect(8,-110,40,110,8); c.fill();
  c.fillStyle='#6b4f2a'; c.fillRect(-46,-220,36,112); c.fillRect(10,-220,36,112);
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-66,-420,132,210,26); c.fill();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; for(let k=-46;k<66;k+=28){ c.beginPath(); c.moveTo(k,-418); c.lineTo(k,-212); c.stroke(); } for(let k=-392;k<-212;k+=28){ c.beginPath(); c.moveTo(-64,k); c.lineTo(64,k); c.stroke(); }
  const lv=beche?Math.max(0,Math.sin(T*2.4))*14:0;
  c.strokeStyle='#c92a2a'; c.lineWidth=30; c.lineCap='round';
  if(beche){ /* la bêche : manche tenu à deux mains, lame dans la terre */
    c.beginPath(); c.moveTo(-58,-395); c.lineTo(-110,-300+lv); c.stroke(); c.beginPath(); c.moveTo(58,-395); c.lineTo(-40,-330+lv); c.stroke();
    c.strokeStyle='#a9713a'; c.lineWidth=12; c.beginPath(); c.moveTo(-100,-420+lv); c.lineTo(-130,-60+lv); c.stroke();
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-158,-70+lv); c.lineTo(-104,-64+lv); c.lineTo(-108,10+lv*.3); c.lineTo(-150,6+lv*.3); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=GANT; c.beginPath(); c.arc(-110,-300+lv,22,0,7); c.arc(-40,-330+lv,22,0,7); c.fill(); }
  else { c.beginPath(); c.moveTo(-58,-395); c.lineTo(-80,-250); c.stroke(); c.beginPath(); c.moveTo(58,-395); c.lineTo(110,-300); c.stroke();
    c.fillStyle=GANT; c.beginPath(); c.arc(-80,-245,22,0,7); c.arc(110,-300,22,0,7); c.fill();
    if(tient) jeuneArbreCo74P(c,112,-270,190,{espece:tient,godet:true}); }
  c.fillStyle=PEAU; c.fillRect(-14,-452,28,36); c.beginPath(); c.arc(0,-490,48,0,7); c.fill();
  c.fillStyle='#5c940d'; c.beginPath(); c.arc(0,-500,50,Math.PI,0); c.fill(); c.fillRect(0,-506,78,14);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-488,6,0,7); c.arc(17,-488,6,0,7); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.arc(0,-472,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
function bastienBusteCo74P(c,x,y,s){ c.save(); c.beginPath(); c.rect(x-80*s,y-75*s,160*s,150*s); c.clip(); bastienCo74PE(c,x,y+490*s,s,{beche:false}); c.restore(); }
/* La brouette pleine de plants en godets */
function brouetteCo74P(c,x,yBas){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x+150,yBas-30,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+150,yBas-30,12,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x-30,yBas-70); c.lineTo(x+150,yBas-30); c.moveTo(x+20,yBas-50); c.lineTo(x+10,yBas); c.stroke();
  [[25,110],[70,130],[115,115],[160,125]].forEach(([d,h],k)=>jeuneArbreCo74P(c,x+d,yBas-112,h,{espece:['chene','hetre','bouleau','autre'][k],godet:true}));
  c.fillStyle='#1971c2'; c.beginPath(); c.moveTo(x,yBas-130); c.lineTo(x+190,yBas-130); c.lineTo(x+160,yBas-60); c.lineTo(x+30,yBas-60); c.closePath(); c.fill(); }
/* Les ficelles tendues au sol (accroche) : quadrillage clair dans la clairière, piquets aux bords */
function ficellesCo74P(c,x,y,s,cols,rows){ c.fillStyle='#b5835a'; c.fillRect(x-20,y-20,cols*s+40,rows*s+40); c.fillStyle='#c99a6e';
  for(let k=0;k<30;k++){ c.beginPath(); c.arc(x+(k*67)%(cols*s),y+(k*41)%(rows*s),6,0,7); c.fill(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=3; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y-12); c.lineTo(x+i*s,y+rows*s+12); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x-12,y+j*s); c.lineTo(x+cols*s+12,y+j*s); c.stroke(); } }

FILMS['coordonnees']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.365,'01-coin':7.615,'02-lire':8.555,'03-ordre':10.05,'04-question':15.005,'04b-reponse':14.47,
    '05-question':11.38,'05b-reponse':10.395,'06-appris':10.25,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-coin':1.2,'02-lire':1.2,'03-ordre':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,li,or,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:50px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:44px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBastien0=m0('Bastien'), tSylvi0=m0('sylviculteur'), tArbres0=m0('arbres'), tQuad0=m0('quadrillage'), tEspacer0=m0('espacer');
  const m1=(w,k=1)=>mot('01-coin',w,k), tCrois1=m1('croisement'), tCoin1=m1('coin'), tGauche1=m1('gauche');
  const m2=(w,k=1)=>mot('02-lire',w,k), tChene2=m2('chêne'), tTrois2=m2('trois'), tDroite2=m2('droite'), tMonte2=m2('monte'), tDeux2=m2('deux'), tEcrit2=m2("l'écrit"), tTroisE2=m2('trois',2), tDeuxE2=m2('deux',2);
  const m3=(w,k=1)=>mot('03-ordre',w,k), tOrdre3=m3("l'ordre"), tTrois3=m3('trois'), tDeux3=m3('deux',2), tTroisB3=m3('trois',2), tMemes3=m3('mêmes'), tDabord3=m3("D'abord"), tEnsuite3=m3('ensuite');
  const mq1=(w,k=1)=>mot('04-question',w,k), tHetreQ1=mq1('hêtre'), tOuQ1=mq1('Où');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tCoin1R=mr1('coin'), tQuatre1=mr1('quatre'), tDroite1=mr1('droite'), tMonte1=mr1('monte'), tUn1=mr1("d'un"),
    tQuatreE1=mr1('quatre',2), tUnE1=mr1('un',2), tA1=mr1('A'), tInv1=mr1('inversé'), tEndroit1=mr1('endroit'), tC1=mr1('C'), tHaut1=mr1('haut');
  const mq2=(w,k=1)=>mot('05-question',w,k), tBouleauQ2=mq2('bouleau'), tDeuxQ2=mq2('deux'), tTroisQ2=mq2('trois'), tQuelQ2=mq2('quel'), tAQ2=mq2('A',2), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tDeux2R=mr2('Deux'), tDroite2R=mr2('droite'), tTrois2R=mr2('trois'), tHaut2R=mr2('haut'), tC2b=mr2('C',2), tCrois2R=mr2('croisement'), tInv2R=mr2('inversé');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCoinA=mA('coin'), tDroiteA=mA('droite'), tMonteA=mA('monte'), tTroisA=mA('Trois'), tDeuxA=mA('deux',2);
  const finTitre=tBastien0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', GRIS='#868e96';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* le quadrillage vu de haut : 5 × 4 cases de 76, croisements 0 … 5 et 0 … 4, nombres en 44 ; fond de 82 à 508 */
  const G={x:105,y:140,s:76,cols:5,rows:4}, TN=48, RA=20;
  const BASE=[[1,1,'autre'],[3,2,'chene'],[2,3,'autre'],[5,1,'autre'],[4,4,'autre']];
  const xyG=(i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCoinA) ecrire(c,'je pars du coin',528,215,60,J);
      if(T>=tDroiteA) ecrire(c,'1. vers la droite  →',528,330,60,OR);
      if(T>=tMonteA) ecrire(c,'2. vers le haut  ↑',528,445,60,BL);
      if(T>=tTroisA) ecrire(c,T>=tDeuxA?`(3${NBSP};${NBSP}2) ≠ (2${NBSP};${NBSP}3)`:`(3${NBSP};${NBSP}2)`,528,570,66,'#ffffff');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=co){ /* 01 → 03 : le quadrillage vu de haut, à gauche ; les mots à droite */
      clairiereCo74PE(c);
      const enLi=T>=li&&T<or, enOr=T>=or;
      const lx=enLi&&T>=tTrois2?{3:1}:{}, ly=enLi&&T>=tDeux2?{2:1}:{};
      const R=quadrillageRSA(c,G,{taille:TN,depart:T>=tCoin1?entreE(T,tCoin1,tCoin1+.5):0,lueurX:lx,lueurY:ly});
      if(T<li&&T>=tCoin1&&T<tGauche1+1.2){ const [a,b]=R.xy(0,0); haloRSA(c,a,b,G.s*.55,.6+.4*Math.sin((T-tCoin1)*7)); }
      BASE.forEach(([i,j,e])=>{ const [x,y]=R.xy(i,j);
        let l=0; if(T<li&&T>=tCrois1&&i===1&&j===1) l=1; if(enLi&&e==='chene'&&T>=tChene2) l=1; if(enOr&&((i===3&&j===2&&T>=tTrois3)||(i===2&&j===3&&T>=tDeux3))) l=1;
        arbreHautCo74P(c,x,y,RA,e,{lueur:l}); });
      if(enLi){ const u=Math.min(1,entreE(T,tTrois2,tDroite2+.3))+(T>=tMonte2?entreE(T,tMonte2,tDeux2+.3):0); cheminRSA(c,R,3,2,{u,etiquettes:false,lw:10}); }
      if(T<li){
        if(T>=tCrois1) etiquetteME(c,'sur un croisement',780,200,52,{z:zoom(T,tCrois1,.45),coul:VERT});
        if(T>=tCoin1) etiquetteLignesCo74P(c,['le coin,','en bas à gauche'],780,390,52,{z:zoom(T,tCoin1,.45),coul:ORANGE,lueur:T>=tGauche1?1:0}); }
      else if(T<or){
        if(T>=tChene2) etiquetteME(c,'le chêne',780,130,52,{z:zoom(T,tChene2,.45),coul:VERT});
        if(T>=tTrois2) etiquetteME(c,`→${NBSP}3`,780,230,66,{z:zoom(T,tTrois2,.45),coul:'#e8590c'});
        if(T>=tDeux2) etiquetteME(c,`puis${NBSP}↑${NBSP}2`,780,345,60,{z:zoom(T,tDeux2,.45),coul:BLEU});
        if(T>=tDeuxE2) coupleRSA(c,3,2,780,480,{taille:76,z:zoom(T,tDeuxE2,.45),lueur:1});
      } else {
        if(T>=tOrdre3) etiquetteME(c,`l'ordre${NBSP}!`,780,110,58,{z:zoom(T,tOrdre3,.45),coul:ROSE});
        if(T>=tTrois3) coupleRSA(c,3,2,640,250,{taille:50,z:zoom(T,tTrois3,.45)});
        if(T>=tDeux3){ ecrire(c,'≠',782,252,70,ROUGE); coupleRSA(c,2,3,922,250,{taille:50,z:zoom(T,tDeux3,.45)}); }
        if(T>=tDabord3) etiquetteME(c,`d'abord${NBSP}→`,780,420,60,{z:zoom(T,tDabord3,.45),coul:'#e8590c'});
        if(T>=tEnsuite3) etiquetteME(c,`ensuite${NBSP}↑`,780,560,60,{z:zoom(T,tEnsuite3,.45),coul:BLEU,lueur:1});
      }
      tab.maj(); return; }

    /* l'accroche : la clairière, les ficelles, les plants ; Bastien plante à la bêche ; la brouette de plants */
    clairiereCo74PE(c); ficellesCo74P(c,60,300,92,5,3);
    [[1,1],[2,3],[3,2],[4,1],[0,2]].forEach(([i,j])=>jeuneArbreCo74P(c,60+i*92,300+(3-j)*92,110,{espece:['autre','chene','bouleau'][(i+j)%3]}));
    bastienCo74PE(c,640,650,.82,{T}); brouetteCo74P(c,830,650);
    if(T>=tBastien0) etiquetteME(c,'Bastien',640,165,58,{z:zoom(T,tBastien0,.45),coul:BLEU});
    if(T>=tSylvi0) etiquetteME(c,'sylviculteur',860,62,48,{z:zoom(T,tSylvi0,.45),coul:ORANGE});
    if(T>=tArbres0) etiquetteME(c,'de jeunes arbres',260,105,46,{z:zoom(T,tArbres0,.45),coul:VERT});
    if(T>=tQuad0) etiquetteME(c,'quadrillage',290,668,52,{z:zoom(T,tQuad0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : un hêtre tout juste planté en (4 ; 1) ; réponse → 4, ↑ 1 ; A (1 ; 4) l'ordre inversé, C (4 ; 4) trop haut */
  function question1(c,T){ const enR=T>=r1; clairiereCo74PE(c);
    const lx=enR&&T>=tQuatre1?{4:1}:{}, ly=enR&&T>=tUn1?{1:1}:{};
    const R=quadrillageRSA(c,G,{taille:TN,lueurX:lx,lueurY:ly});
    [[1,2,'autre'],[3,3,'autre'],[0,1,'autre'],[5,3,'autre']].forEach(([i,j,e])=>{ const [x,y]=R.xy(i,j); arbreHautCo74P(c,x,y,RA,e); });
    const [hx,hy]=R.xy(4,1); arbreHautCo74P(c,hx,hy,RA,'hetre',{lueur:(!enR&&T>=tHetreQ1)||(enR&&T>=tUnE1)?1:0});
    if(enR){ const u=Math.min(1,entreE(T,tQuatre1,tDroite1+.3))+(T>=tMonte1?entreE(T,tMonte1,tUn1+.3):0); cheminRSA(c,R,4,1,{u,etiquettes:false,lw:10}); }
    if(enR&&T>=tA1&&T<tC1){ const [x,y]=R.xy(1,4); arbreHautCo74P(c,x,y,RA,'hetre',{alpha:.35}); choixSurDessinRSA(c,'A',x,y,{cote:[38,38],coul:GRIS}); }
    if(enR&&T>=tC1){ const [x,y]=R.xy(4,4); arbreHautCo74P(c,x,y,RA,'hetre',{alpha:.35}); choixSurDessinRSA(c,'C',x,y,{cote:[38,38],coul:GRIS}); }
    if(!enR){ bastienBusteCo74P(c,58,636,.6); if(T>=tHetreQ1) etiquetteME(c,T>=tOuQ1?`un hêtre${NBSP}: où${NBSP}?`:'un hêtre',306,640,42,{z:zoom(T,tHetreQ1,.45),coul:ROSE,lueur:T>=tOuQ1?1:0}); return; }
    if(T>=tUnE1) coupleRSA(c,4,1,256,62,{taille:58,z:zoom(T,tUnE1,.45),lueur:1});
    if(T<tA1){ if(T>=tQuatre1) etiquetteME(c,`→${NBSP}4`,150,640,60,{z:zoom(T,tQuatre1,.45),coul:'#e8590c'});
      if(T>=tUn1) etiquetteME(c,`puis${NBSP}↑${NBSP}1`,340,640,56,{z:zoom(T,tUn1,.45),coul:BLEU}); }
    else if(T<tC1) etiquetteLignesCo74P(c,[`✗ A${NBSP}: l'ordre`,'inversé'],256,640,44,{z:zoom(T,tA1,.45),coul:ROUGE});
    else etiquetteLignesCo74P(c,[`✗ C (4${NBSP};${NBSP}4)${NBSP}:`,'trop haut'],256,640,44,{z:zoom(T,tC1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : le bouleau en (2 ; 3) ; trois croisements A (3 ; 2), B (2 ; 1), C (2 ; 3) ; réponse → 2, ↑ 3 : C */
  function question2(c,T){ const enR=T>=r2; clairiereCo74PE(c);
    const lx=enR&&T>=tDeux2R?{2:1}:{}, ly=enR&&T>=tTrois2R?{3:1}:{};
    const R=quadrillageRSA(c,G,{taille:TN,lueurX:lx,lueurY:ly});
    [[1,1,'autre'],[4,3,'autre'],[5,1,'autre'],[4,2,'autre']].forEach(([i,j,e])=>{ const [x,y]=R.xy(i,j); arbreHautCo74P(c,x,y,RA,e); });
    if(enR){ const u=Math.min(1,entreE(T,tDeux2R,tDroite2R+.3))+(T>=tTrois2R?entreE(T,tTrois2R,tHaut2R+.3):0); cheminRSA(c,R,2,3,{u,etiquettes:false,lw:10}); }
    const pos={A:[3,2],B:[2,1],C:[2,3]}, tl={A:tAQ2,B:tBQ2,C:tCQ2};
    for(const L of ['A','B','C']){ const [x,y]=R.xy(...pos[L]); const montre=T>=q2+.3;
      if(!montre) continue; const pose=enR&&L==='C'&&T>=tC2b;
      if(pose) arbreHautCo74P(c,x,y,RA,'bouleau',{lueur:1,z:zoom(T,tC2b,.5)});
      else { c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); c.stroke(); }
      const l=(!enR&&T>=tl[L]&&T<tl[L]+.7)||(enR&&L==='C'&&T>=tC2)?1:0;
      choixSurDessinRSA(c,L,x,y,{cote:[38,-38],coul:enR&&L!=='C'?GRIS:'#7048e8',lueur:l}); }
    coupleRSA(c,2,3,256,62,{taille:58,z:T>=tDeuxQ2?zoom(T,tDeuxQ2,.45):0,lueur:enR&&T>=tC2b?1:0});
    if(!enR){ bastienBusteCo74P(c,58,636,.6); if(T>=tQuelQ2) etiquetteME(c,`quel croisement${NBSP}?`,306,640,40,{z:zoom(T,tQuelQ2,.45),coul:ROSE,lueur:1}); return; }
    if(T<tCrois2R){ if(T>=tDeux2R) etiquetteME(c,`→${NBSP}2`,150,640,60,{z:zoom(T,tDeux2R,.45),coul:'#e8590c'});
      if(T>=tTrois2R) etiquetteME(c,`puis${NBSP}↑${NBSP}3`,340,640,56,{z:zoom(T,tTrois2R,.45),coul:BLEU}); }
    else etiquetteLignesCo74P(c,[`✗ A (3${NBSP};${NBSP}2)${NBSP}:`,"l'ordre inversé"],256,640,44,{z:zoom(T,tCrois2R,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Bastien vient de planter'),qa('un hêtre.'),qa(`Où est-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Bastien doit planter'),phraseE(`un bouleau en (2${NBSP};${NBSP}3).`,[mq2('un'),tBouleauQ2,mq2('en'),tTroisQ2])]; qb.jusque('À'); phrase2.push(qb(`À quel croisement${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const cpl=(i,j)=>`(${i}${NBSP};${NBSP}${j})`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[cpl(1,4),tqa('A'),tqa('quatre')],[cpl(4,1),tqa('B'),tqa('un',3)],[cpl(4,4),tqa('C'),tqa('quatre',4)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(cpl(4,1),[tUnE1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`croisement${NBSP}A`,tqb('A',2),tqb('A',2)+.3],[`croisement${NBSP}B`,tqb('B'),tqb('B')+.3],[`croisement${NBSP}C`,tqb('C'),tqb('C')+.3]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE("c'est C",[mr2("c'est"),tC2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,li+5,'Repérer<br>un point');
  return { clips,FIN,titre:'Les jeunes arbres du sylviculteur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,li,or,q1,r1,q2,r2,ap,f],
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
