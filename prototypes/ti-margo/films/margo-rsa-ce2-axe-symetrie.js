/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 78 : « Les ailes du papillon » (micro ce2_symetrie_axe), 15/12/2026.
   Voix : manim/voix/margo-rsa-ce2-axe-symetrie-short.json.
   Un papillon posé sur une fleur, ailes dessinées pareil des deux côtés.
   Q : où est l'axe de symétrie du papillon ? A le long de son corps, B en travers des ailes, C il n'en a pas → A (plié le long du corps : les ailes se superposent).
   À toi : une feuille ou une fleur symétrique, où est son axe ? Dessins propres à l'épisode (suffixe Ax78). Ceinture blanche.
   ============================================================ */

/* Le jardin : ciel, herbe, quelques fleurs au bord */
function jardinAx78E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,520); c.fillStyle='#8ce99a'; c.fillRect(-200,320,1456,600);
  c.fillStyle='#69db7c'; for(let k=0;k<26;k++){ const x=(k*173+40)%1100-20, y=360+(k*89)%330; c.beginPath(); c.moveTo(x,y); c.lineTo(x+8,y-26); c.lineTo(x+16,y); c.fill(); }
  const F=[[60,640,'#f783ac'],[990,620,'#ffd43b'],[120,400,'#ffa94d'],[950,390,'#da77f2']];
  F.forEach(([x,y,k])=>{ c.fillStyle=k; for(let a=0;a<5;a++){ c.beginPath(); c.arc(x+Math.cos(a*1.2566)*16,y+Math.sin(a*1.2566)*16,13,0,7); c.fill(); } c.fillStyle='#fab005'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); }); }
/* Une grande fleur (le papillon est posé dessus) : centre (x, y) */
function fleurAx78(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#2f9e44'; c.lineWidth=12; c.beginPath(); c.moveTo(0,20); c.lineTo(0,330); c.stroke();
  c.fillStyle='#40c057'; c.beginPath(); c.ellipse(-46,200,48,18,-.5,0,7); c.ellipse(46,250,48,18,.5,0,7); c.fill();
  c.fillStyle='#f06595'; for(let a=0;a<8;a++){ c.beginPath(); c.ellipse(Math.cos(a*Math.PI/4)*44,Math.sin(a*Math.PI/4)*44,34,20,a*Math.PI/4,0,7); c.fill(); }
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,0,30,0,7); c.fill(); c.restore(); }
/* LE PAPILLON, exactement symétrique par rapport à son corps (axe vertical x = cx) ; s = échelle (1 → envergure ≈ 440) ;
   bat (0 → 1) = ailes un peu refermées (vol) */
function papillonAx78(c,cx,cy,s=1,{bat=0}={}){ c.save(); c.translate(cx,cy); c.scale(s,s);
  for(const sg of [-1,1]){ c.save(); c.scale(sg*(1-.45*bat),1);
    /* aile du haut */
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(8,-14); c.bezierCurveTo(70,-170,230,-190,215,-70); c.bezierCurveTo(205,-15,110,10,8,6); c.fill();
    c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(20,-14); c.bezierCurveTo(78,-150,205,-165,192,-74); c.bezierCurveTo(182,-30,108,-6,20,-2); c.fill();
    /* aile du bas */
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(8,8); c.bezierCurveTo(120,10,190,90,140,150); c.bezierCurveTo(100,190,40,120,8,40); c.fill();
    c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(20,16); c.bezierCurveTo(112,22,168,88,130,134); c.bezierCurveTo(98,166,48,110,20,40); c.fill();
    /* les motifs : les MÊMES taches des deux côtés */
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(70,-60); c.lineTo(150,-120); c.lineTo(120,-40); c.closePath(); c.fill();
    c.fillStyle='#fff'; for(const [x,y,r] of [[188,-92,9],[176,-56,7],[150,-130,7],[122,132,8],[96,150,6]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(84,70,16,0,7); c.fill();
    c.restore(); }
  /* le corps et les antennes */
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,10,13,78,0,0,7); c.fill(); c.beginPath(); c.arc(0,-74,17,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round';
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*5,-88); c.quadraticCurveTo(sg*30,-150,sg*52,-158); c.stroke(); c.beginPath(); c.arc(sg*54,-158,8,0,7); c.fillStyle='#343a40'; c.fill(); }
  c.restore(); }
/* Une feuille d'arbre, symétrique (nervure au milieu) : centre (x, y) */
function feuilleAx78(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-150); c.bezierCurveTo(110,-90,110,70,0,140); c.bezierCurveTo(-110,70,-110,-90,0,-150); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(0,-140); c.lineTo(0,190); c.stroke();
  for(const sg of [-1,1]) for(const y0 of [-80,-20,40]){ c.beginPath(); c.moveTo(0,y0+30); c.lineTo(sg*58,y0); c.stroke(); }
  c.restore(); }
