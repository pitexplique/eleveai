/* ============================================================
   Série Ti Margo, figures planes + angles CE1 — SHORT 02 : « Le sandwich coupé » (micro ce1_figure_triangle_rectangle), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-triangle-rectangle-short.json.
   Papa coupe mon sandwich carré d'un coin à l'autre : les deux morceaux sont deux triangles, chacun garde un coin du carré (un angle droit,
   l'équerre le montre) : deux triangles rectangles. Bonne réponse C. Commentaire : mon équerre, quelle figure est-ce ? Ceinture blanche.
   ============================================================ */

/* Le pique-nique : herbe au fond, nappe à carreaux rouges et blancs */
function piqueNiqueFa2E(c){ const g=c.createLinearGradient(0,0,0,200); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1056,140);
  c.fillStyle='#69db7c'; c.fillRect(0,110,1056,60); c.fillStyle='#40c057'; for(let x=-20;x<1100;x+=64){ c.beginPath(); c.arc(x,118,30,Math.PI,2*Math.PI); c.fill(); }
  c.fillStyle='#fff5f5'; c.fillRect(0,150,1056,570);
  c.fillStyle='rgba(224,49,49,.55)'; for(let x=0;x<1056;x+=88) c.fillRect(x,150,44,570); for(let y=150;y<720;y+=88) c.fillRect(0,y,1056,44);
  c.fillStyle='rgba(0,0,0,.08)'; c.fillRect(0,150,1056,6); }
