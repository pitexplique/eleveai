/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 75 : « La bouée de la régate » (micro ce2_reperage_deplacement), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-deplacement-short.json.
   Je fais une régate ; sur la carte quadrillée, mon bateau est en (1 ; 1).
   Q : 4 → puis 2 ↑ : à quelle bouée j'arrive ? A (4 ; 2), B (5 ; 3), C (3 ; 5) → B (1 + 4 = 5, 1 + 2 = 3) ; A oublie que je partais de (1 ; 1).
   À toi : de (5 ; 3), je descends de 2 : où ? Dessins propres à l'épisode (suffixe De75). Ceinture blanche.
   ============================================================ */

function etiquetteLignesDe75(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* La mer : bleu, vaguelettes */
function merDe75E(c,T=0){ c.fillStyle='#4dabf7'; c.fillRect(-200,-200,1456,1120); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=4;
  for(let k=0;k<22;k++){ const x=(k*211+30)%1056+Math.sin(T+k)*8, y=30+(k*97)%680; if(x>25&&x<605&&y>120&&y<630) continue; c.beginPath(); c.arc(x,y,16,Math.PI*1.1,Math.PI*1.9); c.stroke(); } }
/* Un petit voilier vu de côté, centré sur (x, y) (le bas de la coque un peu sous y) ; voile de couleur coul ; s = largeur */
function voilierDe75(c,x,y,s=64,{coul='#e03131',lueur=0,z=1,tilt=0}={}){ if(z<=0) return; s*=Math.min(1.15,z); if(lueur>0) haloRSA(c,x,y,s*.85,lueur);
  c.save(); c.translate(x,y); c.rotate(tilt);
  c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(-s*.5,s*.05); c.lineTo(s*.5,s*.05); c.lineTo(s*.34,s*.3); c.lineTo(-s*.34,s*.3); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(0,s*.05); c.lineTo(0,-s*.85); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(4,-s*.82); c.lineTo(s*.44,-s*.02); c.lineTo(4,-s*.02); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-4,-s*.7); c.lineTo(-s*.32,-s*.02); c.lineTo(-4,-s*.02); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une bouée de course (cône orange, bande blanche) centrée sur (x, y) */
function boueeDe75(c,x,y,r=22,{lueur=0}={}){ if(lueur>0) haloRSA(c,x,y,r*1.8,lueur);
  c.fillStyle='#ff922b'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(x-r,y+r*.6); c.lineTo(x,y-r*1.3); c.lineTo(x+r,y+r*.6); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(x-r*.55,y-r*.25,r*1.1,r*.3); }

FILMS['deplacement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.835,'01-question':17.6,'01b-reponse':12.015,'02-commentaire':8.695,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRegate0=m0('régate'), tVoiliers0=m0('voiliers'), tCarte0=m0('carte'), tBateau0=m0('bateau'), tUn0=m0('un',1), tUnB0=m0('un',2);
  const mq=(w,k=1)=>mot('01-question',w,k), tQuatreQ=mq('quatre'), tDeuxQ=mq('deux'), tBoueeQ=mq('bouée');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tUn1=mr('un'), tQuatre1=mr('quatre'), tCinq1=mr('cinq'), tUn2=mr('un',2), tDeux2=mr('deux'), tTrois2=mr('trois'),
    tArrive=mr("j'arrive"), tTroisB=mr('trois',2), tAr=mr('A',2), tPartais=mr('partais'), tUnF=mr('un',4);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tTroisC=mc('trois'), tDeuxC=mc('deux'), tOuC=mc('Où'), tReponds=mc('Réponds');
  const finTitre=tRegate0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e8590c', ROUGE='#c92a2a';
  const G={x:95,y:150,s:80,cols:6,rows:5}, XC=828;
  const xy=(i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];
  const BOUEES=[[4,2],[5,3],[3,5]];
  const carte=(o={})=>quadrillageRSA(c0(),G,{texteDepart:null,taille:42,...o});
  let C=null; const c0=()=>C;

  function dessiner(T){ const c=tab.c; C=c; tab.effacer(); merDe75E(c,T);
    if(T>=com){ /* à toi : de (5 ; 3), je descends de 2 : où ? — l'arrivée n'est pas montrée */
      carte(); const [x,y]=xy(5,3); voilierDe75(c,x,y,76,{lueur:T>=tTroisC?1:0});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,XC,200,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tTroisC) coupleRSA(c,5,3,XC,330,{taille:58,z:zoom(T,tTroisC,.45)});
      if(T>=tDeuxC) etiquetteME(c,`↓${NBSP}2`,XC,460,66,{z:zoom(T,tDeuxC,.45),coul:BLEU});
      if(T>=tOuC) etiquetteME(c,`où${NBSP}?`,XC,590,66,{z:zoom(T,tOuC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ const enR=T>=r;
      const ux=enR?entreE(T,tUn1,tCinq1+.2):0, uy=enR&&T>=tUn2?entreE(T,tUn2,tTrois2+.2):0;
      const R=carte({lueurX:enR&&T>=tCinq1?{5:1}:{},lueurY:enR&&T>=tTrois2?{3:1}:{}});
      if(enR) cheminRSA(c,R,4,2,{u:ux+uy,etiquettes:false,lw:9,depuis:[1,1]});
      BOUEES.forEach(([i,j])=>{ const [x,y]=xy(i,j); boueeDe75(c,x,y,30,{lueur:enR&&i===5&&T>=tTroisB?1:0}); });
      if(enR&&T>=tAr){ const [x,y]=xy(4,2); choixSurDessinRSA(c,'A',x,y,{cote:[36,-40],coul:'#868e96'}); }
      /* le voilier : il suit le chemin pendant la réponse */
      const [x0,y0]=xy(1,1), bx=x0+4*G.s*douxE(ux), by=y0-2*G.s*douxE(uy); voilierDe75(c,bx,by,76,{lueur:!enR?1:0,tilt:enR&&ux>0&&ux<1?.08:0});
      if(!enR){ if(T>=tQuatreQ) etiquetteME(c,`4${NBSP}→`,XC-80,220,64,{z:zoom(T,tQuatreQ,.45),coul:ORANGE});
        if(T>=tDeuxQ) etiquetteME(c,`puis${NBSP}2${NBSP}↑`,XC+50,350,60,{z:zoom(T,tDeuxQ,.45),coul:BLEU});
        if(T>=tBoueeQ) etiquetteLignesDe75(c,['quelle',`bouée${NBSP}?`],XC,520,56,{z:zoom(T,tBoueeQ,.45),coul:ROSE,lueur:1}); }
      else {
        if(T>=tUn1) ecrire(c,T>=tCinq1?'1 + 4 = 5':(T>=tQuatre1?'1 + 4':'1 +'),XC,210,76,ORANGE);
        if(T>=tUn2) ecrire(c,T>=tTrois2?'1 + 2 = 3':(T>=tDeux2?'1 + 2':'1 +'),XC,330,76,BLEU);
        if(T>=tTroisB) coupleRSA(c,5,3,XC,460,{taille:60,z:zoom(T,tTroisB,.45),lueur:1});
        if(T>=tAr) etiquetteLignesDe75(c,[`✗ A oublie`,`le départ (1${NBSP};${NBSP}1)`],XC,610,42,{z:zoom(T,tAr,.45),coul:ROUGE}); }
      tab.maj(); return; }

    /* l'accroche : la course de voiliers ; la carte quadrillée apparaît ; mon bateau en (1 ; 1) */
    const qz=T>=tCarte0?zoom(T,tCarte0,.6):0;
    if(qz<1){ c.save(); c.globalAlpha=1-Math.min(1,qz);
      [[260,300,'#e03131'],[560,420,'#7048e8'],[760,260,'#2f9e44'],[420,560,'#f08c00']].forEach(([x,y,k],n)=>voilierDe75(c,x+((T*40+n*90)%160)-80,y,110,{coul:k}));
      boueeDe75(c,880,520,36); c.restore(); }
    if(qz>0){ const R=quadrillageRSA(c,G,{z:qz,texteDepart:null,taille:42,depart:qz});
      if(qz>=1){ BOUEES.forEach(([i,j])=>{ const [x,y]=R.xy(i,j); boueeDe75(c,x,y,30); });
        const [x,y]=R.xy(1,1); voilierDe75(c,x,y,76,{lueur:T>=tBateau0?1:0}); } }
    if(T>=tVoiliers0&&T<tCarte0) etiquetteME(c,'une course de voiliers',528,80,56,{z:zoom(T,tVoiliers0,.45),coul:BLEU});
    if(T>=tCarte0) etiquetteLignesDe75(c,['la carte','quadrillée'],XC,200,52,{z:zoom(T,tCarte0,.45),coul:ORANGE});
    if(T>=tUnB0) coupleRSA(c,1,1,XC,360,{taille:60,z:zoom(T,tUnB0,.45),lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('À'); const phraseQ=[qd(`À quelle bouée j'arrive${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const cpl=(i,j)=>`(${i}${NBSP};${NBSP}${j})`;
  const rep=[phraseE(cpl(5,3),[tTroisB])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#4dabf7"/>`+
    `<rect x="30" y="30" width="270" height="240" rx="10" fill="#fffdf5"/><g stroke="#868e96" stroke-width="3">`+[0,1,2,3,4,5].map(i=>`<line x1="${50+i*46}" y1="50" x2="${50+i*46}" y2="250"/>`).join('')+[0,1,2,3,4].map(j=>`<line x1="50" y1="${50+j*50}" x2="280" y2="${50+j*50}"/>`).join('')+`</g>`+
    `<path d="M96 200 L188 200 L188 150" fill="none" stroke="#e8590c" stroke-width="8"/><polygon points="230,120 246,150 214,150" fill="#ff922b" stroke="#343a40" stroke-width="3"/>`+
    `<path d="M80 205 L112 205 L104 216 L88 216 Z" fill="#fff" stroke="#343a40" stroke-width="3"/><path d="M98 168 L98 203 L114 203 Z" fill="#e03131"/></svg>`;
  poserMiniature(outils,q-.3,`À quelle<br>bouée${NBSP}?`,miniC);
  return { clips,FIN,titre:'La bouée de la régate',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[cpl(4,2),tq('A',2),tq('deux',2)],[cpl(5,3),tq('B'),tq('trois')],[cpl(3,5),tq('C'),tq('cinq',2)]],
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
      else if(T<com){ T>=tTroisB?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
