/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 61 : « Les poteaux du clôturier » (micro ce2_droite_alignement), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-alignement-paysage.json.
   Gaspard, clôturier (gants de cuir, masse) plante les poteaux. Vu de haut, un poteau = un point ; alignés = la même règle touche les trois.
   Segment (2 extrémités) et droite (sans fin) ; l'œil se trompe : la règle sur deux points, un tout petit jour sous le troisième (loupe).
   Q1 : un tout petit espace sous le poteau du milieu ; alignés ? A oui, B non, C regarder de plus loin → B (presque aligné = pas aligné ; c'est la règle qui décide).
   Q2 : un fil de fer tendu entre deux poteaux, qui s'arrête aux deux : A segment, B droite, C point → A.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp61P.
   ============================================================ */

function ecrireGp61P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Le pré : ciel, colline, herbe ; une clôture déjà plantée au fond (poteaux + 3 fils), des poteaux couchés dans l'herbe */
function preGp61PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(700,330,800,120,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-120,320,1300,400); c.fillStyle='#69db7c'; for(let i=0;i<30;i++){ const x=-100+(i*89)%1260, y=360+(i*47)%340; c.beginPath(); c.ellipse(x,y,24,7,0,0,7); c.fill(); }
  const P=[560,720,880,1040]; c.strokeStyle='#868e96'; c.lineWidth=4; for(const y of [380,420,460]){ c.beginPath(); c.moveTo(P[0],y); c.lineTo(1180,y); c.stroke(); }
  for(const x of P) poteauGp61PE(c,x,520,1);
  c.save(); c.translate(150,640); c.rotate(-.06); for(let k=0;k<3;k++){ c.fillStyle=['#a47148','#8a5a2b','#b07d4f'][k]; c.beginPath(); c.roundRect(-10+k*16,-18-k*30,260,30,10); c.fill(); c.strokeStyle='#6b3e1f'; c.lineWidth=3; c.stroke(); } c.restore(); }
