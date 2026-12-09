/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 13 : « Les pommes de pin » (micro ce1_donnees_defi), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-donnees-defi-short.json.
   Notre diagramme : Ti Margo 7, Lili 4, Noé 3 (valeurs ÉCRITES). Lili et Noé ensemble, autant que moi ? A non, moins ; B oui, autant ; C non, plus → B.
   Réponse : la barre de Noé monte sur celle de Lili : 4 + 3 = 7, pile à ma hauteur. Commentaire : combien en tout ?
   Dessins propres à l'épisode (suffixe Sda13). Ceinture blanche.
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ (valeurs écrites au-dessus des barres si ecrites[i]) : x0, yb = l'origine ; pas = la hauteur d'un carreau ; grad = ce que vaut un carreau ;
   u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; icones[i](c,x,y) sous la barre */
function diagSda13E(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],ecrites=[],tv=44,z=1}=o;
  const n=vals.length, xF=x0+ecart+n*(lb+ecart), bx=i=>x0+ecart+i*(lb+ecart)+lb/2, yv=v=>yb-v/grad*pas;
  if(z<=0) return {bx,yv,xF};
  c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(x0-tn*1.9,yb-nc*pas-50,xF-x0+tn*1.9+20,nc*pas+50+tNom*2.1,18); c.fill();
  c.strokeStyle='#d0ebff'; c.lineWidth=3; for(let k=1;k<=nc;k++){ c.beginPath(); c.moveTo(x0,yb-k*pas); c.lineTo(xF,yb-k*pas); c.stroke(); }
  vals.forEach((v,i)=>{ const k=u[i]??1; if(k<=0) return; const h=v/grad*pas*Math.min(1,k), x=bx(i)-lb/2, lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.5*lu})`; c.beginPath(); c.roundRect(x-12,yb-h-12,lb+24,h+12,14); c.fill(); }
    c.fillStyle=couls[i]; c.strokeStyle=lu>0?'#e67700':'rgba(0,0,0,.45)'; c.lineWidth=lu>0?6:4; c.beginPath(); c.roundRect(x,yb-h,lb,h,[8,8,0,0]); c.fill(); c.stroke();
    if(ecrites[i]&&k>=1) ecrire(c,String(v),bx(i),yb-h-tv*.62,tv*(lu>0?1.15:1),lu>0?'#c92a2a':'#212529'); });
  c.strokeStyle='#343a40'; c.fillStyle='#343a40'; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(x0,yb-nc*pas-30); c.stroke(); c.beginPath(); c.moveTo(x0,yb-nc*pas-44); c.lineTo(x0-11,yb-nc*pas-24); c.lineTo(x0+11,yb-nc*pas-24); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(xF,yb); c.stroke();
  for(let k=0;k<=nc;k++){ const y=yb-k*pas, lu=num[k]||0; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x0-12,y); c.lineTo(x0,y); c.stroke();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45+.4*Math.min(1,lu)})`; c.beginPath(); c.arc(x0-20-tn*.5,y,tn*.72,0,7); c.fill(); }
    ecrire(c,String(k*grad),x0-20,y,tn*(1+.25*Math.min(1,lu)),lu>0?'#c92a2a':'#212529','right'); }
  noms.forEach((nm,i)=>{ if(icones[i]) icones[i](c,bx(i),yb+tNom*.9); else ecrire(c,nm,bx(i),yb+tNom*.85,tNom,'#1864ab'); });
  c.restore(); return {bx,yv,xF}; }
/* Le trait pointillé « même hauteur » : de (x1, y) à (x2, y), tracé de u = 0 à 1 */
function niveauSda13E(c,x1,x2,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x2-x1)*u,y); c.stroke(); c.setLineDash([]); }
/* L'ÉCART : au-dessus de la barre basse (x = centre, lb = largeur), une boîte pointillée orange de yHaut à yBas, et une accolade à droite (z = apparition) */
function ecartSda13E(c,x,lb,yHaut,yBas,z=1){ if(z<=0) return; const k=Math.min(1,z); c.save(); c.globalAlpha=k;
  c.fillStyle='rgba(255,146,43,.35)'; c.fillRect(x-lb/2,yHaut,lb,yBas-yHaut);
  c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([12,9]); c.strokeRect(x-lb/2,yHaut,lb,yBas-yHaut); c.setLineDash([]);
  const xa=x+lb/2+14, ym=(yHaut+yBas)/2; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(xa,yHaut); c.quadraticCurveTo(xa+16,yHaut,xa+16,yHaut+14); c.lineTo(xa+16,ym-12); c.lineTo(xa+28,ym); c.lineTo(xa+16,ym+12); c.lineTo(xa+16,yBas-14); c.quadraticCurveTo(xa+16,yBas,xa,yBas); c.stroke();
  c.restore(); }
