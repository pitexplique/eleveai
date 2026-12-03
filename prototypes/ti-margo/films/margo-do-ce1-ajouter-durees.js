/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 06 : « Le toboggan et la balançoire » (micro ce1_duree_ajouter), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-ajouter-durees-short.json.
   Au parc : 30 min de toboggan, puis 30 min de balançoire : 30 min + 30 min = 60 min = 1 h.
   Bonne réponse C. Commentaire : 15 min + 15 min = ? Ceinture blanche.
   ============================================================ */

/* Le parc : ciel, herbe, deux arbres ronds */
function parcDo6E(c){ const g=c.createLinearGradient(0,0,0,520); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='#8ce99a'; c.fillRect(0,520,1056,200); c.fillStyle='#69db7c'; c.fillRect(0,600,1056,120);
  for(const [x,r] of [[60,90],[1000,80]]){ c.fillStyle='#8d5524'; c.fillRect(x-14,420,28,110); c.fillStyle='#40c057'; c.beginPath(); c.arc(x,380,r,0,7); c.fill(); } }
/* Le toboggan : l'échelle à gauche, la piste jaune qui descend à droite ; (x, yBas) = le pied de l'échelle */
function tobogganDo6E(c,x,yBas,s=1,lueur=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(80,-140,210,190,0,0,7); c.fill(); }
  c.strokeStyle='#1c7ed6'; c.lineWidth=12; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,0); c.lineTo(-60,-280); c.moveTo(0,0); c.lineTo(0,-280); c.stroke();
  c.lineWidth=7; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(-60,-k*48); c.lineTo(0,-k*48); c.stroke(); }
  c.fillStyle='#1864ab'; c.fillRect(-70,-290,90,22);
  c.strokeStyle='#fab005'; c.lineWidth=30; c.beginPath(); c.moveTo(10,-280); c.bezierCurveTo(120,-250,160,-40,260,-20); c.stroke();
  c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.moveTo(10,-296); c.bezierCurveTo(120,-266,160,-56,262,-36); c.stroke(); c.restore(); }
