/* ============================================================
   Série Ti Margo, repérage + droites CE1 — SHORT 10 : « Les plots du sport » (micro ce1_droite_alignement_regle), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-alignement-short.json.
   Au gymnase, deux plots orange posés au sol (vus un peu d'en haut). Trois places : A un peu à côté, B dans le prolongement, C en dessous.
   Bonne réponse B : un long bâton posé sur les deux plots passe par B. Commentaire : trois croix sur un cahier, quel outil ? Ceinture blanche.
   ============================================================ */

/* Le gymnase : mur clair, espaliers, parquet avec une ligne de terrain */
function gymRd10E(c){ c.fillStyle='#e9ecef'; c.fillRect(0,0,1056,720); c.fillStyle='#dee2e6'; c.fillRect(0,0,1056,150);
  c.strokeStyle='#c08552'; c.lineWidth=6; for(let k=0;k<4;k++){ const x=60+k*70; c.beginPath(); c.moveTo(x,10); c.lineTo(x,150); c.stroke(); }
  for(let y=24;y<150;y+=26){ c.beginPath(); c.moveTo(60,y); c.lineTo(270,y); c.stroke(); }
  c.fillStyle='#e8b04a'; c.fillRect(0,150,1056,570); c.strokeStyle='#d4963a'; c.lineWidth=2;
  for(let y=170;y<720;y+=34){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.beginPath(); c.moveTo(0,690); c.lineTo(1056,690); c.stroke(); }
/* Un plot orange (cône de sport) posé au sol en (x, y) = le milieu de la base ; s = la taille ; ghost = en pointillés (pas encore posé) */
function plotRd10E(c,x,y,s=1,{lueur=0,ghost=false}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0) halo_RD(c,0,-30,80,lueur);
  if(ghost){ c.setLineDash([10,8]); c.strokeStyle='rgba(73,80,87,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,0); c.lineTo(-10,-80); c.lineTo(10,-80); c.lineTo(40,0); c.stroke(); c.setLineDash([]); c.restore(); return; }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(6,4,58,14,0,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-54,-10,108,16,4); c.fill();
  c.fillStyle='#fd7e14'; c.strokeStyle='#c2410c'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-8); c.lineTo(-10,-84); c.lineTo(10,-84); c.lineTo(40,-8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-27,-40); c.lineTo(-19,-60); c.lineTo(19,-60); c.lineTo(27,-40); c.closePath(); c.fill();
  c.restore(); }
/* Une place marquée au sol : une croix de scotch et sa lettre dans un rond */
function placeRd10E(c,x,y,L,{lueur=0,ok=0}={}){ halo_RD(c,x,y,56,lueur);
  c.strokeStyle='#212529'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-22,y-14); c.lineTo(x+22,y+14); c.moveTo(x+22,y-14); c.lineTo(x-22,y+14); c.stroke();
  const r=34; c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y-70,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y-68,r*1.25,ok?'#fff':'#17452a'); }
/* Un long bâton de bois posé au sol de (x1, y1) à (x2, y2), tracé au fil de u */
function batonRd10E(c,x1,y1,x2,y2,u=1){ if(u<=0) return; u=Math.min(1,u); const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u;
  c.lineCap='round'; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=20; c.beginPath(); c.moveTo(x1+5,y1+8); c.lineTo(X+5,Y+8); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=18; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke();
  c.strokeStyle='#c08552'; c.lineWidth=6; c.beginPath(); c.moveTo(x1,y1-3); c.lineTo(X,Y-3); c.stroke(); }
/* Le cahier : une page à grands carreaux */
function cahierRd10E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(150,52,780,640); c.fillStyle='#fffdf5'; c.fillRect(140,40,780,640);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let y=80;y<680;y+=32){ c.beginPath(); c.moveTo(140,y); c.lineTo(920,y); c.stroke(); }
  c.strokeStyle='#ffa8a8'; c.lineWidth=3; c.beginPath(); c.moveTo(220,40); c.lineTo(220,680); c.stroke(); }

