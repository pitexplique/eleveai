/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 38 : « Le tour du stade » (micro ce2_fraction_comparer_unite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-comparer-a-un-short.json.
   Le stade vu d'en haut, la piste ronde partagée en 3 parts égales : 1 tour = 3 tiers. J'ai couru 2/3 du tour : un tour entier ?
   A oui, 1 tour ; B non, moins de 1 tour ; C plus de 1 tour → B. Réponse : 2 < 3 ; 2/3 < 3/3 = 1 ; il me manque 1/3. Commentaire : 9/10, plus ou moins que 1 ?
   Piste RONDE : les 3 parts sont exactement égales. Dessins propres à l'épisode (suffixe Fc38). Fractions EMPILÉES. Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc38E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc38E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* Le stade vu d'en haut : piste ronde (centre cx, cy ; rayon r du milieu de la piste) ; n parts égales à partir du bas, dans le sens des aiguilles ;
   lueur(i) → 0..1 : la part i se colorie ; couru (0 → 1) : la part du tour déjà courue, en jaune */
function stadeFc38E(c,cx,cy,r,n,{lueur=null,coulLueur='116,192,252',couru=0}={}){ const L=60, a0=Math.PI/2;
  c.fillStyle='#69db7c'; c.beginPath(); c.arc(cx,cy,r+L/2+26,0,7); c.fill();
  c.strokeStyle='#e8590c'; c.lineWidth=L; c.beginPath(); c.arc(cx,cy,r,0,7); c.stroke();
  if(lueur&&n>0) for(let i=0;i<n;i++){ const l=lueur(i); if(l>0){ c.strokeStyle=`rgba(${coulLueur},${.9*l})`; c.lineWidth=L-14; c.beginPath(); c.arc(cx,cy,r,a0+2*Math.PI*i/n,a0+2*Math.PI*(i+1)/n); c.stroke(); } }
  if(couru>0){ c.strokeStyle='rgba(255,212,59,.95)'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.arc(cx,cy,r,a0,a0+2*Math.PI*couru); c.stroke(); c.lineCap='butt'; }
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; for(const d of [-L/2,L/2]){ c.beginPath(); c.arc(cx,cy,r+d,0,7); c.stroke(); }
  c.fillStyle='#8ce99a'; c.beginPath(); c.arc(cx,cy,r-L/2-6,0,7); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=9;
  for(let i=0;i<n;i++){ const a=a0+2*Math.PI*i/n; c.beginPath(); c.moveTo(cx+Math.cos(a)*(r-L/2-8),cy+Math.sin(a)*(r-L/2-8)); c.lineTo(cx+Math.cos(a)*(r+L/2+8),cy+Math.sin(a)*(r+L/2+8)); c.stroke(); } }
/* Le fond : tribunes autour */
function tribunesFc38E(c){ c.fillStyle='#adb5bd'; c.fillRect(-200,-200,1456,1120);
  for(let i=0;i<40;i++){ c.fillStyle=['#e03131','#1c7ed6','#fab005','#f8f9fa'][i%4]; c.beginPath(); c.arc(20+(i%20)*54,i<20?150:690,12,0,7); c.fill(); } }
function margoCourtFc38E(c,x,yBas,s,T,court=1,{sac='#1c5fb8',sacBord='#0b3d7a',bandeau=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066';
  c.lineCap='round'; c.lineJoin='round';
  /* la queue, enroulée derrière */
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  /* les jambes */
  for(const [sg,coul] of [[-1,VF],[1,V]]){ const b=sg*a; c.strokeStyle=coul; c.lineWidth=17;
    c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.sin(b)*34,-32); c.lineTo(Math.sin(b)*34+10,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(Math.sin(b)*34+18,-4,16,7,0,0,7); c.fill(); }
  /* le bras de derrière */
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(8,-118); c.lineTo(8-28*Math.cos(a),-92); c.stroke();
  /* le sac à dos bleu */
  c.fillStyle=sac; c.strokeStyle=sacBord; c.lineWidth=4; c.beginPath(); c.roundRect(-46,-140,30,64,10); c.fill(); c.stroke();
  /* le corps et le ventre jaune */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  c.strokeStyle=sacBord; c.lineWidth=7; c.beginPath(); c.moveTo(-18,-138); c.lineTo(8,-82); c.stroke();
  c.fillStyle=VF; for(const [px,py] of [[-14,-108],[-4,-70],[-20,-80]]){ c.beginPath(); c.arc(px,py,4,0,7); c.fill(); }
  /* le bras de devant */
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-118); c.lineTo(10+30*Math.cos(a),-94); c.stroke();
  /* la tête, les gros yeux, le sourire */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  if(bandeau){ c.fillStyle=bandeau; c.strokeStyle='#862e9c'; c.lineWidth=3; c.beginPath(); c.moveTo(-36,-176); c.lineTo(-64,-198); c.lineTo(-62,-158); c.closePath(); c.moveTo(-36,-176); c.lineTo(-10,-198); c.lineTo(-12,-156); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(-36,-177,8,0,7); c.fill(); c.stroke(); }
  c.restore(); }
FILMS['comparer-a-un']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.45,'01-question':16.05,'01b-reponse':8.41,'02-commentaire':6.02,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:52px!important;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tCours0=m0('cours'), tStade0=m0('stade'), tUn0=m0('Un'), tTour0=m0('tour'), tTrois0=m0('trois'), tTiers0=m0('tiers');
  const mq=(w,k=1)=>mot('01-question',w,k), tCouruQ=mq('couru'), tDeuxQ=mq('deux'), tTiersQ=mq('tiers'), tTourQ=mq('tour'), tAiQ=mq('Ai-je'), tEntierQ=mq('entier');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tDeuxR=mr('Deux'), tPetitR=mr('petit'), tTroisR=mr('trois'), tDeuxR2=mr('deux',2), tTiersR=mr('tiers'), tMoinsR=mr('moins'), tTourR=mr('tour'),
    tManqueR=mr('manque'), tUnR=mr('un'), tTiersR2=mr('tiers',2);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tNeufC=mc('neuf'), tDixC=mc('dixièmes'), tPlusC=mc('plus'), tOuC=mc('ou'), tMoinsC=mc('moins'), tUnC=mc('un'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, NOIR='#212529', ORG='#e8590c';
  const CX=528, CY=410, R=225, a0=Math.PI/2;
  const surPiste=u=>[CX+Math.cos(a0+2*Math.PI*u)*R, CY+Math.sin(a0+2*Math.PI*u)*R];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 9/10, plus ou moins que 1 ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,80,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=tDixC) fractionE(c,9,10,528,320,120,{coulNum:'#ffa94d',coulDen:'#74c0fc',z:zoom(T,tDixC,.4)});
      ligneFc38E(c,T,528,580,[['plus',tPlusC,BL],['ou',tOuC,BL],['moins',tMoinsC,BL],['que',tUnC,BL],['1',tUnC,JA],['?',tUnC,BL]],80,900);
      tab.maj(); return; }

    tribunesFc38E(c);
    const enQ=T>=q, enR=T>=r;
    const n=(T>=tTiers0)?3:0;
    const lu=enR?(i=>{ if(T>=tManqueR) return i===2?.5+.5*Math.abs(Math.sin((T-tManqueR)*5)):0; return T>=tDeuxR2&&i<2?1:0; }):null;
    /* la part courue : un tour à l'accroche, puis 2 tiers */
    let couru=0, u=0, court=0;
    if(!enQ){ u=douxE(entreE(T,tCours0,tStade0+1.2)); court=u>0&&u<1?1:0; }
    else { u=2/3*douxE(entreE(T,tCouruQ,tTiersQ+.9)); couru=u; court=T<tTiersQ+.9&&T>tCouruQ?1:0; }
    stadeFc38E(c,CX,CY,R,n,{lueur:lu,coulLueur:enR&&T>=tManqueR?'255,135,135':'116,192,252',couru:enR?0:couru});
    const [px,py]=surPiste(u);
    margoCourtFc38E(c,px,py+34,.5,T,court);
    /* le milieu du stade */
    if(!enQ){ if(T>=tTour0) ecrire(c,`1${NBSP}tour`,CX,CY-60,78*Math.min(1.06,zoom(T,tTour0,.4)),NOIR);
      if(T>=tTiers0){ ecrire(c,'=',CX-60,CY+70,70,NOIR); fractionE(c,3,3,CX+20,CY+70,66,{coul:NOIR,coulNum:ORG,z:zoom(T,tTiers0,.4)}); } }
    else if(!enR){ if(T>=tTiersQ){ fractionE(c,2,3,CX-70,CY-10,72,{coul:NOIR,coulNum:ORG,z:zoom(T,tTiersQ,.4)}); if(T>=tTourQ) ecrire(c,'du tour',CX+60,CY-10,50,NOIR); } }
    else { ligneFc38E(c,T,CX,CY-80,[['2',tDeuxR,ORG],['<',tPetitR,NOIR],['3',tTroisR,NOIR]],76,300);
      if(T>=tTiersR){ fractionE(c,2,3,CX-110,CY+60,50,{coul:NOIR,coulNum:ORG,z:zoom(T,tTiersR,.4)});
        if(T>=tMoinsR){ ecrire(c,'<',CX-50,CY+60,64,NOIR); fractionE(c,3,3,CX+10,CY+60,50,{coul:NOIR,z:zoom(T,tMoinsR,.4)}); }
        if(T>=tTourR){ ecrire(c,'=',CX+70,CY+60,64,NOIR); ecrire(c,'1',CX+120,CY+60,72,'#2b8a3e'); } }
      if(T>=tTiersR2){ const [mx,my]=[CX+Math.cos(a0+2*Math.PI*5/6)*(R+105),CY+Math.sin(a0+2*Math.PI*5/6)*(R+105)];
        c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(mx-52,my-78,104,156,18); c.fill(); c.stroke();
        fractionE(c,1,3,mx,my,54,{coul:'#c92a2a',z:zoom(T,tTiersR2,.4)}); } }
    /* le haut */
    if(enQ&&!enR&&T>=tAiQ+.5){ bandeauFc38E(c,528,62,620,92); ligneFc38E(c,T,528,64,[[`1${NBSP}tour`,tAiQ+.5,BL],['entier',tEntierQ,JA],['?',tEntierQ,BL]],58,580); }
    if(enR&&T>=tManqueR){ bandeauFc38E(c,528,62,620,92); ligneFc38E(c,T,528,64,[['il me manque',tManqueR,BL],[`1${NBSP}tiers`,tTiersR2,'#ff8787']],56,580); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("J'ai couru"),qd('deux tiers du tour.'),qd('Ai-je fait'),qd(`un tour entier${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE(`deux tiers, c'est moins qu'un tour`,[tDeuxR2,tTiersR,mr("c'est"),tMoinsR,mr("qu'un"),tTourR])];

  poserMiniature(outils,tEntierQ+.5,'Un tour<br>entier&nbsp;?',ardoiseMini([['1 tour = 3 tiers','#ffd43b'],['2 tiers courus'],['1 tour ?']]));
  return { clips,FIN,titre:'Le tour du stade',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`oui, 1${NBSP}tour`,tq('A'),tq('tour',3)],[`non, moins<br>de 1${NBSP}tour`,tq('B'),tq('tour',4)],[`plus de 1${NBSP}tour`,tq('C'),tq('tour',5)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tMoinsR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
