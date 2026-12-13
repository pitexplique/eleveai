/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 57 : « Les coccinelles des feuilles » (micro ce2_donnees_produire), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-produire-diagramme-short.json.
   8 coccinelles, 1 carreau = 2 coccinelles. Combien de carreaux pour ma barre ? A 4, B 10, C 8 → A (2, 4, 6, 8 : 4 carreaux).
   À toi : 12 coccinelles, combien de carreaux ?
   Dessins propres à l'épisode (suffixe Dd57) : diagramme, coccinelle, feuille, loupe, jardin. Ceinture blanche.
   ============================================================ */

/* Un diagramme en barres sur quadrillage : x0 = bord gauche, yb = la ligne du bas, u = un carreau ; barres = [[étiquette, n, colonne, couleur]] (2 carreaux de large ; n peut être fractionnaire pendant la montée) */
function diagrammeDd57E(c,o){ const {x0,yb,u,nc,nl,barres,lueur={},z=1,tEt=52,vide=null}=o; const W=nc*u, H=nl*u;
  const bx=i=>x0+barres[i][2]*u, top=n=>yb-n*u, R={bx,top,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x0+W/2,yb-H/2); c.scale(k,k); c.translate(-x0-W/2,-yb+H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x0-26+8,yb-H-26+8,W+52,H+26+tEt*1.6,16); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x0-26,yb-H-26,W+52,H+26+tEt*1.6,16); c.fill();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=0;k<=nc;k++){ c.beginPath(); c.moveTo(x0+k*u,yb-H); c.lineTo(x0+k*u,yb); c.stroke(); } for(let k=0;k<=nl;k++){ c.beginPath(); c.moveTo(x0,yb-k*u); c.lineTo(x0+W,yb-k*u); c.stroke(); }
  if(vide!=null){ const x=bx(vide); c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([14,10]); c.strokeRect(x,yb-H,2*u,H); c.setLineDash([]); }
  barres.forEach(([lab,n,col,coul],i)=>{ const x=bx(i), l=lueur[i]||0;
    if(n>0){ if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.fillRect(x-10,top(n)-10,2*u+20,n*u+10); }
      c.fillStyle=coul; c.fillRect(x,top(n),2*u,n*u); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x,top(k)); c.lineTo(x+2*u,top(k)); c.stroke(); }
      c.strokeStyle=l>0?'#e8590c':'rgba(0,0,0,.5)'; c.lineWidth=l>0?6:3; c.strokeRect(x,top(n),2*u,n*u); }
    if(lab){ c.font=`800 ${tEt}px "Segoe UI"`; const w=c.measureText(lab).width, t=w>W+30?tEt*(W+30)/w:tEt; c.font=`800 ${t}px "Segoe UI"`;
      c.fillStyle=l>0?'#d9480f':'#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lab,x+u,yb+tEt*.8); } });
  c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0,yb-H-10); c.lineTo(x0,yb); c.lineTo(x0+W+10,yb); c.stroke();
  c.restore(); return R; }