/* L'assiette sous le sandwich (centre x, y) */
function assietteFa2E(c,x,y,rx=300,ry=270){ c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x+10,y+12,rx,ry,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#dee2e6'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,rx*.84,ry*.84,0,0,7); c.stroke(); }
/* UN MORCEAU DE SANDWICH vu d'en haut (pts = ses coins) : la salade dépasse un peu sur les bords, la mie, la croûte (le bord) ;
   les options passent à figureFA (lueurCotes, lueurSommets…) */
function sandwichFa2E(c,pts,o={}){ const n=pts.length, [gx,gy]=centreFA(pts);
  // la salade qui dépasse : petits ronds verts le long des bords, un peu dehors
  c.fillStyle='#69db7c';
  for(let i=0;i<n;i++){ const a=pts[i], b=pts[(i+1)%n], L=Math.hypot(b[0]-a[0],b[1]-a[1]), k=Math.max(2,Math.round(L/26));
    for(let j=0;j<=k;j++){ const x=a[0]+(b[0]-a[0])*j/k, y=a[1]+(b[1]-a[1])*j/k, dx=x-gx, dy=y-gy, d=Math.hypot(dx,dy)||1;
      c.beginPath(); c.arc(x+dx/d*9,y+dy/d*9,14,0,7); c.fill(); } }
  const R=figureFA(c,pts,{coul:'#f7d9a8',trait:'#a8662b',lw:16,...o});
  // les petits trous de la mie
  c.save(); c.beginPath(); c.moveTo(...pts[0]); for(let i=1;i<n;i++) c.lineTo(...pts[i]); c.closePath(); c.clip();
  c.fillStyle='rgba(168,102,43,.28)'; for(let k=0;k<60;k++){ const x=gx-200+(k*97)%400, y=gy-200+(k*61)%400; c.beginPath(); c.ellipse(x,y,5,3,k,0,7); c.fill(); }
  c.restore(); return R; }
/* Le couteau (vu d'en haut) : la pointe en (x, y), la lame vers la GAUCHE un peu en haut (20°), le manche, et la MAIN de papa qui le tient ;
   sa manche bleue à carreaux sort par le bord gauche du tableau (le couteau, lui, est entier) */
function couteauFa2E(c,x,y){ const a=20*Math.PI/180, ux=Math.cos(a), uy=Math.sin(a), P=d=>[x-ux*d,y-uy*d], nx=-uy, ny=ux;
  const B=P(170), lame=[[x,y],[B[0]+nx*26,B[1]+ny*26],B];
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.moveTo(x+8,y+10); c.lineTo(lame[1][0]+8,lame[1][1]+10); c.lineTo(lame[2][0]+8,lame[2][1]+10); c.closePath(); c.fill();
  c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(...lame[0]); c.lineTo(...lame[1]); c.lineTo(...lame[2]); c.closePath(); c.fill(); c.stroke();
  const m1=P(166), m2=P(290); c.strokeStyle='#5c3d1e'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(...m1); c.lineTo(...m2); c.stroke();
  c.fillStyle='#adb5bd'; for(const d of [195,265]){ const p=P(d); c.beginPath(); c.arc(p[0],p[1],5,0,7); c.fill(); }
  // la manche de papa : elle part de la main et file vers la gauche, hors du tableau
  const h=P(232); c.strokeStyle='#1c7ed6'; c.lineWidth=78; c.lineCap='butt'; c.beginPath(); c.moveTo(...P(262)); c.lineTo(...P(1300)); c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=6; for(let d=290;d<1300;d+=36){ const p=P(d); c.beginPath(); c.moveTo(p[0]+nx*36,p[1]+ny*36); c.lineTo(p[0]-nx*36,p[1]-ny*36); c.stroke(); }
  c.fillStyle='#1864ab'; const q=P(262); c.save(); c.translate(...q); c.rotate(a); c.fillRect(-10,-42,20,84); c.restore();
  // la main qui serre le manche : la paume, les doigts repliés par-dessus, le pouce
  c.fillStyle='#e8b088'; c.strokeStyle='#c98a5e'; c.lineWidth=3; c.beginPath(); c.ellipse(h[0],h[1],48,36,a,0,7); c.fill(); c.stroke();
  for(const k of [-21,-7,7,21]){ const p=[h[0]+ux*k+nx*20,h[1]+uy*k+ny*20]; c.beginPath(); c.ellipse(p[0],p[1],10,15,a,0,7); c.fill(); c.stroke(); }
  const pc=[h[0]+ux*30-nx*18,h[1]+uy*30-ny*18]; c.beginPath(); c.ellipse(pc[0],pc[1],22,11,a,0,7); c.fill(); c.stroke(); }

FILMS['triangle-rectangle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.715,'01-question':13.645,'01b-reponse':9.65,'02-commentaire':8.365,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:44px!important;line-height:1.08;min-height:112px;} #carte #cq[style*="64px"]{margin-bottom:22px!important;} #carte.repFa2 .q{font-size:37px!important;} #carte.repFa2 #cq{margin-bottom:34px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPapa0=m0('Papa'), tCarre0=m0('carré'), tDun0=m0("d'un"), tAutre0=m0("l'autre");
  const mq=(w,n=1)=>mot('01-question',w,n), tMorceaux=mq('morceaux');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tDeuxR=mr('Deux'), tTriR=mr('triangles'), tCoinR=mr('coin'), tAngleR=mr('angle'), tDroitR=mr('droit'), tDeux2R=mr('Deux',2), tRectR=mr('rectangles');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tEqC=mc('équerre'), tFigC=mc('figure'), tDis=mc('Dis-le');
  const finTitre=tPapa0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  /* le sandwich carré : coins TL, TR, BR, BL ; on coupe de TL à BR */
  const S=340, X0=358, Y0=196, TL=[X0,Y0], TR=[X0+S,Y0], BR=[X0+S,Y0+S], BL=[X0,Y0+S];
  const moitie=(p,d)=>p.map(([x,y])=>[x+d[0],y+d[1]]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : mon équerre, sur une feuille de cahier */
      c.fillStyle='#fffdf5'; c.fillRect(0,0,1056,720); c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let y=150;y<720;y+=44){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
      c.strokeStyle='#ff8787'; c.lineWidth=3; c.beginPath(); c.moveTo(90,0); c.lineTo(90,720); c.stroke();
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,74,68*zoom(T,tToiC,.4),'#c92a2a');
      if(T>=tEqC-.3) equerreFA(c,300,640,{a:0,sens:1,L1:520,L2:390,z:zoom(T,tEqC-.3,.5)});
      if(T>=tFigC) etiquetteME(c,`quelle figure${NBSP}?`,770,190,52,{z:zoom(T,tFigC,.45),coul:BLEU});
      if(T>=tFigC+.3) rondNombreE(c,'?',830,330,62,{z:zoom(T,tFigC+.3,.5),coul:ORANGE});
      tab.maj(); return; }

    piqueNiqueFa2E(c); assietteFa2E(c,528,Y0+S/2+14,330,262);
    if(T>=r){ /* la réponse : les deux morceaux s'écartent ; chacun garde un coin du carré, l'équerre y colle */
      const d=34*douxE(entreE(T,r+.2,tDeuxR+.5)), bas=moitie([TL,BR,BL],[-d,d]), haut=moitie([TL,TR,BR],[d,-d]);
      const lt=T>=tTriR&&T<tCoinR?1:0, ls=T>=tCoinR?1:0;
      sandwichFa2E(c,bas,{lueurCotes:{0:lt,1:lt,2:lt},lueurSommets:{2:ls},sommets:false});
      sandwichFa2E(c,haut,{lueurCotes:{0:lt,1:lt,2:lt},lueurSommets:{1:ls},sommets:false});
      if(T>=tAngleR-.2){ const z=zoom(T,tAngleR-.2,.45), l=T>=tDroitR&&T<tDeux2R?1:0;
        equerreFA(c,bas[2][0],bas[2][1],{a:0,sens:1,L1:210,L2:150,z,lueurCoin:l});
        equerreFA(c,haut[1][0],haut[1][1],{a:180,sens:1,L1:210,L2:150,z,lueurCoin:l}); }
      if(T>=tDeux2R) etiquetteME(c,'deux triangles rectangles',528,668,50,{z:zoom(T,tDeux2R,.45),coul:ROSE,lueur:T>=tRectR?1:0});
      tab.maj(); return; }

    if(T>=q){ /* la question : le sandwich coupé, en grand */
      sandwichFa2E(c,[TL,BR,BL],{}); sandwichFa2E(c,[TL,TR,BR],{});
      if(T>=tMorceaux) rondNombreE(c,'?',880,150,62,{z:zoom(T,tMorceaux,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : papa coupe le sandwich carré d'un coin à l'autre */
    const u=douxE(entreE(T,tDun0,tAutre0+.45));
    if(u<=0){ sandwichFa2E(c,[TL,TR,BR,BL],{lueurCotes:T>=tCarre0?{0:1,1:1,2:1,3:1}:{}}); }
    else { sandwichFa2E(c,[TL,TR,BR,BL],{});
      c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(...TL); c.lineTo(TL[0]+S*u,TL[1]+S*u); c.stroke(); }
    /* le couteau : il attend au coin, coupe jusqu'à l'autre coin, puis papa le retire (on voit bien la coupe) */
    const ret=douxE(entreE(T,tAutre0+.6,tAutre0+1.3))*900, k=Math.min(1,u)*S-(u<=0?30:0)-ret*Math.SQRT1_2;
    if(T>=finTitre&&ret<899) couteauFa2E(c,TL[0]+k,TL[1]+k);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelles formes ont'),qd(`les deux morceaux${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd('Deux triangles,'),rd('et chacun garde'),rd(`un coin du carré${NBSP}:`),rd('un angle droit.'),rd(`Deux triangles rectangles${NBSP}!`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="0" y="0" width="330" height="250" rx="22" fill="#fff5f5"/>`+
    `<polygon points="70,30 250,210 70,210" fill="#f7d9a8" stroke="#a8662b" stroke-width="10" stroke-linejoin="round"/>`+
    `<polygon points="90,22 270,22 270,202" fill="#f7d9a8" stroke="#a8662b" stroke-width="10" stroke-linejoin="round"/>`+
    `<text x="122" y="196" font-family="Segoe UI" font-weight="900" font-size="64" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Quelles<br>formes&nbsp;?',miniC);
  return { clips,FIN,titre:'Le sandwich coupé',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['deux carrés',tq('A'),tq('carrés')],['deux rectangles',tq('B'),tq('rectangles')],['deux triangles rectangles',tq('C'),tq('rectangles',2)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      outils.carte.classList.toggle('repFa2',T>=r&&T<com);   /* réponse en 37 px, 34 px d'air au-dessus de A : « Deux triangles rectangles ! » tient sur UNE ligne */
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tC?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
