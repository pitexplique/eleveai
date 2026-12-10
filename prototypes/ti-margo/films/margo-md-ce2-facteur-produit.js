/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 17 : « Le tir à l'arc » (micro ce2_multiplication_vocabulaire), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-facteur-produit-short.json.
   Le centre de la cible vaut 10 points ; trois flèches au centre. 3 × 10 = 30 : comment s'appellent 3 et 10 ? A les produits, B les termes, C les facteurs → C.
   Réponse (tableau opaque) : « facteurs » sous 3 et 10, « produit » sous 30. Commentaire : 30 est-il un multiple de 3 ?
   Dessins propres à l'épisode (suffixe Md17). Ceinture blanche.
   ============================================================ */

/* La cible : (x, y), r ; lueur sur le centre */
function cibleMd17E(c,x,y,r,{lueur=0}={}){ c.fillStyle='#8a5a2b'; c.fillRect(x-r*.12,y+r*.6,r*.24,r*1.2);
  [['#f8f9fa',1],['#212529',.8],['#1c7ed6',.6],['#e03131',.4],['#fab005',.2]].forEach(([coul,k])=>{ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r*k,0,7); c.fill(); });
  if(lueur>0){ c.strokeStyle=`rgba(255,255,255,${lueur})`; c.lineWidth=6; c.beginPath(); c.arc(x,y,r*.22,0,7); c.stroke(); } }
/* Une flèche plantée : (x, y) la pointe dans la cible, angle a, longueur L */
function flecheArcMd17E(c,x,y,a,L){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle='#495057'; c.lineWidth=7; c.lineCap='round';
  c.beginPath(); c.moveTo(0,0); c.lineTo(L,0); c.stroke(); c.fillStyle='#e64980'; c.beginPath(); c.moveTo(L-30,0); c.lineTo(L+8,-18); c.lineTo(L-6,0); c.lineTo(L+8,18); c.closePath(); c.fill(); c.restore(); }
/* Le pas de tir : ciel, herbe, une haie au fond */
function pasDeTirMd17E(c){ c.fillStyle='#a5d8ff'; c.fillRect(-60,-60,1180,420); c.fillStyle='#2b8a3e'; c.fillRect(-60,300,1180,40);
  c.fillStyle='#69db7c'; c.fillRect(-60,340,1180,440); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.beginPath(); c.moveTo(-60,640); c.lineTo(1120,640); c.stroke(); }
/* Une flèche de légende (étiquette → nombre) */
function flecheMd17E(c,x0,y0,x1,y1,coul,u=1){ if(u<=0) return; const xe=x0+(x1-x0)*u, ye=y0+(y1-y0)*u; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(xe,ye); c.stroke(); if(u>=1){ const a=Math.atan2(y1-y0,x1-x0); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1-22*Math.cos(a-.4),y1-22*Math.sin(a-.4)); c.lineTo(x1-22*Math.cos(a+.4),y1-22*Math.sin(a+.4)); c.closePath(); c.fill(); } }

