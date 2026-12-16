/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 01 : « La sterne arctique » (micro entier_droite), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-droite-graduee-short.json.
   Le voyage de la sterne sur une droite graduée : 0, 20 000, 40 000, 60 000, 80 000, 5 petits espaces entre deux nombres écrits ;
   la sterne sur la 3e petite graduation après 60 000. Q : A 72 000, B 60 003, C 63 000 → A (20 000 ÷ 5 = 4 000 ; 60 000 + 3 × 4 000 = 72 000).
   À toi : une autre sterne à 52 000, combien de petites graduations après 40 000 ? Dessins propres à l'épisode (suffixe EF01). Ceinture blanche.
   ============================================================ */

/* Une étiquette à plusieurs lignes centrées */
function etiquetteLignesEF01(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Une formule dans un carton, qui se construit morceau par morceau (parts = [[t, 'texte'], …]) sans bouger : centrée sur sa largeur finale */
function formuleEF01(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0), w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]) c.fillText(p[1],xx,y+taille*.04); xx+=ws[i]; }); c.restore(); }
/* La mer : le ciel, le soleil, les vagues */
function merEF01(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,900); c.fillStyle='#ffe066'; c.beginPath(); c.arc(985,92,44,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(-200,470,1456,400); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4;
  for(let k=0;k<4;k++){ const y=510+k*55; c.beginPath(); for(let x=-40;x<=1100;x+=20) c.lineTo(x,y+6*Math.sin(x/40+T*2+k)); c.stroke(); } }
