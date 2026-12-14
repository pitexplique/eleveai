/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 72 : « Les chapeaux de la chapelière » (micro ce2_figure_cercle), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-cercle-paysage.json.
   Agathe, chapelière (mètre ruban au cou), trace au compas le cercle du bord d'un chapeau sur le feutre.
   La pointe sur le centre ; le rayon va du centre au bord ; le diamètre = 2 rayons ; l'écartement du compas = le rayon.
   Q1 : où planter la pointe ? A sur le bord, B n'importe où, C sur le centre → C.
   Q2 : diamètre 40 cm, quel écartement ? A 80 cm, B 20 cm, C 40 cm → B (40 ÷ 2 = 20 cm).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp72P.
   ============================================================ */

function etiquette2Gp72P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Un segment épais (rayon, diamètre) */
function traitGp72P(c,A,B,coul,lw=9,u=1,tirets=false){ if(!(u>0)) return; u=Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; if(tirets) c.setLineDash([22,14]);
  c.beginPath(); c.moveTo(...A); c.lineTo(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u); c.stroke(); c.restore(); }
/* Un chapeau vu de face, posé sur une tête de bois */
function teteChapeauGp72P(c,x,y,s,col){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#8a5a2b'; c.fillRect(-10,40,20,60); c.fillRect(-40,96,80,12);
  c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(0,0,42,52,0,0,7); c.fill();
  c.fillStyle=col; c.beginPath(); c.ellipse(0,-22,86,18,0,0,7); c.fill(); c.beginPath(); c.roundRect(-46,-92,92,72,[30,30,6,6]); c.fill();
  c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(-46,-40,92,14); c.restore(); }
/* L'atelier : murs, étagère de têtes de bois coiffées */
function atelierGp72PE(c,{tetes=true}={}){ c.fillStyle='#fff4e6'; c.fillRect(-100,0,1220,720); c.fillStyle='#ced4da'; c.fillRect(-100,600,1220,120);
  if(tetes){ c.fillStyle='#8a5a2b'; c.fillRect(-60,250,520,14); [['#7048e8',20],['#c92a2a',160],['#2b8a3e',300],['#1864ab',430]].forEach(([col,x])=>teteChapeauGp72P(c,x,150,.85,col)); } }
/* Une feuille de feutre (gris bleu) de (x, y), w × h */
function feutreGp72PE(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+10,y+12,w,h); c.fillStyle='#a5b4c8'; c.fillRect(x,y,w,h);
  c.fillStyle='rgba(255,255,255,.12)'; for(let k=0;k<30;k++){ c.beginPath(); c.arc(x+(k*137)%w,y+(k*89)%h,6,0,7); c.fill(); } c.strokeStyle='#748ba8'; c.lineWidth=4; c.strokeRect(x,y,w,h); }
/* Le bord d'un chapeau vu d'en haut : un disque de feutre et la calotte au milieu */
function bordGp72PE(c,x,y,R,col='#7048e8'){ c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.arc(x+8,y+10,R,0,7); c.fill();
  c.fillStyle=col; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.arc(x,y,R*.48,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); }