FILMS['facteur-produit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.035,'01-question':15.365,'01b-reponse':6.84,'02-commentaire':5.7,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAu0=m0('Au'), tCentre0=m0('centre'), tDix0=m0('dix'), tPoints0=m0('points'), tTrois0=m0('trois'), tFleches0=m0('flèches');
  const mq=(w,k=1)=>mot('01-question',w,k), tTroisQ=mq('Trois'), tFoisQ=mq('fois'), tDixQ=mq('dix'), t30Q=mq('trente'), tCommentQ=mq('Comment'), tTroisQ2=mq('trois',2), tEtQ=mq('et'), tDixQ2=mq('dix',2);
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tFacteursR=mr('facteurs'), t30R=mr('trente'), tPointsR=mr('points'), tProduitR=mr('produit');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t30C=mc('trente'), tMultC=mc('multiple'), tTroisC=mc('trois'), tReponds=mc('Réponds');
  const finTitre=tAu0-.08;

  /* la formule 3 × 10 = 30, ses centres (comme formuleE) */
  const TOK=['3','×','10','=','30'], TA=128, WT=TOK.map(s=>s.length>1?TA*(.42+.5*s.length):TA*.98), LT=WT.reduce((a,b)=>a+b,0);
  const XC=[]; { let x=528-LT/2; WT.forEach(v=>{ XC.push(x+v/2); x+=v; }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 30 est-il un multiple de 3 ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,100,60,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=t30C) ecrire(c,'30 est-il',528,300,104*zoom(T,t30C,.4),CRAIE.blanc);
      if(T>=tMultC) ecrire(c,T>=tTroisC?`un multiple de 3${NBSP}?`:'un multiple de',528,470,96*zoom(T,tMultC,.4),CRAIE.jaune);
      tab.maj(); return; }

    const enR=T>=r;
    if(enR){ /* la réponse : tableau opaque ; facteurs et produit */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      cibleMd17E(c,120,590,80); for(const [dx,dy,a] of [[-6,-4,-.5],[6,4,-.2],[0,-10,-.8]]) flecheArcMd17E(c,120+dx,590+dy,a-Math.PI*.85,90);
      formuleE(c,T,528,250,TOK,[0,0,0,0,0],TA,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tFacteursR){ const u=entreE(T,tFacteursR,tFacteursR+.5), xm=(XC[0]+XC[2])/2;
        c.fillStyle='rgba(116,192,252,.22)'; for(const k of [0,2]){ c.beginPath(); c.arc(XC[k],250,82,0,7); c.fill(); }
        etiquetteME(c,'les facteurs',xm,500,60,{z:zoom(T,tFacteursR,.45),coul:'#1864ab'}); flecheMd17E(c,xm-70,455,XC[0],340,'#74c0fc',u); flecheMd17E(c,xm+70,455,XC[2],340,'#74c0fc',u); }
      if(T>=tProduitR){ c.fillStyle='rgba(140,233,154,.22)'; c.beginPath(); c.arc(XC[4],250,95,0,7); c.fill();
        etiquetteME(c,'le produit',XC[4],620,60,{z:zoom(T,tProduitR,.45),coul:'#2b8a3e',lueur:1}); flecheMd17E(c,XC[4],575,XC[4],350,'#8ce99a',entreE(T,tProduitR,tProduitR+.5)); }
      tab.maj(); return; }

    pasDeTirMd17E(c);
    const cx=T<q?528:528, cy=T<q?380:450, R=T<q?220:170;
    cibleMd17E(c,cx,cy,R,{lueur:T>=tCentre0&&T<tTrois0?.5+.5*Math.sin(T*8):0});
    [[-8,-6,-.45],[10,6,-.15],[2,-14,-.75]].forEach(([dx,dy,a],k)=>{ const t=T<q?tFleches0-.3+k*.3:0; if(T>=t) flecheArcMd17E(c,cx+dx,cy+dy,a-Math.PI*.85,R*.75); });
    if(T<q){ /* l'accroche */
      if(T>=tDix0) etiquetteME(c,`centre${NBSP}: 10 points`,528,80,60,{z:zoom(T,tDix0,.45),coul:'#c92a2a'});
      if(T>=tTrois0) etiquetteME(c,'3 flèches',820,660,56,{z:zoom(T,tTrois0,.45),coul:'#e64980'});
      tab.maj(); return; }
    /* la question : 3 × 10 = 30 ; 3 et 10 entourés */
    bandeauE(c,528,120,920,190,entreE(T,tTroisQ-.2,tTroisQ+.1));
    formuleE(c,T,528,120,TOK,[tTroisQ,tFoisQ,tDixQ,t30Q,t30Q],TA,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tTroisQ2) cercle(c,XC[0],120,70,CRAIE.jaune,entreE(T,tTroisQ2,tTroisQ2+.4));
    if(T>=tDixQ2) cercle(c,XC[2],120,84,CRAIE.jaune,entreE(T,tDixQ2,tDixQ2+.4));
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Comment'); const phraseQ=[qd(`Comment s'appellent`),phraseE(`3 et 10${NBSP}?`,[tTroisQ2,tEtQ,tDixQ2])];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('3 et 10 : les facteurs'.replace(' :',NBSP+':'),[tFacteursR,tFacteursR,tFacteursR,tFacteursR,tFacteursR])];

  poserMiniature(outils,q-.3,'Facteur ou<br>produit&nbsp;?',ardoiseMini([['3 × 10 = 30','#ffd43b'],['3 et 10 ?']]));
  return { clips,FIN,titre:`Le tir à l'arc`,ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['les produits',tq('A'),tq('produits')],['les termes',tq('B'),tq('termes')],['les facteurs',tq('C'),tq('facteurs')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tProduitR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