/* Un poteau de bois debout (x, y = le pied ; s = taille), pointe en haut, cerclé de deux rainures */
function poteauGp61PE(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-90,50,120,0,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(8,2,26,8,0,0,7); c.fill();
  c.fillStyle='#a47148'; c.strokeStyle='#6b3e1f'; c.lineWidth=4; c.beginPath(); c.moveTo(-18,0); c.lineTo(-18,-170); c.lineTo(0,-196); c.lineTo(18,-170); c.lineTo(18,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#7f5539'; c.lineWidth=3; for(const h of [-60,-120]){ c.beginPath(); c.moveTo(-18,h); c.lineTo(18,h); c.stroke(); } c.restore(); }
/* Un poteau VU DE HAUT : un disque de bois avec ses cernes ; point:u = la croix du point paraît (0 → 1) */
function dessusGp61PE(c,x,y,{r=34,point=0,lueur=0,bois=1}={}){ halo_RD(c,x,y,r*1.7,lueur);
  if(bois>0){ c.save(); c.globalAlpha=Math.min(1,bois); c.fillStyle='#c08552'; c.strokeStyle='#6b3e1f'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.strokeStyle='#8a5a2b'; c.lineWidth=2.5; for(const k of [.68,.4]){ c.beginPath(); c.arc(x,y,r*k,0,7); c.stroke(); } c.restore(); }
  if(point>0) pointRD(c,x,y,{r:r*.62,coul:'#c92a2a',z:point}); }
/* GASPARD, le clôturier : bottes, jean, chemise à carreaux, gants de cuir, casquette ; la masse levée (a = angle du manche) */
function gaspardGp61PE(c,x,yBas,s=1,a=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69', GANT='#8a5a2b';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-46,-70,40,70,8); c.roundRect(6,-70,40,70,8); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-240,34,176,8); c.roundRect(6,-240,34,176,8); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-58,-430,116,200,26); c.fill();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=5; for(let k=-40;k<=40;k+=26){ c.beginPath(); c.moveTo(k,-425); c.lineTo(k,-235); c.stroke(); } for(let h=-410;h<=-240;h+=34){ c.beginPath(); c.moveTo(-56,h); c.lineTo(56,h); c.stroke(); }
  /* les deux bras vers les mains jointes sur le manche, en (70, -330) */
  const H=[70,-330]; c.strokeStyle='#c92a2a'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(H[0]-12,H[1]+8); c.moveTo(46,-405); c.lineTo(H[0]+4,H[1]-4); c.stroke();
  c.save(); c.translate(...H); c.rotate(a); c.fillStyle='#d9a066'; c.strokeStyle='#7f5539'; c.lineWidth=3; c.beginPath(); c.roundRect(-10,-190,20,230,8); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-52,-236,104,56,10); c.fill(); c.fillStyle='#868e96'; c.fillRect(-52,-226,104,10); c.restore();
  c.fillStyle=GANT; c.beginPath(); c.arc(H[0]-6,H[1]+6,19,0,7); c.arc(H[0]+8,H[1]-8,19,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,-506,44,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(-70,-516,80,16,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La règle posée le long de (x1, y1) → (x2, y2) : son bord qui trace sur cette ligne, son corps à GAUCHE du sens 1 → 2 ; v = elle glisse en place */
function regleGp61PE(c,x1,y1,x2,y2,v=1,{bord=0}={}){ if(v<=0) return; const a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x2-x1,y2-y1);
  c.save(); c.translate(x1,y1); c.rotate(a); c.translate(0,(1-Math.min(1,v))*150); c.globalAlpha=Math.min(1,v*1.5);
  regleRD(c,0,0,L/14,{n:14,avant:30,nombres:()=>0,bord}); c.restore(); }
/* LA LOUPE : un rond (cx, cy, R) qui montre agrandi k fois ce qu'il y a autour de (fx, fy) ; dessin(c) redessine la scène ; z = apparition */
function loupeGp61PE(c,cx,cy,R,fx,fy,k,dessin,{z=1}={}){ if(z<=0) return; const s=Math.min(1.06,z); R*=s;
  c.strokeStyle='rgba(73,80,87,.6)'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(fx,fy); c.lineTo(cx,cy); c.stroke(); c.setLineDash([]);
  c.strokeStyle='#495057'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(cx+R*.72,cy+R*.72); c.lineTo(cx+R*1.15,cy+R*1.15); c.stroke();
  c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.clip(); c.fillStyle='#fffdf5'; c.fillRect(cx-R,cy-R,2*R,2*R);
  c.translate(cx,cy); c.scale(k*s,k*s); c.translate(-fx,-fy); dessin(c); c.restore();
  c.strokeStyle='#343a40'; c.lineWidth=10; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); }
/* Un petit jour : flèche double orange entre (x, y1) et (x, y2) */
function jourGp61PE(c,x,y1,y2,lw=3){ c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=lw; c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y2); c.stroke();
  const p=lw*2.2; for(const [y,sg] of [[y1,1],[y2,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x-p,y+sg*p*1.3); c.lineTo(x+p,y+sg*p*1.3); c.closePath(); c.fill(); } }

FILMS['alignement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.305,'01-alignes':7.335,'02-segment':9.355,'03-oeil':11.585,'04-question':23.805,'04b-reponse':15.06,
    '05-question':18.55,'05b-reponse':14.17,'06-appris':9.47,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-alignes':1.2,'02-segment':1.2,'03-oeil':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,al,se,oe,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:44px!important;min-height:92px;line-height:1.08;} body.q2Gp61P #carte .choix{font-size:60px!important;} #carte .q{font-size:44px!important;line-height:1.12;} body.q1Gp61P #carte .choix{font-size:40px!important;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tGaspard0=m0('Gaspard'), tClot0=m0('clôturier'), tPoteaux0=m0('poteaux',2), tAl0=m0('alignés');
  const m1=(w,k=1)=>mot('01-alignes',w,k), tHaut1=m1('haut'), tPoint1=m1('point'), tTrois1=m1('Trois'), tRegle1=m1('règle'), tTouche1=m1('touche');
  const m2=(w,k=1)=>mot('02-segment',w,k), tSeg2=m2('segment'), tExt2=m2('extrémités'), tDroite2=m2('droite'), tFin2=m2('fin'), tMorceau2=m2('morceau');
  const m3=(w,k=1)=>mot('03-oeil',w,k), tOeil3=m3("l'œil"), tPose3=m3('pose'), tTroisieme3=m3('troisième'), tEspace3=m3('espace'), tPas3=m3('pas');
  const mq1=(w,k=1)=>mot('04-question',w,k), tRegleQ=mq1('règle'), tMilieuQ=mq1('milieu'), tEspaceQ=mq1('espace');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tToucheR=mr1('touche'), tTroisiemeR=mr1('troisième'), tPasR=mr1('pas',2), tPresqueR=mr1('Presque'), tNestR=mr1("n'est"), tCR=mr1('C'), tDecideR=mr1('décide'), tCestR=mr1("c'est",2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tFilQ=mq2('fil'), tArreteQ=mq2("s'arrête");
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tExtR=mr2('extrémités'), tSegR=mr2('segment'), tDroiteR=mr2('droite'), tJamaisR=mr2('jamais'), tPointR=mr2('point');
  const mA=(w,k=1)=>mot('06-appris',w,k), tAlA=mA('alignés'), tSegA=mA('segment'), tDroiteA=mA('droite');
  const finTitre=tGaspard0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc';
  /* 01 : trois poteaux vus de haut, VRAIMENT alignés */
  const P1=[[150,540],[490,420],[830,300]];
  /* 03 et Q1 : la règle sur les deux du bout (bord sur y = Y), le poteau du milieu 16 px plus bas */
  const P3=[[60,400],[500,421],[940,400]], PQ=[[-40,330],[210,351],[460,330]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tAlA-.6) ecrireGp61P(c,'alignés : la règle touche les 3 points',528,250,64,J,1180);
      if(T>=tSegA) ecrireGp61P(c,'segment : 2 extrémités',528,400,70,B,1100);
      if(T>=tDroiteA) ecrireGp61P(c,'droite : sans fin',528,550,70,OR,1100);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=oe){ /* 03 : l'œil se trompe */
      const pose=douxE(entreE(T,tPose3,tPose3+.8));
      const scene=c2=>{ regleGp61PE(c2,P3[2][0]+60,P3[2][1],P3[0][0]-60,P3[0][1],pose,{bord:T>=tTroisieme3?1:0});
        P3.forEach(([x,y],i)=>pointRD(c2,x,y,{r:15,lueur:(i!==1&&T>=tPose3&&T<tTroisieme3)||(i===1&&T>=tTroisieme3)?1:0})); };
      scene(c);
      if(T>=tOeil3) etiquetteME(c,"l'œil se trompe",528,110,62,{z:zoom(T,tOeil3,.45),coul:ORANGE});
      if(T>=tEspace3) loupeGp61PE(c,760,535,105,P3[1][0]-8,P3[1][1]-10,3.4,c2=>{ scene(c2); jourGp61PE(c2,P3[1][0]-22,P3[1][1]-2,P3[1][1]-21+1,2.6); },{z:zoom(T,tEspace3,.5)});
      if(T>=tPas3) etiquetteME(c,'pas alignés',250,600,62,{z:zoom(T,tPas3,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }
    if(T>=se){ /* 02 : segment et droite */
      const uS=entreE(T,tSeg2-.2,tSeg2+.5); segmentRD(c,170,250,830,250,{u:uS,lw:12,coul:BLEU});
      if(T>=tExt2){ halo_RD(c,170,250,40,1); halo_RD(c,830,250,40,1); segmentRD(c,170,250,830,250,{lw:12,coul:BLEU}); etiquetteME(c,'segment : 2 extrémités',500,130,58,{z:zoom(T,tExt2,.45),coul:BLEU}); }
      if(T>=tDroite2-.2){ segmentRD(c,-110,500,1170,500,{u:entreE(T,tDroite2-.2,tDroite2+.5),lw:12,coul:ORANGE,bouts:false});
        if(T>=tFin2) etiquetteME(c,'droite : sans fin',500,620,58,{z:zoom(T,tFin2,.45),coul:ORANGE}); }
      tab.maj(); return; }
    if(T>=al){ /* 01 : vu de haut, chaque poteau est un point ; la règle touche les trois */
      if(T>=tHaut1) etiquetteME(c,'vu de haut',500,90,58,{z:zoom(T,tHaut1,.45),coul:BLEU});
      regleGp61PE(c,P1[2][0]+90,P1[2][1]-32,P1[0][0]-90,P1[0][1]+32,douxE(entreE(T,tRegle1-.2,tRegle1+.5)),{bord:T>=tTouche1?1:0});
      P1.forEach(([x,y],i)=>dessusGp61PE(c,x,y,{r:46,bois:1-entreE(T,tPoint1+.4,tPoint1+.9),point:zoom(T,tPoint1+i*.12,.4),lueur:(T>=tTrois1&&T<tRegle1)||T>=tTouche1?1:0}));
      if(T>=tTouche1) etiquetteME(c,'alignés',300,250,62,{z:zoom(T,tTouche1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    /* l'accroche : Gaspard plante un poteau */
    preGp61PE(c); const coup=(T*1.3)%1, a=coup<.6?-1.1+coup/.6*.4:-.7+(coup-.6)/.4*1.5;
    poteauGp61PE(c,420,560,1.15,{lueur:T>=tPoteaux0&&T<tAl0?1:0}); gaspardGp61PE(c,240,690,.9,a);
    if(T>=tGaspard0) etiquetteME(c,'Gaspard',240,120,62,{z:zoom(T,tGaspard0,.45),coul:BLEU});
    if(T>=tClot0) etiquetteME(c,'clôturier',760,120,62,{z:zoom(T,tClot0,.45),coul:ORANGE});
    if(T>=tAl0) etiquetteME(c,'bien alignés ?',820,250,58,{z:zoom(T,tAl0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 : un tout petit espace sous le poteau du milieu → B, pas alignés ; C : c'est la règle qui décide */
  function question1(c,T){ const enR=T>=r1;
    /* les poteaux SOUS la règle, puis les points (croix) PAR-DESSUS : on voit le centre du poteau du milieu sous le bord */
    const scene=c2=>{ PQ.forEach(([x,y],i)=>dessusGp61PE(c2,x,y,{r:40,point:0,lueur:(i===1&&((!enR&&T>=tMilieuQ)||(enR&&T>=tTroisiemeR)))||(i!==1&&enR&&T>=tToucheR&&T<tTroisiemeR)?1:0}));
      regleGp61PE(c2,PQ[2][0]+50,PQ[2][1],PQ[0][0]-50,PQ[0][1],douxE(entreE(T,tRegleQ-.2,tRegleQ+.5)),{bord:enR&&T>=tToucheR&&T<tPasR?1:0});
      PQ.forEach(([x,y])=>pointRD(c2,x,y,{r:15,coul:'#c92a2a'})); };
    scene(c);
    if(!enR){ gaspardGp61PE(c,420,690,.56,-.7); if(T>=tEspaceQ) rondNombreE(c,'?',PQ[1][0],PQ[1][1]+120,44,{z:zoom(T,tEspaceQ,.5),coul:ORANGE}); return; }
    if(T>=tTroisiemeR) loupeGp61PE(c,170,560,126,PQ[1][0]-8,PQ[1][1]-10,3.3,c2=>{ scene(c2); jourGp61PE(c2,PQ[1][0]-22,PQ[1][1]-2,PQ[1][1]-21+1,2.6); },{z:zoom(T,tTroisiemeR,.5)});
    if(T>=tPasR&&T<tPresqueR) ecrireGp61P(c,'pas alignés',200,94,62,RG,600);
    if(T<tCR){ if(T>=tPresqueR){ ecrireGp61P(c,'presque aligné',200,60,56,OR,600); if(T>=tNestR) ecrireGp61P(c,'= pas aligné',200,128,56,RG,600); } }
    else { ecrireGp61P(c,`✗ C${NBSP}: l'œil se trompe`,200,60,50,RG,600); if(T>=tCestR) ecrireGp61P(c,'la règle décide',200,128,56,OK,600); }
  }
  /* Q2 : le fil de fer tendu entre deux poteaux, qui s'arrête aux deux → A, un segment */
  function question2(c,T){ const enR=T>=r2, X1=-30, X2=330, Y=300;
    poteauGp61PE(c,X1,560,1.3); poteauGp61PE(c,X2,560,1.3);
    segmentRD(c,X1+24,Y,X2-24,Y,{u:enR?1:entreE(T,tFilQ-.2,tFilQ+.6),lw:8,coul:'#495057',bouts:false,lueur:!enR&&T>=tArreteQ?1:0});
    if(!enR){ gaspardGp61PE(c,470,710,.5,-.5); if(T>=tArreteQ){ halo_RD(c,X1+24,Y,30,1); halo_RD(c,X2-24,Y,30,1); } return; }
    if(T>=tExtR){ halo_RD(c,X1+24,Y,36,1); halo_RD(c,X2-24,Y,36,1); segmentRD(c,X1+24,Y,X2-24,Y,{lw:8,coul:BLEU}); ecrireGp61P(c,'2 extrémités :',200,64,56,J,600); }
    if(T>=tSegR) ecrireGp61P(c,'un segment',200,132,62,OK,600);
    if(T>=tDroiteR){ ecrireGp61P(c,'✗ une droite',200,598,50,RG,600); if(T>=tJamaisR) ecrireGp61P(c,"ne s'arrête jamais",200,654,48,RG,600); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Les'); const phrase1=[qa('Les trois poteaux'),qa(`sont-ils alignés${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('En'); const phrase2=[qb('En géométrie,'),qb(`c'est quoi${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rep1=[ra('La règle touche'),ra('deux poteaux,'),ra('mais pas le troisième :'),ra('ils ne sont pas alignés.')];
  const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`); const rep2=[rb('Le fil s\'arrête'),rb('aux deux poteaux :'),rb('il a deux extrémités,'),rb(`c'est un segment.`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['oui, le petit espace<br>ne compte pas',tqa('A'),tqa('pas')],['non, ils ne sont<br>pas alignés',tqa('B'),tqa('alignés',2)],['il faut regarder<br>de plus loin',tqa('C'),tqa('loin')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['un segment',tqb('A'),tqb('segment')],['une droite',tqb('B'),tqb('droite')],['un point',tqb('C'),tqb('point')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tTouche1+.8,`Points<br>alignés`);
  return { clips,FIN,titre:'Les poteaux du clôturier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,al,se,oe,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const cl=document.body&&document.body.classList; if(cl&&cl.toggle){ cl.toggle('q2Gp61P',T>=q2&&T<ap); cl.toggle('q1Gp61P',T>=q1&&T<q2); }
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
