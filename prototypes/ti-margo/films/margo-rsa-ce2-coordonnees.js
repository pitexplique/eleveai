/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 74 : « Le filet du but » (micro ce2_reperage_coordonnees), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-coordonnees-short.json.
   Je tire au but ; le filet devient un quadrillage (croisements numérotés 0 … 6 en bas, 0 … 5 à gauche), le coin en bas à gauche = départ.
   Q : où mon ballon a-t-il touché le filet ? A (5 ; 2), B (2 ; 5), C (5 ; 5) → A (→ 5, puis ↑ 2) ; B = tout près de la barre.
   À toi : je vise (3 ; 4), → ou ↑ d'abord ? Dessins propres à l'épisode (suffixe Co74). Ceinture blanche.
   ============================================================ */

/* Une étiquette à plusieurs lignes centrées */
function etiquetteLignesCo74(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Le terrain : ciel, pelouse rayée à partir de y = 660 */
function terrainCo74E(c){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,870);
  for(let k=0,x=-200;x<1260;k++,x+=110){ c.fillStyle=k%2?'#8ce99a':'#b2f2bb'; c.fillRect(x,660,110,300); }
  c.fillStyle='#fff'; c.fillRect(-200,656,1456,6); }
/* Le but : deux poteaux et la barre (blancs, bord sombre) ; derrière, le filet en mailles fines si filet > 0 */
function butCo74E(c,{filet=1}={}){ const xg=20, xd=640, yb=88, e=18, yS=660;
  if(filet>0){ c.save(); c.globalAlpha=filet; c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=2;
    c.beginPath(); c.rect(xg+e,yb+e,xd-xg-e,yS-yb-e); c.clip();
    for(let d=-700;d<1400;d+=34){ c.beginPath(); c.moveTo(xg+d,yb); c.lineTo(xg+d+600,yS); c.stroke(); c.beginPath(); c.moveTo(xg+d+600,yb); c.lineTo(xg+d,yS); c.stroke(); }
    c.restore(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(xg+5,yb+6,e,yS-yb); c.fillRect(xd+5,yb+6,e,yS-yb); c.fillRect(xg+5,yb+6,xd-xg+e,e);
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3;
  for(const r of [[xg,yb,e,yS-yb],[xd,yb,e,yS-yb],[xg,yb,xd-xg+e,e]]){ c.fillRect(...r); c.strokeRect(...r); } }

FILMS['coordonnees']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.87,'01-question':15.98,'01b-reponse':11.2,'02-commentaire':9.59,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTire0=m0('tire'), tBut0=m0('but'), tFilet0=m0('filet'), tQuad0=m0('quadrillage'), tTouche0=m0('touché');
  const mq=(w,k=1)=>mot('01-question',w,k), tCoinQ=mq('coin'), tGaucheQ=mq('gauche'), tOuQ=mq('où');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tCinq1=mr('cinq'), tDroite1=mr('droite'), tDeux1=mr('deux'), tHaut1=mr('haut'), tCinq2=mr('cinq',2),
    tDeuxB=mr('deux',3), tBarre=mr('barre'), tEt=mr('Et'), tButR=mr('but');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tTroisC=mc('trois'), tCompteC=mc('compte'), tHautC=mc('haut'), tReponds=mc('Réponds');
  const finTitre=tTire0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  const G={x:120,y:150,s:80,cols:6,rows:5}, XC=858;

  function dessiner(T){ const c=tab.c; tab.effacer();
    terrainCo74E(c);
    if(T>=com){ /* à toi : le filet, (3 ; 4), → ou ↑ d'abord ? — le point n'est pas montré */
      butCo74E(c,{filet:0}); quadrillageRSA(c,G);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,XC,190,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tTroisC) coupleRSA(c,3,4,XC,330,{taille:56,z:zoom(T,tTroisC,.45),lueur:1});
      if(T>=tCompteC) etiquetteLignesCo74(c,[`→ ou ↑`,`d'abord${NBSP}?`],XC,500,52,{z:zoom(T,tCompteC,.45),coul:ROSE,lueur:T>=tHautC?1:0});
      tab.maj(); return; }

    const [bx,by]=quadrillageRSA(c,G,{z:0}).xy(5,2);
    if(T>=q){ /* le ballon dans le filet, sur un croisement ; en réponse : → 5, puis ↑ 2 */
      butCo74E(c,{filet:0});
      const enR=T>=r, u=enR?Math.min(1,entreE(T,tCinq1,tDroite1+.3))+(T>=tDeux1?entreE(T,tDeux1,tHaut1+.3):0):0;
      const P2=quadrillageRSA(c,G,{depart:1,lueurX:enR&&T>=tCinq1?{5:1}:{},lueurY:enR&&T>=tDeux1?{2:1}:{}});
      if(!enR&&T>=tCoinQ&&T<tOuQ+1){ const [a,b]=P2.xy(0,0); haloRSA(c,a,b,G.s*.5,.6+.4*Math.sin((T-tCoinQ)*6)); }
      if(enR) cheminRSA(c,P2,5,2,{u,etiquettes:false,lw:10});
      if(enR&&T>=tDeuxB&&T<tEt){ /* le croisement (2 ; 5), tout près de la barre : un ballon fantôme */
        const [gx,gy]=P2.xy(2,5); c.save(); c.globalAlpha=.45; ballonFootE(c,gx,gy,26); c.restore(); choixSurDessinRSA(c,'B',gx,gy,{cote:[40,36],coul:'#868e96'}); }
      ballonFootE(c,bx,by,30);
      if(!enR){ if(T>=tGaucheQ) etiquetteLignesCo74(c,['du coin','en bas','à gauche'],XC,260,46,{z:zoom(T,tGaucheQ,.45),coul:VERT});
        if(T>=tOuQ) etiquetteME(c,`où${NBSP}?`,XC,420,64,{z:zoom(T,tOuQ,.45),coul:ROSE,lueur:1}); }
      else {
        if(T>=tCinq1) etiquetteME(c,`→${NBSP}5`,XC,200,62,{z:zoom(T,tCinq1,.45),coul:'#e8590c'});
        if(T>=tDeux1) etiquetteME(c,`↑${NBSP}2`,XC,320,62,{z:zoom(T,tDeux1,.45),coul:BLEU});
        if(T>=tCinq2) coupleRSA(c,5,2,XC,450,{taille:58,z:zoom(T,tCinq2,.45),lueur:1});
        if(T>=tBarre&&T<tEt) etiquetteLignesCo74(c,[`B${NBSP}: tout près`,'de la barre'],XC,570,40,{z:zoom(T,tBarre,.45),coul:ROUGE});
        if(T>=tButR) etiquetteME(c,`BUT${NBSP}!`,XC,575,72,{z:zoom(T,tButR,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : le but et son filet ; le ballon part et touche le filet ; le filet devient un quadrillage, le coin s'éclaire */
    const qz=T>=tQuad0?zoom(T,tQuad0,.6):0;
    butCo74E(c,{filet:1-Math.min(1,qz)});
    if(qz>0) quadrillageRSA(c,G,{z:qz,nombres:false,depart:entreE(T,tQuad0+.6,tQuad0+1.2)});
    const v=entreE(T,tBut0-.3,tBut0+.5), e=douxE(v);
    if(T>=finTitre){ const x=380+(bx-380)*e, y=700+(by-700)*e-120*Math.sin(Math.PI*e); ballonFootE(c,x,y,48-18*e);
      if(v>=1&&T<tBut0+1.2){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=5; const k=entreE(T,tBut0+.5,tBut0+1.2);
        for(let i=0;i<3;i++){ c.globalAlpha=1-k; c.beginPath(); c.arc(bx,by,38+i*16+k*30,0,7); c.stroke(); } c.globalAlpha=1; } }
    if(T>=tFilet0) etiquetteME(c,'le filet',XC,220,54,{z:zoom(T,tFilet0,.45),coul:BLEU});
    if(T>=tQuad0) etiquetteME(c,'quadrillage',XC,350,46,{z:zoom(T,tQuad0,.45),coul:ORANGE,lueur:1});
    if(T>=tTouche0) etiquetteME(c,`où${NBSP}?`,XC,490,60,{z:zoom(T,tTouche0,.45),coul:ROSE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('où'); const phraseQ=[qd('Où mon ballon a-t-il'),qd(`touché le filet${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE(`(5${NBSP};${NBSP}2)`,[tCinq2])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#a5d8ff"/>`+
    `<rect x="30" y="30" width="16" height="250" fill="#fff" stroke="#495057" stroke-width="3"/><rect x="284" y="30" width="16" height="250" fill="#fff" stroke="#495057" stroke-width="3"/><rect x="30" y="30" width="270" height="16" fill="#fff" stroke="#495057" stroke-width="3"/>`+
    `<g stroke="#868e96" stroke-width="3">`+[0,1,2,3,4,5].map(i=>`<line x1="${66+i*40}" y1="66" x2="${66+i*40}" y2="266"/>`).join('')+[0,1,2,3,4,5].map(j=>`<line x1="66" y1="${66+j*40}" x2="266" y2="${66+j*40}"/>`).join('')+`</g>`+
    `<circle cx="226" cy="186" r="20" fill="#fff" stroke="#212529" stroke-width="4"/><circle cx="66" cy="266" r="9" fill="#2f9e44"/></svg>`;
  poserMiniature(outils,q-.3,`Où est<br>le ballon${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le filet du but',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`(5${NBSP};${NBSP}2)`,tq('A',2),tq('deux')],[`(2${NBSP};${NBSP}5)`,tq('B'),tq('cinq',2)],[`(5${NBSP};${NBSP}5)`,tq('C'),tq('cinq',4)]],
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
      else if(T<com){ T>=tButR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
