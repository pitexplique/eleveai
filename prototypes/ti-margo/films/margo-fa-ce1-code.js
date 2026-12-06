/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 06 : « Le carré de ma sœur » (micro ce1_angle_droit_code), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-code-short.json.
   Sur la table du salon, ma grande sœur a dessiné un carré : « code tous ses angles droits ! ». Q : combien de petits carrés je dessine ?
   A 1, B 4, C 2 → B. Réponse : un code (petit carré ROUGE, codeFA) se dessine dans chaque coin au mot « un, deux, trois, quatre ».
   Commentaire : un rectangle sans code ; combien de codes ? Dessins communs : figureFA, rectPtsFA, codeFA. Ceinture blanche.
   ============================================================ */

/* Le salon : le mur, une fenêtre, la table en bois (plateau du bas) */
function salonFa6E(c){ c.fillStyle='#fff0e0'; c.fillRect(0,0,1056,720);
  c.fillStyle='#ffe3c4'; for(let x=0;x<1056;x+=88) c.fillRect(x,0,44,420);
  /* la fenêtre */
  c.fillStyle='#d0ebff'; c.fillRect(70,60,230,200); c.strokeStyle='#ffffff'; c.lineWidth=14; c.strokeRect(70,60,230,200);
  c.beginPath(); c.moveTo(185,60); c.lineTo(185,260); c.moveTo(70,160); c.lineTo(300,160); c.stroke();
  /* la table */
  c.fillStyle='#c08552'; c.fillRect(0,420,1056,300); c.fillStyle='#a5703f'; c.fillRect(0,420,1056,14);
  c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3; for(let y=470;y<720;y+=46){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(528,y+10,1056,y); c.stroke(); } }
/* La feuille de papier blanche posée sur la table (un peu tournée) */
function feuilleFa6E(c,x,y,w,h,a=0){ c.save(); c.translate(x+w/2,y+h/2); c.rotate(a);
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(-w/2+9,-h/2+10,w,h); c.fillStyle='#fffdf7'; c.fillRect(-w/2,-h/2,w,h);
  c.strokeStyle='#dee2e6'; c.lineWidth=2; c.strokeRect(-w/2,-h/2,w,h); c.restore(); }
/* Le fond calme des questions : la feuille en grand, sur la table */
function fondFa6E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3; for(let y=40;y<720;y+=60){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(528,y+10,1056,y); c.stroke(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(48,32,970,670); c.fillStyle='#fffdf7'; c.fillRect(38,20,970,670); }
/* Le crayon gris (pointe en (x, y)) */
function crayonFa6E(c,x,y,{a=-.8,z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k);
  c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(0,0); c.lineTo(34,-12); c.lineTo(34,12); c.closePath(); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(0,0); c.lineTo(12,-4); c.lineTo(12,4); c.closePath(); c.fill();
  c.fillStyle='#fab005'; c.fillRect(34,-12,190,24); c.fillStyle='#e8590c'; c.fillRect(34,-4,190,8);
  c.fillStyle='#ffa8a8'; c.beginPath(); c.roundRect(224,-12,30,24,6); c.fill(); c.restore(); }
/* MA GRANDE SŒUR, en buste derrière la table : couettes, pull violet ; elle montre la feuille (bras gauche tendu) */
function soeurFa6E(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#d9a066';
  c.fillStyle='#7048e8'; c.beginPath(); c.roundRect(-80,-230,160,240,40); c.fill();
  c.fillStyle='#fff'; c.fillRect(-80,-150,160,14); c.fillRect(-80,-110,160,14);
  /* le bras qui montre (vers la gauche, vers la feuille) */
  const b=Math.sin(T*2)*5; c.strokeStyle='#7048e8'; c.lineWidth=34; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-200); c.lineTo(-150,-130); c.lineTo(-230,-80+b); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-238,-76+b,20,0,7); c.fill();
  c.strokeStyle=PEAU; c.lineWidth=10; c.beginPath(); c.moveTo(-246,-80+b); c.lineTo(-272,-86+b); c.stroke();
  /* la tête, les couettes et les élastiques rouges */
  c.fillStyle=PEAU; c.fillRect(-16,-262,32,36); c.beginPath(); c.arc(0,-306,56,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-322,58,Math.PI*1.05,Math.PI*1.95); c.fill();
  for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*72,-290,22,44,sg*.35,0,7); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(sg*58,-322,9,0,7); c.fill(); c.fillStyle='#3b2314'; }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-20,-306,7,0,7); c.arc(20,-306,7,0,7); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.arc(0,-286,16,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='rgba(255,135,135,.45)'; c.beginPath(); c.arc(-36,-288,10,0,7); c.arc(36,-288,10,0,7); c.fill();
  c.restore(); }