function encreDd57(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une coccinelle vue de dessus (centre x, y ; s ≈ 1 → 70 px de long ; a = l'angle) */
function coccinelleDd57E(c,x,y,s=1,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-30,15,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-6,-42); c.lineTo(-14,-54); c.moveTo(6,-42); c.lineTo(14,-54); c.stroke();
  for(const sx of [-1,1]) for(const dy of [-10,4,18]){ c.beginPath(); c.moveTo(sx*20,dy); c.lineTo(sx*36,dy+6); c.stroke(); }
  c.fillStyle='#e03131'; c.beginPath(); c.ellipse(0,4,26,32,0,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-28); c.lineTo(0,36); c.stroke();
  c.fillStyle='#212529'; for(const [dx,dy,r] of [[-13,-8,6],[13,-8,6],[-15,14,5],[15,14,5],[-7,26,4],[7,26,4]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-10,-14,5,3,-.6,0,7); c.fill(); c.restore(); }
/* Une grande feuille (centre x, y ; L = longueur ; a = l'angle) */
function feuilleDd57E(c,x,y,L,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.moveTo(-L/2,0); c.quadraticCurveTo(0,-L*.42,L/2,0); c.quadraticCurveTo(0,L*.42,-L/2,0); c.fill(); c.stroke();
  c.lineWidth=4; c.beginPath(); c.moveTo(-L/2-30,0); c.lineTo(L/2-10,0); c.stroke(); c.lineWidth=3;
  for(let k=1;k<5;k++){ const xx=-L/2+k*L/5; c.beginPath(); c.moveTo(xx,0); c.lineTo(xx+L*.09,-L*.16); c.moveTo(xx,0); c.lineTo(xx+L*.09,L*.16); c.stroke(); } c.restore(); }
/* Une loupe (centre du verre x, y ; r = rayon) */
function loupeDd57E(c,x,y,r){ c.strokeStyle='#8a5a2b'; c.lineWidth=r*.32; c.lineCap='round'; c.beginPath(); c.moveTo(x+r*.7,y+r*.7); c.lineTo(x+r*1.7,y+r*1.7); c.stroke();
  c.fillStyle='rgba(208,235,255,.35)'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=r*.16; c.stroke(); }
/* Le jardin : ciel, herbe, fleurs */
function jardinDd57E(c,T){ const g=c.createLinearGradient(0,-200,0,300); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-200,-200,1456,500);
  c.fillStyle='#8ce99a'; c.fillRect(-200,280,1456,640); c.fillStyle='#69db7c'; for(let i=0;i<30;i++){ const x=-180+i*50, h=30+(i*37)%40; c.beginPath(); c.moveTo(x,290); c.lineTo(x+10,290-h); c.lineTo(x+20,290); c.fill(); }
  for(const [x,y,coul] of [[60,330,'#ffd43b'],[980,350,'#f783ac'],[900,690,'#ffd43b'],[120,690,'#f783ac']]){ c.fillStyle=coul; for(let k=0;k<5;k++){ const a=k*1.2566+T*.2; c.beginPath(); c.arc(x+16*Math.cos(a),y+16*Math.sin(a),11,0,7); c.fill(); } c.fillStyle='#e67700'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); } }

