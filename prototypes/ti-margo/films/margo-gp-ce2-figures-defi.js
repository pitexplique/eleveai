/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 73 : « Le tapis de gym plié » (micro ce2_figure_defi), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-figures-defi-short.json.
   Mon tapis de gym est un carré (codé) ; je le plie en deux, d'un coin au coin opposé.
   Quelle forme ? A un rectangle, B un triangle rectangle, C un carré plus petit → B (3 côtés, un angle droit du carré).
   À toi : plié du milieu d'un côté au milieu du côté d'en face ? Dessins propres à l'épisode (suffixe Gp73). Ceinture blanche.
   ============================================================ */

/* La salle de gym : mur clair, espalier, parquet */
function gymGp73E(c){ c.fillStyle='#e7f5ff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#d9a066'; c.fillRect(-200,150,1456,770);
  c.strokeStyle='#b07a3f'; c.lineWidth=3; for(let y=190;y<760;y+=60){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=10; for(const x of [880,1000]){ c.beginPath(); c.moveTo(x,-20); c.lineTo(x,150); c.stroke(); }
  for(let y=10;y<150;y+=30){ c.beginPath(); c.moveTo(880,y); c.lineTo(1000,y); c.stroke(); } }
/* Petits traits de même longueur au milieu d'un côté */
function traitsGp73E(c,A,B,n,{t=24,ecart=16,coul='#e03131',lw=8,u=1}={}){ if(!(u>0)||!n) return;
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-nx*t,y-ny*t); c.lineTo(x+nx*t,y+ny*t); c.stroke(); }
  c.restore(); }
/* Le tapis : un polygone bleu épais, couture claire */
function tapisGp73E(c,pts,{coul='#1c7ed6',dessous=false}={}){ c.save(); const ch=()=>{ c.beginPath(); c.moveTo(...pts[0]); for(const p of pts.slice(1)) c.lineTo(...p); c.closePath(); };
  c.translate(8,10); ch(); c.fillStyle='rgba(0,0,0,.2)'; c.fill(); c.translate(-8,-10);
  ch(); c.fillStyle=dessous?'#1864ab':coul; c.fill(); c.strokeStyle='#0b3d6e'; c.lineWidth=9; c.lineJoin='round'; c.stroke(); c.restore(); }

