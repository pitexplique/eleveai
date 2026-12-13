/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 67 : « Le rond central » (micro ce2_figure_reconnaitre), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-figures-short.json.
   Le terrain de foot vu d'en haut, le ballon au milieu, le grand rond blanc autour.
   Quelle figure ? A un cercle, B un carré, C un triangle → A : une ligne courbe, aucun côté. Coup d'envoi.
   À toi : combien de sommets a un triangle ? un carré ? Dessins propres à l'épisode (suffixe Gp67). Ceinture blanche.
   ============================================================ */

/* Le terrain de foot vu d'en haut : bandes de gazon, lignes blanches, ligne du milieu verticale ; le rond central (centre cx, cy ; rayon r) */
function terrainGp67E(c,{cx=528,cy=350,r=195,u=1,lueur=0}={}){
  c.fillStyle='#2f9e44'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#37b24d'; for(let i=-2;i<12;i+=2) c.fillRect(i*96,-200,96,1120);
  c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.lineCap='round';
  c.strokeRect(-60,40,1176,640); c.beginPath(); c.moveTo(cx,40); c.lineTo(cx,680); c.stroke();
  c.strokeRect(-60,190,150,340); c.strokeRect(966,190,150,340);
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=34; c.beginPath(); c.arc(cx,cy,r,0,7); c.stroke(); }
  if(u>0){ c.strokeStyle='#ffffff'; c.lineWidth=lueur>0?14:10; c.beginPath(); c.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+2*Math.PI*Math.min(1,u)); c.stroke(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(cx,cy,9,0,7); c.fill(); }
/* Un ballon de foot (centre x, y ; rayon r) */
function ballonGp67E(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(6,r*.9,r*.9,r*.3,0,0,7); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; const p=(x0,y0,s)=>{ c.beginPath(); for(let k=0;k<5;k++){ const t=-Math.PI/2+k*2*Math.PI/5; c.lineTo(x0+s*Math.cos(t),y0+s*Math.sin(t)); } c.closePath(); c.fill(); };
  p(0,0,r*.36); for(let k=0;k<5;k++){ const t=-Math.PI/2+k*2*Math.PI/5+Math.PI/5; p(r*.82*Math.cos(t),r*.82*Math.sin(t),r*.24); }
  c.restore(); }

FILMS['figures']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.9,'01-question':13.71,'01b-reponse':7.63,'02-commentaire':7.385,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMilieu0=m0('milieu'), tFoot0=m0('foot'), tEnvoi0=m0("d'envoi"), tRond0=m0('rond');
  const mq=(w,k=1)=>mot('01-question',w,k), tRondQ=mq('rond'), tFigureQ=mq('figure');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tLigneR=mr('ligne'), tCourbeR=mr('courbe'), tAucunR=mr('aucun'), tCoteR=mr('côté'), tUnR=mr('un'), tCercleR=mr('cercle'), tCoupR=mr('Coup');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tSommetsC=mc('sommets'), tTriC=mc('triangle'), tCarreC=mc('carré'), tReponds=mc('Réponds');
  const finTitre=tMilieu0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien de sommets ? un triangle, un carré */
      c.fillStyle='#e6fcf5'; c.fillRect(-200,-200,1456,1120);
      const TRI=[[70,530],[460,530],[265,190]], CAR=rectPtsFA(610,190,340,340);
      figureFA(c,TRI,{coul:'#ffd43b',trait:'#e67700',lw:10,z:zoom(T,tTriC-.2,.45),lueurSommets:T>=tTriC?{0:1,1:1,2:1}:{}});
      figureFA(c,CAR,{coul:'#74c0fc',trait:'#1864ab',lw:10,z:zoom(T,tCarreC-.2,.45),lueurSommets:T>=tCarreC?{0:1,1:1,2:1,3:1}:{}});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,82,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tTriC) etiquetteME(c,`? sommets`,265,642,56,{z:zoom(T,tTriC,.45),coul:ROSE,lueur:1});
      if(T>=tCarreC) etiquetteME(c,`? sommets`,780,642,56,{z:zoom(T,tCarreC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse : le rond s'éclaire */
      const enR=T>=r;
      const lueur=enR?(T>=tLigneR?1:.5):.55+.45*Math.sin(T*5);
      let bx=528, by=360, ba=0;
      if(enR&&T>=tCoupR){ const u=douxE(entreE(T,tCoupR,tCoupR+.9)); bx=528+330*u; by=360-60*u; ba=u*6; }
      terrainGp67E(c,{lueur:T>=tRondQ?lueur:0});
      ballonGp67E(c,bx,by-10,40,ba);
      if(!enR&&T>=tFigureQ) etiquetteME(c,`quelle figure${NBSP}?`,528,632,58,{z:zoom(T,tFigureQ,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tLigneR&&T<tCercleR) etiquetteME(c,T>=tAucunR?'ligne courbe, aucun côté':(T>=tCourbeR?'ligne courbe':'ligne'),528,632,54,{z:zoom(T,tLigneR,.45),coul:BLEU});
      if(enR&&T>=tCercleR) etiquetteME(c,'un cercle',528,632,64,{z:zoom(T,tCercleR,.45),coul:'#2b8a3e',lueur:1});
      tab.maj(); return; }

    /* l'accroche : le terrain vu d'en haut, le ballon au milieu ; le rond se trace autour */
    terrainGp67E(c,{lueur:T>=tRond0?Math.min(1,entreE(T,tRond0,tRond0+.3))*(.75+.25*Math.sin(T*5)):0});
    ballonGp67E(c,528,350,40);
    if(T>=tFoot0&&T<tRond0) etiquetteME(c,'le terrain de foot',528,632,56,{z:zoom(T,tFoot0,.45),coul:'#2b8a3e'});
    if(T>=tEnvoi0&&T<tRond0) etiquetteME(c,"le coup d'envoi",528,90,54,{z:zoom(T,tEnvoi0,.45),coul:BLEU});
    if(T>=tRond0) etiquetteME(c,'le rond',528,632,58,{z:zoom(T,tRond0,.45),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Le rond du milieu'),qd('du terrain,'),qd(`quelle figure est-ce${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE("c'est un cercle",[mr("c'est"),tUnR,tCercleR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#2f9e44"/>`+
    `<circle cx="165" cy="150" r="105" fill="none" stroke="#fff" stroke-width="12"/><line x1="165" y1="0" x2="165" y2="300" stroke="#fff" stroke-width="8"/>`+
    `<text x="165" y="172" font-family="Segoe UI" font-weight="800" font-size="64" text-anchor="middle" fill="#ffd43b">?</text></svg>`;
  poserMiniature(outils,q-.3,`Le rond central${NBSP}:<br>quelle figure${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le rond central',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un cercle',tq('A'),tq('cercle')],['un carré',tq('B'),tq('carré')],['un triangle',tq('C'),tq('triangle')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tCercleR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
