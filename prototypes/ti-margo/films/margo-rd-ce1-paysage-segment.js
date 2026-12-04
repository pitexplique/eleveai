/* ============================================================
   Série Ti Margo, repérage + droites CE1 — PAYSAGE 09 : « Les lignes du peintre des routes » (micro ce1_droite_segment_reconnaitre), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-segment-paysage.json.
   Paulo (gilet jaune, casquette orange) pousse la machine qui peint les lignes blanches. Point = croix ; segment = s'arrête à ses deux bouts ;
   droite = continue des deux côtés (« … »). Questions : lequel est un segment → A ; combien de tirets (segments) → B (4).
   Questions et réponses à x < 512 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* La route neuve vue d'en haut, toute noire : herbe en haut (yH) et en bas (yB) ; bords = true trace les lignes blanches des bords */
function routeRd9PE(c,{yH=-40,yB=760,herbe=true}={}){ c.fillStyle='#69db7c'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#343a40'; c.fillRect(-170,yH,1396,yB-yH);
  c.fillStyle='rgba(255,255,255,.05)'; for(let k=0;k<140;k++){ const x=-170+(k*137)%1396, y=yH+(k*71)%Math.max(1,yB-yH); c.fillRect(x,y,4,4); } }
/* Le paysage de l'accroche : ciel, collines, la route en bas */
function decorRd9PE(c){ const g=c.createLinearGradient(0,-40,0,330); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-170,-40,1396,400);
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(150,330,420,120,0,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.ellipse(900,340,500,140,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-170,330,1396,90);
  c.fillStyle='#343a40'; c.fillRect(-170,420,1396,340);
  c.fillStyle='#f8f9fa'; c.fillRect(-170,432,1396,10); c.fillRect(-170,740,1396,10); }
