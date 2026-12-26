/* ============================================================
   Série Ti Margo, CP durée — PAYSAGE 02 : « Le repas des manchots » (micro cp_duree_placer_aiguilles), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-duree-placer-aiguilles-paysage.json (Julie −6). Remplace la paysage Manim de cp_duree_placer_aiguilles.
   Manon, la soigneuse (ciré jaune, bottes vertes, un seau de poissons), cinq manchots au bord du bassin, et l'horloge en bois
   (horlogeDO, heures pile seulement) : on pose d'abord la petite aiguille (bleue) sur le nombre de l'heure, puis la grande (rouge) sur le 12.
   Questions : horloge vide ; le bain à 10 heures, la petite → B (sur le 10) ; la sieste à 11 heures, la grande → A (sur le 12).
   Les aiguilles ne volent jamais : elles poussent depuis le centre du cadran. Questions à x < 512. Ceinture blanche. Suffixe Cpd2.
   ============================================================ */

/* Manon, la soigneuse : ciré jaune, bottes vertes, queue de cheval ; la main gauche tient le seau de poissons (loin des jambes) ;
   montre = le bras droit tendu vers l'avant, à hauteur d'épaule (la main reste loin du visage) ; dir −1 = tournée vers la gauche */
function manonCpd2(c,x,yBas,s=1,{dir=1,montre=false}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s);
  const PEAU='#f1c27d', CIRE='#fcc419', BORD='#d9480f';
  c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,110); c.fillRect(4,-135,24,110);
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,-62,32,62,[6,6,4,4]); c.roundRect(2,-62,32,62,[6,6,4,4]); c.fill(); c.stroke();
  const hg=[-74,-150], hd=montre?[112,-214]:[58,-142];
  /* le seau de poissons, pendu à la main gauche */
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(hg[0],hg[1]+22,24,Math.PI,0); c.stroke();
  /* 25/12 : deux queues de poisson bien visibles (bleues, cernées), écartées de la main */
  c.fillStyle='#748ffc'; c.strokeStyle='#364fc7'; c.lineWidth=2.5; for(const [dx,a] of [[-15,-.4],[15,.4]]){ c.save(); c.translate(hg[0]+dx,hg[1]+26); c.rotate(a);
    c.beginPath(); c.moveTo(0,0); c.lineTo(-10,-21); c.lineTo(0,-15); c.lineTo(10,-21); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.moveTo(hg[0]-28,hg[1]+22); c.lineTo(hg[0]+28,hg[1]+22); c.lineTo(hg[0]+22,hg[1]+78); c.lineTo(hg[0]-22,hg[1]+78); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=CIRE; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=CIRE; c.strokeStyle=BORD; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-254,92,160,[18,18,10,10]); c.fill(); c.stroke();
  c.strokeStyle=BORD; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,-240); c.lineTo(0,-100); c.stroke();
  c.fillStyle='#e67700'; for(const dy of [-210,-175,-140]){ c.beginPath(); c.arc(-10,dy,4,0,7); c.fill(); }
  /* la capuche baissée, en col */
  c.fillStyle='#fab005'; c.beginPath(); c.ellipse(0,-252,40,11,0,0,7); c.fill();
  /* la tête, la queue de cheval derrière */
  c.fillStyle='#7f4f24'; c.beginPath(); c.ellipse(-36,-284,12,26,.5,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  c.fillStyle='#7f4f24'; c.beginPath(); c.arc(0,-296,35,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.beginPath(); c.ellipse(8,-318,24,10,-.2,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Un manchot debout : (x, yBas) = les pattes ; 160 de haut à s = 1 ; dort = les yeux fermés ; il se dandine un peu */
function manchotCpd2(c,x,yBas,s=1,{dir=1,dort=false,T=0,k=0}={}){ c.save(); c.translate(x,yBas); c.rotate(dort?0:.05*Math.sin(T*2.6+k)); c.scale(s*dir,s);
  c.fillStyle='#f76707'; c.beginPath(); c.ellipse(-16,-4,16,6,0,0,7); c.ellipse(16,-4,16,6,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-70,44,68,0,0,7); c.fill();
  c.beginPath(); c.ellipse(-44,-78,12,36,.35,0,7); c.ellipse(44,-78,12,36,-.35,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(4,-60,30,52,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-126,30,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(12,-128,10,12,0,0,7); c.fill();
  if(dort){ c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(13,-130,5,.1*Math.PI,.9*Math.PI); c.stroke(); }
  else { c.fillStyle='#212529'; c.beginPath(); c.arc(14,-129,4.5,0,7); c.fill(); }
  c.fillStyle='#f59f00'; c.beginPath(); c.moveTo(24,-124); c.lineTo(46,-118); c.lineTo(24,-112); c.closePath(); c.fill();
  c.restore(); }
/* Un manchot qui nage : seuls le dos et la tête sortent de l'eau */
function manchotNageCpd2(c,x,y,s=1,{dir=1,T=0,k=0}={}){ c.save(); c.translate(x,y+3*Math.sin(T*2+k)); c.scale(s*dir,s);
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,0,46,16,0,Math.PI,0); c.fill();
  c.beginPath(); c.arc(38,-16,18,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(44,-14,8,9,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(45,-16,3.5,0,7); c.fill();
  c.fillStyle='#f59f00'; c.beginPath(); c.moveTo(52,-14); c.lineTo(68,-10); c.lineTo(52,-6); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; c.beginPath(); c.moveTo(-60,4); c.quadraticCurveTo(0,12,60,4); c.stroke();
  c.restore(); }
/* L'enclos : le ciel, le mur de rochers, le sol ; bassin = le bassin bleu (x0, x1, y0) */
function enclosCpd2(c,{bassin=null}={}){
  const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff');
  c.fillStyle=g; c.fillRect(-170,-40,1396,520);
  c.fillStyle='#ced4da'; for(const [x,y,r] of [[-120,420,150],[60,400,130],[260,430,140],[480,410,150],[700,420,140],[920,405,150],[1130,425,150]]){ c.beginPath(); c.arc(x,y,r,Math.PI,0); c.fill(); }
  c.fillStyle='#adb5bd'; for(const [x,y,r] of [[-30,450,90],[380,455,95],[810,450,90],[1060,455,95]]){ c.beginPath(); c.arc(x,y,r,Math.PI,0); c.fill(); }
  c.fillStyle='#e9ecef'; c.fillRect(-170,470,1396,290);
  if(bassin){ const [x0,x1,y0]=bassin; c.fillStyle='#4dabf7'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.roundRect(x0,y0,x1-x0,760-y0,[40,40,0,0]); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; for(let k=0;k<3;k++){ const yy=y0+50+k*45; c.beginPath(); c.moveTo(x0+60+k*40,yy); c.quadraticCurveTo(x0+(x1-x0)/2,yy+10,x1-60-k*30,yy); c.stroke(); } } }
/* Le poteau de bois qui tient l'horloge (x, y, r), planté dans le sol (y 470) */
const poteauCpd2=(c,x,y,r,ySol=470)=>{ c.fillStyle='#7f4f24'; c.fillRect(x-9,y+r,18,ySol-y-r+6); c.fillStyle='#5c3d1e'; c.fillRect(x-26,ySol-2,52,12); };
/* La petite table où attendent les deux aiguilles, couchées côte à côte */
function tableAiguillesCpd2(c,x,yHaut,z=1){ if(z<=0) return; c.save(); c.translate(x,yHaut); const k=Math.min(1.12,z); c.scale(k,k);
  c.fillStyle='#8d5524'; c.fillRect(-130,0,260,14); c.fillRect(-116,14,14,62); c.fillRect(102,14,14,62);
  c.lineCap='round'; c.strokeStyle=DO_H; c.lineWidth=13; c.beginPath(); c.moveTo(-108,-8); c.lineTo(-38,-8); c.stroke();
  c.strokeStyle=DO_M; c.lineWidth=7; c.beginPath(); c.moveTo(-10,-5); c.lineTo(110,-5); c.stroke(); c.lineCap='butt';
  c.restore(); }

FILMS['placer-aiguilles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.085,'01-petite':9.285,'02-grande':7.32,'03-verifier':7.46,'04-question':15.355,'04b-reponse':5.44,
    '05-question':15.65,'05b-reponse':8.9,'06-appris':9.79,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-petite':1.2,'02-grande':1.2,'03-verifier':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pe,gr,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:44px!important;line-height:1.06;} html.cpd2R #carte .q{font-size:41px!important;line-height:1.03;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tManon0=m0('Manon'), tManchots0=m0('manchots'), tHorloge0=m0('horloge'), tMontre0=m0('montre');
  const m1=(w,n=1)=>mot('01-petite',w,n), tQuatreH1=m1('4'), tPetite1=m1('petite'), tHeure1=m1('l\'heure'), tMet1=m1('met'), tQuatre1=m1('4',3);
  const m2=(w,n=1)=>mot('02-grande',w,n), tGrande2=m2('grande'), tPile2=m2('pile'), tVa2=m2('va'), tDouze2=m2('12');
  const m3=(w,n=1)=>mot('03-verifier',w,n), tPetite3=m3('petite'), tQuatre3=m3('4'), tGrande3=m3('grande'), tDouze3=m3('12'), tMontre3=m3('montre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBainQ1=mq1('bain'), tPetiteQ1=mq1('petite');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tPetite1r=mr1('petite'), tVa1r=mr1('va'), tDix1r=mr1('10');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSiesteQ2=mq2('sieste'), tGrandeQ2=mq2('grande');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tGrande2r=mr2('grande'), tDouze2r=mr2('12'), tOnze2r=mr2('11'), tPetite2r=mr2('petite');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPetiteA=mA('petite'), tHeureA=mA('l\'heure'), tPileA=mA('pile'), tDouzeA=mA('12'), tVerifA=mA('vérifie');
  const finTitre=tManon0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', FONCE='#212529', ROUGE='#e03131';
  const lu=(T,t,d=.5)=>T>=t?Math.min(1,(T-t)/d):0;
  /* 25/12 (5e fille) : le rond jaune du « 12 » s’éteint 1,8 s après le mot : il cachait le bout de la grande aiguille, qui paraissait à peine plus longue que la petite */
  const bref=(T,t)=>Math.max(0,lu(T,t)-lu(T,t+1.8));
  /* une aiguille qui pousse depuis le centre, en .6 s */
  const pousse=(T,t)=>T>=t?douxE(Math.min(1,(T-t)/.6)):0;
  /* l'horloge des questions : (300, 190), r 120 */
  const QX=300, QY=200, QR=145;

  /* les cinq manchots de l'accroche : trois debout sur la rive, deux dans le bassin */
  function manchots(c,T){ manchotCpd2(c,710,488,.75,{T,k:0}); manchotCpd2(c,1080,486,.7,{T,k:2,dir:-1}); manchotCpd2(c,986,492,.62,{T,k:4,dir:-1}); /* 26/12 (7e fille, PLA14) : ailes séparées */
    manchotNageCpd2(c,760,620,.9,{T,k:1}); manchotNageCpd2(c,960,680,.85,{T,k:3,dir:-1}); }
  /* la scène zoomée : l'horloge en gros à gauche, Manon à droite qui la montre */
  function grosPlan(c,T,opt){ enclosCpd2(c); poteauCpd2(c,340,380,230,700); horlogeDO(c,340,380,230,opt); manonCpd2(c,800,690,.9,{dir:-1,montre:true}); } /* 25/12 : Manon plus près de l'horloge qu'elle montre */
  /* le décor des questions : l'horloge vide sur son poteau, Manon, deux manchots */
  function decorQ(c,T,opt,dort){ enclosCpd2(c); poteauCpd2(c,QX,QY,QR,540); horlogeDO(c,QX,QY,QR,opt);
    manonCpd2(c,-3,690,.85); manchotCpd2(c,154,550,.36,{T,k:1,dort}); manchotCpd2(c,214,550,.36,{T,k:3,dir:-1,dort}); /* 26/12 (7e fille, PLA12) : sur la glace entre Manon et le poteau, loin de la carte A/B/C et des étiquettes */ }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : l'horloge sur 4 heures */
      horlogeDO(c,300,420,210,{h:4,lueur:{h:lu(T,tPetiteA),m:lu(T,tDouzeA)},nb:{4:lu(T,tHeureA),12:bref(T,tDouzeA)}});
      if(T>=tPetiteA) ecrire(c,'la petite :',830,230,52*zoom(T,tPetiteA,.4),'#74c0fc');
      if(T>=tHeureA) ecrire(c,'sur l\'heure',830,298,60*zoom(T,tHeureA,.4),CRAIE.jaune);
      if(T>=tPileA) ecrire(c,'heure pile :',830,400,52*zoom(T,tPileA,.4),'#ff8787');
      if(T>=tDouzeA) ecrire(c,'la grande sur le 12',830,468,46*zoom(T,tDouzeA,.4),CRAIE.jaune);
      if(T>=tVerifA) ecrire(c,'je vérifie les 2\u00a0!',830,590,52*zoom(T,tVerifA,.4),CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la sieste à 11 heures ; où va la grande ? */
      const enR=T>=r2;
      decorQ(c,T,{h:11,vis:enR?{h:pousse(T,tA2+.3),m:pousse(T,tGrande2r)}:{h:0,m:0},
        lueur:enR?{m:lu(T,tDouze2r),h:lu(T,tPetite2r)}:{},nb:enR?{12:bref(T,tDouze2r),11:lu(T,tOnze2r)}:{}},true);
      if(T>=tSiesteQ2) etiquetteME(c,'la sieste\u00a0: 11'+NBSP+'heures',250,410,40,{z:zoom(T,tSiesteQ2,.45),coul:FONCE});
      if(!enR){ if(T>=tGrandeQ2) rondNombreE(c,'?',70,190,50,{z:zoom(T,tGrandeQ2,.5),coul:ORANGE}); }
      else { if(T>=tDouze2r) etiquetteME(c,'la grande\u00a0: sur le 12',255,592,34,{z:zoom(T,tDouze2r,.45),coul:ROUGE});
        if(T>=tPetite2r) etiquetteME(c,'la petite\u00a0: sur le 11',255,664,34,{z:zoom(T,tPetite2r,.45),coul:BLEU}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le bain à 10 heures ; où va la petite ? */
      const enR=T>=r1;
      decorQ(c,T,{h:10,vis:enR?{h:pousse(T,tVa1r),m:pousse(T,tDix1r+.7)}:{h:0,m:0},
        lueur:enR?{h:lu(T,tVa1r)}:{},nb:enR?{10:lu(T,tDix1r)}:{}},false);
      if(T>=tBainQ1) etiquetteME(c,'le bain\u00a0: 10'+NBSP+'heures',250,410,40,{z:zoom(T,tBainQ1,.45),coul:FONCE});
      if(!enR){ if(T>=tPetiteQ1) rondNombreE(c,'?',70,190,50,{z:zoom(T,tPetiteQ1,.5),coul:ORANGE}); }
      else if(T>=tDix1r) etiquetteME(c,'la petite\u00a0: sur le 10',255,620,34,{z:zoom(T,tDix1r,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=ve){ /* je vérifie : la petite sur le 4, la grande sur le 12 */
      grosPlan(c,T,{h:4,lueur:{h:lu(T,tPetite3)*(T<tGrande3?1:.35),m:lu(T,tGrande3)},nb:{4:lu(T,tQuatre3),12:bref(T,tDouze3)}});
      if(T>=tQuatre3) etiquetteME(c,'la petite\u00a0: sur le 4',870,100,46,{z:zoom(T,tQuatre3,.45),coul:BLEU});
      if(T>=tDouze3) etiquetteME(c,'la grande\u00a0: sur le 12',870,200,46,{z:zoom(T,tDouze3,.45),coul:ROUGE});
      if(T>=tMontre3) etiquetteME(c,'4'+NBSP+'heures',870,308,62,{z:zoom(T,tMontre3,.45),coul:FONCE,lueur:1});
      tab.maj(); return; }

    if(T>=gr){ /* ensuite la grande : 4 heures pile, elle va sur le 12 */
      grosPlan(c,T,{h:4,vis:{h:1,m:pousse(T,tVa2)},lueur:{m:lu(T,tVa2)},nb:{12:bref(T,tDouze2)}});
      if(T>=tGrande2) etiquetteME(c,'ensuite\u00a0: la grande',870,120,46,{z:zoom(T,tGrande2,.45),coul:ROUGE});
      if(T>=tPile2) etiquetteME(c,'4'+NBSP+'heures pile',870,225,46,{z:zoom(T,tPile2,.45),coul:FONCE});
      if(T>=tDouze2) etiquetteME(c,'elle va sur le 12',870,330,46,{z:zoom(T,tDouze2,.45),coul:ROUGE});
      tab.maj(); return; }

    if(T>=pe){ /* d'abord la petite : le repas est à 4 heures, Manon la met sur le 4 */
      grosPlan(c,T,{h:4,vis:{h:pousse(T,tMet1),m:0},lueur:{h:lu(T,tMet1)},nb:{4:lu(T,tQuatre1)}});
      if(T>=tQuatreH1) etiquetteME(c,'le repas\u00a0: 4'+NBSP+'heures',870,120,46,{z:zoom(T,tQuatreH1,.45),coul:FONCE});
      if(T>=tPetite1) etiquetteME(c,'d\'abord\u00a0: la petite',870,225,46,{z:zoom(T,tPetite1,.45),coul:BLEU});
      if(T>=tHeure1) etiquetteME(c,'elle donne l\'heure',870,330,46,{z:zoom(T,tHeure1,.45),coul:BLEU});
      tab.maj(); return; }

    /* le bassin : cinq manchots, Manon et son seau, l'horloge en bois sans aiguilles, les deux aiguilles sur la table */
    enclosCpd2(c,{bassin:[600,1180,560]});
    manchots(c,T);
    if(T>=tHorloge0-.2){ const z=zoom(T,tHorloge0,.45); poteauCpd2(c,470,220,125); horlogeDO(c,470,220,125,{h:4,vis:{h:0,m:0},z});
      tableAiguillesCpd2(c,470,400,zoom(T,tHorloge0+.4,.45)); }
    manonCpd2(c,140,690,1.6,{montre:T>=tMontre0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Le bain des manchots'),qa('est à 10 heures.'),qa('Où va'),qa('la petite aiguille\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('La sieste des manchots'),qb('est à 11 heures.'),qb('Où va'),qb('la grande aiguille\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse A\u00a0!');
  const S=n=>'sur le '+n;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[S(12),tqa('A'),tqa('12')],[S(10),tqa('B'),tqa('10',3)],[S(11),tqa('C'),tqa('11')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B\u00a0!']],
      reponse:[ra('La petite aiguille'),ra('donne l\'heure\u00a0:'),ra('elle va sur le 10.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[S(12),tqb('A'),tqb('12')],[S(11),tqb('B'),tqb('11',3)],[S(6),tqb('C'),tqb('6')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A\u00a0!']],
      reponse:[rb('Pour une heure pile,'),rb('la grande aiguille'),rb('va toujours sur le 12.'),rb('Sur le 11,'),rb('c\'est la petite\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-grande')-.3,'Où vont<br>les aiguilles&nbsp;?');
  return { clips,FIN,titre:'Le repas des manchots',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pe,gr,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(!gros&&!dansF) scene.x=-3.3; /* la queue de Ti Margo loin du montant du tableau */
      if(dansF) scene.x=-3.25; /* 25/12 : écran de fin, le poing de Ti Margo à plus de 10 px du bord gauche (le socle le met à -3,6) */
      /* 25/12 (5e fille) : le petit bureau de la classe est caché pendant le tableau et l’écran de fin : la queue de Ti Margo passait devant lui */
      if(SALLE?.bureau) SALLE.bureau.visible=gros&&!window.MINI; /* miniature : sans bureau ni plante (queue devant le bureau, pot sous le bandeau) */
      if(SALLE?.pot) SALLE.pot.visible=(gros||dansF)&&!window.MINI; /* la plante, cachée derrière le tableau, ne laissait voir que son pot */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('cpd2R',(T>=r1&&T<q2)||(T>=r2&&T<ap));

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
