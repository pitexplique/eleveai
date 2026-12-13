/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 66 : « Les dalles de la dalleuse » (micro ce2_droite_defi), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-droites-defi-paysage.json.
   Céline, dalleuse (genouillères, maillet de caoutchouc) pose des dalles de pierre ; son plan est plein de codages.
   Deux codages sur une dalle : 4 petits carrés (4 angles droits) et le même petit trait sur les 4 côtés (4 côtés égaux) ; un défi : je lis tous les codages et je les mets ensemble.
   Q1 : nom le plus précis de la dalle codée ? A carré, B rectangle, C losange → A (rectangle : les angles seulement ; losange : les côtés seulement).
   Q2 : deux bordures se coupent, petit carré au croisement : A alignées, B perpendiculaires, C même longueur → B (C confond les codages : la même longueur, ce sont les petits traits).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp66P.
   ============================================================ */

function ecrireGp66P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Les petits traits du codage, au milieu de A → B, perpendiculaires ; n = 1 ou 2 ; u = tracé ; lueur = halo */
function traitsGp66PE(c,A,B,n=1,{coul='#9c36b5',L=40,ecart=18,lw=9,u=1,lueur=0}={}){ if(!(u>0)) return; const dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy)||1, ux=dx/d, uy=dy/d, M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  if(lueur>0) halo_FA(c,M[0],M[1],L*.9+n*8,lueur);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; const l=L*Math.min(1,u);
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, cx=M[0]+ux*o, cy=M[1]+uy*o; c.beginPath(); c.moveTo(cx-uy*l/2,cy+ux*l/2); c.lineTo(cx+uy*l/2,cy-ux*l/2); c.stroke(); } }
/* UNE DALLE DE PIERRE (polygone P, sens du tour) : carres = apparition des petits carrés (0 → 1), traits = celle des petits traits ;
   lc = lueur des carrés, lt = lueur des traits ; t = taille du petit carré */
function dalleGp66PE(c,P,{carres=0,traits=0,lc=0,lt=0,t=46,lc_i=null}={}){ figureFA(c,P,{coul:'#dee2e6',trait:'#495057',lw:10});
  const n=P.length;
  for(let i=0;i<n;i++){ const S=P[i], a=P[(i+1)%n], b=P[(i+n-1)%n], v=lc_i?lc_i[i]:lc; if(carres>0) codeFA(c,S,a,b,{t,u:carres,lw:6,lueur:v}); }
  for(let i=0;i<n;i++) traitsGp66PE(c,P[i],P[(i+1)%n],1,{u:traits,lueur:lt}); }
/* Une bordure d'allée (pierre longue grise) de (x1, y1) à (x2, y2), avec ses joints ; lueur = halo */
function bordureGp66PE(c,x1,y1,x2,y2,{lw=34,lueur=0}={}){ c.lineCap='butt';
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=lw+26; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=lw+8; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  const L=Math.hypot(x2-x1,y2-y1)||1, ux=(x2-x1)/L, uy=(y2-y1)/L; c.strokeStyle='#495057'; c.lineWidth=3;
  for(let s=90;s<L-20;s+=110){ const x=x1+ux*s, y=y1+uy*s; c.beginPath(); c.moveTo(x-uy*lw/2,y+ux*lw/2); c.lineTo(x+uy*lw/2,y-ux*lw/2); c.stroke(); } }
/* L'allée en travaux : ciel, haie, sable ; des dalles déjà posées ; un cordeau tendu entre deux piquets */
function alleeGp66PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-120,250,1300,130,40); c.fill();
  c.fillStyle='#37b24d'; for(let i=0;i<16;i++){ c.beginPath(); c.arc(-100+i*85,262,46,0,7); c.fill(); }
  c.fillStyle='#e9c46a'; c.fillRect(-120,360,1300,360);
  /* les dalles posées, en perspective : 3 rangées */
  for(let j=0;j<3;j++) for(let i=0;i<4;i++){ const y0=400+j*100, y1=y0+92, k0=1+j*.12, k1=1+(j+1)*.12, X=x=>660+(x-660);
    const xa=X(540+i*150*k0), xb=X(540+(i+1)*150*k0-10), xc=X(540+(i+1)*150*k1-10-6*(j+1)), xd=X(540+i*150*k1-6*(j+1));
    c.fillStyle=['#ced4da','#dee2e6','#e9ecef'][(i+j)%3]; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(xa,y0); c.lineTo(xb,y0); c.lineTo(xc,y1); c.lineTo(xd,y1); c.closePath(); c.fill(); c.stroke(); }
  /* le cordeau entre deux piquets */
  c.fillStyle='#8a5a2b'; for(const x of [470,1150]){ c.beginPath(); c.moveTo(x-8,395); c.lineTo(x+8,395); c.lineTo(x+4,330); c.lineTo(x-4,330); c.closePath(); c.fill(); }
  c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(470,340); c.lineTo(1150,340); c.stroke(); }
