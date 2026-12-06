/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 03 : « Ma maison dessinée » (micro ce1_figure_decrire), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-decrire-short.json.
   Dans mon cahier : une maison, un carré avec un toit en triangle ; je repasse le TOUR en rouge (le trait du haut du carré reste gris, dedans).
   Q : combien de sommets a le tour rouge ? A 7, B 5, C 6 → B. Réponse : un doigt fait le tour, les coins s'éclairent 1 → 5 ; le trait gris clignote.
   Commentaire : et combien de côtés a ce tour rouge ?
   Dessins communs : figureFA (margo-dessins-ce1-figures.js). Ceinture blanche.
   ============================================================ */

/* Le cahier de Ti Margo, ouvert : page à petits carreaux bleus, marge rouge, spirale */
function cahierFa3E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(52,22,966,690,18); c.fill();
  c.fillStyle='#fffdf7'; c.beginPath(); c.roundRect(40,12,966,690,18); c.fill();
  c.strokeStyle='rgba(116,192,252,.45)'; c.lineWidth=2; for(let x=70;x<1000;x+=36){ c.beginPath(); c.moveTo(x,20); c.lineTo(x,696); c.stroke(); }
  for(let y=40;y<700;y+=36){ c.beginPath(); c.moveTo(44,y); c.lineTo(1002,y); c.stroke(); }
  c.strokeStyle='rgba(240,62,62,.55)'; c.lineWidth=3; c.beginPath(); c.moveTo(150,14); c.lineTo(150,700); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=6; for(let y=50;y<700;y+=58){ c.beginPath(); c.ellipse(40,y,16,10,0,0,7); c.stroke(); } }
/* Un point au bout d'un chemin (pts fermé) à la fraction u du tour (0 → 1) */
function pointTourFa3E(pts,u){ const n=pts.length, L=[]; let tot=0;
  for(let i=0;i<n;i++){ const a=pts[i], b=pts[(i+1)%n]; L.push(Math.hypot(b[0]-a[0],b[1]-a[1])); tot+=L[i]; }
  let r=tot*Math.max(0,Math.min(1,u)); for(let i=0;i<n;i++){ if(r<=L[i]||i===n-1){ const a=pts[i], b=pts[(i+1)%n], f=Math.min(1,r/L[i]); return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]; } r-=L[i]; }
  return pts[0]; }
/* Le crayon rouge, sa mine posée en (x, y) */
function crayonRougeFa3E(c,x,y,{a=-.75,z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(30,-6,230,26);
  c.fillStyle='#f1c08a'; c.beginPath(); c.moveTo(0,0); c.lineTo(48,-16); c.lineTo(48,16); c.closePath(); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(0,0); c.lineTo(16,-5.5); c.lineTo(16,5.5); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.fillRect(48,-16,190,32); c.fillStyle='#ff8787'; c.fillRect(48,-16,190,9);
  c.fillStyle='#adb5bd'; c.fillRect(238,-16,22,32); c.fillStyle='#f783ac'; c.beginPath(); c.roundRect(258,-16,24,32,8); c.fill();
  c.restore(); }
/* Le doigt de Ti Margo (vert), qui POINTE vers « ang » (radians, canvas), le bout en (x, y) */
function doigtFa3E(c,x,y,ang,{s=1,z=1}={}){ if(z<=0) return; const k=s*Math.min(1.1,z); c.save(); c.translate(x,y); c.rotate(ang); c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(-80,14,70,30,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-190,-28,70,56,14); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-136,-34,76,68,28); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-74,-13,74,26,13); c.fill(); c.stroke();
  c.fillStyle='#d3f9d8'; c.beginPath(); c.arc(-10,0,7,0,7); c.fill();
  c.restore(); }

