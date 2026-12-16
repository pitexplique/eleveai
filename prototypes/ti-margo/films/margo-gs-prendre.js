/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 02 : « Les graines de la jardinière » (notion « Voir et compter jusqu'à 10 »,
   micro gs_quantite_constituer), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-gs-prendre-short.json.
   Inès, jardinière, a creusé huit trous en vrac. Q : combien de graines prendre, une par trou ? A 8, B 9, C 7 → A.
   Réponse : une graine tombe dans chaque trou, « une, et encore une, ça fait deux… » ; le nombre dans UNE bulle ; les pousses.
   Parents : apporter juste quatre cuillères. Compte à rebours 10 s. Ceinture blanche. Rien à lire sauf les chiffres.
   ============================================================ */

FILMS['prendre']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.19,'01-question':15.44,'01b-reponse':29.45,'02-commentaire':10.49,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tInes0=m0('Inès'), tTrous0=m0('trous'), tGraines0=m0('graines'), tChaque0=m0('chaque');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tGrainesQ=mq('graines'), tMontreQ=mq('Montre-le');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tHuitF=mr('huit',2), tGrainesF=mr('graines');
  const NB=['une','deux','trois','quatre','cinq','six','sept','huit'];
  const dits=NB.map((w,k)=>k===0?mr('une',2):mr(w)), toucher=dits.map((t,k)=>k===0?t-.55:mr('encore',k));
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tParents=mc('parents'), tQuatreC=mc('quatre'), tCuill=mc('cuillères'), tCombienC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tInes0-.3;

  /* les huit grands trous, sur deux rangs un peu décalés, de tailles différentes, comptés de gauche à droite */
  const TR=[[130,374,76],[152,602,86],[392,362,84],[410,614,74],[650,378,72],[668,604,88],[908,366,86],[926,612,78]];
  const BUL=[956,92];

  function potagerPR(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,90,54,0,7); c.fill();
    c.fillStyle='#8ce99a'; c.fillRect(-200,200,1456,60);
    c.fillStyle='#a0663a'; c.fillRect(-200,244,1456,820);
    c.strokeStyle='rgba(90,50,20,.35)'; c.lineWidth=5; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-200,290+k*100); c.lineTo(1256,300+k*100); c.stroke(); } }
  function trouPR(c,x,y,r,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.ellipse(x,y,r*1.6,r*.95,0,0,7); c.fill(); }
    c.fillStyle='#5c3317'; c.beginPath(); c.ellipse(x,y,r*1.2,r*.62,0,0,7); c.fill();
    c.fillStyle='#3b1f0b'; c.beginPath(); c.ellipse(x,y+r*.08,r*.95,r*.45,0,0,7); c.fill();
    c.strokeStyle='#c08552'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,r*1.2,r*.62,0,Math.PI*.05,Math.PI*.95); c.stroke(); }
  function grainePR(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f4d58d'; c.strokeStyle='#a07a2c'; c.lineWidth=3;
    c.beginPath(); c.ellipse(0,0,13,9,-.4,0,7); c.fill(); c.stroke(); c.restore(); }
  function poussePR(c,x,y,u){ if(u<=0) return; c.strokeStyle='#2f9e44'; c.lineWidth=12; c.lineCap='round';
    c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-96*u); c.stroke(); c.lineCap='butt';
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x-32*u,y-94*u,36*u,18*u,-.5,0,7); c.fill(); c.beginPath(); c.ellipse(x+32*u,y-100*u,36*u,18*u,.5,0,7); c.fill(); }
  function sachetPR(c,x,y){ c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(x-55,y-80,110,140,10); c.fill(); c.stroke();
    c.fillStyle='#ffa94d'; c.beginPath(); c.arc(x,y-10,26,0,7); c.fill(); c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x,y+32,30,10,0,0,7); c.fill(); }
  function cuillerePR(c,x,y,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(1.5,1.5); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3;
    c.beginPath(); c.roundRect(-6,0,12,120,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-22,24,34,0,0,7); c.fill(); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : juste quatre cuillères (la réponse de l'enfant n'est pas montrée) */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#d9480f'; c.fillRect(-200,520,1456,46);
      c.fillStyle='#e8a865'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(16,50,738,462,14); c.fill(); c.stroke();
      c.fillStyle='#ffd8a8'; c.beginPath(); c.roundRect(40,74,690,414,10); c.fill(); c.stroke();
      for(let k=0;k<8;k++) cuillerePR(c,90+k*84,232,0);
      if(T>=tParents) mainToucheGS(c,516,318,1.2,{manche:'#e64980'});
      if(T>=tQuatreC) bulleNbGS(c,904,220,4,{r:112,z:zoom(T,tQuatreC,.45)});
      if(T>=tCombienC) etiquetteME(c,'?',904,580,130,{z:zoom(T,tCombienC,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    potagerPR(c);
    if(T<q){ /* l'accroche : Inès creuse, les trous apparaissent un à un */
      if(T>=tInes0&&T<tTrous0-.3) personneGS(c,560,706,1.6,{haut:'#2f9e44',tablier:true,cheveux:'#212529',bras:.3});
      TR.forEach(([x,y,s],i)=>{ const ta=tTrous0-.3+i*(tChaque0-tTrous0)/8; if(T>=ta) trouPR(c,x,y,s*Math.min(1.06,zoom(T,ta,.3))); });
      if(T>=tGraines0) sachetPR(c,214,104);
      if(T>=tChaque0){ const u=douxE(entreE(T,tChaque0,tChaque0+.9)); grainePR(c,TR[0][0],TR[0][1]-160*(1-u),3.1); }
      tab.maj(); return; }
    /* la question et la réponse */
    sachetPR(c,214,104);
    const enR=T>=r;
    TR.forEach(([x,y,s],i)=>{ const {u,main}=enR?trajetGS(T,i,toucher,dits):{u:0,main:false};
      trouPR(c,x,y,s,{lueur:enR&&T>=tHuitF&&T<tGrainesF+.8?1:0});
      if(u>0&&u<1) grainePR(c,x,y-160*(1-u),3.1);
      if(u>=1&&T<tHuitF) grainePR(c,x,y,3.1);
      if(main&&u<.3) mainToucheGS(c,x,y-190,.9);
      if(T>=tHuitF) poussePR(c,x,y,douxE(entreE(T,tHuitF+i*.15,tHuitF+i*.15+.8))); });
    if(enR){ const n=nbDitGS(T,dits); if(n) bulleNbGS(c,...BUL,n,{r:66,z:Math.min(1.1,zoom(T,dits[n-1],.45)),lueur:T>=tHuitF?1:0}); }
    tab.maj();
  }

  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d0ebff"/><rect y="90" width="330" height="210" fill="#a0663a"/><rect y="70" width="330" height="26" fill="#8ce99a"/>`+
    [[60,150,20],[150,215,26],[245,160,18],[90,255,22],[260,245,24]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.2}" ry="${r*.62}" fill="#3b1f0b"/>`).join('')+
    `<ellipse cx="150" cy="120" rx="16" ry="11" fill="#f4d58d" stroke="#a07a2c" stroke-width="3"/></svg>`;
  poserMiniature(outils,q-.3,`Combien de<br>graines${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les graines de la jardinière',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:0,tBon:tA-r,
      phrase:[phraseE('🌱 ?',[tCombienQ,tGrainesQ])],pause:[phraseE('✋',[tMontreQ])],
      choix:[[mainsSvgGS(8,92),tq('A'),tq('huit')],[mainsSvgGS(9,92),tq('B'),tq('neuf')],[mainsSvgGS(7,92),tq('C'),tq('sept')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[phraseE('8 🌱',[tHuitF,tHuitF])],suite:[] },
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
      else if(T<com){ T>=tHuitF?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