/* Le plan de Céline sur une planchette : une dalle avec ses codages */
function planGp66PE(c,x,y,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.fillRect(x-16,y-16,252,232); }
  c.fillStyle='#a47148'; c.fillRect(x-8,y-8,236,216); c.fillStyle='#fffdf5'; c.fillRect(x,y,220,200);
  const R=rectPtsFA(x+50,y+40,120,120); c.strokeStyle='#1864ab'; c.lineWidth=4; c.strokeRect(x+50,y+40,120,120);
  for(let i=0;i<4;i++){ codeFA(c,R[i],R[(i+1)%4],R[(i+3)%4],{t:16,lw:3}); traitsGp66PE(c,R[i],R[(i+1)%4],1,{L:18,lw:4}); } }
/* CÉLINE, la dalleuse : genouillères, pantalon de travail, tee-shirt, cheveux bouclés ; le maillet de caoutchouc à la main */
function celineGp66PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-46,-60,40,60,8); c.roundRect(6,-60,40,60,8); c.fill();
  c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(-40,-240,34,184,8); c.roundRect(6,-240,34,184,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-150,46,52,12); c.roundRect(0,-150,46,52,12); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.roundRect(-58,-430,116,200,26); c.fill();
  c.strokeStyle='#e64980'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-405); c.lineTo(-84,-300); c.moveTo(50,-405); c.lineTo(86,-320); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-84,-294,16,0,7); c.arc(86,-316,16,0,7); c.fill();
  c.save(); c.translate(86,-316); c.rotate(-.35); c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(-7,-110,14,130,6); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-42,-150,84,48,14); c.fill(); c.restore();
  c.fillStyle='#212529'; for(let k=0;k<9;k++){ const a=Math.PI*(1+k/8); c.beginPath(); c.arc(Math.cos(a)*44,-500+Math.sin(a)*40,20,0,7); c.fill(); }
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,40,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['droites-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.025,'01-codages':6.22,'02-lire':7.41,'03-defi':6.18,'04-question':13.325,'04b-reponse':12.865,
    '05-question':18.84,'05b-reponse':13.31,'06-appris':8.75,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-codages':1.2,'02-lire':1.2,'03-defi':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,li,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:56px!important;min-height:92px;line-height:1.08;} body.q2Gp66P #carte .choix{font-size:44px!important;} #carte .q{font-size:44px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCeline0=m0('Céline'), tDall0=m0('dalleuse'), tDalles0=m0('dalles'), tPlan0=m0('plan'), tCodages0=m0('codages');
  const m1=(w,k=1)=>mot('01-codages',w,k), tDalle1=m1('dalle'), tDeux1=m1('deux'), tCarres1=m1('carrés'), tTraits1=m1('traits');
  const m2=(w,k=1)=>mot('02-lire',w,k), tCarres2=m2('carrés'), tAngles2=m2('angles'), tTrait2=m2('trait'), tCotes2=m2('côtés'), tEgaux2=m2('égaux');
  const m3=(w,k=1)=>mot('03-defi',w,k), tDefi3=m3('défi'), tLis3=m3('lis'), tMets3=m3('mets');
  const mq1=(w,k=1)=>mot('04-question',w,k), tDalleQ=mq1('dalle');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tAnglesR=mr1('angles'), tDroitsR=mr1('droits'), tETR=mr1('ET'), tCotesR=mr1('côtés'), tEgauxR=mr1('égaux'), tCarreR=mr1('carré'),
    tRectR=mr1('Rectangle'), tLosR=mr1('losange'), tCarreR2=mr1('Carré'), tDeuxR=mr1('deux');
  const mq2=(w,k=1)=>mot('05-question',w,k), tBordQ=mq2('bordures'), tCoupentQ=mq2('coupent'), tCarreQ=mq2('carré'), tCroisQ=mq2('croisement');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tCoupentR=mr2('coupent'), tCarreR2b=mr2('carré'), tDroitR2=mr2('droit'), tPerpR=mr2('perpendiculaires'), tC2=mr2('C'), tLongR=mr2('longueur'), tTraitsR=mr2('traits');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCodagesA=mA('codages'), tCarreA=mA('carré'), tTraitA=mA('trait');
  const finTitre=tCeline0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a', VIOLET='#9c36b5';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', VI='#e599f7';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCodagesA-.6) ecrireGp66P(c,'je lis tous les codages',528,240,72,J,1150);
      if(T>=tCarreA) ecrireGp66P(c,'petit carré : angle droit',528,400,70,B,1150);
      if(T>=tTraitA) ecrireGp66P(c,'petit trait : même longueur',528,550,70,OR,1150);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=de){ /* 03 : le défi */
      if(T>=tDefi3) etiquetteME(c,`Défi${NBSP}!`,528,130,74,{z:zoom(T,tDefi3,.45),coul:ROSE,lueur:1});
      if(T>=tLis3) ecrireGp66P(c,'je lis tous les codages',528,340,70,B,1150);
      if(T>=tMets3) ecrireGp66P(c,'je les mets ensemble',528,500,70,J,1150);
      tab.maj(); return; }
    const P=rectPtsFA(130,140,420,420);
    if(T>=li){ /* 02 : 4 petits carrés = 4 angles droits ; le même trait = 4 côtés égaux */
      const lc_i=[0,1,2,3].map(i=>T>=tCarres2-.5+i*.18&&T<tTrait2?1:0);
      dalleGp66PE(c,P,{carres:1,traits:1,lc_i,lt:T>=tTrait2?1:0,t:52});
      if(T>=tAngles2) etiquetteME(c,'4 angles droits',860,250,62,{z:zoom(T,tAngles2,.45),coul:ROUGE});
      if(T>=tEgaux2-.3) etiquetteME(c,'4 côtés égaux',860,450,62,{z:zoom(T,tEgaux2-.3,.45),coul:VIOLET});
      tab.maj(); return; }
    if(T>=co){ /* 01 : la dalle du plan porte deux codages */
      dalleGp66PE(c,P,{carres:entreE(T,tCarres1-.3,tCarres1+.4),traits:entreE(T,tTraits1-.3,tTraits1+.4),t:52});
      if(T>=tDeux1) etiquetteME(c,'2 codages :',860,150,62,{z:zoom(T,tDeux1,.45),coul:ROSE,lueur:1});
      if(T>=tCarres1) etiquetteME(c,'petits carrés',860,320,58,{z:zoom(T,tCarres1,.45),coul:ROUGE});
      if(T>=tTraits1) etiquetteME(c,'petits traits',860,470,58,{z:zoom(T,tTraits1,.45),coul:VIOLET});
      tab.maj(); return; }
    /* l'accroche : Céline pose les dalles de l'allée ; son plan */
    alleeGp66PE(c); celineGp66PE(c,280,712,.95); planGp66PE(c,850,70,{lueur:T>=tPlan0?1:0});
    if(T>=tCeline0) etiquetteME(c,'Céline',280,80,62,{z:zoom(T,tCeline0,.45),coul:BLEU});
    if(T>=tDall0) etiquetteME(c,'dalleuse',590,150,62,{z:zoom(T,tDall0,.45),coul:ORANGE});
    if(T>=tDalles0) etiquetteME(c,'dalles',860,640,52,{z:zoom(T,tDalles0,.45),coul:'#495057'});
    if(T>=tCodages0) etiquetteME(c,'codages',960,330,52,{z:zoom(T,tCodages0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 : la dalle codée → A, un carré ; B rectangle = les angles seulement ; C losange = les côtés seulement */
  const PQ=rectPtsFA(50,180,340,340);
  function question1(c,T){ const enR=T>=r1;
    dalleGp66PE(c,PQ,{carres:1,traits:1,t:42,lc:enR&&T>=tAnglesR&&T<tCotesR?1:0,lt:enR&&T>=tCotesR&&T<tCarreR+.6?1:0});
    if(!enR){ celineGp66PE(c,455,712,.34); if(T>=tDalleQ) rondNombreE(c,'?',220,350,52,{z:zoom(T,tDalleQ,.5),coul:ORANGE}); return; }
    if(T>=tAnglesR) ecrireGp66P(c,'4 angles droits',200,60,54,RG,600);
    if(T>=tETR) ecrireGp66P(c,'ET 4 côtés égaux',200,122,54,VI,600);
    if(T>=tCarreR) ecrireGp66P(c,'un carré',220,350,64,'#2b8a3e',300);
    if(T>=tRectR) ecrireGp66P(c,'✗ B : les angles seulement',200,600,46,RG,600);
    if(T>=tLosR) ecrireGp66P(c,'✗ C : les côtés seulement',200,662,46,RG,600);
  }
  /* Q2 : deux bordures qui se coupent, un petit carré au croisement → B, perpendiculaires */
  const S2=[220,340];
  function question2(c,T){ const enR=T>=r2;
    bordureGp66PE(c,-95,S2[1],495,S2[1],{lueur:!enR&&T>=tBordQ&&T<tCarreQ?1:0}); bordureGp66PE(c,S2[0],170,S2[0],520,{lueur:!enR&&T>=tBordQ&&T<tCarreQ?1:0});
    const C=[S2[0]+17,S2[1]-17];
    if(T>=tCarreQ||enR) codeFA(c,C,[C[0]+80,C[1]],[C[0],C[1]-80],{t:42,lw:6,u:enR?1:entreE(T,tCarreQ,tCarreQ+.5),lueur:enR?(T>=tCarreR2b&&T<tPerpR?1:0):(T>=tCroisQ?1:0)});
    if(!enR){ celineGp66PE(c,455,712,.34); return; }
    if(T>=tCoupentR&&T<tCarreR2b) halo_FA(c,...S2,56,1);
    if(T>=tCoupentR) ecrireGp66P(c,'elles se coupent',200,60,54,B,600);
    if(T>=tDroitR2) ecrireGp66P(c,'petit carré : angle droit',200,122,50,RG,600);
    if(T>=tPerpR&&T<tC2) ecrireGp66P(c,'perpendiculaires',200,600,58,OK,600);
    if(T>=tC2){ ecrireGp66P(c,'✗ C : la même longueur,',200,600,46,RG,600);
      if(T>=tLongR+.6){ ecrireGp66P(c,'les petits traits',230,662,46,VI,600); traitsGp66PE(c,[-40,662],[30,662],1,{L:36,lw:7,u:entreE(T,tTraitsR-.3,tTraitsR+.2)}); } }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quel'); const phrase1=[qa('Quel est le nom'),qa('le plus précis'),qa(`de cette dalle${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Que'); const phrase2=[qb('Que peut dire'),qb(`Céline${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const rep1=[phraseE('4 angles droits',[tAnglesR-.3,tAnglesR,tDroitsR]),phraseE(`ET 4 côtés égaux${NBSP}:`,[tETR,tCotesR-.3,tCotesR,tEgauxR]),phraseE(`un carré${NBSP}!`,[tCarreR-.2,tCarreR])];
  const rep2=[phraseE('elles sont',[tPerpR-.4,tPerpR-.2]),phraseE(`perpendiculaires${NBSP}!`,[tPerpR])];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un carré',tqa('A'),tqa('carré')],['un rectangle',tqa('B'),tqa('rectangle')],['un losange',tqa('C'),tqa('losange')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['elles sont<br>alignées',tqb('A'),tqb('alignées')],['elles sont<br>perpendiculaires',tqb('B'),tqb('perpendiculaires')],['elles ont la<br>même longueur',tqb('C'),tqb('longueur')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tEgaux2+.8,`Défi de<br>codages`);
  return { clips,FIN,titre:'Les dalles de la dalleuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,li,de,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const cl=document.body&&document.body.classList; if(cl&&cl.toggle) cl.toggle('q2Gp66P',T>=q2&&T<ap);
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
