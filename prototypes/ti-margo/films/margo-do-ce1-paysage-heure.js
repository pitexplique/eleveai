/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 01 : « Les horloges de l'horlogère » (micro ce1_duree_lire_heure_demi), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-heure-paysage.json.
   Aline, l'horlogère (loupe sur l'œil, tablier brun, petit tournevis), répare les horloges. Petite aiguille = heures (bleue), grande = minutes (rouge).
   3 h pile ; 3 h 30 = 3 h et demie ; 3 h 15 = 3 h et quart. Questions : 7 h → B ; 3 h 45 (petite PRESQUE sur le 4) → C.
   Questions à x < 480 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* La boutique : un mur crème à rayures, une étagère, le plancher ; des pendules accrochées au mur */
function boutiqueDo1PE(c,T,{pendules=true}={}){ c.fillStyle='#fff4e6'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ffe8cc'; for(let x=-170;x<1230;x+=80) c.fillRect(x,-40,34,690);
  c.fillStyle='#a0703f'; c.fillRect(-170,640,1396,120); c.strokeStyle='#8a5a2b'; c.lineWidth=3;
  for(let x=-170;x<1230;x+=110){ c.beginPath(); c.moveTo(x,640); c.lineTo(x,760); c.stroke(); }
  if(!pendules) return;
  /* trois pendules au mur, des heures pile et des demies */
  [[470,120,62,{h:9,m:0}],[800,95,54,{h:2,m:30}],[1060,130,66,{h:6,m:0}]].forEach(([x,y,r,o],k)=>{
    c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-r*1.1); c.lineTo(x,y-r*1.1-30); c.stroke();
    horlogeDO(c,x,y,r,{...o,nombres:'aucun',traits:false,coque:['#5c3d1e','#2b8a3e','#1864ab'][k]}); });
  /* une pendule à balancier */
  const bx=1080, by=330; c.fillStyle='#7c4a12'; c.beginPath(); c.roundRect(bx-55,by-60,110,250,18); c.fill();
  c.save(); c.beginPath(); c.rect(bx-40,by+40,80,140); c.clip(); c.fillStyle='#ffe8cc'; c.fillRect(bx-40,by+40,80,140);
  const a=Math.sin(T*2.6)*.35; c.strokeStyle='#e8a849'; c.lineWidth=5; c.beginPath(); c.moveTo(bx,by+40); c.lineTo(bx+Math.sin(a)*110,by+40+Math.cos(a)*110); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(bx+Math.sin(a)*110,by+40+Math.cos(a)*110,16,0,7); c.fill(); c.restore();
  horlogeDO(c,bx,by-10,40,{h:4,m:0,nombres:'aucun',traits:false,coque:'#7c4a12'}); }
/* L'établi : un plateau en bois sur deux pieds, une boîte de petits engrenages */
function etabliDo1PE(c,x,y,w){ c.fillStyle='#8a5a2b'; c.fillRect(x,y,w,30); c.fillStyle='#6b4423'; c.fillRect(x+20,y+30,26,120); c.fillRect(x+w-46,y+30,26,120);
  for(const [dx,r,co] of [[.12,26,'#fab005'],[.2,18,'#adb5bd'],[.88,22,'#fab005']]) rouageDo1PE(c,x+w*dx,y-r-2,r,co); }
/* Un engrenage (une roue dentée) */
function rouageDo1PE(c,x,y,r,coul){ c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.lineWidth=2.5; c.beginPath();
  for(let k=0;k<24;k++){ const a=k/24*2*Math.PI, rr=k%2?r:r*.8; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff4e6'; c.beginPath(); c.arc(x,y,r*.3,0,7); c.fill(); }
/* Aline, l'horlogère : chignon noir, loupe noire sur l'œil, chemise verte, tablier brun, un petit tournevis levé ; (x, yBas) = les pieds */
function horlogereDo1PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68e5a';
  c.fillStyle='#343a40'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[100,-210+6*Math.sin(T*2)];
  c.strokeStyle='#40c057'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-70,-175); c.lineTo(-40,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#a0522d'; c.strokeStyle='#6b3410'; c.beginPath(); c.roundRect(-36,-212,72,172,10); c.fill(); c.stroke();
  c.fillStyle='#6b3410'; c.beginPath(); c.roundRect(-22,-150,44,30,5); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-212); c.lineTo(-20,-250); c.moveTo(30,-212); c.lineTo(20,-250); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-296,37,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill(); c.beginPath(); c.arc(0,-330,20,0,7); c.fill();
  c.beginPath(); c.ellipse(-12,-280,4,5,0,0,7); c.fill();
  /* la loupe d'horloger sur l'œil droit */
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(4,-294,26,22,5); c.fill(); c.fillStyle='#a5d8ff'; c.beginPath(); c.arc(17,-283,7,0,7); c.fill();
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-266,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-40,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  /* le petit tournevis */
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(hd[0]-6,hd[1]-44,12,30,4); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(hd[0],hd[1]-44); c.lineTo(hd[0],hd[1]-70); c.stroke();
  c.restore(); }
