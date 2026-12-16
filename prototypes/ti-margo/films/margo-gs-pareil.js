/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 05 : « Les baleines et les poissons » (notion « Comparer des quantités »,
   micro gs_quantite_meme_nombre), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-pareil-short.json.
   Quatre baleines écartées sur toute la largeur, quatre petits poissons serrés. Q : plus de baleines, plus de poissons,
   ou le même nombre ? A baleine, B poisson, C deux mains qui tapent → C.
   Réponse : on compte les baleines (bulle au-dessus d'elles), puis les poissons (leur bulle) ; chaque poisson nage
   devant une baleine. Parents : cinq grosses pommes, cinq grains de raisin serrés. Ceinture jaune. Compte à rebours 10 s.
   Rien à lire sauf les chiffres.
   ============================================================ */

FILMS['pareil']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.05,'01-question':23.71,'01b-reponse':31.79,'02-commentaire':11.77,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRegarde0=m0('Regarde'), tMer0=m0('mer'), tBaleines0=m0('baleines'), tPoissons0=m0('poissons');
  const mq=(w,k=1)=>mot('01-question',w,k), tYQ=mq('Y'), tNombreQ=mq('nombre'), tTapeQ=mq('tape');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tQuatreB=mr('quatre',3), tQuatreP=mr('quatre',4), tMeme=mr('même'), tCompteUne=mr('compte',3);
  /* le compte : « Une. Et encore une, ça fait deux… » (baleines), puis « Un. Et encore un… » (poissons) */
  const NBf=['une','deux','trois','quatre'], NBm=['un','deux','trois','quatre'];
  const ditsB=NBf.map((w,k)=>mr(w,1)), touchB=ditsB.map((t,k)=>k===0?t-.55:mr('encore',k));
  const ditsP=NBm.map((w,k)=>mr(w,k===0?1:2)), touchP=ditsP.map((t,k)=>k===0?t-.55:mr('encore',k+3));
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tPosez=mc('posez'), tCinq1=mc('cinq'), tPommes=mc('pommes'), tCinq2=mc('cinq',2), tRaisin=mc('raisin'), tDemandez=mc('Demandez-lui'), tEcrivez=mc('Écrivez');
  const finTitre=tRegarde0-.3;

  /* ---------- dessins locaux (suffixe PA) ---------- */
  function merPA(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,70,46,0,7); c.fill();
    const g=c.createLinearGradient(0,170,0,720); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#1864ab'); c.fillStyle=g; c.fillRect(-200,170,1456,700);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4;
    for(let k=0;k<4;k++){ const y=200+k*130; c.beginPath(); for(let x=-40;x<=1100;x+=20){ const yy=y+7*Math.sin(x/55+T*1.4+k); x===-40?c.moveTo(x,yy):c.lineTo(x,yy); } c.stroke(); } }
  /* une baleine : (x, y) = le centre du corps ; souffle (0 → 1) = le jet d'eau */
  function baleinePA(c,x,y,s=1,{lueur=0,souffle=0,T=0}={}){ c.save(); c.translate(x,y+4*Math.sin(T*1.3+x)); c.scale(s,s*1.2);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,0,128,72,0,0,7); c.fill(); }
    if(souffle>0){ c.strokeStyle=`rgba(255,255,255,${.9*souffle})`; c.lineWidth=7; c.lineCap='round';
      for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(30,-48); c.quadraticCurveTo(30+a*30,-48-60*souffle,30+a*55,-60-75*souffle); c.stroke(); } c.lineCap='butt'; }
    c.fillStyle='#364fc7'; c.strokeStyle='#1c2a6b'; c.lineWidth=4;
    c.beginPath(); c.moveTo(-88,-6); c.lineTo(-130,-40); c.lineTo(-118,0); c.lineTo(-130,38); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,0,98,50,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#dbe4ff'; c.beginPath(); c.ellipse(10,24,78,22,0,0,Math.PI); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(58,-6,10,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(60,-6,5,0,7); c.fill();
    c.strokeStyle='#1c2a6b'; c.lineWidth=3; c.beginPath(); c.arc(70,12,16,.2,1.4); c.stroke(); c.restore(); }
  /* un petit poisson : (x, y) = le centre ; dir = 1 tourné à droite */
  function poissonPA(c,x,y,s=1,coul='#ff922b',{lueur=0,dir=1}={}){ c.save(); c.translate(x,y); c.scale(s*dir,s);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,0,52,36,0,0,7); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='#a14a00'; c.lineWidth=3;
    c.beginPath(); c.moveTo(-26,0); c.lineTo(-46,-17); c.lineTo(-46,17); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,0,32,19,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(16,-4,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(17,-4,3,0,7); c.fill(); c.restore(); }
  function raisinPA(c,x,y,r=20,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
    const g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r); g.addColorStop(0,'#d0bfff'); g.addColorStop(1,'#7048e8');
    c.fillStyle=g; c.strokeStyle='#5f3dc4'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }

  /* les baleines écartées, les poissons serrés ; les places des poissons devant les baleines */
  const BAL=[[142,300],[402,300],[662,300],[922,300]], SB=1, SP=1.9 /* grands dessins */;
  const POI=[[436,552],[436,660],[612,552],[612,660]], DEV=[[154,610],[416,610],[678,610],[940,610]];
  const BULB=[467,86], BULP=[868,600], BULPF=[532,450];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : cinq grosses pommes écartées, cinq grains de raisin serrés ; « ? » */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120);
      c.fillStyle='#ffc9c9'; c.fillRect(-200,180,1456,600); c.fillStyle='rgba(255,255,255,.5)';
      for(let k=0;k<14;k++) c.fillRect(-40+k*80,180,40,600);
      if(T>=tPosez) [104,316,528,740,952].forEach((x,k)=>pommeE(c,x,300,84,Math.min(1.08,zoom(T,tPosez+k*.12,.4)),T>=tCinq1&&T<tPommes+1?.8:0));
      if(T>=tCinq1) bulleNbGS(c,528,88,5,{r:66,z:zoom(T,tCinq1,.45)});
      if(T>=tCinq2) [[432,545],[528,540],[624,545],[480,630],[576,630]].forEach(([x,y],k)=>raisinPA(c,x,y,44,{lueur:T<tRaisin+1?.8:0}));
      if(T>=tCinq2) bulleNbGS(c,240,585,5,{r:62,z:zoom(T,tCinq2,.45)});
      if(T>=tDemandez) etiquetteME(c,'?',850,585,130,{z:zoom(T,tDemandez,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    merPA(c,T);
    if(T<q){ /* l'accroche : les baleines soufflent, puis les petits poissons passent */
      if(T>=tBaleines0) BAL.forEach(([x,y],i)=>{ const z=zoom(T,tBaleines0+i*.18,.4); if(z>0) baleinePA(c,x,y,SB*Math.min(1.05,z),{T,souffle:Math.max(0,Math.sin((T-tBaleines0)*1.6+i))}); });
      if(T>=tPoissons0-.2){ const u=douxE(entreE(T,tPoissons0-.2,tPoissons0+1.2)); POI.forEach(([x,y],i)=>poissonPA(c,x-800*(1-u),y,SP)); }
      tab.maj(); return; }
    /* la question et la réponse */
    const enR=T>=r, nB=enR?nbDitGS(T,ditsB):0, nP=enR?nbDitGS(T,ditsP):0;
    const nage=enR?douxE(entreE(T,tQuatreB,tQuatreP+.9)):0;
    BAL.forEach(([x,y],i)=>{ const compte=enR&&T>=ditsB[i];
      baleinePA(c,x,y,SB,{T,souffle:enR&&T>=ditsB[i]&&T<ditsB[i]+.9?1:0,lueur:enR&&T>=tMeme?1:(compte&&T<tCompteUne?.35:0)});
      if(enR&&T>=touchB[i]-.05&&T<touchB[i]+.55) mainToucheGS(c,x+10,y-40,1); });
    POI.forEach(([x,y],i)=>{ const [dx,dy]=DEV[i], px=x+(dx-x)*nage, py=y+(dy-y)*nage;
      poissonPA(c,px,py,SP,'#ff922b',{lueur:enR&&T>=tMeme?1:(enR&&T>=ditsP[i]&&T<tQuatreB?.35:0)});
      if(enR&&T>=touchP[i]-.05&&T<touchP[i]+.55) mainToucheGS(c,x+4,y-18,1); });
    if(nB) bulleNbGS(c,BULB[0]+65*nage,BULB[1],nB,{r:62,z:zoom(T,ditsB[nB-1],.45),lueur:T>=tQuatreB?1:0});
    if(nP) bulleNbGS(c,BULP[0]+(BULPF[0]-BULP[0])*nage,BULP[1]+(BULPF[1]-BULP[1])*nage,nP,{r:60,z:zoom(T,ditsP[nP-1],.45),lueur:T>=tQuatreP?1:0});
    tab.maj();
  }

  /* les choix en dessins : la baleine, le poisson, deux mains qui tapent (le même nombre) */
  const svgBal=`<svg width="130" height="80" viewBox="0 0 130 80" style="vertical-align:middle"><path d="M22 40 L2 20 L8 40 L2 60 Z" fill="#364fc7" stroke="#1c2a6b" stroke-width="3"/><ellipse cx="68" cy="42" rx="50" ry="27" fill="#364fc7" stroke="#1c2a6b" stroke-width="3"/><path d="M28 54 Q68 74 110 52" fill="#dbe4ff"/><circle cx="98" cy="38" r="5" fill="#fff"/><circle cx="99" cy="38" r="2.6" fill="#212529"/><path d="M82 15 Q80 4 72 2 M82 15 Q84 4 92 2" stroke="#74c0fc" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  const svgPoi=`<svg width="110" height="70" viewBox="0 0 110 70" style="vertical-align:middle"><path d="M30 35 L6 14 L6 56 Z" fill="#ff922b" stroke="#a14a00" stroke-width="3"/><ellipse cx="62" cy="35" rx="38" ry="23" fill="#ff922b" stroke="#a14a00" stroke-width="3"/><circle cx="82" cy="30" r="6" fill="#fff"/><circle cx="83" cy="30" r="3" fill="#212529"/></svg>`;
  const svgTape=`<svg width="120" height="88" viewBox="0 0 120 88" style="vertical-align:middle"><g stroke="#ffd43b" stroke-width="5" stroke-linecap="round"><path d="M60 4 V16"/><path d="M34 10 L42 20"/><path d="M86 10 L78 20"/></g>`+
    `<g transform="translate(56 50) rotate(-18)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g>`+
    `<g transform="translate(64 50) rotate(18) scale(-1 1)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g></svg>`;

  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#1c7ed6"/><rect width="330" height="70" rx="24" fill="#d0ebff"/>`+
    `<g transform="translate(150 140) scale(1.35)"><path d="M-40 0 L-62 -18 L-56 0 L-62 18 Z" fill="#364fc7"/><ellipse rx="48" ry="25" fill="#364fc7" stroke="#1c2a6b" stroke-width="3"/><circle cx="28" cy="-4" r="5" fill="#fff"/><path d="M14 -24 Q12 -40 4 -44 M14 -24 Q16 -40 24 -44" stroke="#fff" stroke-width="4" fill="none"/></g>`+
    [[90,250],[140,240],[190,255],[240,245]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-14 0 L-26 -10 L-26 10 Z" fill="#ff922b"/><ellipse rx="18" ry="11" fill="#ff922b" stroke="#a14a00" stroke-width="2"/></g>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Où y en a-t-il<br>le${NBSP}plus${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les baleines et les poissons',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:2,tBon:tC-r,
      phrase:[phraseP('🐋 🐟 ?',[tYQ,tNombreQ])],pause:[phraseP('👏',[tTapeQ])],
      choix:[[svgBal,tq('A'),tq('baleine')],[svgPoi,tq('B'),tq('poisson',2)],[svgTape,tq('C'),tq('tapent')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[phraseP('4 🐋 4 🐟',[tQuatreB,tQuatreP])],suite:[] },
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
      else if(T<com){ T>=tMeme?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
