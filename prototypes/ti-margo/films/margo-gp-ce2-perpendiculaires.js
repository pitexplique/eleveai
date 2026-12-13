/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 65 : « Les lignes du court de tennis » (micro ce2_droite_perpendiculaire), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-perpendiculaires-short.json.
   Le coin du court : la ligne de fond et la ligne de côté se rejoignent ; mon équerre colle.
   Perpendiculaires ? A oui, elles se coupent à angle droit ; B non, elles ne se touchent pas ; C non, pas la même longueur → A.
   À toi : dans un carré, combien de côtés perpendiculaires au côté du haut ? Dessins propres à l'épisode (suffixe Gp65). Ceinture blanche.
   ============================================================ */

/* Le coin du court vu de haut : dehors vert, court bleu ; ligne de FOND (horizontale) et ligne de CÔTÉ (verticale) qui se rejoignent en (X, Y) */
function courtGp65E(c,X,Y,{lFond=0,lCote=0}={}){ c.fillStyle='#2f9e44'; c.fillRect(0,0,1056,720); c.fillStyle='#1c7ed6'; c.fillRect(X,-10,1100,Y+10);
  const lw=14; c.lineCap='round';
  if(lFond>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lFond)})`; c.lineWidth=lw+22; c.beginPath(); c.moveTo(X,Y); c.lineTo(1080,Y); c.stroke(); }
  if(lCote>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lCote)})`; c.lineWidth=lw+22; c.beginPath(); c.moveTo(X,Y); c.lineTo(X,-20); c.stroke(); }
  c.lineCap='butt'; c.strokeStyle='#fff'; c.lineWidth=lw; c.beginPath(); c.moveTo(X,-20); c.lineTo(X,Y+lw/2); c.moveTo(X-lw/2,Y); c.lineTo(1080,Y); c.stroke();
  c.lineWidth=10; c.beginPath(); c.moveTo(780,Y); c.lineTo(780,Y-30); c.stroke(); }
/* Une balle de tennis */
function balleGp65E(c,x,y,r=26){ c.fillStyle='#d8f5a2'; c.strokeStyle='#94d82d'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x-r*.9,y,r*.7,-1,1); c.stroke(); c.beginPath(); c.arc(x+r*.9,y,r*.7,Math.PI-1,Math.PI+1); c.stroke(); }

FILMS['perpendiculaires']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.0,'01-question':17.075,'01b-reponse':8.455,'02-commentaire':7.865,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:40px!important;line-height:1.08;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tCoin0=m0('coin'), tFond0=m0('fond'), tCote0=m0('côté'), tIci0=m0('ici'), tEquerre0=m0('équerre');
  const mq=(w,k=1)=>mot('01-question',w,k), tLignesQ=mq('lignes'), tPerpQ=mq('perpendiculaires');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tCoupentR=mr('coupent'), tDroitR=mr('droit'), tPerpR=mr('perpendiculaires'), tLongueurR=mr('longueur');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tCarreC=mc('carré'), tPerpC=mc('perpendiculaires'), tHautC=mc('haut'), tReponds=mc('Réponds');
  const finTitre=tJe0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#c92a2a', BLEU='#1864ab';
  const X=230, Y=590, CX=X+7, CY=Y-7;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un carré, son côté du haut */
      c.fillStyle='#fffdf5'; c.fillRect(0,0,1056,720); const Ca=rectPtsFA(370,230,330,330);
      figureFA(c,Ca,{coul:'rgba(165,216,255,.45)',trait:BLEU,lw:10,u:entreE(T,tCarreC-.3,tCarreC+.5),lueurCotes:T>=tHautC?{0:1}:{},ombre:false});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,60,56,{z:zoom(T,tToiC,.45),coul:ROSE});
      if(T>=tPerpC){ etiquetteME(c,'perpendiculaires',528,640,52,{z:zoom(T,tPerpC,.45),coul:ROSE}); }
      if(T>=tHautC){ etiquetteME(c,'au côté du haut',360,160,46,{z:zoom(T,tHautC,.45),coul:BLEU}); rondNombreE(c,'?',535,395,60,{z:zoom(T,tHautC+.3,.5),coul:ROSE,fond:'#fff'}); }
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    courtGp65E(c,X,Y,{lFond:!enQ&&T>=tFond0&&T<tEquerre0?1:0,lCote:!enQ&&T>=tCote0&&T<tEquerre0?1:0});
    if(!enQ){
      balleGp65E(c,700,420,30);
      if(T>=tCoin0&&T<tFond0) halo_RD(c,CX,CY,70,1);
      if(T>=tFond0) etiquetteME(c,'ligne de fond',700,660,50,{z:zoom(T,tFond0,.45),coul:ORANGE});
      if(T>=tCote0) etiquetteME(c,'ligne de côté',420,110,50,{z:zoom(T,tCote0,.45),coul:ORANGE});
      if(T>=tIci0) halo_RD(c,X,Y,60,1);
      if(T>=tEquerre0) equerreFA(c,560,520,{a:0,sens:1,L1:380,L2:250,z:zoom(T,tEquerre0,.5)});
      tab.maj(); return; }
    /* l'équerre posée dans le coin : elle colle */
    equerreFA(c,CX,CY,{a:0,sens:1,L1:460,L2:330,lueurCoin:enR&&T>=tDroitR?1:0});
    if(!enR){ if(T>=tPerpQ) rondNombreE(c,'?',760,250,50,{z:zoom(T,tPerpQ,.5),coul:ORANGE}); tab.maj(); return; }
    if(T>=tCoupentR){ halo_RD(c,X,Y,56,1); etiquetteME(c,'elles se coupent',720,140,54,{z:zoom(T,tCoupentR,.45),coul:BLEU}); }
    if(T>=tDroitR){ codeFA(c,[CX,CY],[CX+100,CY],[CX,CY-100],{t:46,u:entreE(T,tDroitR,tDroitR+.5)}); etiquetteME(c,'angle droit',720,250,54,{z:zoom(T,tDroitR,.45),coul:VERT}); }
    if(T>=tPerpR) etiquetteME(c,'perpendiculaires',720,370,56,{z:zoom(T,tPerpR,.45),coul:VERT,lueur:1});
    if(T>=tLongueurR){ const v=entreE(T,tLongueurR,tLongueurR+1.6); balleGp65E(c,400+500*v,500-300*v-160*Math.sin(v*Math.PI),28); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Ces deux lignes'),qd(`sont-elles perpendiculaires${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`); const rep=[phraseE('elles sont perpendiculaires',[tPerpR-.4,tPerpR-.2,tPerpR])];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#2f9e44"/><rect x="60" y="0" width="270" height="200" fill="#1c7ed6"/>`+
    `<path d="M60 0V200H330" fill="none" stroke="#fff" stroke-width="12"/><path d="M66 194V64L216 194Z" fill="rgba(165,216,255,.75)" stroke="#1971c2" stroke-width="5"/><path d="M66 164H96V194" fill="none" stroke="#e03131" stroke-width="6"/></svg>`;
  poserMiniature(outils,q-.3,'Perpendi-<br>culaires&nbsp;?',miniC);
  return { clips,FIN,titre:'Les lignes du court de tennis',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['oui, elles se coupent<br>à angle droit',tq('A'),tq('droit')],['non, elles ne<br>se touchent pas',tq('B'),tq('pas')],['non, pas la<br>même longueur',tq('C'),tq('longueur')]],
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
      else if(T<com){ T>=tPerpR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
