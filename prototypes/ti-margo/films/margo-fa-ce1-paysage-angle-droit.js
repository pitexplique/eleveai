/* ============================================================
   Série Ti Margo, figures planes + angles CE1 — PAYSAGE 04 : « Les tiroirs de l'ébéniste » (micro ce1_angle_droit), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-angle-droit-paysage.json.
   Karim (chemise bleue, tablier de toile, crayon sur l'oreille) assemble un tiroir ; une commode attend. Un angle = l'ouverture entre deux côtés
   partis du même sommet ; le coin de l'équerre et le coin d'une feuille sont des angles droits ; on vérifie : coin de l'équerre sur le sommet,
   un bord contre un côté ; l'autre colle → droit, sinon un VIDE (trop ouvert) ou l'équerre qui ne rentre pas (trop fermé).
   Questions : quel coin de planche est droit → B ; combien d'angles droits dans le tiroir de travers → A (2).
   Questions et réponses à x < 512 (la carte est à droite). Ceinture blanche.
   ============================================================ */

const radFa4=d=>d*Math.PI/180;
/* Un point à la distance L du sommet S, vers « a » degrés (sens des maths : 90 = vers le haut) */
const versFa4=(S,a,L)=>[S[0]+Math.cos(radFa4(a))*L,S[1]-Math.sin(radFa4(a))*L];
/* L'atelier de l'ébéniste : mur de planches, outils pendus, établi, copeaux par terre */
function atelierFa4PE(c){ c.fillStyle='#ead9bd'; c.fillRect(-170,-40,1396,560);
  c.strokeStyle='rgba(138,90,43,.2)'; c.lineWidth=3; for(let x=-170;x<1230;x+=74){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,520); c.stroke(); }
  // le tableau à outils : une scie, un marteau, une équerre de menuisier
  c.fillStyle='#c9a678'; c.fillRect(330,40,380,150); c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.strokeRect(330,40,380,150);
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(360,70); c.lineTo(520,70); c.lineTo(520,110); c.lineTo(360,150); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(330,62,44,54,10); c.fill();
  c.fillStyle='#8a5a2b'; c.fillRect(578,70,14,100); c.fillStyle='#495057'; c.fillRect(556,60,58,26);
  c.fillStyle='#e8590c'; c.fillRect(640,64,14,110); c.fillRect(640,160,56,14);
  // le sol, les copeaux
  c.fillStyle='#d9b38c'; c.fillRect(-170,500,1396,260); c.fillStyle='#b98b5e'; c.fillRect(-170,500,1396,12);
  c.strokeStyle='#f4a95e'; c.lineWidth=4; for(const [x,y] of [[300,620],[380,660],[720,640],[760,600],[460,690],[880,668],[600,672]]){ c.beginPath(); c.arc(x,y,12,0,4.6); c.stroke(); c.beginPath(); c.arc(x+16,y+4,7,1,5.6); c.stroke(); } }
/* La commode qui attend (x, y = coin haut gauche ; w, h) : trois tiroirs à boutons ; lueur = halo jaune du contour */
function commodeFa4PE(c,x,y,w,h,{lueur=0}={}){ c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(x+10,y+12,w,h);
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=26; c.strokeRect(x,y,w,h); }
  c.fillStyle='#a0522d'; c.strokeStyle='#5c2d0e'; c.lineWidth=6; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h);
  c.fillStyle='#5c2d0e'; c.fillRect(x+10,y+h,22,26); c.fillRect(x+w-32,y+h,22,26);
  const hh=(h-40)/3; for(let k=0;k<3;k++){ const yy=y+20+k*hh; c.fillStyle='#b5653a'; c.fillRect(x+18,yy+6,w-36,hh-14); c.strokeStyle='#5c2d0e'; c.lineWidth=4; c.strokeRect(x+18,yy+6,w-36,hh-14);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+w/2,yy+hh/2,10,0,7); c.fill(); } }
