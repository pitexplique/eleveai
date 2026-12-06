/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 04 : « La porte de ma cabane » (micro ce1_angle_droit), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-angle-droit-short.json.
   J'ai construit une cabane en carton ; je vérifie le coin de la porte avec mon équerre. Où je pose le coin de l'équerre ?
   A au milieu d'un côté, B n'importe où, C sur le sommet du coin → C : le coin de l'équerre sur le sommet, un bord contre chaque côté, ça colle.
   Commentaire : trouve un angle droit dans ta chambre (une chambre en ombres, « ? »). Dessins communs : equerreFA, marqueFA, halo_FA. Ceinture blanche.
   ============================================================ */

/* Le salon : mur crème à rayures douces, fenêtre, plancher */
function salonFa4E(c){ c.fillStyle='#fff3e0'; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1056;x+=60) c.fillRect(x,0,26,560);
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=8; c.fillRect(60,70,200,190); c.strokeRect(60,70,200,190);
  const g=c.createLinearGradient(0,70,0,260); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(66,76,188,178);
  c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.moveTo(160,70); c.lineTo(160,260); c.moveTo(60,165); c.lineTo(260,165); c.stroke();
  c.fillStyle='#c08552'; c.fillRect(0,560,1056,160); c.strokeStyle='rgba(92,61,30,.25)'; c.lineWidth=3;
  for(let y=600;y<720;y+=40){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(0,560,1056,8); }
/* La cabane en carton (x, y = coin haut gauche du mur ; w, h) : un toit en carton, du scotch, une fenêtre ronde, la PORTE découpée.
   Renvoie le coin haut gauche de la porte (le coin qu'on vérifie). lueurCoin éclaire ce coin ; lueurPorte, les bords de la porte. */