/* Une aiguille seule, couchée (pour « ce que tu as appris ») : bleue courte et épaisse ou rouge longue et fine */
function aiguilleDo1PE(c,x,y,L,lw,coul){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+L,y); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y,lw*.7,0,7); c.fill(); }

FILMS['heure']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.925,'01-aiguilles':8.25,'02-pile':7.605,'03-demie-quart':10.49,'04-question':12.545,'04b-reponse':8.875,
    '05-question':19.25,'05b-reponse':9.08,'06-appris':15.3,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aiguilles':1.2,'02-pile':1.2,'03-demie-quart':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ai,pi,dq,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAline0=m0('Aline'), tRep0=m0('répare'), tLire0=m0('lire');
  const m1=(w,n=1)=>mot('01-aiguilles',w,n), tDeux1=m1('deux'), tPet1=m1('petite'), tHeu1=m1('heures'), tGr1=m1('grande'), tMin1=m1('minutes');
  const m2=(w,n=1)=>mot('02-pile',w,n), tGr2=m2('grande'), tDouze2=m2('douze'), tPile2=m2('pile'), tPet2=m2('petite'), tTrois2=m2('trois'), tTroisB2=m2('trois',2);
  const m3=(w,n=1)=>mot('03-demie-quart',w,n), tGr3=m3('Grande'), tSix3=m3('six'), tTrente3=m3('trente'), tDemie3=m3('demie'),
    tGrB3=m3('Grande',2), tTroisC3=m3('trois',3), tQuinze3=m3('quinze'), tQuart3=m3('quart');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuelQ1=mq1('Quelle');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tGr1r=mr1('grande'), tDouze1r=mr1('douze'), tPile1r=mr1('pile'), tPet1r=mr1('petite'), tSept1r=mr1('sept'), tSeptB1r=mr1('sept',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tGrQ2=mq2('grande'), tNeufQ2=mq2('neuf'), tPetQ2=mq2('petite'), tPresQ2=mq2('presque'), tQuatreQ2=mq2('quatre'), tQuelQ2=mq2('Quelle');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tPres2r=mr2('Presque'), tPas2r=mr2('pas'), tQuatreB2r=mr2('quatre',2), tTrois2r=mr2('trois'), tQc2r=mr2('quarante-cinq');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPetA=mA('petite'), tHeuA=mA('heures'), tGrA=mA('grande'), tMinA=mA('minutes'),
    tDouzeA=mA('douze'), tPileA=mA('pile'), tTroisA=mA('trois'), tQuinzeA=mA('quinze'), tSixA=mA('six'), tTrenteA=mA('trente'), tNeufA=mA('neuf'), tQcA=mA('quarante-cinq');
  const finTitre=tAline0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#e03131', FONCE='#212529';
  const H=(h,m)=>m?`${h}${NBSP}h${NBSP}${m}`:`${h}${NBSP}h`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tPetA-.2){ aiguilleDo1PE(c,0,200,150,26,BLEU); if(T>=tHeuA) ecrire(c,'heures',310,200,64*zoom(T,tHeuA,.4),'#74c0fc'); }
      if(T>=tGrA-.2){ aiguilleDo1PE(c,500,200,240,13,'#ff6b6b'); if(T>=tMinA) ecrire(c,'minutes',900,200,64*zoom(T,tMinA,.4),'#ffa8a8'); }
      [[0,12,tDouzeA,'pile',tPileA],[15,3,tTroisA,'15',tQuinzeA],[30,6,tSixA,'30',tTrenteA],[45,9,tNeufA,'45',tQcA]].forEach(([mm,n,t,txt,t2],k)=>{
        if(T<t-.3) return; const x=60+k*300;
        horlogeDO(c,x,450,125,{nh:0,nm:mm/5,vis:{h:0},nombres:'quarts',traits:false,z:zoom(T,t-.3,.45),nb:{[n]:T>=t?1:0}});
        if(T>=t2) ecrire(c,txt,x,660,72*zoom(T,t2,.4),CRAIE.jaune); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 3 h 45, la petite aiguille PRESQUE sur le 4 */
      boutiqueDo1PE(c,T,{pendules:false}); const enR=T>=r2;
      const lh=enR?(T>=tPres2r?1:0):(T>=tPetQ2?1:0), lm=!enR&&T>=tGrQ2&&T<tPetQ2?1:0;
      horlogeDO(c,175,325,215,{h:3,m:45,lueur:{h:lh,m:lm},nb:{9:!enR&&T>=tNeufQ2&&T<tPetQ2?1:0,4:(!enR&&T>=tQuatreQ2)||(enR&&T>=tPres2r&&T<tTrois2r)?.6:0}});
      if(!enR&&T>=tQuelQ2) rondNombreE(c,'?',395,70,52,{z:zoom(T,tQuelQ2,.5),coul:ORANGE});
      if(enR&&T>=tPas2r) etiquetteME(c,`pas encore ${H(4)}`,175,62,52,{z:zoom(T,tPas2r,.45),coul:BLEU});
      if(enR&&T>=tQc2r) etiquetteME(c,H(3,45),175,628,72,{z:zoom(T,tQc2r,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 7 h */
      boutiqueDo1PE(c,T,{pendules:false}); const enR=T>=r1;
      horlogeDO(c,175,325,215,{h:7,m:0,lueur:{m:enR&&T>=tGr1r&&T<tPet1r?1:0,h:enR&&T>=tPet1r?1:0},nb:{12:enR&&T>=tDouze1r&&T<tPet1r?1:0,7:enR&&T>=tSept1r?1:0}});
      if(!enR&&T>=tQuelQ1) rondNombreE(c,'?',395,70,52,{z:zoom(T,tQuelQ1,.5),coul:ORANGE});
      if(enR&&T>=tPile1r&&T<tSeptB1r) etiquetteME(c,'pile',175,628,58,{z:zoom(T,tPile1r,.45),coul:ROUGE});
      if(enR&&T>=tSeptB1r) etiquetteME(c,H(7),175,628,76,{z:zoom(T,tSeptB1r,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=dq){ /* la demie et le quart : deux horloges */
      boutiqueDo1PE(c,T,{pendules:false});
      const u=douxE(entreE(T,tGr3+.1,tSix3+.2));
      horlogeDO(c,200,255,190,{h:3,m:30*u,lueur:{m:T<tGrB3&&T>=tGr3?1:0},nb:{6:T>=tSix3&&T<tGrB3?1:0}});
      if(T>=tTrente3) ecrire(c,H(3,30),200,540,74*zoom(T,tTrente3,.4),ROSE);
      if(T>=tDemie3) ecrire(c,`= ${H(3)} et demie`,200,615,56*zoom(T,tDemie3,.4),FONCE);
      if(T>=tGrB3-.2){ const v=douxE(entreE(T,tGrB3,tTroisC3-.2));
        horlogeDO(c,850,255,190,{h:3,m:15*v,z:zoom(T,tGrB3-.2,.45),lueur:{m:1},nb:{3:T>=tTroisC3-.2?1:0}});
        if(T>=tQuinze3) ecrire(c,H(3,15),850,540,74*zoom(T,tQuinze3,.4),ROSE);
        if(T>=tQuart3) ecrire(c,`= ${H(3)} et quart`,850,615,56*zoom(T,tQuart3,.4),FONCE); }
      tab.maj(); return; }

    if(T>=pi){ /* l'heure pile : 3 h */
      boutiqueDo1PE(c,T,{pendules:false});
      horlogeDO(c,528,320,250,{h:3,m:0,lueur:{m:T>=tGr2&&T<tPet2?1:0,h:T>=tPet2?1:0},nb:{12:T>=tDouze2&&T<tPet2?1:0,3:T>=tTrois2?1:0}});
      if(T>=tPile2) etiquetteME(c,'pile',925,120,64,{z:zoom(T,tPile2,.45),coul:ROUGE});
      if(T>=tTroisB2) etiquetteME(c,H(3),528,660,84,{z:zoom(T,tTroisB2,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=ai){ /* les deux aiguilles */
      boutiqueDo1PE(c,T,{pendules:false});
      horlogeDO(c,470,350,270,{h:3,m:0,lueur:{h:T>=tPet1&&T<tGr1?1:0,m:T>=tGr1?1:0}});
      if(T>=tHeu1){ etiquetteME(c,'les heures',960,320,58,{z:zoom(T,tHeu1,.45),coul:BLEU}); }
      if(T>=tMin1){ etiquetteME(c,'les minutes',960,140,58,{z:zoom(T,tMin1,.45),coul:ROUGE}); }
      tab.maj(); return; }

    /* la boutique d'Aline : des pendules aux murs, la grande horloge ouverte sur l'établi */
    boutiqueDo1PE(c,T);
    etabliDo1PE(c,330,520,620);
    if(T>=tRep0-.3){ const z=zoom(T,tRep0-.3,.45); horlogeDO(c,640,370,135,{h:10,m:0,z,coque:'#7c4a12'}); }
    if(T>=tLire0) rondNombreE(c,'?',640,90,52,{z:zoom(T,tLire0,.5),coul:ORANGE});
    horlogereDo1PE(c,110,700,1.85,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quelle heure indique'),qa('l\'horloge ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('La grande aiguille'),qb('est sur le neuf.'),qb('La petite est presque'),qb('sur le quatre.'),qb('Quelle heure est-il ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[H(12),tqa('A'),tqa('heures')],[H(7),tqa('B'),tqa('heures',2)],[H(7,30),tqa('C'),tqa('trente')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('La grande aiguille'),ra('est sur le douze :'),ra('c\'est l\'heure pile.'),ra('La petite est sur'),ra('le sept :'),ra('sept heures.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(4,15),tqb('A'),tqb('quinze')],[H(4,45),tqb('B'),tqb('quarante-cinq')],[H(3,45),tqb('C'),tqb('quarante-cinq',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Presque sur le quatre,'),rb('ça veut dire :'),rb('pas encore'),rb('quatre heures.'),rb('Il est trois heures'),rb('quarante-cinq.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-pile')-.3,'Lire l\'heure<br>sur une<br>horloge');
  return { clips,FIN,titre:'Les horloges de l\'horlogère',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ai,pi,dq,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