/* Le pointillé de lecture : du haut de la barre (x1, y) tout droit jusqu'à l'axe (x0), tracé de u = 0 à 1 */
function lectureSda13E(c,x1,x0,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x0-x1)*u,y); c.stroke(); c.setLineDash([]);
  if(u>=1){ c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+26,y-14); c.lineTo(x0+26,y+14); c.closePath(); c.fill(); } }
/* Un bloc de barre libre (pour empiler) */
function blocSda13E(c,x,yBas,lb,h,coul,{lueur=0}={}){ if(h<=0) return;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-10,yBas-h-10,lb+20,h+20,12); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=lueur>0?'#e67700':'rgba(0,0,0,.45)'; c.lineWidth=lueur>0?6:4; c.beginPath(); c.roundRect(x,yBas-h,lb,h,6); c.fill(); c.stroke(); }
/* Une pomme de pin (centre x, y ; s = l'échelle, 1 ≈ 70 px de haut) */
function pommePinSda13E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(0,0,24,36,0,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=3; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(-24,k*13); c.quadraticCurveTo(0,k*13+10,24,k*13); c.stroke(); }
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(0,-36); c.quadraticCurveTo(sx*16,0,0,36); c.stroke(); }
  c.fillStyle='#5c3d1e'; c.fillRect(-3,-46,6,12); c.restore(); }
/* La forêt de pins : ciel, sapins, sol d'aiguilles, trois paniers */
function foretPinsSda13E(c,T=0){ c.fillStyle='#e3fafc'; c.fillRect(0,0,1056,720);
  for(let k=0;k<14;k++){ const x=-20+k*82, h=260+(k*53)%120; c.fillStyle='#6f4518'; c.fillRect(x-8,560-h*.2,16,h*.2); c.fillStyle=k%2?'#2b8a3e':'#237032';
    for(let j=0;j<3;j++){ const yb=560-h*.2-j*h*.25, w=60-j*14; c.beginPath(); c.moveTo(x-w,yb); c.lineTo(x+w,yb); c.lineTo(x,yb-h*.4); c.closePath(); c.fill(); } }
  c.fillStyle='#c49a6c'; c.fillRect(0,540,1056,180);
  [[200,'#e8590c'],[520,'#1c7ed6'],[840,'#2b8a3e']].forEach(([x,col])=>{ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-80,580); c.lineTo(x+80,580); c.lineTo(x+64,680); c.lineTo(x-64,680); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(x,580,70,Math.PI,2*Math.PI); c.stroke(); c.fillStyle=col; c.fillRect(x-80,600,160,12);
    for(let k=0;k<3;k++) pommePinSda13E(c,x-40+k*40,566,.6); }); }

