/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 10 : « Les coquillages de la plage » (micro ce1_donnees_interpreter), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-interpreter-short.json.
   Notre diagramme des coquillages : Nina 6, Ti Margo 9, Léo 6 (valeurs ÉCRITES au-dessus des barres).
   Qui a autant que Nina ? A Ti Margo, B Léo, C personne → B. Réponse : Nina et Léo, même hauteur, 6 = 6 : autant.
   Commentaire : combien de plus pour Ti Margo que pour Nina ? Dessins propres à l'épisode (suffixe Sda10). Ceinture blanche.
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ (valeurs écrites au-dessus des barres si ecrites[i]) : x0, yb = l'origine ; pas = la hauteur d'un carreau ; grad = ce que vaut un carreau ;
   u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; icones[i](c,x,y) sous la barre */
function diagSda10E(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],ecrites=[],tv=44,z=1}=o;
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
function niveauSda10E(c,x1,x2,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x2-x1)*u,y); c.stroke(); c.setLineDash([]); }
/* L'ÉCART : au-dessus de la barre basse (x = centre, lb = largeur), une boîte pointillée orange de yHaut à yBas, et une accolade à droite (z = apparition) */
function ecartSda10E(c,x,lb,yHaut,yBas,z=1){ if(z<=0) return; const k=Math.min(1,z); c.save(); c.globalAlpha=k;
  c.fillStyle='rgba(255,146,43,.35)'; c.fillRect(x-lb/2,yHaut,lb,yBas-yHaut);
  c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([12,9]); c.strokeRect(x-lb/2,yHaut,lb,yBas-yHaut); c.setLineDash([]);
  const xa=x+lb/2+14, ym=(yHaut+yBas)/2; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(xa,yHaut); c.quadraticCurveTo(xa+16,yHaut,xa+16,yHaut+14); c.lineTo(xa+16,ym-12); c.lineTo(xa+28,ym); c.lineTo(xa+16,ym+12); c.lineTo(xa+16,yBas-14); c.quadraticCurveTo(xa+16,yBas,xa,yBas); c.stroke();
  c.restore(); }
/* Un coquillage (centre x, y ; s = l'échelle, 1 ≈ 60 px) : 0 = coquille Saint-Jacques, 1 = escargot de mer */
function coquillageSda10E(c,x,y,s=1,sorte=0,coul='#ffc9c9'){ c.save(); c.translate(x,y); c.scale(s,s);
  if(sorte===0){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,24); c.arc(0,4,30,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill(); c.stroke();
    for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(0,24); c.lineTo(k*12,-24+Math.abs(k)*4); c.stroke(); }
    c.fillRect(-9,20,18,10); c.strokeRect(-9,20,18,10); }
  else { c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.beginPath(); c.moveTo(-26,14); c.quadraticCurveTo(-10,-34,26,-6); c.quadraticCurveTo(10,22,-26,14); c.fill(); c.stroke();
    c.beginPath(); c.arc(4,-2,9,0,5); c.stroke(); }
  c.restore(); }
/* La plage : ciel, mer, sable, un seau de coquillages */
function plageSda10E(c,T=0){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#ffe066'; c.beginPath(); c.arc(900,90,50,0,7); c.fill();
  c.fillStyle='#339af0'; c.fillRect(0,230,1056,110); c.fillStyle='rgba(255,255,255,.6)'; for(let k=0;k<10;k++) c.fillRect(((k*130+T*30)%1150)-60,270+(k%3)*20,60,6);
  c.fillStyle='#ffec99'; c.beginPath(); c.moveTo(0,330); c.quadraticCurveTo(528,300,1056,330); c.lineTo(1056,720); c.lineTo(0,720); c.fill();
  [[90,640,0,'#ffc9c9'],[230,560,1,'#ffd8a8'],[700,620,0,'#e5dbff'],[960,560,1,'#ffc9c9'],[480,680,0,'#ffd8a8']].forEach(([x,y,s,col])=>coquillageSda10E(c,x,y,1,s,col));
  /* le seau */
  c.fillStyle='#fa5252'; c.strokeStyle='#c92a2a'; c.lineWidth=4; c.beginPath(); c.moveTo(780,420); c.lineTo(900,420); c.lineTo(884,530); c.lineTo(796,530); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(840,420,60,Math.PI,2*Math.PI); c.stroke();
  coquillageSda10E(c,818,412,.8,0,'#fff0f6'); coquillageSda10E(c,862,410,.7,1,'#fff4e6'); }