/* Une PLANCHE (bois clair, veines) : pts = ses coins ; les options passent à figureFA (lueurCotes…) */
function plancheFa4PE(c,pts,{coul='#e8b77a',trait='#8a5a2b',lw=8,...o}={}){ const n=pts.length, [gx,gy]=centreFA(pts);
  figureFA(c,pts,{coul,trait,lw,...o,lueurCotes:{},lueurSommets:{},numCotes:{},numSommets:{}});
  c.save(); c.beginPath(); c.moveTo(...pts[0]); for(let i=1;i<n;i++) c.lineTo(...pts[i]); c.closePath(); c.clip();
  c.strokeStyle='rgba(138,90,43,.28)'; c.lineWidth=3;
  for(let d=-700;d<700;d+=34){ c.beginPath(); c.moveTo(gx-800,gy+d); c.bezierCurveTo(gx-300,gy+d-10,gx+200,gy+d+12,gx+800,gy+d); c.stroke(); }
  c.restore();
  return figureFA(c,pts,{coul:null,trait,lw,...o}); }
/* Le CADRE d'un tiroir vu de face (pts = coins extérieurs BG, BD, HD, HG) : quatre planches, le fond sombre au milieu */
function tiroirFa4PE(c,pts,{e=42,lueurCotes={},lueurSommets={}}={}){ const [gx,gy]=centreFA(pts);
  const int=pts.map(([x,y])=>{ const dx=gx-x, dy=gy-y; return [x+Math.sign(dx)*e,y+Math.sign(dy)*e]; });
  plancheFa4PE(c,pts,{lueurCotes,lueurSommets});
  c.fillStyle='#6b4423'; c.strokeStyle='#5c2d0e'; c.lineWidth=5; c.beginPath(); c.moveTo(...int[0]); for(let i=1;i<4;i++) c.lineTo(...int[i]); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(92,45,14,.6)'; c.lineWidth=3; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(...pts[i]); c.lineTo(...int[i]); c.stroke(); } }
/* Karim, l'ébéniste : cheveux courts, crayon sur l'oreille, chemise bleue aux manches roulées, tablier de toile avec un mètre dans la poche ;
   (x, yBas) = les pieds ; le bras droit tendu vers (mx, my) en coordonnées du tableau (null = au repos) */
function karimFa4PE(c,x,yBas,s=1,{main=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524', CH='#4dabf7';
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,0,70,12,0,0,7); c.fill();
  c.fillStyle='#343a40'; c.fillRect(-30,-135,24,125); c.fillRect(6,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-18,38,18,6); c.roundRect(2,-18,40,18,6); c.fill();
  c.strokeStyle=CH; c.lineWidth=18; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(-36,-232); c.lineTo(-50,-176); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=14; c.beginPath(); c.moveTo(-50,-176); c.lineTo(-42,-118); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-42,-110,12,0,7); c.fill();
  c.fillStyle=CH; c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-254,92,152,16); c.fill(); c.stroke();
  c.fillStyle='#7c6a55'; c.strokeStyle='#4a3b2a'; c.beginPath(); c.roundRect(-38,-200,76,156,10); c.fill(); c.stroke();
  c.strokeStyle='#4a3b2a'; c.lineWidth=4; c.beginPath(); c.moveTo(-32,-200); c.lineTo(-18,-252); c.moveTo(32,-200); c.lineTo(18,-252); c.stroke();
  c.fillStyle='#5f4f3c'; c.beginPath(); c.roundRect(-24,-150,48,34,5); c.fill(); c.fillStyle='#ffd43b'; c.fillRect(-16,-162,20,16);
  // la tête : cheveux courts, œil, sourire, crayon sur l'oreille
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-290,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-298,37,Math.PI*1.02,Math.PI*1.98); c.fill(); c.fillRect(-36,-304,12,22);
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(16,-292,4,5,0,0,7); c.fill();
  c.strokeStyle='#3b1f0b'; c.lineWidth=3; c.beginPath(); c.arc(12,-276,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(-24,-288,8,11,0,0,7); c.fill();
  c.save(); c.translate(-26,-306); c.rotate(-.5); c.fillStyle='#fab005'; c.fillRect(-4,-30,9,48); c.fillStyle='#f4a95e'; c.beginPath(); c.moveTo(-4,18); c.lineTo(5,18); c.lineTo(.5,30); c.closePath(); c.fill(); c.restore();
  // le bras droit : vers la main (le tiroir), manche roulée
  const hx=main?(main[0]-x)/s:56, hy=main?(main[1]-yBas)/s:-118, ex=36+(hx-36)*.45+10, ey=-232+(hy+232)*.45+28;
  c.strokeStyle=CH; c.lineWidth=18; c.beginPath(); c.moveTo(36,-232); c.lineTo(ex,ey); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=14; c.beginPath(); c.moveTo(ex,ey); c.lineTo(hx,hy); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hx,hy,13,0,7); c.fill();
  c.restore(); }