FILMS['code']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.355,'01-question':11.9,'01b-reponse':6.48,'02-commentaire':7.62,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} body.repFa6 #carte .q{margin-bottom:36px;font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa0=m0('Ma'), tGrande0=m0('grande'), tDessine0=m0('dessiné'), tCarre0=m0('carré'), tCode0=m0('code');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tQuatreR=mr('quatre'), tCompte=[mr('un',2),mr('deux'),mr('trois'),mr('quatre',2)], tCodesR=mr('codes');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCombienC=mc('combien'), tRectC=mc('rectangle'), tDis=mc('Dis-le');
  const finTitre=tMa0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  /* le carré des questions : côté 400, de (328, 200) à (728, 600) ; les coins dans l'ordre du tour (haut gauche, haut droit, bas droit, bas gauche) */
  const CARRE=rectPtsFA(328,200,400,400);
  const coin=(pts,i)=>[pts[i],pts[(i+pts.length-1)%pts.length],pts[(i+1)%pts.length]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un rectangle, sans code */
      fondFa6E(c); const R=rectPtsFA(228,250,600,320);
      figureFA(c,R,{coul:'#b2f2bb',trait:'#2b8a3e',lw:10});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,110,58,{z:zoom(T,tToiC,.45),coul:'#c92a2a'});
      if(T>=tCombienC) rondNombreE(c,'?',900,140,66,{z:zoom(T,tCombienC,.5),coul:ORANGE});
      if(T>=tRectC) etiquetteME(c,'un rectangle',528,640,52,{z:zoom(T,tRectC,.45),coul:'#2b8a3e'});
      tab.maj(); return; }

    if(T>=q){ /* le carré en grand ; à la réponse, un code dans chaque coin, au mot */
      fondFa6E(c); const enR=T>=r, nu={};
      if(enR) tCompte.forEach((t,i)=>{ if(T>=t) nu[i]=zoom(T,t,.5); });
      figureFA(c,CARRE,{coul:'#a5d8ff',trait:'#1864ab',lw:10,numSommets:nu,taille:60,ecart:64});
      if(enR) tCompte.forEach((t,i)=>{ if(T>=t-.05){ const [S,P,Q]=coin(CARRE,i); codeFA(c,S,P,Q,{t:70,lw:8,u:entreE(T,t-.05,t+.4),lueur:T<t+.8?1:0}); } });
      if(!enR&&T>=tCombienQ) rondNombreE(c,'?',900,130,62,{z:zoom(T,tCombienQ,.5),coul:ORANGE});
      if(enR&&T>=tQuatreR) etiquetteME(c,'4 angles droits',528,95,52,{z:zoom(T,tQuatreR,.45),coul:ROSE});
      tab.maj(); return; }

    /* l'accroche : la table du salon ; ma grande sœur a dessiné un carré sur une feuille */
    if(T<finTitre){ tab.maj(); return; }
    salonFa6E(c); feuilleFa6E(c,120,438,540,276,-.03);
    const u=entreE(T,tDessine0,tCarre0+.7);
    figureFA(c,rectPtsFA(270,458,240,240,-2.3),{coul:null,trait:'#495057',lw:9,u,ombre:false});
    if(T<tCarre0+.7){ const pts=rectPtsFA(270,458,240,240,-2.3); let s=u*4, i=Math.min(3,Math.floor(s)); const a=pts[i], b=pts[(i+1)%4], fr=Math.min(1,s-i);
      crayonFa6E(c,a[0]+(b[0]-a[0])*fr,a[1]+(b[1]-a[1])*fr,{z:zoom(T,tDessine0-.4,.35)}); }
    soeurFa6E(c,850,470,.86,{T});
    if(T>=tGrande0&&T<tCode0) etiquetteME(c,'ma grande sœur',800,80,52,{z:zoom(T,tGrande0,.45),coul:'#7048e8'});
    if(T>=tCode0) etiquetteME(c,`code tous ses angles droits${NBSP}!`,528,72,48,{z:zoom(T,tCode0,.45),coul:ROSE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de'),qd('petits carrés'),qd(`je dessine${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Un carré a'),rd(`quatre angles droits${NBSP}:`),rd('un, deux, trois,'),rd('quatre codes.')];

  const miniC=`<svg width="330" height="280" viewBox="0 0 330 280"><rect width="330" height="280" rx="24" fill="#fffdf7"/>`+
    `<rect x="40" y="50" width="190" height="190" fill="#a5d8ff" stroke="#1864ab" stroke-width="10"/>`+
    `<path d="M40,206 L74,206 L74,240" fill="rgba(255,201,201,.8)" stroke="#e03131" stroke-width="7"/>`+
    `<text x="285" y="175" font-family="Segoe UI" font-weight="900" font-size="100" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de codes&nbsp;?',miniC);
  return { clips,FIN,titre:'Le carré de ma sœur',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['1',tq('A'),tq('un')],['4',tq('B'),tq('quatre')],['2',tq('C'),tq('deux')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); document.body?.classList?.toggle('repFa6',T>=r&&T<com);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tCompte[3]?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