FILMS['donnees-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.085,'01-question':14.83,'01b-reponse':5.285,'02-commentaire':6.85,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tForet0=m0('forêt'), tPommes0=m0('pommes'), tDiagramme0=m0('diagramme');
  const mq=(w,n=1)=>mot('01-question',w,n), tLiliQ=mq('Lili'), tEnsQ=mq('ensemble'), tMoiQ=mq('moi');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tQuatreR=mr('Quatre'), tPlusR=mr('plus'), tTroisR=mr('trois'), tSeptR=mr('sept'), tAutantR=mr('autant');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tToutC=mc('tout'), tDis=mc('Dis-le');
  const finTitre=tForet0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const COULS=['#69db7c','#ffa94d','#74c0fc'];
  const D={x0:210,yb:560,pas:56,grad:1,nc:7,vals:[7,4,3],couls:COULS,noms:['Ti Margo','Lili','Noé'],ecrites:[1,1,1],lb:170,ecart:70,tn:38,tNom:44,tv:50};
  const diag=(c,o={})=>diagSda13E(c,{...D,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien en tout ? */
      foretPinsSda13E(c,T); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      diag(c,{lueurs:T>=tToutC?[1,1,1]:[]});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,330,70,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tToutC){ etiquetteME(c,`en tout${NBSP}?`,680,70,54,{z:zoom(T,tToutC,.45),coul:BLEU,lueur:1}); }
      tab.maj(); return; }

    if(T>=q){ /* la question ; la réponse : la barre de Noé monte sur celle de Lili : 4 + 3 = 7, autant que moi */
      const enR=T>=r; foretPinsSda13E(c,T); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const p=enR?douxE(entreE(T,tPlusR-.1,tTroisR+.4)):0;
      const R=diag(c,{u:[1,1,p>0?0:1],lueurs:enR?[T>=tAutantR?1:0,1,0]:(T>=tMoiQ?[1,1,1]:(T>=tLiliQ?[0,1,1]:[])),ecrites:[1,1,p>0?0:1]});
      if(p>0){ const xL=R.bx(2)+(R.bx(1)-R.bx(2))*p-D.lb/2, yB=D.yb-(D.yb-R.yv(4))*p; blocSda13E(c,xL,yB,D.lb,D.yb-R.yv(3),COULS[2],{lueur:1});
        ecrire(c,'3',xL+D.lb/2,yB-(D.yb-R.yv(3))/2,46,'#212529'); }
      if(!enR&&T>=tEnsQ) etiquetteME(c,'ensemble ?'.replace(' ',NBSP),620,70,50,{z:zoom(T,tEnsQ,.45),coul:ROSE});
      if(enR){ if(T>=tSeptR) niveauSda13E(c,R.bx(0)-D.lb/2,R.bx(1)+D.lb/2,R.yv(7),entreE(T,tSeptR,tSeptR+.5));
        let s=''; if(T>=tQuatreR) s='4'; if(T>=tPlusR) s='4 +'; if(T>=tTroisR) s='4 + 3'; if(T>=tSeptR) s='4 + 3 = 7';
        if(s) etiquetteME(c,s,760,70,54,{z:zoom(T,tQuatreR,.45),coul:T>=tSeptR?VERT:BLEU});
        if(T>=tAutantR) etiquetteME(c,'autant',380,70,54,{z:zoom(T,tAutantR,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : la forêt, nos paniers de pommes de pin ; puis notre diagramme */
    foretPinsSda13E(c,T);
    if(T>=tPommes0&&T<tDiagramme0-.2) etiquetteME(c,'les pommes de pin',528,120,54,{z:zoom(T,tPommes0,.45),coul:ORANGE});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(33,37,41,${.3*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(0,0,1056,720);
      diag(c,{z:zoom(T,tDiagramme0-.2,.45)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Lili et Noé ensemble,'),qd('ont-ils autant'),qd('de pommes de pin'),qd(`que moi${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd(`Quatre plus trois, sept${NBSP}:`),rd(`autant que moi${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fff"/>`+
    `<rect x="80" y="64" width="70" height="196" fill="#69db7c"/><rect x="190" y="148" width="70" height="112" fill="#ffa94d"/><rect x="190" y="64" width="70" height="84" fill="#74c0fc"/>`+
    `<line x1="70" y1="64" x2="270" y2="64" stroke="#e8590c" stroke-width="6" stroke-dasharray="12 9"/>`+
    `<line x1="60" y1="260" x2="60" y2="30" stroke="#343a40" stroke-width="5"/><line x1="60" y1="260" x2="310" y2="260" stroke="#343a40" stroke-width="5"/>`+
    `<text x="225" y="116" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">3</text><text x="225" y="214" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">4</text><text x="115" y="170" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">7</text></svg>`;
  poserMiniature(outils,q-.3,'Autant<br>que moi&nbsp;?',miniC);
  return { clips,FIN,titre:'Les pommes de pin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['non, moins',tq('A'),tq('moins')],['oui, autant',tq('B'),tq('autant',2)],['non, plus',tq('C'),tq('plus')]],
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
      else if(T<com){ T>=tAutantR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