/* Une feuille blanche de cahier : coin bas gauche en (x, y), largeur w, hauteur h */
function feuilleFa4PE(c,x,y,w,h,{alpha=1}={}){ c.save(); c.globalAlpha=alpha; c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(x+8,y-h+8,w,h);
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.fillRect(x,y-h,w,h); c.strokeRect(x,y-h,w,h);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=y-h+34;k<y-10;k+=26){ c.beginPath(); c.moveTo(x+6,k); c.lineTo(x+w-6,k); c.stroke(); }
  c.strokeStyle='#ff8787'; c.beginPath(); c.moveTo(x+40,y-h+4); c.lineTo(x+40,y-4); c.stroke(); c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreFa4PE(c,L,x,y,{ok=0,z=1}={}){ if(z<=0) return; const r=34*Math.min(1.15,z); halo_FA(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
/* Une part de disque entre a1 et a2 degrés (sens des maths), rayon r, depuis S : l'ouverture d'un coin, ou le VIDE / le TROP rouge */
function partFa4PE(c,S,a1,a2,r,coul,{bord=null}={}){ c.fillStyle=coul; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,-radFa4(a1),-radFa4(a2),a2>a1); c.closePath(); c.fill();
  if(bord){ c.strokeStyle=bord; c.lineWidth=4; c.setLineDash([10,7]); c.stroke(); c.setLineDash([]); } }
const VIDE_FA4='rgba(250,82,82,.55)';
/* Une planche en parallélogramme : coin S, un côté vers a1 (long L1), l'autre vers a2 (long L2) ; le coin S marqué d'un arc orange */
function coinPlancheFa4PE(c,S,a1,L1,a2,L2,{marque=1}={}){ const P=versFa4(S,a1,L1), Q=versFa4(S,a2,L2), R=[P[0]+Q[0]-S[0],P[1]+Q[1]-S[1]];
  plancheFa4PE(c,[S,P,R,Q]);
  if(marque) partFa4PE(c,S,a1,a2,44,'rgba(240,140,0,.5)',{bord:'#e67700'});
  c.fillStyle='#212529'; c.beginPath(); c.arc(S[0],S[1],9,0,7); c.fill(); }

FILMS['angle-droit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.67,'01-angle':4.86,'02-equerre':8.02,'03-verifier':10.735,'04-question':11.49,'04b-reponse':9.79,
    '05-question':15.975,'05b-reponse':11.315,'06-appris':9.325,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-angle':1.2,'02-equerre':1.2,'03-verifier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,an,eq,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} body.repFa4P #carte .q{margin-bottom:36px;} body.repFa4P2 #carte .q{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tKarim0=m0('Karim'), tMeubles0=m0('meubles'), tTiroirs0=m0('tiroirs'), tCoins0=m0('coins');
  const m1=(w,n=1)=>mot('01-angle',w,n), tAngle1=m1('angle'), tOuv1=m1("l'ouverture"), tCotes1=m1('côtés'), tSom1=m1('sommet');
  const m2=(w,n=1)=>mot('02-equerre',w,n), tEq2=m2('équerre'), tCoin2=m2('coin'), tAngle2=m2('angle'), tFeuille2=m2('feuille'), tAngle2b=m2('angle',2);
  const m3=(w,n=1)=>mot('03-verifier',w,n), tPose3=m3('pose'), tSom3=m3('sommet'), tBord3=m3('bord'), tCote3=m3('côté',2), tColle3=m3('colle'), tDroit3=m3('droit'), tSinon3=m3('Sinon'), tPas3=m3('pas');
  const mq1=(w,n=1)=>mot('04-question',w,n), tLequel=mq1('Lequel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1r=mr1('B'), tEq1r=mr1("L'équerre"), tColle1r=mr1('colle'), tA1r=mr1('A'), tVide1r=mr1('vide'), tC1r=mr1('C'), tRentre1r=mr1('rentre');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuatre2=mq2('quatre'), tComb=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2r=mr2('A'), tEq2r=mr2("L'équerre"), tColle2r=mr2('colle'), tHaut2r=mr2('haut'), tNon2r=mr2('non'), tTravers2r=mr2('travers'), tDeux2r=mr2('Deux',2); /* le 2e « deux » : « Deux angles droits » (le 1er est « aux deux coins ») */
  const mA=(w,n=1)=>mot('06-appris',w,n), tAngleA=mA('angle'), tCommeA=mA('comme'), tJeA=mA('Je'), tSomA=mA('sommet'), tCollentA=mA('collent'), tDroitA=mA('droit',2);
  const finTitre=tKarim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', JAUNE='#ffd43b', BLANC='#f8f9fa';
  const lu=(T,t0,t1=1e9)=>T>=t0&&T<t1?1:0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) : à gauche les phrases, à droite le coin et l'équerre */
      if(T>=tAngleA) ecrire(c,'angle droit',40,235,68*zoom(T,tAngleA,.4),JAUNE,'left');
      if(T>=tCommeA) ecrire(c,`comme le coin de l'équerre`,40,315,52*zoom(T,tCommeA,.4),BLANC,'left');
      if(T>=tJeA) ecrire(c,`le coin de l'équerre sur le sommet`,40,400,50*zoom(T,tJeA,.4),BLANC,'left');
      if(T>=tCollentA) ecrire(c,`les deux côtés collent${NBSP}: droit`,40,475,50*zoom(T,tCollentA,.4),CRAIE.r1,'left');
      const S=[790,670];
      if(T>=tAngleA){ const l=lu(T,tCollentA); c.lineCap='round';
        if(l){ c.strokeStyle='rgba(255,212,59,.8)'; c.lineWidth=26; c.beginPath(); c.moveTo(1020,S[1]); c.lineTo(...S); c.lineTo(S[0],520); c.stroke(); }
        angleFA(c,S,0,90,{L:150,coul:BLANC,lw:8}); angleFA(c,S,0,0,{L:230,coul:BLANC,lw:8}); }
      if(T>=tJeA-.2){ const v=douxE(entreE(T,tJeA-.2,tSomA)); equerreFA(c,S[0]+60*(1-v),S[1]-120*(1-v),{a:0,sens:1,L1:220,L2:150,lueurCoin:lu(T,tSomA)}); }
      if(T>=tDroitA) marqueFA(c,970,560,true,{s:56,u:entreE(T,tDroitA,tDroitA+.5)});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le cadre du tiroir, de travers en haut ; combien d'angles droits ? */
      atelierFond(c); const enR=T>=r2;
      const BG=[70,620], BD=[470,620], HD=[470,250], HG=[70,170], P=[BG,BD,HD,HG];
      const lc=T>=tQuatre2&&!enR&&T<tComb?1:0;
      tiroirFa4PE(c,P,{lueurCotes:enR&&T>=tTravers2r&&T<tDeux2r?{2:1}:{},lueurSommets:lc?{0:1,1:1,2:1,3:1}:{}});
      if(lc) for(const p of P) halo_FA(c,p[0],p[1],40,1);
      if(!enR&&T>=tQuatre2) etiquetteME(c,`4${NBSP}coins`,255,328,44,{z:zoom(T,tQuatre2,.45),coul:ORANGE,lueur:lu(T,tQuatre2,tComb)});
      if(enR&&T>=tEq2r-.2){ const z=zoom(T,tEq2r-.2,.45);
        const al=T>=tHaut2r?.3:1; /* jugées (✓) : on les estompe quand Karim passe au haut */
        equerreFA(c,BG[0],BG[1],{a:0,sens:1,L1:150,L2:130,z,alpha:al,lueurCoin:lu(T,tColle2r)});
        equerreFA(c,BD[0],BD[1],{a:180,sens:-1,L1:150,L2:130,z,alpha:al,lueurCoin:lu(T,tColle2r)}); }
      if(enR&&T>=tColle2r){ marqueFA(c,205,495,true,{s:50,u:entreE(T,tColle2r,tColle2r+.5)}); marqueFA(c,335,495,true,{s:50,u:entreE(T,tColle2r+.2,tColle2r+.7)}); }
      if(enR&&T>=tHaut2r-.2){ const z=zoom(T,tHaut2r-.2,.45);
        const al=T>=tDeux2r?.3:1;
        partFa4PE(c,HG,0,-11.3,150,VIDE_FA4); partFa4PE(c,HD,168.7,180,150,VIDE_FA4);
        equerreFA(c,HG[0],HG[1],{a:-90,sens:1,L1:150,L2:150,z,alpha:al}); equerreFA(c,HD[0],HD[1],{a:-90,sens:-1,L1:150,L2:150,z,alpha:al}); }
      if(enR&&T>=tNon2r){ marqueFA(c,150,95,false,{s:46,u:entreE(T,tNon2r,tNon2r+.4)}); marqueFA(c,400,150,false,{s:46,u:entreE(T,tNon2r+.2,tNon2r+.6)}); }
      if(enR&&T>=tDeux2r) etiquetteME(c,'2 angles droits',270,415,40,{z:zoom(T,tDeux2r,.45),coul:ROSE,lueur:1});
      if(!enR&&T>=tComb) rondNombreE(c,'?',270,430,56,{z:zoom(T,tComb,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois coins de planche, A trop ouvert, B droit, C trop fermé */
      atelierFond(c); const enR=T>=r1;
      const SA=[95,300], SB=[290,300], SC=[150,610];
      coinPlancheFa4PE(c,SA,0,150,112,200); coinPlancheFa4PE(c,SB,0,210,90,185); coinPlancheFa4PE(c,SC,0,205,68,200);
      lettreFa4PE(c,'A',150,350); lettreFa4PE(c,'B',395,350,{ok:enR&&T>=tB1r?1:0}); lettreFa4PE(c,'C',285,655);
      if(enR&&T>=tEq1r-.2) equerreFA(c,SB[0],SB[1],{a:90,sens:-1,L1:200,L2:170,z:zoom(T,tEq1r-.2,.45),lueurCoin:lu(T,tColle1r)});
      if(enR&&T>=tColle1r) marqueFA(c,430,225,true,{s:50,u:entreE(T,tColle1r,tColle1r+.5)});
      if(enR&&T>=tA1r-.2){ partFa4PE(c,SA,90,112,190,VIDE_FA4); equerreFA(c,SA[0],SA[1],{a:0,sens:1,L1:150,L2:170,z:zoom(T,tA1r-.2,.45)}); }
      if(enR&&T>=tVide1r) marqueFA(c,215,205,false,{s:46,u:entreE(T,tVide1r,tVide1r+.4)});
      if(enR&&T>=tC1r-.2){ partFa4PE(c,SC,68,90,200,VIDE_FA4); equerreFA(c,SC[0],SC[1],{a:0,sens:1,L1:205,L2:190,z:zoom(T,tC1r-.2,.45)}); }
      if(enR&&T>=tRentre1r) marqueFA(c,80,470,false,{s:46,u:entreE(T,tRentre1r,tRentre1r+.4)});
      if(!enR&&T>=tLequel) rondNombreE(c,'?',70,500,50,{z:zoom(T,tLequel,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=ve){ /* vérifier : à gauche l'équerre colle (droit) ; à droite il reste un vide (pas droit) */
      atelierFond(c);
      const BL=[110,470], BR=[690,470], TL=[110,200], TR=versFa4(BR,70,290);
      plancheFa4PE(c,[TL,TR,BR,BL]);
      c.lineCap='round';
      if(T>=tBord3&&T<tSinon3){ c.strokeStyle='rgba(255,212,59,.85)'; c.lineWidth=28; c.beginPath(); c.moveTo(...BL); c.lineTo(BL[0]+260,BL[1]); c.stroke(); }
      if(T>=tCote3&&T<tSinon3){ c.strokeStyle='rgba(255,212,59,.85)'; c.lineWidth=28; c.beginPath(); c.moveTo(...BL); c.lineTo(BL[0],BL[1]-240); c.stroke(); }
      if(T>=tPose3-.2){ const v=douxE(entreE(T,tPose3-.2,tSom3)); equerreFA(c,BL[0],BL[1]-170*(1-v),{a:0,sens:1,L1:260,L2:240,lueurCoin:lu(T,tSom3,tSinon3)}); }
      if(T>=tColle3) marqueFA(c,300,390,true,{s:56,u:entreE(T,tColle3,tColle3+.5)});
      if(T>=tDroit3) etiquetteME(c,`colle${NBSP}: angle droit`,330,540,42,{z:zoom(T,tDroit3,.45),coul:'#2b8a3e',lueur:lu(T,tDroit3,tSinon3)});
      if(T>=tSinon3){ partFa4PE(c,BR,70,90,280,VIDE_FA4); equerreFA(c,BR[0],BR[1],{a:180,sens:-1,L1:260,L2:240,z:zoom(T,tSinon3,.45)}); }
      if(T>=tPas3){ marqueFA(c,880,330,false,{s:50,u:entreE(T,tPas3,tPas3+.4)}); etiquetteME(c,`ne colle pas${NBSP}: pas droit`,640,648,42,{z:zoom(T,tPas3,.45),coul:'#c92a2a',lueur:1}); }
      tab.maj(); return; }

    if(T>=eq){ /* l'équerre : son coin est un angle droit ; le coin d'une feuille aussi */
      atelierFond(c);
      equerreFA(c,110,610,{a:0,sens:1,L1:400,L2:320,z:zoom(T,eq,.45),lueurCoin:lu(T,tCoin2)});
      if(T>=tAngle2) etiquetteME(c,'angle droit',300,200,52,{z:zoom(T,tAngle2,.45),coul:ROSE,lueur:lu(T,tAngle2,tFeuille2)});
      if(T>=tFeuille2-.2){ const v=douxE(entreE(T,tFeuille2-.2,tFeuille2+.6)); feuilleFa4PE(c,640+120*(1-v),610-120*(1-v),300,400,{alpha:Math.min(1,v*2)});
        if(T>=tAngle2b){ halo_FA(c,640,610,46,1); c.fillStyle=FA_ROUGE; c.beginPath(); c.arc(640,610,10,0,7); c.fill(); } }
      if(T>=tAngle2b) etiquetteME(c,'angle droit',790,150,52,{z:zoom(T,tAngle2b,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=an){ /* un angle : l'ouverture entre deux côtés partis du même sommet */
      atelierFond(c);
      const S=[220,600], P=[820,600], Q=versFa4(S,55,470);
      plancheFa4PE(c,[S,P,[800,420],Q]);
      c.lineCap='round';
      if(T>=tCotes1){ c.strokeStyle='rgba(255,212,59,.85)'; c.lineWidth=30; c.beginPath(); c.moveTo(...versFa4(S,0,430)); c.lineTo(...S); c.lineTo(...versFa4(S,55,430)); c.stroke(); }
      angleFA(c,S,0,55,{L:430,lw:10,arc:douxE(entreE(T,tOuv1,tOuv1+.7)),r:120,lueur:lu(T,tOuv1,tCotes1)});
      if(T>=tSom1){ halo_FA(c,S[0],S[1],44,1); c.fillStyle=FA_ROUGE; c.beginPath(); c.arc(S[0],S[1],12,0,7); c.fill(); }
      if(T>=tAngle1) etiquetteME(c,'un angle',820,170,64,{z:zoom(T,tAngle1,.45),coul:ROSE,lueur:lu(T,tAngle1,tOuv1)});
      tab.maj(); return; }

    /* l'atelier : Karim assemble un tiroir sur l'établi ; la commode attend */
    atelierFa4PE(c);
    commodeFa4PE(c,790,250,230,330,{lueur:lu(T,tMeubles0,tTiroirs0)});
    c.fillStyle='#b5764a'; c.fillRect(330,470,390,34); c.fillStyle='#8a5a2b'; c.fillRect(350,504,26,150); c.fillRect(674,504,26,150);
    const TI=[[410,470],[650,470],[650,320],[410,320]];
    tiroirFa4PE(c,TI,{e:30,lueurCotes:lu(T,tTiroirs0,tCoins0)?{0:.8,1:.8,2:.8,3:.8}:{}});
    if(T>=tCoins0) for(const p of TI) halo_FA(c,p[0],p[1],34,1);
    karimFa4PE(c,190,660,1.5,{main:[412,400]});
    tab.maj();
  }
  /* le fond calme des explications : le mur de planches clair, sans outils */
  function atelierFond(c){ c.fillStyle='#f4ead9'; c.fillRect(-170,-40,1396,800);
    c.strokeStyle='rgba(138,90,43,.12)'; c.lineWidth=3; for(let x=-170;x<1230;x+=74){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,760); c.stroke(); } }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Karim vérifie trois'),qa('coins de planche.'),qa('Lequel est'),qa(`un angle droit${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb(`Combien d'angles`),qb(`droits trouve-t-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const svgCoin=pts=>`<svg width="190" height="96" viewBox="0 0 190 96" style="vertical-align:middle"><polygon points="${pts}" fill="#e8b77a" stroke="#8a5a2b" stroke-width="6" stroke-linejoin="round"/></svg>`;
  const svgA=svgCoin('62,88 168,88 138,12 32,12'), svgB=svgCoin('42,88 150,88 150,12 42,12'), svgC=svgCoin('22,88 128,88 158,12 52,12');
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[[svgA,tqa('A'),tqa('A')],[svgB,tqa('B'),tqa('B')],[svgC,tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tB1r,'B !']],
      reponse:[ra(`L'équerre colle pile`),ra('au coin B.'),ra('Au coin A,'),ra('il reste un vide.'),ra(`Au coin C, l'équerre`),ra('ne rentre pas.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['4',tqb('B'),tqb('quatre',2)],['3',tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tA2r,'A !']],
      reponse:[rb(`L'équerre colle aux`),rb('deux coins du bas.'),rb(`En haut, non${NBSP}:`),rb('le tiroir est'),rb('de travers.'),rb('Deux angles'),rb(`droits seulement${NBSP}:`),rb(`Karim le refait${NBSP}!`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-verifier')-.3,`L'angle<br>droit`);
  return { clips,FIN,titre:`Les tiroirs de l'ébéniste`,ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,an,eq,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.12;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.body?.classList?.toggle('repFa4P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); document.body?.classList?.toggle('repFa4P2',T>=r2&&T<ap);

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
