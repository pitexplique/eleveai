/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 62 : « Le poteau de corner » (micro ce2_angle_droit), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-angle-droit-short.json.
   Le coin d'un terrain de foot, le drapeau de corner, le ballon ; je vérifie le coin avec mon équerre.
   Les bords de l'équerre collent aux deux lignes, sans jour : A angle droit, B plus pointu, C plus ouvert → A ; puis je tire le corner.
   À toi : combien d'angles droits sur une page de ton cahier ? Dessins propres à l'épisode (suffixe Gp62). Ceinture blanche.
   ============================================================ */

/* Le coin du terrain vu de haut : herbe rayée, les deux lignes blanches qui se rejoignent en (X, Y), l'arc de corner ; lueur = les lignes brillent */
function terrainGp62E(c,X,Y,{lueur=0}={}){ for(let k=0;k<8;k++){ c.fillStyle=k%2?'#40c057':'#51cf66'; c.fillRect(0,k*90,1056,90); }
  const lw=14; if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.75*Math.min(1,lueur)})`; c.lineWidth=lw+20; c.beginPath(); c.moveTo(X,-20); c.lineTo(X,Y); c.lineTo(1080,Y); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(X,-20); c.lineTo(X,Y+lw/2); c.moveTo(X-lw/2,Y); c.lineTo(1080,Y); c.stroke();
  c.lineWidth=8; c.beginPath(); c.arc(X,Y,110,-Math.PI/2,0); c.stroke();
  c.fillStyle='#2f9e44'; c.fillRect(0,Y+lw/2,1056,720); c.fillRect(0,0,X-lw/2,720); }
/* Le drapeau de corner planté en (x, y) */
function drapeauGp62E(c,x,y,T){ c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x+6,y+4,18,6,0,0,7); c.fill();
  c.strokeStyle='#f1f3f5'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-200); c.stroke();
  const o=8*Math.sin(T*4); c.fillStyle='#fa5252'; c.beginPath(); c.moveTo(x+4,y-200); c.quadraticCurveTo(x+50,y-196+o,x+96,y-180); c.lineTo(x+92,y-130); c.quadraticCurveTo(x+48,y-150-o,x+4,y-140); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x+4,y-170); c.lineTo(x+94,y-158); c.lineTo(x+93,y-146); c.lineTo(x+4,y-156); c.closePath(); c.fill(); }
/* Un ballon de foot (cx, cy, r) */
function ballonGp62E(c,x,y,r=40,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(6,r*.9,r*.9,r*.25,0,0,7); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; const pent=(px,py,s)=>{ c.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.lineTo(px+s*Math.cos(a),py+s*Math.sin(a)); } c.closePath(); c.fill(); };
  pent(0,0,r*.32); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.save(); c.beginPath(); c.arc(0,0,r-2,0,7); c.clip(); pent(Math.cos(a)*r*.86,Math.sin(a)*r*.86,r*.3); c.restore(); }
  c.restore(); }
/* Une page de cahier (x, y, w, h) à grands carreaux */
function pageGp62E(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.22)'; c.fillRect(x+12,y+12,w,h); c.fillStyle='#fffdf5'; c.fillRect(x,y,w,h);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=y+40;k<y+h;k+=34){ c.beginPath(); c.moveTo(x,k); c.lineTo(x+w,k); c.stroke(); }
  c.strokeStyle='#ffa8a8'; c.lineWidth=3; c.beginPath(); c.moveTo(x+80,y); c.lineTo(x+80,y+h); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(x,y,w,h); }

FILMS['angle-droit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.435,'01-question':15.71,'01b-reponse':8.06,'02-commentaire':7.005,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:44px!important;line-height:1.08;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tCorner0=m0('corner'), tCoin0=m0('coin'), tEquerre0=m0('équerre');
  const mq=(w,k=1)=>mot('01-question',w,k), tBordsQ=mq('bords'), tCollentQ=mq('collent'), tJourQ=mq('jour');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tColleR=mr('colle'), tJourR=mr('jour'), tDroitR=mr('droit'), tTirerR=mr('tirer'), tCornerR=mr('corner');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tDroitsC=mc('droits'), tPageC=mc('page'), tCahierC=mc('cahier'), tReponds=mc('Réponds');
  const finTitre=tJe0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1864ab';
  const X=230, Y=590, lw=14, CX=X+lw/2, CY=Y-lw/2;   /* le coin intérieur des deux lignes */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la page du cahier */
      c.fillStyle='#c08552'; c.fillRect(0,0,1056,720); pageGp62E(c,250,120,560,520);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,62,56,{z:zoom(T,tToiC,.45),coul:ROSE});
      if(T>=tDroitsC) equerreFA(c,250,640,{a:0,sens:1,L1:300,L2:200,z:zoom(T,tDroitsC,.5)});
      if(T>=tCahierC) rondNombreE(c,'?',650,380,70,{z:zoom(T,tCahierC,.5),coul:ROSE,fond:'#fff'});
      tab.maj(); return; }

    const enQ=T>=q, enR=T>=r;
    terrainGp62E(c,X,Y,{lueur:enQ&&!enR&&T>=tCollentQ&&T<tJourQ+1?1:0});
    if(!enQ) drapeauGp62E(c,X,Y,T);
    /* le ballon : posé dans l'arc de corner ; parti quand je tire */
    const tir=enR?entreE(T,tCornerR-.2,tCornerR+1.2):0;
    const bx=enQ?CX+640:CX+70;   /* pendant la question, le ballon attend À DROITE de l'équerre (le coin reste dégagé) */
    if(tir<1) ballonGp62E(c,bx+tir*500,CY-60-tir*480+Math.sin(tir*Math.PI)*-180,46,tir*8);
    if(!enQ){
      if(T>=tCorner0&&T<tCoin0) halo_RD(c,CX+70,CY-60,70,1);
      if(T>=tCoin0) halo_RD(c,CX,CY,60,1);
      if(T>=tCorner0) etiquetteME(c,'corner',640,150,62,{z:zoom(T,tCorner0,.45),coul:BLEU});
      if(T>=tEquerre0) equerreFA(c,620,560,{a:0,sens:1,L1:380,L2:250,z:zoom(T,tEquerre0,.5)});
      tab.maj(); return; }
    /* la question : l'équerre posée dans le coin, ses bords collent aux lignes */
    const pose=enR?1:douxE(entreE(T,tBordsQ-.4,tBordsQ+.4));
    equerreFA(c,CX+(1-pose)*160,CY-(1-pose)*120,{a:0,sens:1,L1:460,L2:330,lueurCoin:enR&&T>=tColleR?1:0});
    if(!enR&&T>=tJourQ) etiquetteME(c,'sans jour',700,250,58,{z:zoom(T,tJourQ,.45),coul:VERT});
    if(enR&&T>=tColleR) codeFA(c,[CX,CY],[CX+100,CY],[CX,CY-100],{t:44,u:entreE(T,tColleR,tColleR+.5)});
    if(enR&&T>=tDroitR) etiquetteME(c,'il colle : angle droit',600,200,56,{z:zoom(T,tDroitR,.45),coul:VERT,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("Les bords de l'équerre"),qd('collent aux deux lignes,'),qd('sans jour.')];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`); rd.jusque("c'est"); const rep=[rd(`c'est un angle droit.`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#51cf66"/>`+
    `<path d="M40 0V210H330" fill="none" stroke="#fff" stroke-width="12"/><path d="M46 204V54L196 204Z" fill="rgba(165,216,255,.75)" stroke="#1971c2" stroke-width="5"/>`+
    `<path d="M46 174H76V204" fill="none" stroke="#e03131" stroke-width="6"/><circle cx="250" cy="110" r="32" fill="#fff" stroke="#212529" stroke-width="4"/></svg>`;
  poserMiniature(outils,q-.3,'Angle<br>droit&nbsp;?',miniC);
  return { clips,FIN,titre:'Le poteau de corner',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un angle droit',tq('A'),tq('droit')],['un angle<br>plus pointu',tq('B'),tq('pointu')],['un angle<br>plus ouvert',tq('C'),tq('ouvert')]],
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
      else if(T<com){ T>=tDroitR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