/* La balançoire : un portique rouge, deux cordes et un siège qui se balance (a = angle) */
function balancoireDo6E(c,x,yBas,s=1,a=0,lueur=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-150,200,190,0,0,7); c.fill(); }
  c.strokeStyle='#e03131'; c.lineWidth=14; c.lineCap='round';
  c.beginPath(); c.moveTo(-150,0); c.lineTo(-110,-300); c.lineTo(-70,0); c.moveTo(150,0); c.lineTo(110,-300); c.lineTo(70,0); c.moveTo(-120,-300); c.lineTo(120,-300); c.stroke();
  c.save(); c.translate(0,-300); c.rotate(a); c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(-40,0); c.lineTo(-40,220); c.moveTo(40,0); c.lineTo(40,220); c.stroke();
  c.fillStyle='#a0703f'; c.beginPath(); c.roundRect(-56,214,112,18,6); c.fill(); c.restore(); c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo6E(c,parts,x,y,taille,T,coul='#212529'){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['ajouter-durees']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.19,'01-question':12.785,'01b-reponse':6.95,'02-commentaire':8.605,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tParc0=m0('parc'), tTrente0=m0('trente'), tTobo0=m0('toboggan'), tTrenteB0=m0('trente',2), tBal0=m0('balançoire');
  const mq=(w,n=1)=>mot('01-question',w,n), tToutQ=mq('tout');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tTrenteR=mr('Trente'), tPlusR=mr('plus'), tTrenteBR=mr('trente',2), tSoixR=mr('soixante'), tHeureR=mr('heure');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tQuinzeC=mc('quinze'), tPlusC=mc('plus'), tQuinzeBC=mc('quinze',2), tCombC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tParc0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';
  const MIN=n=>`${n}${NBSP}min`;
  const bal=T=>Math.sin(T*2.2)*.28;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 15 min + 15 min = ? */
      parcDo6E(c);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,80,80*zoom(T,tToiC,.4),ROSE);
      c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.roundRect(60,180,936,200,30); c.fill();
      ligneDo6E(c,[[MIN(15),tQuinzeC,ROSE],[' + ',tPlusC],[MIN(15),tQuinzeBC,ROSE],[' =',tCombC]],440,280,80,T,FONCE);
      if(T>=tCombC) rondNombreE(c,'?',910,280,60,{z:zoom(T,tCombC,.5),coul:ORANGE});
      tobogganDo6E(c,300,640,.75); balancoireDo6E(c,780,640,.75,bal(T));
      tab.maj(); return; }

    if(T>=r){ /* la réponse : 30 min + 30 min = 60 min = 1 h */
      parcDo6E(c);
      c.fillStyle='rgba(255,255,255,.88)'; c.beginPath(); c.roundRect(60,60,936,420,30); c.fill();
      ligneDo6E(c,[[MIN(30),tTrenteR,ROSE],[' + ',tPlusR],[MIN(30),tTrenteBR,ROSE]],528,150,100,T,FONCE);
      ligneDo6E(c,[['= ',tSoixR],[MIN(60),tSoixR,BLEU]],528,290,100,T,FONCE);
      if(T>=tHeureR){ ecrire(c,'=',330,420,100*zoom(T,tHeureR,.4),FONCE); etiquetteME(c,`1${NBSP}h`,528,420,110,{z:zoom(T,tHeureR,.45),coul:ROSE,lueur:1}); }
      tobogganDo6E(c,170,690,.55); balancoireDo6E(c,860,690,.55,bal(T));
      tab.maj(); return; }

    if(T>=q){ /* la question : le toboggan et la balançoire, 30 min chacun */
      parcDo6E(c);
      tobogganDo6E(c,200,600,1.1); balancoireDo6E(c,800,600,1.05,bal(T));
      etiquetteME(c,MIN(30),300,80,72,{coul:ROSE}); etiquetteME(c,MIN(30),800,80,72,{coul:ROSE});
      ecrire(c,'+',550,80,100,FONCE);
      if(T>=tToutQ) rondNombreE(c,'?',550,660,52,{z:zoom(T,tToutQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* le parc : le toboggan, puis la balançoire */
    parcDo6E(c);
    tobogganDo6E(c,200,600,1.1,T>=tTobo0&&T<tTrenteB0?1:0);
    balancoireDo6E(c,800,600,1.05,T>=tBal0-.5?bal(T):0,T>=tBal0?1:0);
    if(T>=tTrente0) etiquetteME(c,MIN(30),300,80,72,{z:zoom(T,tTrente0,.45),coul:ROSE});
    if(T>=tTrenteB0) etiquetteME(c,MIN(30),800,80,72,{z:zoom(T,tTrenteB0,.45),coul:ROSE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de temps'),qd(`ai-je joué en tout${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  const rep=[rd('Trente plus trente :'),rd('soixante minutes.'),rd(`C'est une heure${NBSP}!`)];

  const miniC=`<svg width="330" height="170" viewBox="0 0 330 170"><rect x="5" y="5" width="320" height="160" rx="24" fill="#fff9db" stroke="#868e96" stroke-width="5"/>`+
    `<text x="165" y="72" font-family="Segoe UI" font-weight="800" font-size="50" fill="#c2255c" text-anchor="middle">30&#160;min</text>`+
    `<text x="165" y="140" font-family="Segoe UI" font-weight="800" font-size="50" fill="#c2255c" text-anchor="middle">+ 30&#160;min</text></svg>`;
  poserMiniature(outils,q-.3,`30${NBSP}min + 30${NBSP}min<br>=${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le toboggan et la balançoire',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[MIN(30),tq('A'),tq('trente')],[`2${NBSP}h`,tq('B'),tq('deux')],[`1${NBSP}h`,tq('C'),tq('une')]],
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
      else if(T<com){ T>=tHeureR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