/* La machine à peindre les lignes : un chariot jaune, un bidon blanc, une buse qui peint, deux roues ; (x, yBas) = l'avant au sol ; le guidon part vers la gauche */
function machineRd9PE(c,x,yBas,s=1,{T=0,peint=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(-70,4,110,12,0,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(-150,-80); c.lineTo(-230,-190); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#a86b00'; c.lineWidth=4; c.beginPath(); c.roundRect(-160,-110,150,80,12); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(-130,-170,80,64,10); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.font='900 26px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('▮',-90,-138);
  c.fillStyle='#343a40'; for(const dx of [-140,-30]){ c.beginPath(); c.arc(dx,-18,20,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(dx,-18,7,0,7); c.fill(); c.fillStyle='#343a40'; }
  c.fillStyle='#495057'; c.fillRect(-84,-34,14,24);
  if(peint){ c.fillStyle='rgba(248,249,250,.7)'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(-77+Math.sin(T*30+k)*6,-6+k*2,3,0,7); c.fill(); } }
  c.restore(); }
/* Paulo, le peintre des routes : casquette orange, gilet jaune à bandes grises, pantalon bleu, chaussures de sécurité ; (x, yBas) = les pieds ; les deux mains en avant (vers la droite) */
function peintreRd9PE(c,x,yBas,s=1,{T=0,marche=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#a5673f', p=Math.sin(T*6)*14*marche;
  c.fillStyle='#1c3d6e'; c.save(); c.translate(-16,-135); c.rotate(p/120); c.fillRect(-12,0,24,125); c.restore(); c.save(); c.translate(16,-135); c.rotate(-p/120); c.fillRect(-12,0,24,125); c.restore();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36+p*.3,-18,36,18,6); c.roundRect(4-p*.3,-18,36,18,6); c.fill();
  c.strokeStyle='#e9ecef'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-34,-232); c.lineTo(40,-190); c.lineTo(80,-180); c.stroke();
  c.beginPath(); c.moveTo(34,-232); c.lineTo(76,-200); c.lineTo(96,-196); c.stroke();
  c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#d8f031'; c.strokeStyle='#94a800'; c.beginPath(); c.roundRect(-40,-248,80,140,14); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.fillRect(-40,-185,80,12); c.fillRect(-40,-140,80,12);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(12,-288,4,5,0,0,7); c.fill();
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(8,-270,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(0,-298,37,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(20,-306,44,12,6); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(84,-180,12,0,7); c.arc(98,-196,12,0,7); c.fill();
  c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreRd9PE(c,L,x,y,{ok=0,z=1}={}){ if(z<=0) return; const r=36*Math.min(1.15,z); halo_RD(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
/* Une droite horizontale de x1 à x2 (y) qui s'allonge de « ext » px de chaque côté ; points = « … » aux deux bouts (0 → 1) */
function droiteRd9PE(c,x1,x2,y,ext,{coul='#f8f9fa',lw=12,points=0,lueur=0}={}){ const a=x1-ext, b=x2+ext;
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=lw+18; c.lineCap='round'; c.beginPath(); c.moveTo(a,y); c.lineTo(b,y); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(a,y); c.lineTo(b,y); c.stroke();
  if(points>0){ c.fillStyle=coul; c.globalAlpha=Math.min(1,points); for(const [p,sg] of [[a,-1],[b,1]]) for(let k=1;k<=3;k++){ c.beginPath(); c.arc(p+sg*k*lw*2.2,y,lw*.5,0,7); c.fill(); } c.globalAlpha=1; } }

FILMS['segment']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.135,'01-point':6.805,'02-segment':8.65,'03-droite':9.455,'04-question':8.2,'04b-reponse':9.365,
    '05-question':15.01,'05b-reponse':6.8,'06-appris':9.83,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-point':1.2,'02-segment':1.2,'03-droite':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pt,sg,dr,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPaulo0=m0('Paulo'), tPoints0=m0('points'), tSeg0=m0('segments'), tDr0=m0('droites');
  const m1=(w,n=1)=>mot('01-point',w,n), tPoint1=m1('point'), tCroix1=m1('croix'), tA1=m1('A');
  const m2=(w,n=1)=>mot('02-segment',w,n), tA2=m2('A'), tB2=m2('B'), tPaulo2=m2('Paulo'), tBouts2=m2('bouts'), tSeg2=m2('segment'), tTiret2=m2('tiret');
  const m3=(w,n=1)=>mot('03-droite',w,n), tLigne3=m3('ligne'), tCont3=m3('continue'), tCotes3=m3('côtés'), tDroite3=m3('droite'), tJamais3=m3('jamais');
  const mq1=(w,n=1)=>mot('04-question',w,n), tLequel=mq1('Lequel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1r=mr1('A'), tBouts1r=mr1('bouts'), tB1r=mr1('B'), tDroite1r=mr1('droite'), tC1r=mr1('C'), tPoint1r=mr1('point');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTirets2q=mq2('tirets'), tComb2q=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2r=mr2('B'), tBouts2r=mr2('bouts'), tCompte=[mr2('un'),mr2('deux',2),mr2('trois'),mr2('quatre')];
  const mA=(w,n=1)=>mot('06-appris',w,n), tCroixA=mA('croix'), tSegA=mA('segment'), tArrA=mA("s'arrête"), tDroiteA=mA('droite'), tContA=mA('continue');
  const finTitre=tPaulo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', JAUNE='#ffd43b', BLANC='#f8f9fa';
  const TIRETS=[[20,100],[150,230],[280,360],[410,490]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tCroixA-.2){ pointRD(c,170,230,{r:34,coul:BLANC,z:zoom(T,tCroixA-.2,.45)});
        ecrire(c,'point',360,200,62*zoom(T,tCroixA-.2,.4),JAUNE,'left'); ecrire(c,'une croix',360,262,44*zoom(T,tCroixA,.4),BLANC,'left'); }
      if(T>=tSegA-.2){ segmentRD(c,60,410,280,410,{u:douxE(entreE(T,tSegA-.2,tSegA+.6)),coul:BLANC,lw:10});
        ecrire(c,'segment',360,380,62*zoom(T,tSegA-.2,.4),CRAIE.r0,'left');
        if(T>=tArrA) ecrire(c,`il s'arrête à ses deux bouts`,360,442,40*zoom(T,tArrA,.4),BLANC,'left'); }
      if(T>=tDroiteA-.2){ droiteRd9PE(c,120,220,590,50*douxE(entreE(T,tDroiteA-.2,tContA+.5)),{lw:10,points:entreE(T,tContA,tContA+.4)});
        ecrire(c,'droite',360,560,62*zoom(T,tDroiteA-.2,.4),CRAIE.r2,'left');
        if(T>=tContA) ecrire(c,'elle continue des deux côtés',360,622,40*zoom(T,tContA,.4),BLANC,'left'); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : les tirets du milieu de la route */
      routeRd9PE(c,{yH:220,yB:560}); const enR=T>=r2;
      TIRETS.forEach(([a,b],k)=>{ const l=enR&&T>=tCompte[k]?1:0;
        segmentRD(c,a,390,b,390,{coul:BLANC,lw:18,bouts:enR&&T>=tBouts2r,lueur:l});
        if(enR&&T>=tCompte[k]) rondNombreE(c,String(k+1),(a+b)/2,300,40,{z:zoom(T,tCompte[k],.5),coul:JAUNE}); });
      if(!enR&&T>=tComb2q) rondNombreE(c,'?',255,650,50,{z:zoom(T,tComb2q,.5),coul:ORANGE});
      if(enR&&T>=tCompte[3]+.4) etiquetteME(c,'4 segments',255,650,58,{z:zoom(T,tCompte[3]+.4,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : A segment, B droite, C point */
      routeRd9PE(c); const enR=T>=r1;
      lettreRd9PE(c,'A',50,130,{ok:enR&&T>=tA1r?1:0}); lettreRd9PE(c,'B',50,340); lettreRd9PE(c,'C',50,550);
      pointRD(c,160,130,{r:18,coul:BLANC}); pointRD(c,440,130,{r:18,coul:BLANC});
      segmentRD(c,160,130,440,130,{coul:BLANC,lw:9,bouts:false,lueur:enR&&T>=tBouts1r&&T<tB1r?1:0});
      if(enR&&T>=tBouts1r&&T<tB1r) for(const x of [160,440]) halo_RD(c,x,130,40,1);
      droiteRd9PE(c,190,385,340,40,{lw:9,points:1,lueur:enR&&T>=tB1r&&T<tC1r?1:0});
      pointRD(c,290,550,{r:20,coul:BLANC,lueur:enR&&T>=tC1r?1:0});
      if(enR&&T>=tA1r) ecrire(c,'segment',300,205,44*zoom(T,tA1r,.4),JAUNE);
      if(enR&&T>=tDroite1r) ecrire(c,'droite',300,415,44*zoom(T,tDroite1r,.4),CRAIE.r2);
      if(enR&&T>=tPoint1r) ecrire(c,'point',290,625,44*zoom(T,tPoint1r,.4),CRAIE.r0);
      if(!enR&&T>=tLequel) rondNombreE(c,'?',460,640,46,{z:zoom(T,tLequel,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=dr){ /* la droite : la ligne du bord continue des deux côtés */
      routeRd9PE(c,{yH:180,yB:760});
      const u=douxE(entreE(T,tCont3,tCotes3+.3));
      droiteRd9PE(c,330,726,260,260*u,{lw:14,points:entreE(T,tCotes3+.3,tCotes3+.8),lueur:T>=tLigne3&&T<tDroite3?.8:0});
      for(const x of [60,250,440,630,820,1010]) c.fillStyle=BLANC, c.fillRect(x,560,110,14);
      if(T>=tDroite3) etiquetteME(c,'une droite',528,400,72,{z:zoom(T,tDroite3,.45),coul:ROSE,lueur:1});
      if(T>=tJamais3) etiquetteME(c,`elle ne s'arrête jamais`,528,660,50,{z:zoom(T,tJamais3,.45),coul:'#212529'});
      tab.maj(); return; }

    if(T>=sg){ /* le segment : la machine peint de A à B */
      routeRd9PE(c);
      if(T>=tA2) pointRD(c,230,260,{nom:'A',r:24,coul:BLANC,coulNom:JAUNE,taille:64,cote:[-1.5,-2.2],z:zoom(T,tA2,.5),lueur:T>=tBouts2&&T<tSeg2?1:0});
      if(T>=tB2) pointRD(c,830,260,{nom:'B',r:24,coul:BLANC,coulNom:JAUNE,taille:64,cote:[1,-2.2],z:zoom(T,tB2,.5),lueur:T>=tBouts2&&T<tSeg2?1:0});
      const u=douxE(entreE(T,tPaulo2,tBouts2-.1));
      if(u>0) segmentRD(c,230,260,830,260,{u,coul:BLANC,lw:14});
      if(u>0&&u<1) machineRd9PE(c,230+600*u+80,300,.8,{T,peint:true});
      if(T>=tSeg2) etiquetteME(c,'un segment',528,120,70,{z:zoom(T,tSeg2,.45),coul:ROSE,lueur:T<tTiret2?1:0});
      if(T>=tSeg2) ecrire(c,`il s'arrête à ses deux bouts`,528,380,48*zoom(T,tSeg2,.4),JAUNE);
      const l=T>=tTiret2?1:0;
      for(const x of [40,230,420,610,800]) segmentRD(c,x,580,x+130,580,{coul:BLANC,lw:16,bouts:false,lueur:l});
      tab.maj(); return; }

    if(T>=pt){ /* le point : une croix et son nom */
      routeRd9PE(c);
      if(T>=tPoint1) etiquetteME(c,'un point',528,140,72,{z:zoom(T,tPoint1,.45),coul:ROSE});
      if(T>=tCroix1) pointRD(c,528,410,{r:46,coul:BLANC,coulNom:JAUNE,taille:100,nom:T>=tA1?'A':null,z:zoom(T,tCroix1,.5),lueur:T>=tA1?.6:0});
      tab.maj(); return; }

    /* la route neuve : Paulo pousse la machine qui peint les tirets */
    decorRd9PE(c);
    const u=douxE(entreE(T,acc+.6,fin('00-accroche'))), xm=380+380*u;
    for(let x=-150;x<xm-90;x+=190) c.fillStyle=BLANC, c.fillRect(x,592,Math.min(120,xm-90-x),14);
    machineRd9PE(c,xm,640,1.1,{T,peint:u<1});
    peintreRd9PE(c,xm-330,700,1.45,{T,marche:u>0&&u<1?1:0});
    if(T>=tPoints0) pointRD(c,840,130,{r:22,coul:'#212529',z:zoom(T,tPoints0,.5)});
    if(T>=tSeg0) segmentRD(c,920,130,1040,130,{coul:'#212529',lw:8,u:entreE(T,tSeg0,tSeg0+.4)});
    if(T>=tDr0) droiteRd9PE(c,860,1000,240,0,{coul:'#212529',lw:8,points:entreE(T,tDr0,tDr0+.3)});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Lequel est'),qa(`un segment${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('Au milieu de la route,'),qb('Paulo a peint'),qb('des tirets.'),qb('Combien de segments'),qb(`vois-tu${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const svgX=(x,y)=>`<path d="M${x-9} ${y-9}L${x+9} ${y+9}M${x+9} ${y-9}L${x-9} ${y+9}" stroke="#212529" stroke-width="5" stroke-linecap="round"/>`;
  const svgSeg=`<svg width="255" height="85" viewBox="0 0 150 50" style="vertical-align:middle">${svgX(20,25)}${svgX(130,25)}<line x1="20" y1="25" x2="130" y2="25" stroke="#212529" stroke-width="5"/></svg>`;
  const svgDr=`<svg width="255" height="85" viewBox="0 0 150 50" style="vertical-align:middle"><line x1="22" y1="25" x2="128" y2="25" stroke="#212529" stroke-width="5" stroke-linecap="round"/>${[6,14,136,144].map(x=>`<circle cx="${x}" cy="25" r="3" fill="#212529"/>`).join('')}</svg>`;
  const svgPt=`<svg width="255" height="85" viewBox="0 0 150 50" style="vertical-align:middle">${svgX(75,25)}</svg>`;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse B !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[[svgSeg,tqa('A'),tqa('A')],[svgDr,tqa('B'),tqa('B')],[svgPt,tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tA1r,'A !']],
      reponse:[ra(`Il s'arrête`),ra(`à ses deux bouts.`),ra(`Le B continue${NBSP}:`),ra(`c'est une droite.`),ra(`Le C, c'est un point.`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A'),tqb('trois')],['4',tqb('B'),tqb('quatre')],['1',tqb('C'),tqb('un')]],
      tete:[[r2+.1,'Réponse '],[tB2r,'B !']],
      reponse:[rb('Chaque tiret s\'arrête'),rb(`à ses deux bouts${NBSP}:`),rb('un, deux, trois,'),rb('quatre segments.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-segment')-.3,'Segment<br>ou droite&nbsp;?');
  return { clips,FIN,titre:'Les lignes du peintre des routes',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pt,sg,dr,q1,r1,q2,r2,ap,f],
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