FILMS['alignement']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.555,'01-question':10.9,'01b-reponse':6.79,'02-commentaire':10.27,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tEn0=m0('En'), tPlots0=m0('plots'), tTrois0=m0('troisième'), tAl0=m0('aligné');
  const mq=(w,n=1)=>mot('01-question',w,n), tPlotQ=mq('plot'), tAlQ=mq('aligné'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tPose=mr('pose'), tPlotsR=mr('plots'), tPasse=mr('passe'), tAlR=mr('Aligné');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCroixC=mc('croix'), tOutil=mc('outil'), tDis=mc('Dis-le');
  const finTitre=tEn0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';
  /* les deux plots, puis les trois places : B dans le prolongement */
  const P1=[180,600], P2=[450,500], d=[P2[0]-P1[0],P2[1]-P1[1]];
  const PB=[P2[0]+d[0]*1.3,P2[1]+d[1]*1.3], PA=[680,250], PC=[940,580];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois croix sur le cahier */
      cahierRd10E(c);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,530,110,64*zoom(T,tToiC,.4),ROSE);
      [[330,520],[530,420],[730,320]].forEach(([x,y],k)=>{ if(T>=tCroixC-.3+k*.15) pointRD(c,x,y,{r:30,z:zoom(T,tCroixC-.3+k*.15,.5)}); });
      if(T>=tOutil) rondNombreE(c,'?',800,560,62,{z:zoom(T,tOutil,.5),coul:ORANGE});
      tab.maj(); return; }

    gymRd10E(c);
    if(T>=q){ const enR=T>=r;
      placeRd10E(c,...PA,'A',{lueur:!enR&&T>=tAQ&&T<tBQ?1:0}); placeRd10E(c,...PB,'B',{lueur:(!enR&&T>=tBQ&&T<tCQ)||(enR&&T>=tPasse)?1:0,ok:enR&&T>=tB?1:0});
      placeRd10E(c,...PC,'C',{lueur:!enR&&T>=tCQ&&T<tCQ+1?1:0});
      plotRd10E(c,...P1,1,{lueur:enR&&T>=tPlotsR&&T<tPasse?1:0}); plotRd10E(c,...P2,1,{lueur:enR&&T>=tPlotsR&&T<tPasse?1:0});
      if(enR){ const k=1.55; batonRd10E(c,P1[0]-d[0]*.35,P1[1]-d[1]*.35,P1[0]+d[0]*(1+k),P1[1]+d[1]*(1+k),douxE(entreE(T,tPose,tPlotsR+.3)));
        if(T>=tAlR) plotRd10E(c,...PB,1.05*Math.min(1,zoom(T,tAlR,.4)),{lueur:1});
        if(T>=tAlR) etiquetteME(c,`aligné${NBSP}!`,270,250,70,{z:zoom(T,tAlR,.45),coul:'#2b8a3e',lueur:1}); }
      else if(T>=tAlQ) rondNombreE(c,'?',270,260,58,{z:zoom(T,tAlQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* le gymnase : deux plots, et le mien à poser */
    if(T>=tPlots0-.3){ plotRd10E(c,...P1,Math.min(1,zoom(T,tPlots0-.3,.5)),{lueur:T>=tPlots0&&T<tTrois0?1:0}); plotRd10E(c,...P2,Math.min(1,zoom(T,tPlots0-.15,.5)),{lueur:T>=tPlots0&&T<tTrois0?1:0}); }
    if(T>=tTrois0){ plotRd10E(c,880,600,Math.min(1,zoom(T,tTrois0,.5)),{lueur:1}); }
    if(T>=tAl0) rondNombreE(c,'?',880,420,52,{z:zoom(T,tAl0,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où dois-je'),qd('poser mon plot,'),qd(`pour qu'il soit aligné`),qd(`avec les deux autres${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep=[rd('Je pose un long bâton'),rd('bien droit'),rd(`sur les deux plots${NBSP}:`),rd(`il passe par B. Aligné${NBSP}!`)];
  /* les choix : le petit plan du gymnase, la place du choix en couleur */
  const k=.11, sx=x=>((x-130)*k).toFixed(1), sy=y=>((y-175)*k).toFixed(1);
  const svgPlace=(P,coul)=>`<svg width="180" height="111" viewBox="0 0 104 64" style="vertical-align:middle"><rect x="0" y="0" width="104" height="64" rx="8" fill="#f3d9a4"/>`+
    [P1,P2].map(p=>`<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="7" fill="#fd7e14"/>`).join('')+`<circle cx="${sx(P[0])}" cy="${sy(P[1])}" r="8" fill="${coul}" stroke="#212529" stroke-width="2"/></svg>`;
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#e8b04a"/>`+
    `<line x1="20" y1="215" x2="310" y2="60" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/>`+
    [[70,190],[160,142],[255,90]].map(([x,y],i)=>`<path d="M${x-26} ${y}L${x-7} ${y-52}L${x+7} ${y-52}L${x+26} ${y}Z" fill="#fd7e14" stroke="#c2410c" stroke-width="3"/>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,'Bien<br>aligné&nbsp;?',miniC);
  return { clips,FIN,titre:'Les plots du sport',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[svgPlace(PA,'#e03131'),tq('A'),tq('A')],[svgPlace(PB,'#1c7ed6'),tq('B'),tq('B')],[svgPlace(PC,'#2f9e44'),tq('C'),tq('C')]],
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
      else if(T<com){ T>=tAlR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