/* Une fleur vue de face, symétrique, 6 pétales : centre (x, y) */
function fleurFaceAx78(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#2f9e44'; c.lineWidth=10; c.beginPath(); c.moveTo(0,40); c.lineTo(0,190); c.stroke();
  c.fillStyle='#da77f2'; for(let a=0;a<6;a++){ const t=a*Math.PI/3-Math.PI/2; c.beginPath(); c.ellipse(Math.cos(t)*62,Math.sin(t)*62,48,28,t,0,7); c.fill(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,36,0,7); c.fill(); c.restore(); }

FILMS['axe-symetrie']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.57,'01-question':12.965,'01b-reponse':8.485,'02-commentaire':7.89,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tPap0=m0('papillon'), tAiles0=m0('ailes'), tCotes0=m0('côtés');
  const mq=(w,k=1)=>mot('01-question',w,k), tAxeQ=mq("l'axe");
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tPlie=mr('plie'), tCorps=mr('corps'), tSup=mr('superposent'), tSym=mr('symétrique');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tFeuilleC=mc('feuille'), tFleurC=mc('fleur'), tAxeC=mc('axe'), tReponds=mc('Réponds');
  const finTitre=tPap0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700';
  const CX=528, CY=330;
  const pap=(k,o={})=>papillonAx78(k,CX,CY,1,o);

  function dessiner(T){ const c=tab.c; tab.effacer();
    jardinAx78E(c);
    if(T>=com){ /* à toi : une feuille et une fleur, côte à côte ; « axe ? » */
      feuilleAx78(c,320,330,1); fleurFaceAx78(c,770,290,1.2);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,70,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tFeuilleC) etiquetteME(c,'une feuille',320,575,50,{z:zoom(T,tFeuilleC,.45),coul:VERT});
      if(T>=tFleurC) etiquetteME(c,'une fleur',770,575,50,{z:zoom(T,tFleurC,.45),coul:'#9c36b5'});
      if(T>=tAxeC) etiquetteME(c,`axe${NBSP}?`,528,300,52,{z:zoom(T,tAxeC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* le papillon en grand ; en réponse : plié le long du corps, puis il s'envole */
      /* (relecture HD) plus de grande fleur sous le papillon en question / réponse : elle passait sous les étiquettes du bas */
      if(T<r){ pap(c); if(T>=tAxeQ) etiquetteME(c,`où est l'axe${NBSP}?`,528,650,56,{z:zoom(T,tAxeQ,.45),coul:ROSE}); tab.maj(); return; }
      const p=T<tSym?douxE(entreE(T,tPlie,tSup+.3)):1-douxE(entreE(T,tSym,tSym+.6));
      if(T<tSym+.6) pliageRSA(c,CX,k=>pap(k),{p,cote:'droite'});
      else { const v=T-(tSym+.6), dy=-Math.min(90,v*60); papillonAx78(c,CX,CY+dy,1,{bat:(Math.sin(v*9)+1)/2}); }
      if(T>=tPlie&&T<tSym+.6) axeRSA(c,CX,CY-210,CX,CY+190,{u:entreE(T,tPlie,tPlie+.5),lueur:T>=tCorps?1:0});
      if(T>=tCorps&&T<tSup) etiquetteME(c,'le long du corps',528,650,54,{z:zoom(T,tCorps,.45),coul:BLEU});
      else if(T>=tSup&&T<tSym) etiquetteME(c,'✓ les ailes se superposent',528,650,50,{z:zoom(T,tSup,.45),coul:VERT});
      else if(T>=tSym) etiquetteME(c,'symétrique',528,650,60,{z:zoom(T,tSym,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* l'accroche : le papillon posé sur sa fleur ; « pareil des deux côtés » */
    fleurAx78(c,CX,CY+260,.8); papillonAx78(c,CX,CY+20,.82);
    if(T>=tPap0&&T<tCotes0) etiquetteME(c,'un papillon',528,80,56,{z:zoom(T,tPap0,.45),coul:ORANGE});
    if(T>=tAiles0){ const u=entreE(T,tAiles0,tAiles0+.5); haloRSA(c,CX-110,CY-20,60*u,1); haloRSA(c,CX+110,CY-20,60*u,1); papillonAx78(c,CX,CY+20,.82); }
    /* (re-HD) en haut, à la place de « un papillon » : en bas elle cachait la fleur où le papillon est posé */
    if(T>=tCotes0) etiquetteME(c,'pareil des 2 côtés',528,80,54,{z:zoom(T,tCotes0,.45),coul:BLEU,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("Où est l'axe"),qd('de symétrie'),qd(`du papillon${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const qr=dit('01b-reponse'); qr.jusque('le'); const rep=[qr('le long de son corps')];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#8ce99a"/>`+
    `<path d="M165 140 C135 60 60 50 68 110 C72 140 120 150 165 150 Z M165 140 C195 60 270 50 262 110 C258 140 210 150 165 150 Z" fill="#fd7e14" stroke="#212529" stroke-width="7"/>`+
    `<path d="M165 152 C120 152 92 190 112 214 C130 232 150 200 165 170 Z M165 152 C210 152 238 190 218 214 C200 232 180 200 165 170 Z" fill="#ff922b" stroke="#212529" stroke-width="7"/>`+
    `<ellipse cx="165" cy="155" rx="8" ry="46" fill="#343a40"/><line x1="165" y1="40" x2="165" y2="270" stroke="#e03131" stroke-width="6" stroke-dasharray="18 12"/></svg>`;
  poserMiniature(outils,q-.3,`Où est<br>l'axe${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les ailes du papillon',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le long<br>de son corps',tq('A'),tq('corps')],['en travers<br>des ailes',tq('B'),tq('ailes')],["il n'en a pas",tq('C'),tq('pas')]],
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
      else if(T<com){ T>=tSup?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