function cabaneFa4E(c,x,y,w,h,{z=1,lueurCoin=0,lueurPorte=0}={}){ const dx=x+w*.36, dy=y+h*.32, dw=w*.36, dh=h*.68, coin=[dx,dy];
  if(z<=0) return coin; const k=Math.min(1.06,z), cx=x+w/2, cy=y+h; c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(cx+14,y+h+6,w*.56,18,0,0,7); c.fill();
  // le toit (deux rabats de carton)
  c.fillStyle='#c98b4e'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.lineJoin='round';
  c.beginPath(); c.moveTo(x-26,y+4); c.lineTo(x+w/2,y-h*.42); c.lineTo(x+w+26,y+4); c.closePath(); c.fill(); c.stroke();
  // le mur de carton, avec ses cannelures
  c.fillStyle='#d9a66b'; c.fillRect(x,y,w,h); c.strokeStyle='rgba(138,90,43,.18)'; c.lineWidth=3;
  for(let xx=x+18;xx<x+w;xx+=22){ c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y+h); c.stroke(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.strokeRect(x,y,w,h);
  // le scotch
  c.fillStyle='rgba(255,236,153,.85)'; c.fillRect(x+w*.08,y-6,46,h*.3); c.fillRect(x+w*.82,y-6,46,h*.3);
  // la fenêtre ronde
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(x+w*.17,y+h*.36,w*.08,0,7); c.fill();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.arc(x+w*.17,y+h*.36,w*.08-10,0,7); c.fill();
  // la porte découpée : l'intérieur sombre
  c.fillStyle='#4a3520'; c.fillRect(dx,dy,dw,dh);
  if(lueurPorte>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueurPorte)})`; c.lineWidth=22; c.lineCap='round';
    c.beginPath(); c.moveTo(dx,dy+dh); c.lineTo(dx,dy); c.lineTo(dx+dw,dy); c.lineTo(dx+dw,dy+dh); c.stroke(); }
  c.strokeStyle='#5c3d1e'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(dx,dy+dh); c.lineTo(dx,dy); c.lineTo(dx+dw,dy); c.lineTo(dx+dw,dy+dh); c.stroke();
  if(lueurCoin>0){ halo_FA(c,dx,dy,40,lueurCoin); c.fillStyle=FA_ROUGE; c.beginPath(); c.arc(dx,dy,11,0,7); c.fill(); }
  c.restore(); return coin; }
/* Le coin de la porte EN GRAND : le carton partout, le trou de la porte (sombre) à droite et en bas du sommet S ; lueurs des deux côtés */
function coinPorteFa4E(c,S,{lueurHaut=0,lueurGauche=0,lueurS=0}={}){ c.fillStyle='#d9a66b'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(138,90,43,.16)'; c.lineWidth=4; for(let x=12;x<1056;x+=30){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,720); c.stroke(); }
  c.fillStyle='#4a3520'; c.fillRect(S[0],S[1],1056-S[0],720-S[1]);
  c.lineCap='round';
  if(lueurHaut>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueurHaut)})`; c.lineWidth=30; c.beginPath(); c.moveTo(...S); c.lineTo(1040,S[1]); c.stroke(); }
  if(lueurGauche>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueurGauche)})`; c.lineWidth=30; c.beginPath(); c.moveTo(...S); c.lineTo(S[0],712); c.stroke(); }
  c.strokeStyle='#5c3d1e'; c.lineWidth=12; c.beginPath(); c.moveTo(1056,S[1]); c.lineTo(...S); c.lineTo(S[0],720); c.stroke();
  halo_FA(c,S[0],S[1],46,lueurS); c.fillStyle=lueurS>.5?FA_ROUGE:'#212529'; c.beginPath(); c.arc(S[0],S[1],12,0,7); c.fill(); }
/* Une place proposée pour le coin de l'équerre : un point rouge entouré, et sa lettre dans un rond (dx, dy = où mettre la lettre) */
function placeFa4E(c,x,y,L,dx,dy,{z=1,ok=0,pale=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.globalAlpha=pale?.35:1;
  c.strokeStyle='#ff6b6b'; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.arc(x,y,30*k,0,7); c.stroke(); c.setLineDash([]);
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y,11,0,7); c.fill();
  const r=40*k, lx=x+dx, ly=y+dy; halo_FA(c,lx,ly,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(lx,ly,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,lx,ly+2,r*1.25,ok?'#fff':'#17452a'); c.restore(); }
/* La chambre en ombres : lit, fenêtre de nuit, étagère, porte, tout en silhouettes bleu nuit */
function chambreFa4E(c){ c.fillStyle='#34405c'; c.fillRect(0,0,1056,720); c.fillStyle='#283350'; c.fillRect(0,560,1056,160);
  c.fillStyle='#1d2640';
  c.fillRect(70,380,380,120); c.fillRect(60,300,30,260); c.fillRect(430,350,30,210); c.fillRect(80,500,20,60); c.fillRect(420,500,20,60);
  c.fillStyle='#4c5a7d'; c.fillRect(110,350,110,40);
  c.fillStyle='#5b6b94'; c.fillRect(560,90,220,200); c.fillStyle='#1d2640'; c.fillRect(664,90,12,200); c.fillRect(560,184,220,12);
  c.strokeStyle='#1d2640'; c.lineWidth=12; c.strokeRect(560,90,220,200);
  c.fillStyle='#ffec99'; c.beginPath(); c.arc(610,140,22,0,7); c.fill(); c.fillStyle='#5b6b94'; c.beginPath(); c.arc(620,134,20,0,7); c.fill();
  c.fillStyle='#1d2640'; c.fillRect(830,120,190,16); for(let k=0;k<5;k++) c.fillRect(840+k*30,56+(k%2)*10,22,64-(k%2)*10);
  c.fillRect(860,250,150,310); c.fillStyle='#4c5a7d'; c.beginPath(); c.arc(985,410,8,0,7); c.fill(); }

FILMS['angle-droit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.16,'01-question':13.69,'01b-reponse':8.855,'02-commentaire':7.07,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:98px;line-height:1.05;font-size:44px;} body.repFa4 #carte .q{margin-bottom:34px;font-size:44px!important;} body.repFa4 #carte #pause{display:none;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCons0=m0('construit'), tCab0=m0('cabane'), tCoin0=m0('coin'), tPorte0=m0('porte'), tEq0=m0('équerre');
  const mq=(w,n=1)=>mot('01-question',w,n), tCoinQ=mq('coin'), tEqQ=mq("l'équerre"), tAq=mq('A'), tBq=mq('B'), tCq=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tCoinR=mr('coin'), tSomR=mr('sommet'), tBordR=mr('bord'), tChaqueR=mr('chaque'), tColleR=mr('colle'), tAngleR=mr('angle');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tChambreC=mc('chambre'), tDis=mc('Dis-le');
  const finTitre=tCons0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';
  /* le coin de la porte en grand : sommet S ; l'équerre attend à gauche (repos), puis glisse sur le sommet */
  const S=[300,170], PA=[690,S[1]], PB=[760,500], REPOS=[30,420];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un angle droit dans ta chambre */
      chambreFa4E(c);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,640,72*zoom(T,tToiC,.4),'#ffd43b');
      if(T>=tChambreC) rondNombreE(c,'?',300,180,70,{z:zoom(T,tChambreC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* question puis réponse : le coin de la porte en grand */
      const enR=T>=r;
      coinPorteFa4E(c,S,{lueurHaut:enR&&T>=tBordR?1:0,lueurGauche:enR&&T>=tChaqueR?1:0,lueurS:enR&&T>=tSomR?1:(!enR&&T>=tCq?1:0)});
      placeFa4E(c,PA[0],PA[1],'A',0,-82,{z:T>=tAq?zoom(T,tAq,.5):0,pale:enR});
      placeFa4E(c,PB[0],PB[1],'B',100,0,{z:T>=tBq?zoom(T,tBq,.5):0,pale:enR});
      placeFa4E(c,S[0],S[1],'C',-90,-70,{z:T>=tCq?zoom(T,tCq,.5):0,ok:enR&&T>=tC?1:0});
      /* l'équerre : au repos à gauche, puis (réponse) son coin glisse sur le sommet */
      const v=enR?douxE(entreE(T,tCoinR-.2,tSomR+.1)):0, ex=REPOS[0]+(S[0]-REPOS[0])*v, ey=REPOS[1]+(S[1]-REPOS[1])*v;
      if(T>=tEqQ-.3) equerreFA(c,ex,ey,{a:0,sens:-1,L1:250+130*v,L2:200+100*v,z:zoom(T,tEqQ-.3,.45),lueurCoin:enR&&T>=tSomR?1:0});
      if(enR&&T>=tColleR) marqueFA(c,830,330,true,{s:70,u:entreE(T,tColleR,tColleR+.5)});
      if(enR&&T>=tAngleR) etiquetteME(c,'angle droit',700,610,60,{z:zoom(T,tAngleR,.45),coul:ROSE,lueur:1});
      if(!enR&&T>=tCoinQ) rondNombreE(c,'?',910,640,56,{z:zoom(T,tCoinQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : ma cabane en carton ; je vérifie le coin de la porte avec mon équerre */
    salonFa4E(c);
    const coin=cabaneFa4E(c,390,250,620,390,{z:T>=tCab0-.2?zoom(T,tCab0-.2,.45):(T<finTitre?1:0),lueurCoin:T>=tCoin0?1:0,lueurPorte:T>=tPorte0&&T<tEq0?1:0});
    if(T>=tEq0-.3) equerreFA(c,40,660,{a:0,sens:1,L1:320,L2:260,z:zoom(T,tEq0-.3,.45),lueurCoin:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où je pose le coin'),qd(`de l'équerre${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd(`Le coin de l'équerre`),rd('va sur le sommet,'),rd('un bord contre'),rd('chaque côté.'),rd(`Ça colle${NBSP}:`),rd(`angle droit${NBSP}!`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="0" y="0" width="330" height="250" rx="22" fill="#d9a66b"/>`+
    `<rect x="70" y="60" width="260" height="190" fill="#4a3520"/><path d="M330 60 L70 60 L70 250" fill="none" stroke="#5c3d1e" stroke-width="10"/>`+
    `<path d="M70 60 L250 60 L70 200 Z M92 82 L190 82 L92 158 Z" fill="rgba(165,216,255,.75)" fill-rule="evenodd" stroke="#1971c2" stroke-width="5"/>`+
    `<circle cx="70" cy="60" r="12" fill="#c92a2a"/><text x="255" y="200" font-family="Segoe UI" font-weight="900" font-size="80" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Où poser<br>l'équerre${NBSP}?`,miniC);
  return { clips,FIN,titre:'La porte de ma cabane',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`au milieu<br>d'un côté`,tq('A'),tq('au')],[`n'importe où`,tq('B'),tq("n'importe")],['sur le sommet<br>du coin',tq('C'),tq('sur')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();
      document.body?.classList?.toggle('repFa4',T>=r&&T<com); /* carte de réponse : air au choix A, tient dans l'image */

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
