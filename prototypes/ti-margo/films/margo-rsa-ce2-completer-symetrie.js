/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 79 : « Le logo du maillot » (micro ce2_symetrie_completer), 15/12/2026.
   Voix : manim/voix/margo-rsa-ce2-completer-symetrie-short.json.
   Au vestiaire, Ti Margo dessine le logo de son club sur un quadrillage : une moitié d'étoile à gauche d'un axe vertical.
   Q : la pointe du haut touche l'axe, où est son reflet ? A à 1 carreau à droite, B sur l'axe au même endroit, C à 2 carreaux → B (0 carreau → 0 carreau).
   À toi : le logo de ton club préféré, symétrique ? Dessins propres à l'épisode (suffixe Cs79). Ceinture blanche.
   ============================================================ */

/* Le vestiaire : mur carrelé, casiers, banc */
function vestiaireCs79E(c){ c.fillStyle='#e7f5ff'; c.fillRect(-200,-200,1456,1120);
  c.strokeStyle='#d0ebff'; c.lineWidth=2; for(let x=-200;x<1260;x+=48){ c.beginPath(); c.moveTo(x,-200); c.lineTo(x,920); c.stroke(); } for(let y=-200;y<920;y+=48){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1260,y); c.stroke(); }
  for(let k=0;k<8;k++){ const x=-60+k*150; c.fillStyle=k%2?'#1971c2':'#1c7ed6'; c.fillRect(x,40,140,560); c.strokeStyle='#0b4f8a'; c.lineWidth=4; c.strokeRect(x,40,140,560);
    c.fillStyle='#0b4f8a'; for(let y=80;y<130;y+=14) c.fillRect(x+40,y,60,6); c.fillStyle='#ced4da'; c.fillRect(x+112,300,10,40); }
  c.fillStyle='#b07a3f'; c.fillRect(-200,620,1456,40); c.fillStyle='#8a5a2b'; c.fillRect(-200,660,1456,260); }
/* L'étoile à 5 branches, pointe en haut, centre (cx, cy), rayons R et r ; moitie : 'gauche' | 'droite' | 'toute' */
function etoileCs79(c,cx,cy,R,r,{moitie='toute',coul='#fcc419',bord='#e67700',alpha=1}={}){
  const P=[]; for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?r:R; P.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr]); }
  c.save(); c.globalAlpha=alpha; c.beginPath();
  if(moitie!=='toute'){ c.rect(moitie==='gauche'?cx-R-40:cx,cy-R-40,R+40,2*R+80); c.clip(); c.beginPath(); }
  P.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=7; c.lineJoin='round'; c.fill(); c.stroke(); c.restore(); }