FILMS['figures-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.57,'01-question':13.985,'01b-reponse':6.57,'02-commentaire':10.025,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTapis0=m0('tapis'), tCarre0=m0('carré'), tPlie0=m0('plie'), tCoin0=m0('coin'), tOppose0=m0('opposé');
  const mq=(w,k=1)=>mot('01-question',w,k), tFormeQ=mq('forme'), tPlieQ=mq('plié');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTroisR=mr('Trois'), tCotesR=mr('côtés'), tAngleR=mr('angle'), tDroitR=mr('droit'), tTriR=mr('triangle');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tMilieuC=mc('milieu'), tFaceC=mc('face'), tFormeC=mc('forme'), tReponds=mc('Réponds');
  const finTitre=tTapis0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  /* le tapis carré : HG, HD, BD, BG */
  const HG=[358,215], HD=[698,215], BD=[698,555], BG=[358,555], SQ=[HG,HD,BD,BG];
  const codes=(u=1,l=0)=>{ for(let i=0;i<4;i++) codeFA(c0(),SQ[i],SQ[(i+3)%4],SQ[(i+1)%4],{t:40,lw:7,u,lueur:l}); };
  let C0=null; const c0=()=>C0;
  const cotes=(u=1)=>{ for(let i=0;i<4;i++) traitsGp73E(c0(),SQ[i],SQ[(i+1)%4],1,{t:24,u}); };

  function dessiner(T){ const c=tab.c; C0=c; tab.effacer();
    gymGp73E(c);
    if(T>=com){ /* à toi : plié du milieu d'un côté au milieu du côté d'en face */
      tapisGp73E(c,SQ); codes(); cotes();
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,80,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tMilieuC){ const u=entreE(T,tMilieuC,tFaceC+.3), M1=[HG[0],(HG[1]+BG[1])/2], M2=[HD[0],(HD[1]+BD[1])/2];
        c.fillStyle=ROUGE; c.beginPath(); c.arc(...M1,12,0,7); c.fill(); if(T>=tFaceC){ c.beginPath(); c.arc(...M2,12,0,7); c.fill(); }
        c.strokeStyle='#ffd43b'; c.lineWidth=9; c.setLineDash([24,16]); c.beginPath(); c.moveTo(...M1); c.lineTo(M1[0]+(M2[0]-M1[0])*u,M1[1]); c.stroke(); c.setLineDash([]); }
      if(T>=tFormeC) etiquetteME(c,`quelle forme${NBSP}?`,528,645,58,{z:zoom(T,tFormeC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* le tapis se plie le long de la diagonale : le coin HD vient sur le coin BG */
      const enR=T>=r, u=enR?1:(T>=tPlieQ?douxE(entreE(T,tPlieQ,tPlieQ+1.6)):0);
      const X=[HD[0]+(BG[0]-HD[0])*u,HD[1]+(BG[1]-HD[1])*u];
      tapisGp73E(c,[HG,BD,BG]);
      if(u<1) tapisGp73E(c,[HG,X,BD],{dessous:u>.5});
      if(!enR){ if(u<.05){ codes(); cotes(); } else codeFA(c,BG,HG,BD,{t:40,lw:7});
        c.strokeStyle='#ffd43b'; c.lineWidth=7; c.setLineDash([20,14]); c.beginPath(); c.moveTo(...HG); c.lineTo(...BD); c.stroke(); c.setLineDash([]);
        if(T>=tFormeQ) etiquetteME(c,`quelle forme${NBSP}?`,528,660,56,{z:zoom(T,tFormeQ,.45),coul:ROSE}); }
      else { const v=T>=tCotesR?1:0;
        figureFA(c,[HG,BD,BG],{coul:null,trait:'#0b3d6e',lw:9,lueurCotes:{0:v,1:v,2:v},ombre:false});
        if(T>=tTroisR) etiquetteME(c,'3 côtés',528,105,58,{z:zoom(T,tTroisR,.45),coul:BLEU});
        if(T>=tAngleR) codeFA(c,BG,HG,BD,{t:52,lw:8,lueur:1});
        if(T>=tDroitR) etiquetteME(c,'un angle droit',528,645,58,{z:zoom(T,tDroitR,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : le tapis carré, codé ; puis la diagonale du pli */
    tapisGp73E(c,SQ); if(T>=tCarre0){ codes(entreE(T,tCarre0,tCarre0+.6)); cotes(entreE(T,tCarre0,tCarre0+.6)); }
    if(T>=tCarre0) etiquetteME(c,'un carré',528,90,60,{z:zoom(T,tCarre0,.45),coul:ORANGE});
    if(T>=tCoin0){ const u=entreE(T,tCoin0,tOppose0+.4); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.setLineDash([24,16]); c.beginPath(); c.moveTo(...HG); c.lineTo(HG[0]+(BD[0]-HG[0])*u,HG[1]+(BD[1]-HG[1])*u); c.stroke(); c.setLineDash([]); }
    if(T>=tPlie0) etiquetteME(c,'je le plie en deux',528,648,54,{z:zoom(T,tPlie0,.45),coul:BLEU,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quelle forme a'),qd(`mon tapis plié${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('un triangle rectangle',[mr('un',2),tTriR,mr('rectangle')])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d9a066"/>`+
    `<polygon points="70,50 260,240 70,240" fill="#1c7ed6" stroke="#0b3d6e" stroke-width="8"/><polyline points="70,200 110,200 110,240" fill="none" stroke="#e03131" stroke-width="7"/>`+
    `<text x="200" y="120" font-family="Segoe UI" font-weight="800" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Le tapis<br>plié${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le tapis de gym plié',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un rectangle',tq('A'),tq('rectangle')],['un triangle<br>rectangle',tq('B'),tq('rectangle',2)],['un carré<br>plus petit',tq('C'),tq('petit')]],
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
      else if(T<com){ T>=tDroitR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