/* La STERNE : corps blanc, calotte noire, bec rouge, queue fourchue ; (x, y) = le centre du corps, s ≈ 1 → 150 px d'envergure */
function sterneEF01(c,x,y,s,T,vole=1){ c.save(); c.translate(x,y); c.scale(s,s); const a=vole?Math.sin(T*9)*.9:.2;
  c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=2;
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(-6,-4); c.lineTo(-30,-4-64*a*sg-(sg>0?0:8)); c.lineTo(22,-4); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-40,0); c.lineTo(-78,-16); c.lineTo(-58,2); c.lineTo(-80,14); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,44,15,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(42,-6,14,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(43,-9,14,Math.PI*1.05,Math.PI*2.05); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(54,-8); c.lineTo(82,-3); c.lineTo(54,0); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(48,-8,2.5,0,7); c.fill(); c.restore(); }
/* Le petit bateau, et Ti Margo dedans, jumelles au cou (dessin 2D, buste) */
function bateauEF01(c,x,y,s,T){ c.save(); c.translate(x,y+4*Math.sin(T*2)); c.scale(s,s); c.rotate(.03*Math.sin(T*2));
  const V='#7cc242', VF='#2b8a3e';
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-70,34,44,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(8,-66,14,30,0,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-14,-82,30,22,6); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(-10,-82); c.lineTo(-20,-108); c.moveTo(12,-82); c.lineTo(24,-108); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(10,-140,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-6,-170],[28,-168]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey-3,7,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(24,-134,16,.1*Math.PI,.7*Math.PI); c.stroke();
  c.fillStyle='#c92a2a'; c.strokeStyle='#7a1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-150,-40); c.lineTo(150,-40); c.lineTo(110,30); c.lineTo(-110,30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(-140,-30,280,10); c.restore(); }

FILMS['droite-graduee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.88,'01-question':17.39,'01b-reponse':15.22,'02-commentaire':10.69,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);
  const N=s=>s.replace(/ /g,NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCette0=m0('Cette'), tSterne0=m0('sterne'), tTerre0=m0('Terre'), tDroite0=m0('droite'), tKm0=m0('kilomètres');
  const mq=(w,k=1)=>mot('01-question',w,k), tDeuxQ=mq('deux'), tCinqQ=mq('cinq'), tOuQ=mq('Où');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tVingt=mr('Vingt'), tDiv=mr('divisé'), tCinq=mr('cinq'), tChaque=mr('chaque'), tGrad=mr('graduation'), tVaut=mr('vaut'),
    tQuatre=mr('quatre'), tSoix=mr('Soixante'), tPlus=mr('plus'), tTrois=mr('trois'), tFois=mr('fois'), tQuatre2=mr('quatre',2), t72=mr('soixante-douze'), tB=mr('B'), tOublie=mr('oublié');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t52C=mc('cinquante-deux'), tCombienC=mc('Combien'), t40C=mc('quarante'), tRepondsC=mc('Réponds');
  const finTitre=tCette0-.08;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  const X0=90, X1=940, YD=400;
  const panneau=c=>{ c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(20,250,1016,290,26); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer(); merEF01(c,T);
    if(T<q){ /* l'accroche : le bateau, la sterne qui passe ; puis son voyage en droite graduée */
      bateauEF01(c,250,560,1,T);
      const u=entreE(T,finTitre,tTerre0+.6), sx=-80+1100*u;
      if(T<tDroite0) sterneEF01(c,sx,250-60*Math.sin(u*Math.PI),1.2,T);
      if(T>=tSterne0&&T<tDroite0) etiquetteME(c,'une sterne',760,400,56,{z:zoom(T,tSterne0,.45),coul:BLEU});
      if(T>=tDroite0){ const z=zoom(T,tDroite0,.4); c.save(); c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(470,150,540,210,18); c.fill(); c.stroke();
        c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(500,290); c.lineTo(980,290); c.stroke();
        for(let i=0;i<=20;i++){ const h=i%5?12:22; c.lineWidth=i%5?3:5; c.beginPath(); c.moveTo(510+i*23,290-h); c.lineTo(510+i*23,290+h); c.stroke(); }
        sterneEF01(c,510+18*23,230,.55*Math.min(1,z),T); c.restore();
        etiquetteME(c,'une droite graduée',740,420,48,{z,coul:ROSE}); }
      if(T>=tKm0) etiquetteME(c,'en kilomètres',740,90,50,{z:zoom(T,tKm0,.45),coul:ORANGE});
      tab.maj(); return; }

    panneau(c);
    const enQ=T>=q&&T<r, enR=T>=r&&T<com, enC=T>=com;
    const ec={0:'0',5:N('20 000'),10:N('40 000'),15:N('60 000'),20:N('80 000')};
    const kR=enR?[tTrois,tFois,tQuatre2].filter(t=>T>=t).length:0;
    const xs=droiteNA(c,T,X0,X1,YD,20,{ecrits:ec,taille:46,
      lueurs:enC?(T>=t40C?{10:1}:{}):(enR&&T>=t72?{18:1}:{}),
      pasLueur:enQ?(i=>i>=15&&T>=tCinqQ+(i-15)*.12?.7:0):(enR?(i=>i>=15&&i<15+kR?.85:(T>=tCinq&&T<tSoix&&i>=15?.5:0)):null)});
    const repere=i=>{ c.save(); c.setLineDash([7,6]); c.strokeStyle='#ffd43b'; c.lineWidth=4; c.beginPath(); c.moveTo(xs(i),346); c.lineTo(xs(i),372); c.stroke(); c.restore(); };
    if(enC){ sterneEF01(c,xs(13),330,.8,T,0); repere(13);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,90,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=t52C) etiquetteME(c,N('52 000'),xs(13),190,54,{z:zoom(T,t52C,.45),coul:BLEU});
      if(T>=tCombienC) etiquetteLignesEF01(c,['combien de petites graduations',`après ${N('40 000')}${NBSP}?`],528,630,44,{z:zoom(T,tCombienC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    sterneEF01(c,xs(18),330,.8,T,0); repere(18);
    if(enQ){ if(T>=tCinqQ) etiquetteME(c,'5 petits espaces',700,196,50,{z:zoom(T,tCinqQ,.45),coul:ORANGE});
      if(T>=tOuQ) etiquetteME(c,`où${NBSP}?`,xs(18),610,60,{z:zoom(T,tOuQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* la réponse : le pas, puis 60 000 + 3 × 4 000 */
    formuleEF01(c,T,[[tVingt,N('20 000')],[tDiv,' ÷ '],[tCinq,'5'],[tVaut,' = '],[tQuatre,N('4 000')]],528,80,56,{coul:BLEU});
    formuleEF01(c,T,[[tSoix,N('60 000')],[tPlus,' + '],[tTrois,'3'],[tFois,' × '],[tQuatre2,N('4 000')],[t72,' = '],[t72,N('72 000')]],528,180,54,{coul:'#212529',lueur:T>=t72?1:0});
    if(T>=t72) etiquetteME(c,N('72 000 km'),xs(18)-30,605,52,{z:zoom(T,t72,.45),coul:VERT,lueur:1});
    if(T>=tB) etiquetteME(c,'✗ B, C : le pas oublié',350,605,46,{z:zoom(T,tOublie,.45)||1,coul:ROUGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Où'); const phraseQ=[qd(`Où est la sterne${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE(`1 graduation = ${N('4 000')}`,[tChaque,tGrad,tVaut,tQuatre]),phraseE(`${N('72 000')}${NBSP}km${NBSP}!`,[t72])];

  poserMiniature(outils,q-.3,`Où est<br>la sterne${NBSP}?`,ardoiseMini([[N('0 … 80 000'),'#ffd43b'],['5 petits espaces']]));
  return { clips,FIN,titre:'La sterne arctique',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[N('72 000'),tq('A',2),tq('mille')],[N('60 003'),tq('B'),tq('trois')],[N('63 000'),tq('C'),tq('mille',3)]],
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
      else if(T<com){ T>=t72?g.fier():g.montre(); }
      else if(T<f){ T<tRepondsC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