/* AGATHE, la chapelière : chignon, robe prune, mètre ruban jaune au cou */
function agatheGp72PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#343a40'; c.fillRect(-40,-170,32,170); c.fillRect(8,-170,32,170);
  c.fillStyle='#862e9c'; c.beginPath(); c.moveTo(-70,-400); c.lineTo(70,-400); c.lineTo(95,-150); c.lineTo(-95,-150); c.closePath(); c.fill();
  const lv=Math.sin(T*2.4)*10; c.strokeStyle='#862e9c'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-120,-300); c.lineTo(-170,-330+lv); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(100,-290); c.lineTo(80,-220); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-172,-332+lv,18,0,7); c.arc(80,-218,18,0,7); c.fill();
  /* le mètre ruban autour du cou, qui pend des deux côtés */
  c.fillStyle='#fab005'; c.fillRect(-40,-400,18,150); c.fillRect(22,-400,18,170); c.strokeStyle='#5c3d1e'; c.lineWidth=2;
  for(let k=0;k<12;k++){ c.beginPath(); c.moveTo(-40,-390+k*12); c.lineTo(-32,-390+k*12); c.stroke(); c.beginPath(); c.moveTo(22,-390+k*13); c.lineTo(30,-390+k*13); c.stroke(); }
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-486,54,Math.PI*1.0,Math.PI*2.0); c.fill(); c.beginPath(); c.arc(0,-540,26,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-468,6,0,7); c.arc(18,-468,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['cercle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.935,'01-compas':8.09,'02-rayon':8.28,'03-ecart':3.215,'04-question':14.01,'04b-reponse':13.545,
    '05-question':19.615,'05b-reponse':17.255,'06-appris':8.625,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compas':1.2,'02-rayon':1.2,'03-ecart':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,ra,ec,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAgathe0=m0('Agathe'), tChap0=m0('chapelière'), tCercle0=m0('cercle');
  const m1=(w,k=1)=>mot('01-compas',w,k), tCompas1=m1('compas'), tPointe1=m1('pointe'), tCentre1=m1('centre'), tTourner1=m1('tourner'), tEcart1=m1("l'écartement");
  const m2=(w,k=1)=>mot('02-rayon',w,k), tRayon2=m2('rayon'), tBord2=m2('bord'), tDiam2=m2('diamètre'), tDeux2=m2('deux');
  const m3=(w,k=1)=>mot('03-ecart',w,k), tEcart3=m3("L'écartement"), tRayon3=m3('rayon');
  const mq1=(w,k=1)=>mot('04-question',w,k), tPlanterQ1=mq1('planter');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tPointe1R=mr1('pointe'), tTous1=mr1('tous'), tDistance1=mr1('distance'), tBord1=mr1('bord'), tPlace1=mr1('placé');
  const mq2=(w,k=1)=>mot('05-question',w,k), tDiamQ2=mq2('diamètre'), tQuaranteQ2=mq2('quarante');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tEcart2=mr2("L'écartement"), tRayon2R=mr2('rayon'), tQuarante2=mr2('quarante'), tDeux2R=mr2('deux'), tVingt2=mr2('vingt'),
    tAvec2=mr2('Avec'), tGrand2=mr2('grand'), tEt2=mr2('Et'), tDouble2=mr2('double');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCentreA=mA('centre'), tRayonA=mA('rayon'), tDeuxA=mA('deux');
  const finTitre=tAgathe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const CM=n=>`${n}${NBSP}cm`;
  /* le cercle de la leçon */
  const O=[270,410], R=190;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCentreA) ecrire(c,'la pointe sur le centre',500,250,66,OR);
      if(T>=tRayonA) ecrire(c,'écartement = rayon',500,400,70,BL);
      if(T>=tDeuxA) ecrire(c,'diamètre = 2 rayons',500,550,70,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=co){ /* 01 à 03 : le compas trace le cercle ; rayon, diamètre ; l'écartement = le rayon */
      atelierGp72PE(c,{tetes:false}); feutreGp72PE(c,-40,150,620,520);
      const u=T>=tTourner1?entreE(T,tTourner1,tEcart1+.6):0;
      cercleFA(c,...O,R,{trait:'#212529',lw:10,u:T>=ra?1:u,depart:0,centre:T>=tCentre1,lueurCentre:T>=tCentre1&&T<ra?1:0});
      if(T<ra){ if(T>=tCompas1) compasFA(c,...O,R,{a:360*u,h:150,z:zoom(T,tCompas1,.4),lueurPointe:T>=tPointe1?1:0});
        if(T>=tCentre1) etiquetteME(c,'centre',O[0],O[1]+80,48,{z:zoom(T,tCentre1,.45),coul:ROUGE}); }
      else {
        if(T>=tRayon2){ traitGp72P(c,O,[O[0]+R,O[1]],ROUGE,10,entreE(T,tRayon2,tBord2+.2)); etiquetteME(c,'rayon',O[0]+R+230,O[1],50,{z:zoom(T,tRayon2,.45),coul:ROUGE}); }
        if(T>=tDiam2) traitGp72P(c,[O[0],O[1]-R],[O[0],O[1]+R],BLEU,10,entreE(T,tDiam2,tDiam2+1));
        if(T>=tDeux2) etiquette2Gp72P(c,'diamètre',`= 2 rayons`,O[0]+R+300,O[1]-170,48,{z:zoom(T,tDeux2,.45),coul:BLEU,lueur:T<ec?1:0});
        else if(T>=tDiam2) etiquetteME(c,'diamètre',O[0]+R+300,O[1]-170,48,{z:zoom(T,tDiam2,.45),coul:BLEU});
        if(T>=ec){ if(T>=tEcart3){ c.fillStyle='rgba(255,212,59,.55)'; c.fillRect(O[0],O[1]-14,R,28); }
          compasFA(c,...O,R,{a:0,h:150,lueurPointe:1,lueurMine:1,z:zoom(T,tEcart3,.4)});
          if(T>=tRayon3) etiquette2Gp72P(c,'écartement','= rayon',800,O[1]+150,46,{z:zoom(T,tEcart3,.45),coul:VERT,lueur:1}); else if(T>=tEcart3) etiquetteME(c,'écartement',800,O[1]+150,46,{z:zoom(T,tEcart3,.45),coul:VERT,lueur:1}); } }
      tab.maj(); return; }
    /* l'accroche : l'atelier, les têtes coiffées, Agathe, le feutre sur la table */
    atelierGp72PE(c); c.fillStyle='#8a5a2b'; c.fillRect(60,470,560,18); c.fillRect(90,488,18,112); c.fillRect(570,488,18,112);
    feutreGp72PE(c,90,400,500,70);
    agatheGp72PE(c,880,600,1.0,{T});
    if(T>=tAgathe0) etiquetteME(c,'Agathe',880,40,58,{z:zoom(T,tAgathe0,.45),coul:BLEU});
    if(T>=tChap0) etiquetteME(c,'chapelière',560,330,56,{z:zoom(T,tChap0,.45),coul:ORANGE});
    if(T>=tCercle0) etiquetteME(c,'un cercle sur le feutre',340,560,50,{z:zoom(T,tCercle0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : où planter la pointe ? puis la pointe sur le centre, des rayons pareils ; sur le bord : un cercle mal placé */
  function question1(c,T){ const enR=T>=r1, P=[190,370], r=130;
    atelierGp72PE(c,{tetes:false}); feutreGp72PE(c,-40,90,520,440);
    c.fillStyle='#212529'; c.beginPath(); c.arc(...P,10,0,7); c.fill();
    if(!enR){ compasFA(c,P[0],P[1]-70,r,{a:0,h:150});
      if(T>=tPlanterQ1) etiquetteME(c,`où planter la pointe${NBSP}?`,220,660,46,{z:zoom(T,tPlanterQ1,.45),coul:ROSE,lueur:1}); return; }
    const u=T>=tPointe1R?entreE(T,tPointe1R,tTous1):0;
    cercleFA(c,...P,r,{trait:'#212529',lw:10,u,depart:0,centre:true,lueurCentre:1});
    if(T<tBord1) compasFA(c,...P,r,{a:360*u,h:130,lueurPointe:1});
    if(T>=tTous1) for(let k=0;k<6;k++){ const a=(k*60+30)*Math.PI/180; traitGp72P(c,P,[P[0]+Math.cos(a)*r,P[1]+Math.sin(a)*r],ROUGE,7,entreE(T,tTous1,tTous1+.8)); }
    if(T>=tDistance1&&T<tBord1) etiquette2Gp72P(c,'même distance','du centre',220,660-40,42,{z:zoom(T,tDistance1,.45),coul:VERT,lueur:1});
    if(T>=tBord1){ const Q=[P[0]+r,P[1]]; cercleFA(c,...Q,r,{trait:ROUGE,lw:8,u:entreE(T,tBord1,tPlace1),depart:180});
      compasFA(c,...Q,r,{a:180+360*entreE(T,tBord1,tPlace1),h:130});
      etiquette2Gp72P(c,'✗ sur le bord :'.replace(' :',NBSP+':'),'un cercle mal placé',220,640,40,{z:zoom(T,tBord1,.45),coul:ROUGE}); }
  }
  /* Q2 (x < 512) : le bord du chapeau, diamètre 40 cm ; l'écartement = le rayon = 20 cm */
  function question2(c,T){ const enR=T>=r2, P=[220,440], r=150, D0=[P[0]-r,P[1]], D1=[P[0]+r,P[1]];
    atelierGp72PE(c,{tetes:false}); bordGp72PE(c,...P,r);
    if(T>=tDiamQ2){ traitGp72P(c,D0,D1,BL,9,entreE(T,tDiamQ2,tDiamQ2+.6)); }
    if(T>=tQuaranteQ2) coteFA(c,...D0,...D1,CM(40),{dec:r+40,taille:44,coul:BLEU,vis:zoom(T,tQuaranteQ2,.45)});
    if(!enR){ if(T>=tDiamQ2) etiquetteME(c,T>=tQuaranteQ2?`diamètre${NBSP}: ${CM(40)}`:'diamètre',220,110,50,{z:zoom(T,tDiamQ2,.45),coul:BLEU,lueur:1}); return; }
    if(T>=tRayon2R){ traitGp72P(c,P,D1,ROUGE,11); compasFA(c,...P,r,{a:0,h:90,lueurPointe:1,lueurMine:1,z:zoom(T,tRayon2R,.4)}); }
    if(T>=tEcart2&&T<tAvec2) etiquetteME(c,T>=tRayon2R?'écartement = rayon':'écartement',220,90,48,{z:zoom(T,tEcart2,.45),coul:VERT});
    if(T>=tQuarante2){ const s=T>=tVingt2?`40 ÷ 2 = ${CM(20)}`:T>=tDeux2R?'40 ÷ 2':'40'; etiquetteME(c,s,220,657,44, /* HD : halo loin du cadre bas */{coul:VERT,lueur:T>=tVingt2?1:0}); }
    if(T>=tVingt2) coteFA(c,P[0]-r*.3,P[1],P[0]+r*.7,P[1],CM(20),{dec:-58,taille:40,coul:ROUGE,vis:zoom(T,tVingt2,.45)});
    if(T>=tAvec2) etiquetteME(c,`✗ ${CM(40)}${NBSP}: 2 fois trop grand`,220,80,40,{z:zoom(T,tAvec2,.45),coul:ROUGE});
    if(T>=tEt2) etiquetteME(c,`✗ ${CM(80)}${NBSP}: le double`,220,170,40,{z:zoom(T,tEt2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Où Agathe doit-elle'),qa('planter la pointe'),qa(`du compas${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Le bord du chapeau a'),qb('un diamètre de quarante'),qb('centimètres. De combien'),qb('Agathe écarte-t-elle'),qb(`son compas${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['sur le bord',tqa('A'),tqa('bord')],["n'importe où",tqa('B'),tqa('où',2)],['sur le centre',tqa('C'),tqa('centre')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('la pointe sur le centre',[mr1('La'),tPointe1R,mr1('sur'),mr1('le'),mr1('centre')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[CM(80),tqb('A'),tqb('centimètres',2)],[CM(20),tqb('B'),tqb('centimètres',3)],[CM(40),tqb('C'),tqb('centimètres',4)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('la moitié du diamètre',[mr2('la'),mr2('moitié'),mr2('du'),mr2('diamètre')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,ra+1,'Tracer<br>un cercle');
  return { clips,FIN,titre:'Les chapeaux de la chapelière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,ra,ec,q1,r1,q2,r2,ap,f],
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