FILMS['decrire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.63,'01-question':11.23,'01b-reponse':9.96,'02-commentaire':7.285,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} #carte #cq[style*="64px"]{font-size:45px!important;margin-bottom:22px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai0=m0("J'ai"), tMaison0=m0('maison'), tCarre0=m0('carré'), tTri0=m0('triangle'), tRepasse0=m0('repasse'), tRouge0=m0('rouge');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tFaisR=mr('fais'), tCompte=[mr('un'),mr('deux'),mr('trois'),mr('quatre'),mr('cinq')],
    tTraitR=mr('trait'), tPasR=mr('pas');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCotesC=mc('côtés'), tDis=mc('Dis-le');
  const finTitre=tJai0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#e03131';
  /* la maison : un carré (330 → 690, 285 → 645) et un toit en triangle (sommet en 510, 75) */
  const CARRE=[[330,285],[690,285],[690,645],[330,645]], TOIT=[[690,285],[510,75],[330,285]];
  /* le TOUR rouge : 5 coins, dans l'ordre du comptage (en bas à gauche, en bas à droite, haut droit du mur, haut du toit, haut gauche du mur) */
  const TOUR=[[330,645],[690,645],[690,285],[510,75],[330,285]];
  const [GX,GY]=centreFA(TOUR);
  /* où écrire les numéros 1 → 5 : à gauche du 1, à droite du 2, dehors pour 3 et 5, à droite de la pointe du toit pour 4 */
  const NUM_TOUR=[[280,640],[740,640],[728,262],[570,54],[292,262]];

  /* la maison au crayon gris (zs, zt = tracé du carré, du toit), puis le tour rouge (u) ; gris = clignotement du trait du dedans */
  function maison(c,{us=1,ut=1,u=1,lueurS={},numS={},gris=0,terne=0}={}){
    figureFA(c,CARRE,{coul:'#fff3bf',trait:'#495057',lw:10,u:us,ombre:false});
    figureFA(c,TOIT,{coul:'#ffd8a8',trait:'#495057',lw:10,u:ut,ombre:false});
    if(gris>0){ const a=.5+.5*Math.sin(gris*12); c.strokeStyle=`rgba(255,212,59,${.85*a})`; c.lineWidth=28; c.lineCap='round';
      c.beginPath(); c.moveTo(330,285); c.lineTo(690,285); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.moveTo(330,285); c.lineTo(690,285); c.stroke(); }
    if(terne>0){ c.strokeStyle=`rgba(255,253,247,${.6*terne})`; c.lineWidth=12; c.beginPath(); c.moveTo(337,285); c.lineTo(683,285); c.stroke(); }
    figureFA(c,TOUR,{coul:null,trait:ROUGE,lw:13,u,lueurSommets:lueurS});
    /* les numéros des coins, posés À CÔTÉ des sommets (pas dans l'axe du centre) : ils restent tous dans la feuille */
    c.font='900 44px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle';
    for(const [i,v] of Object.entries(numS)){ if(!(v>0)) continue; const [px,py]=NUM_TOUR[+i], s=Math.min(1.15,v); c.save(); c.translate(px,py); c.scale(s,s);
      c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(0,0,44*.72,0,7); c.fill(); c.fillStyle=FA_ROUGE; c.fillText(String(+i+1),0,44*.04); c.restore(); } }

  function dessiner(T){ const c=tab.c; tab.effacer(); cahierFa3E(c);
    if(T>=com){ /* à toi : et combien de CÔTÉS a ce tour rouge ? */
      maison(c,{terne:1});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,80,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tCotesC) etiquetteME(c,`côtés${NBSP}?`,860,200,62,{z:zoom(T,tCotesC,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=q){ /* le tour rouge en grand ; puis le doigt fait le tour en comptant les coins */
      const enR=T>=r, lu={}, nu={};
      if(enR) tCompte.forEach((t,i)=>{ if(T>=t){ lu[i]=T<tTraitR?Math.min(1,entreE(T,t,t+.2)):.4; nu[i]=zoom(T,t,.5); } });
      maison(c,{lueurS:lu,numS:nu,gris:enR&&T>=tTraitR?T:0});
      if(!enR&&T>=tCombienQ) rondNombreE(c,'?',900,90,48,{z:zoom(T,tCombienQ,.5),coul:ORANGE});
      if(enR&&T>=tFaisR&&T<tTraitR-.1){ /* le doigt : il attend au coin 1, puis glisse de coin en coin au fil du comptage */
        let s=0; for(let i=0;i<4;i++) if(T>=tCompte[i]) s=i+(T>=tCompte[i+1]?1:douxE(entreE(T,tCompte[i+1]-.32,tCompte[i+1])));
        const i=Math.min(4,Math.floor(s)), fr=s-i, a=TOUR[i], b=TOUR[(i+1)%5], p=[a[0]+(b[0]-a[0])*fr,a[1]+(b[1]-a[1])*fr];
        doigtFa3E(c,p[0],p[1],Math.atan2(p[1]-GY,p[0]-GX),{s:.95,z:zoom(T,tFaisR,.4)}); }
      if(enR&&T>=tPasR){ /* DANS le carré, juste sous le trait gris, avec une petite flèche vers lui */
        const z=zoom(T,tPasR,.45); c.save(); c.globalAlpha=Math.min(1,z); c.strokeStyle=ROSE; c.fillStyle=ROSE; c.lineWidth=6; c.lineCap='round';
        c.beginPath(); c.moveTo(510,338); c.lineTo(510,308); c.stroke(); c.beginPath(); c.moveTo(510,298); c.lineTo(498,316); c.lineTo(522,316); c.closePath(); c.fill(); c.restore();
        etiquetteME(c,'pas sur le tour',510,375,42,{z,coul:ROSE}); }
      tab.maj(); return; }

    /* l'accroche : le carré, puis le toit, puis je repasse le tour en rouge */
    if(T<finTitre){ tab.maj(); return; }
    const us=entreE(T,tCarre0-.15,tCarre0+.75), ut=entreE(T,tTri0-.15,tTri0+.75), u=douxE(entreE(T,tRepasse0,tRouge0+1));
    maison(c,{us,ut,u});
    if(T>=tCarre0&&T<tRepasse0) etiquetteME(c,'un carré',510,465,56,{z:zoom(T,tCarre0,.45),coul:BLEU});
    if(T>=tTri0&&T<tRepasse0) etiquetteME(c,'un triangle',830,170,50,{z:zoom(T,tTri0,.45),coul:ORANGE});
    if(T>=tRepasse0-.4){ const p=pointTourFa3E(TOUR,u); crayonRougeFa3E(c,p[0],p[1],{z:zoom(T,tRepasse0-.4,.35)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de sommets'),qd(`a le tour rouge${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Je fais le tour'),rd(`en comptant les coins${NBSP}:`),rd('un, deux, trois,'),rd('quatre, cinq.'),rd('Le trait gris'),rd(`n'est pas sur le tour${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fffdf7"/>`+
    `<polygon points="70,270 230,270 230,130 150,30 70,130" fill="#fff3bf" stroke="#e03131" stroke-width="10" stroke-linejoin="round"/>`+
    `<line x1="70" y1="130" x2="230" y2="130" stroke="#868e96" stroke-width="6"/>`+
    `<text x="285" y="120" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de sommets&nbsp;?',miniC);
  return { clips,FIN,titre:'Ma maison dessinée',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['7',tq('A'),tq('sept')],['5',tq('B'),tq('cinq')],['6',tq('C'),tq('six')]],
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
      else if(T<com){ T>=tCompte[4]?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
