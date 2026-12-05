/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 02 : « Le coucou de mamie » (micro ce1_espace_situer), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-situer-short.json.
   Mamie, face à moi, fait coucou avec sa main DROITE : je la vois à MA gauche (côté gauche de l'écran). Bonne réponse A.
   Commentaire : un copain face à moi lève la main GAUCHE (côté droit de l'écran). Ceinture blanche.
   ============================================================ */

/* Le pas de la porte : mur blanc, porte ouverte, paillasson, carrelage */
function porteRd2E(c){ c.fillStyle='#f8f0e3'; c.fillRect(0,0,1056,720);
  c.fillStyle='#8ce99a'; c.fillRect(0,0,140,620); c.fillRect(916,0,140,620);
  c.fillStyle='#a0703f'; c.fillRect(270,40,516,600); c.fillStyle='#e7f5ff'; c.fillRect(296,64,464,576);
  c.fillStyle='#b2f2bb'; c.fillRect(296,440,464,200);
  c.fillStyle='#d9c3a5'; c.fillRect(0,620,1056,100); c.strokeStyle='#bfa585'; c.lineWidth=3; for(let x=0;x<1056;x+=110){ c.beginPath(); c.moveTo(x,620); c.lineTo(x,720); c.stroke(); }
  c.fillStyle='#c92a2a'; c.fillRect(380,640,296,40); }
/* Une personne vue de FACE : sa main droite est à NOTRE gauche. leve 'droite' | 'gauche' | null ; style 'mamie' | 'copain' */
function faceRd2E(c,x,yBas,s,{leve=null,lueur=0,T=0,style='mamie'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const M=style==='mamie', PEAU=M?'#f1c27d':'#a86b3c', HAUT=M?'#9c36b5':'#1c7ed6';
  if(M){ c.fillStyle='#7048e8'; c.beginPath(); c.moveTo(-50,-252); c.lineTo(50,-252); c.lineTo(66,-40); c.lineTo(-66,-40); c.closePath(); c.fill();
    c.fillStyle=PEAU; c.fillRect(-26,-40,16,30); c.fillRect(10,-40,16,30); }
  else { c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125); }
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-36,-16,32,16,6); c.roundRect(4,-16,32,16,6); c.fill();
  c.fillStyle=HAUT; c.beginPath(); c.roundRect(-44,-252,88,M?110:150,16); c.fill();
  if(!M){ c.fillStyle='#fff'; c.font='900 44px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('★',0,-190); }
  const leveEcran=leve==='droite'?-1:leve==='gauche'?1:0;
  for(const sg of [-1,1]){ const haut=sg===leveEcran, wig=haut?Math.sin(T*8)*10:0, main=haut?[sg*88+wig,-372]:[sg*58,-140];
    if(haut&&lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(main[0],main[1],44,0,7); c.fill(); }
    c.strokeStyle=HAUT; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(sg*38,-232);
    if(haut){ c.lineTo(sg*70,-300); c.lineTo(main[0],main[1]+22); } else { c.lineTo(sg*58,-180); c.lineTo(main[0],main[1]); } c.stroke();
    c.fillStyle=PEAU; c.beginPath(); c.arc(main[0],main[1],haut?20:13,0,7); c.fill();
    if(haut){ c.strokeStyle=PEAU; c.lineWidth=7; for(const a of [-.5,-.2,.1,.4]){ c.beginPath(); c.moveTo(main[0],main[1]); c.lineTo(main[0]+Math.sin(a)*30,main[1]-Math.cos(a)*30); c.stroke(); } } }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill();
  if(M){ c.fillStyle='#ced4da'; c.beginPath(); c.arc(0,-298,38,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill(); c.beginPath(); c.arc(0,-336,20,0,7); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(-13,-288,10,0,7); c.moveTo(23,-288); c.arc(13,-288,10,0,7); c.moveTo(-3,-288); c.lineTo(3,-288); c.stroke(); }
  else { c.fillStyle='#212529'; c.beginPath(); c.arc(0,-300,38,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-13,-288,4,5,0,0,7); c.ellipse(13,-288,4,5,0,0,7); c.fill();
  c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='rgba(250,82,82,.35)'; c.beginPath(); c.arc(-22,-274,7,0,7); c.arc(22,-274,7,0,7); c.fill();
  c.restore(); }

/* 05/12 : une seule étiquette sur deux lignes (comme etiquetteME : fond crème, bord gris) */
function etiquette2Rd2E(c,l1,l2,x,y,taille,{coul='#212529',z=1}={}){ if(z<=0) return; const t=taille*Math.min(1.15,z); c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.5;
  c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.55); c.fillText(l2,x,y+t*.6); c.restore(); }

FILMS['situer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.54,'01-question':13.7,'01b-reponse':7.915,'02-commentaire':10.315,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55}); /* 05/12 : la plante du décor dépassait derrière la carte (comme au lot 3) */
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMamie0=m0('Mamie'), tFace0=m0('face'), tCoucou0=m0('coucou'), tDroite0=m0('droite');
  const mq=(w,n=1)=>mot('01-question',w,n), tCoteQ=mq('côté');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tTourneeR=mr('tournée'), tDroiteR=mr('droite'), tGaucheR=mr('gauche'), tCoucouR=mr('Coucou');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCopainC=mc('copain'), tLeveC=mc('lève'), tGaucheC=mc('gauche'), tCoteC=mc('côté'), tDis=mc('Dis-le');
  const finTitre=tMamie0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le copain lève la main GAUCHE */
      c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#c0eb75'; c.fillRect(0,600,1056,120);
      faceRd2E(c,528,690,1.5*Math.min(1,zoom(T,com,.4)),{style:'copain',leve:T>=tLeveC?'gauche':null,T});
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,180,70,68*zoom(T,tToiC,.4),ROSE);
      if(T>=tCoteC) rondNombreE(c,'?',900,130,62,{z:zoom(T,tCoteC,.5),coul:ORANGE});
      tab.maj(); return; }

    porteRd2E(c);
    if(T>=r){ /* la réponse : sa droite, de MON côté gauche */
      faceRd2E(c,528,700,1.55,{leve:'droite',lueur:T>=tDroiteR?1:0,T});
      if(T>=tTourneeR) etiquetteME(c,'face à moi',870,110,54,{z:zoom(T,tTourneeR,.45)});
      if(T>=tDroiteR) etiquetteME(c,'sa droite',170,90,52,{z:zoom(T,tDroiteR,.45),coul:ROSE});
      if(T>=tGaucheR){ flecheRD(c,330,560,120,560,{u:entreE(T,tGaucheR,tGaucheR+.3),coul:BLEU}); etiquetteME(c,'ma gauche',200,470,52,{z:zoom(T,tGaucheR,.45),coul:BLEU,lueur:1}); }
      if(T>=tCoucouR) etiquette2Rd2E(c,'Coucou,',`mamie${NBSP}!`,885,338,54,{z:zoom(T,tCoucouR,.45),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la question : mamie en grand, la main droite levée */
      faceRd2E(c,528,700,1.55,{leve:'droite',T});
      if(T>=tCoteQ) rondNombreE(c,'?',900,120,60,{z:zoom(T,tCoteQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : mamie arrive, face à moi, et fait coucou */
    const u=douxE(entreE(T,tMamie0-.3,tMamie0+1.2));
    faceRd2E(c,528,700,.9+.65*u,{leve:T>=tCoucou0?'droite':null,lueur:T>=tDroite0?1:0,T});
    if(T>=tFace0) etiquetteME(c,'face à moi',870,110,54,{z:zoom(T,tFace0,.45)});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Sa main droite,'),qd('je la vois'),qd('de quel côté ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep=[rd('Mamie est tournée'),rd('vers moi :'),rd('sa droite est'),rd('de mon côté gauche.'),rd('Coucou, mamie !')];

  const miniC=`<svg width="330" height="330" viewBox="0 0 330 330"><rect width="330" height="330" rx="24" fill="#e7f5ff"/>`+
    `<path d="M120 320 L135 170 L195 170 L210 320 Z" fill="#7048e8"/><circle cx="165" cy="130" r="42" fill="#f1c27d"/><path d="M123 125 A42 42 0 0 1 207 125 Z" fill="#ced4da"/>`+
    `<line x1="135" y1="185" x2="70" y2="60" stroke="#9c36b5" stroke-width="20" stroke-linecap="round"/><circle cx="70" cy="55" r="22" fill="#f1c27d"/>`+
    `<text x="270" y="90" font-family="Segoe UI" font-weight="900" font-size="80" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Sa droite,<br>ma gauche&nbsp;?',miniC);
  return { clips,FIN,titre:'Le coucou de mamie',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['à ma gauche',apres('01-question','A',q+tq('côté'))-q,tq('gauche')],['à ma droite',tq('B'),tq('droite',2)],['derrière elle',tq('C'),tq('elle')]],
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
      else if(T<com){ T>=tCoucouR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