FILMS['produire-diagramme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.905,'01-question':11.98,'01b-reponse':6.705,'02-commentaire':6.45,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCompte0=m0('compté'), tHuit0=m0('huit'), tDessine0=m0('dessine'), tBarre0=m0('barre'), tCarreau0=m0('carreau'), tDeux0=m0('deux');
  const mq=(w,k=1)=>mot('01-question',w,k), tCarreauxQ=mq('carreaux'), tBarreQ=mq('barre');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tDeuxR=mr('Deux'), tQuatreR=mr('quatre'), tSixR=mr('six'), tHuitR=mr('huit'), tQuatreR2=mr('quatre',2), tCarreauxR=mr('carreaux');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tDouzeC=mc('douze'), tCarreauxC=mc('carreaux'), tReponds=mc('Réponds');
  const finTitre=tCompte0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#c92a2a';
  /* le diagramme à gauche (x 140 → 460, y 120 → 600), les coccinelles et les calculs à droite (x 540 → 1030) */
  const DG={x0:140,yb:600,u:80,nc:4,nl:6,tEt:50};
  const diag=(c,o={})=>diagrammeDd57E(c,{...DG,barres:[['coccinelles',o.n||0,1,'#ff6b6b']],...o});
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };
  const echelle=(c,lE=0,z=1)=>etiquetteME(c,'1 carreau = 2 coccinelles',528,40,46,{coul:ROUGE,lueur:lE,z});
  /* 8 coccinelles sur deux feuilles, à droite */
  function feuilles(c,T,{n=8,x=790,y=330,s=1}={}){ feuilleDd57E(c,x,y-90*s,380*s,-.12); feuilleDd57E(c,x+10*s,y+110*s,380*s,.1);
    const P=[[-120,-100],[-40,-130],[40,-95],[120,-120],[-110,95],[-30,125],[50,100],[130,120]];
    for(let i=0;i<n;i++) coccinelleDd57E(c,x+P[i][0]*s,y+P[i][1]*s,.72*s,(i*1.3)%3-1.5+.1*Math.sin(T*2+i)); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 12 coccinelles ? */
      jardinDd57E(c,T); voile(c);
      diag(c,{n:4}); echelle(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,790,170,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tDouzeC) etiquetteME(c,'12 coccinelles',790,330,58,{z:zoom(T,tDouzeC,.45),coul:ROUGE});
      if(T>=tCarreauxC) etiquetteME(c,`? carreaux`,790,490,62,{z:zoom(T,tCarreauxC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse : la barre monte de 2 en 2 */
      const enR=T>=r; jardinDd57E(c,T); voile(c,.3);
      let n=0; if(enR){ [tDeuxR,tQuatreR,tSixR,tHuitR].forEach((t,k)=>{ if(T>=t) n=Math.max(n,k+Math.min(1,entreE(T,t,t+.35))); }); }
      const R=diag(c,{n,vide:enR?null:0,lueur:enR&&T>=tQuatreR2?{0:1}:{}}); echelle(c,!enR&&T>=tCarreauxQ?1:0);
      if(!enR&&T>=tBarreQ) rondNombreE(c,'?',R.bx(0)+DG.u,R.top(6)+60,44,{z:zoom(T,tBarreQ,.5),coul:ORANGE});
      feuilles(c,T,{x:800,y:300,s:.82});
      etiquetteME(c,'8 coccinelles',790,530,56,{coul:ROUGE});
      if(enR){ [[tDeuxR,1,'2'],[tQuatreR,2,'4'],[tSixR,3,'6'],[tHuitR,4,'8']].forEach(([t,k,s])=>{ if(T>=t+.3) encreDd57(c,s,R.bx(0)+DG.u,R.top(k)+DG.u/2,Math.min(1.1,zoom(T,t+.3,.4))*56,'#fff'); });
        if(T>=tQuatreR2) etiquetteME(c,'4 carreaux',790,632,60,{z:zoom(T,tQuatreR2,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : le jardin, les feuilles, la loupe ; puis le quadrillage et son échelle */
    jardinDd57E(c,T);
    const zQ=T>=tBarre0?Math.min(1,entreE(T,tBarre0,tBarre0+.4)):0;
    if(zQ<1){ feuilles(c,T,{x:600,y:420,s:1.25}); const a=T*.9; loupeDd57E(c,520+140*Math.cos(a),380+70*Math.sin(a),90); }
    if(T>=tHuit0&&T<tBarre0) etiquetteME(c,'8 coccinelles',528,90,64,{z:zoom(T,tHuit0,.45),coul:ROUGE});
    if(T>=tBarre0){ voile(c,.35*zQ); feuilles(c,T,{x:800,y:300,s:.82}); diag(c,{z:zoom(T,tBarre0,.45),vide:0});
      if(T>=tCarreau0) echelle(c,T<tDeux0+1.2?1:0,zoom(T,tCarreau0,.45)); etiquetteME(c,'8 coccinelles',790,530,56,{coul:ROUGE,z:zoom(T,tBarre0,.45)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de carreaux'),qd(`pour ma barre${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('2, 4, 6, 8',[tDeuxR,tQuatreR,tSixR,tHuitR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#8ce99a"/>`+
    `<rect x="40" y="30" width="250" height="240" rx="14" fill="#fffdf3"/><line x1="70" y1="230" x2="270" y2="230" stroke="#343a40" stroke-width="5"/><line x1="70" y1="50" x2="70" y2="230" stroke="#343a40" stroke-width="5"/>`+
    `<rect x="110" y="70" width="90" height="160" fill="none" stroke="#e8590c" stroke-width="5" stroke-dasharray="12 8"/>`+
    `<ellipse cx="240" cy="110" rx="26" ry="32" fill="#e03131"/><circle cx="240" cy="74" r="14" fill="#212529"/><circle cx="228" cy="104" r="6" fill="#212529"/><circle cx="252" cy="104" r="6" fill="#212529"/><circle cx="230" cy="126" r="5" fill="#212529"/><circle cx="250" cy="126" r="5" fill="#212529"/>`+
    `<text x="155" y="170" font-family="Segoe UI" font-weight="800" font-size="60" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`1 carreau = 2${NBSP}:<br>combien${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les coccinelles des feuilles',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['10',tq('B'),tq('dix')],['8',tq('C'),tq('huit')]],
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
      else if(T<com){ T>=tQuatreR2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