FILMS['interpreter']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.325,'01-question':13.165,'01b-reponse':6.93,'02-commentaire':8.52,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCousins0=m0('cousins'), tCoquillages0=m0('coquillages'), tPlage0=m0('plage'), tDiagramme0=m0('diagramme');
  const mq=(w,n=1)=>mot('01-question',w,n), tAutantQ=mq('autant'), tNinaQ=mq('Nina');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tNinaR=mr('Nina'), tLeoR=mr('Léo'), tSixR=mr('six'), tSixR2=mr('six',2), tHauteurR=mr('hauteur'), tAutantR=mr('Autant');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tPlusC=mc('plus'), tNinaC=mc('Nina'), tDis=mc('Dis-le');
  const finTitre=tCousins0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const D={x0:200,yb:600,pas:80,grad:2,nc:5,vals:[6,9,6],couls:['#f783ac','#69db7c','#74c0fc'],noms:['Nina','Ti Margo','Léo'],ecrites:[1,1,1],lb:170,ecart:70,tn:46,tNom:44,tv:52};
  const diag=(c,o={})=>diagSda10E(c,{...D,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien de plus pour Ti Margo que pour Nina ? */
      plageSda10E(c,T); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const R=diag(c,{lueurs:[T>=tNinaC?1:0,T>=tPlusC?1:0,0]});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,860,70,50,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tNinaC){ niveauSda10E(c,R.bx(0)-D.lb/2,R.bx(1)+D.lb/2,R.yv(6),entreE(T,tNinaC,tNinaC+.5)); ecartSda10E(c,R.bx(1),D.lb,R.yv(9),R.yv(6),zoom(T,tNinaC+.3,.4));
        rondNombreE(c,'?',R.bx(1),R.yv(7.5),36,{z:zoom(T,tNinaC+.4,.5),coul:ORANGE}); }
      tab.maj(); return; }

    if(T>=q){ /* la question ; la réponse : Nina et Léo, même hauteur, 6 = 6, autant */
      const enR=T>=r; plageSda10E(c,T); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const lu=enR?[T>=tNinaR?1:0,0,T>=tLeoR?1:0]:[T>=tNinaQ?1:0,0,0];
      const R=diag(c,{lueurs:lu});
      if(!enR&&T>=tAutantQ) etiquetteME(c,`autant${NBSP}?`,860,70,50,{z:zoom(T,tAutantQ,.45),coul:ROSE});
      if(enR){ if(T>=tSixR){ let s='6'; if(T>=tSixR2) s='6 = 6'; etiquetteME(c,s,840,70,54,{z:zoom(T,tSixR,.45),coul:BLEU}); }
        if(T>=tHauteurR) niveauSda10E(c,R.bx(0)-D.lb/2,R.bx(2)+D.lb/2,R.yv(6),entreE(T,tHauteurR,tHauteurR+.6));
        if(T>=tAutantR) etiquetteME(c,'autant',480,70,56,{z:zoom(T,tAutantR,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : la plage, le seau de coquillages ; puis notre diagramme */
    plageSda10E(c,T);
    if(T>=tCoquillages0&&T<tDiagramme0) etiquetteME(c,'les coquillages',400,140,56,{z:zoom(T,tCoquillages0,.45),coul:ROSE});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(33,37,41,${.3*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(0,0,1056,720);
      diag(c,{z:zoom(T,tDiagramme0-.2,.45)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Qui a ramassé autant'),qd('de coquillages'),qd(`que Nina${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd(`Nina et Léo${NBSP}:`),rd('six et six,'),rd('la même hauteur.'),rd(`Autant${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fff"/>`+
    `<rect x="80" y="130" width="60" height="120" fill="#f783ac"/><rect x="160" y="70" width="60" height="180" fill="#69db7c"/><rect x="240" y="130" width="60" height="120" fill="#74c0fc"/>`+
    `<line x1="80" y1="130" x2="300" y2="130" stroke="#e8590c" stroke-width="6" stroke-dasharray="12 9"/>`+
    `<line x1="60" y1="250" x2="60" y2="30" stroke="#343a40" stroke-width="5"/><line x1="60" y1="250" x2="310" y2="250" stroke="#343a40" stroke-width="5"/>`+
    `<text x="110" y="118" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">6</text><text x="190" y="58" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">9</text><text x="270" y="118" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">6</text></svg>`;
  poserMiniature(outils,q-.3,'Autant<br>que Nina&nbsp;?',miniC);
  return { clips,FIN,titre:'Les coquillages de la plage',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['Ti Margo',tq('A'),tq('Margo')],['Léo',tq('B'),tq('Léo')],['personne',tq('C'),tq('personne')]],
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