/* Un écusson de club, vide : centre (x, y) */
function ecussonCs79(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(-150+8,-170+10); c.lineTo(150+8,-170+10); c.lineTo(150+8,20+10); c.quadraticCurveTo(150+8,140+10,0+8,200+10); c.quadraticCurveTo(-150+8,140+10,-150+8,20+10); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#c92a2a'; c.lineWidth=12; c.beginPath(); c.moveTo(-150,-170); c.lineTo(150,-170); c.lineTo(150,20); c.quadraticCurveTo(150,140,0,200); c.quadraticCurveTo(-150,140,-150,20); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffe3e3'; c.fillRect(-120,-140,240,40); c.restore(); }

FILMS['completer-symetrie']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.34,'01-question':17.415,'01b-reponse':9.12,'02-commentaire':8.575,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:44px!important;line-height:1.08;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLogo0=m0('logo'), tEtoile0=m0('étoile'), tMoitie0=m0('moitié');
  const mq=(w,k=1)=>mot('01-question',w,k), tPointeQ=mq('pointe'), tToucheQ=mq('touche'), tRefletQ=mq('reflet');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tZero=mr('zéro'), tAussi=mr('aussi'), tBouge=mr('bouge'), tComplete=mr('complète');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tLogoC=mc('logo'), tSymC=mc('symétrique'), tAxeC=mc('axe'), tReponds=mc('Réponds');
  const finTitre=tLogo0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a';
  const G={x:288,y:140,s:60,cols:8,rows:7}, AXI=4, CX=G.x+AXI*G.s, CY=380, RE=180, RI=72, YH=CY-RE;
  const feuille=c=>{ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(G.x-30+8,G.y-30+10,G.cols*G.s+60,G.rows*G.s+60); quadrillageRSA(c,G,{nombres:false,depart:0,lw:2}); };
  const axe=(c,o={})=>axeRSA(c,CX,G.y-12,CX,G.y+G.rows*G.s+12,o);

  function dessiner(T){ const c=tab.c; tab.effacer();
    vestiaireCs79E(c);
    if(T>=com){ /* à toi : un écusson vide ; « symétrique ? » */
      ecussonCs79(c,528,290,.72);
      if(T>=tAxeC) axeRSA(c,528,150,528,450,{u:entreE(T,tAxeC,tAxeC+.5),coul:'#adb5bd'});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,58,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tLogoC) etiquetteME(c,'le logo de ton club',528,520,50,{z:zoom(T,tLogoC,.45),coul:BLEU});
      if(T>=tSymC) etiquetteME(c,T>=tAxeC?`symétrique${NBSP}? axe${NBSP}?`:`symétrique${NBSP}?`,528,628,50,{z:zoom(T,tSymC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    feuille(c);
    if(T>=q){ /* la moitié d'étoile ; la pointe du haut ; les trois places du reflet */
      etoileCs79(c,CX,CY,RE,RI,{moitie:'gauche'});
      if(T>=r&&T>=tComplete) etoileCs79(c,CX,CY,RE,RI,{moitie:'droite',alpha:douxE(entreE(T,tComplete,tComplete+.6))});
      axe(c,{lueur:T>=r&&T>=tZero?1:0});
      const lv=T>=r&&T>=tZero&&T<tComplete?(Math.sin((T-tZero)*9)+1)/2:(T>=tPointeQ?1:0);
      haloRSA(c,CX,YH,40,lv); perleDuHaut(c);
      const tq0=(w,k=1)=>mot('01-question',w,k);
      if(T>=tq0('A')&&(T<r||T<tB)){ ghost(c,CX+G.s,YH,'A',T>=r); }
      if(T>=tq0('B')&&T<r) ghost(c,CX,YH-2,'B',false,[-24,-52]);
      if(T>=tq0('C')&&(T<r||T<tB)) ghost(c,CX+2*G.s,YH,'C',T>=r,[22,-52]);
      if(T>=r&&T>=tB) choixSurDessinRSA(c,'B',CX,YH,{cote:[-24,-52],coul:VERT,lueur:1});
      if(T<r){
        if(T>=tPointeQ) etiquetteME(c,T>=tToucheQ?"la pointe touche l'axe":'la pointe du haut',528,55,50,{z:zoom(T,tPointeQ,.45),coul:ORANGE});
        if(T>=tRefletQ) etiquetteME(c,`son reflet${NBSP}?`,528,658,54,{z:zoom(T,tRefletQ,.45),coul:ROSE,lueur:1});
      } else {
        if(T>=tZero) etiquetteME(c,T>=tAussi?'0 carreau → 0 carreau':'0 carreau',528,55,50,{z:zoom(T,tZero,.45),coul:BLEU});
        if(T>=tBouge&&T<tComplete) etiquetteME(c,'elle ne bouge pas',528,658,54,{z:zoom(T,tBouge,.45),coul:VERT});
        if(T>=tComplete) etiquetteME(c,'mon étoile est complète',528,658,52,{z:zoom(T,tComplete,.45),coul:VERT,lueur:1});
      }
      tab.maj(); return; }

    /* l'accroche : le logo, une étoile symétrique ; la moitié de gauche */
    etoileCs79(c,CX,CY,RE,RI,{moitie:'gauche'}); axe(c,{u:entreE(T,tEtoile0,tEtoile0+.6)});
    if(T>=tEtoile0&&T<tMoitie0) etoileCs79(c,CX,CY,RE,RI,{moitie:'droite',alpha:.25});
    if(T>=tLogo0) etiquetteME(c,'le logo de mon club',528,55,50,{z:zoom(T,tLogo0,.45),coul:BLEU});
    if(T>=tEtoile0) etiquetteME(c,T>=tMoitie0?'la moitié de gauche':'une étoile symétrique',528,658,54,{z:zoom(T,T>=tMoitie0?tMoitie0:tEtoile0,.45),coul:ORANGE,lueur:T>=tMoitie0?1:0});
    tab.maj();
  }
  function perleDuHaut(c){ c.fillStyle='#fff'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.arc(CX,YH,13,0,7); c.fill(); c.stroke(); }
  function ghost(c,x,y,L,barre,cote=[0,-52]){ c.save(); c.globalAlpha=barre?.45:.9; c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.setLineDash([6,5]);
    c.beginPath(); c.arc(x,y,13,0,7); c.fill(); c.stroke(); c.setLineDash([]); choixSurDessinRSA(c,L,x,y,{cote,coul:'#7048e8'}); c.restore(); }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('La pointe du haut'),qd("touche l'axe."),qd(`Où est son reflet${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('0 carreau',[tZero,mr('carreau')])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fff"/>`+
    `<path d="M165 40 L139 115 L60 118 L122 166 L100 242 L165 198 Z" fill="#fcc419" stroke="#e67700" stroke-width="8" stroke-linejoin="round"/>`+
    `<line x1="165" y1="20" x2="165" y2="280" stroke="#e03131" stroke-width="7" stroke-dasharray="18 12"/>`+
    `<text x="250" y="190" font-family="Segoe UI" font-weight="900" font-size="110" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Où est<br>son reflet${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le logo du maillot',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[["à 1 carreau<br>à droite de l'axe",tq('A'),tq("l'axe",2)],["sur l'axe,<br>au même endroit",tq('B'),tq('endroit')],["à 2 carreaux<br>à droite de l'axe",tq('C'),tq("l'axe",4)]],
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
      else if(T<com){ T>=tComplete?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
