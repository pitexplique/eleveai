/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 03 : « L'heure du goûter » (micro ce1_duree_matin_apres_midi), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-matin-soir-short.json.
   L'horloge du four affiche 16 h : c'est l'heure du goûter. 16 h = 4 h + 12 h : 4 h de l'après-midi.
   Bonne réponse C. Commentaire : l'école commence à 9 h, le matin ou l'après-midi ? Ceinture blanche.
   ============================================================ */

/* La cuisine : carrelage bleu pâle, plan de travail, fenêtre au soleil de l'après-midi */
function cuisineDo3E(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(116,192,252,.35)'; c.lineWidth=2; for(let x=0;x<1056;x+=88){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,560); c.stroke(); }
  for(let y=0;y<560;y+=88){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.fillStyle='#c08552'; c.fillRect(0,560,1056,160); }
/* Le four : une grande porte vitrée, et en haut l'horloge du four qui affiche l'heure en chiffres ; (x, y) = coin haut-gauche */
function fourDo3E(c,x,y,w,h,txt,lueur=0){ c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,16); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(x+w*.08,y+h*.34,w*.84,h*.58,12); c.fill(); c.fillStyle='#ffa94d'; c.globalAlpha=.35; c.beginPath(); c.roundRect(x+w*.14,y+h*.42,w*.72,h*.42,10); c.fill(); c.globalAlpha=1;
  c.fillStyle='#868e96'; c.fillRect(x+w*.12,y+h*.3,w*.76,10);
  const ex=x+w*.5, ey=y+h*.16;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(ex-w*.3-12,ey-h*.1-12,w*.6+24,h*.2+24,14); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(ex-w*.3,ey-h*.1,w*.6,h*.2,10); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(h*.15)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,ex,ey+2); }
  for(const k of [0,1]){ c.fillStyle='#495057'; c.beginPath(); c.arc(x+w*(k?.88:.12),ey,h*.045,0,7); c.fill(); } }
/* Une assiette de biscuits (biscuitE) posée sur la table */
function assietteDo3E(c,x,y,s=1){ c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,150*s,42*s,0,0,7); c.fill(); c.stroke();
  for(const [dx,dy] of [[-70,-14],[0,-26],[70,-14],[-34,-48],[36,-48]]) biscuitE(c,x+dx*s,y+dy*s,34*s); }
/* L'école : mur clair, porte bleue, cloche ; mon cartable posé devant */
function ecoleDo3E(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,600,1056,120);
  c.fillStyle='#fff4e6'; c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.moveTo(120,600); c.lineTo(120,250); c.lineTo(528,90); c.lineTo(936,250); c.lineTo(936,600); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(448,400,160,200,[70,70,0,0]); c.fill();
  c.fillStyle='#74c0fc'; for(const x of [190,780]) c.fillRect(x,330,90,90);
  c.fillStyle='#fab005'; c.beginPath(); c.arc(528,250,40,Math.PI,2*Math.PI); c.lineTo(568,262); c.lineTo(488,262); c.closePath(); c.fill(); }
function cartableDo3E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=5; c.beginPath(); c.roundRect(-80,-150,160,150,20); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-80,-150,160,70,[20,20,10,10]); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.fillRect(-12,-92,24,22); c.strokeStyle='#862e2e'; c.lineWidth=8; c.beginPath(); c.arc(0,-150,32,Math.PI,2*Math.PI); c.stroke(); c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo3E(c,parts,x,y,taille,T,coul='#212529'){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['matin-soir']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.34,'01-question':13.71,'01b-reponse':10.09,'02-commentaire':9.615,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;font-size:46px;line-height:1.05;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tFour0=m0('four'), tSeize0=m0('seize'), tGouter0=m0('goûter');
  const mq=(w,n=1)=>mot('01-question',w,n), tSeizeQ=mq('Seize');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tQuatreR=mr('Quatre'), tPlusR=mr('plus'), tDouzeR=mr('douze'), tSeizeR=mr('seize'), tSeizeBR=mr('Seize',2), tApresR=mr('l\'après-midi'), tMiam=mr('Miam');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tEcoleC=mc('l\'école'), tNeufC=mc('neuf'), tMatinC=mc('matin'), tApresC=mc('l\'après-midi'), tDis=mc('Dis-le');
  const finTitre=tFour0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const H=(h,m)=>m?`${h}${NBSP}h${NBSP}${m}`:`${h}${NBSP}h`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : l'école commence à 9 h */
      ecoleDo3E(c); if(T>=tEcoleC-.2) cartableDo3E(c,960,600,.8);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,180,60,68*zoom(T,tToiC,.4),ROSE);
      if(T>=tNeufC) etiquetteME(c,H(9),528,250,96,{z:zoom(T,tNeufC,.45),coul:ROSE});
      if(T>=tMatinC) etiquetteME(c,'le matin',190,665,54,{z:zoom(T,tMatinC,.45),coul:BLEU});
      if(T>=tApresC) ecrire(c,'ou',375,665,50*zoom(T,tApresC,.4),'#212529');
      if(T>=tApresC) etiquetteME(c,`l'après-midi${NBSP}?`,640,665,54,{z:zoom(T,tApresC,.45),coul:ORANGE});
      tab.maj(); return; }

    if(T>=tQuatreR-.25){ /* la réponse : 4 + 12 = 16 (avant « Quatre », le four et « 16 h » restent) */
      cuisineDo3E(c);
      ligneDo3E(c,[['4',tQuatreR,ROSE],[' + ',tPlusR],['12',tDouzeR,BLEU],[' = ',tSeizeR],['16',tSeizeR,ROSE]],528,120,120,T);
      if(T>=tSeizeBR) etiquetteME(c,`${H(16)} =`,528,290,80,{z:zoom(T,tSeizeBR,.45),coul:'#212529'});
      if(T>=tApresR) etiquetteME(c,`${H(4)} de l'après-midi`,528,430,74,{z:zoom(T,tApresR,.45),coul:ROSE,lueur:1});
      if(T>=tMiam-.2) assietteDo3E(c,528,640,1.1);
      tab.maj(); return; }

    if(T>=q){ /* la question : 16 h en grand */
      cuisineDo3E(c);
      fourDo3E(c,60,170,380,420,H(16),1);
      if(T>=tSeizeQ) ecrire(c,H(16),750,330,230*zoom(T,tSeizeQ,.4),ROSE);
      if(T>=tSeizeQ+1&&T<r) rondNombreE(c,'?',750,560,60,{z:zoom(T,tSeizeQ+1,.5),coul:ORANGE});
      tab.maj(); return; }

    /* la cuisine : le four et son horloge, la table du goûter */
    cuisineDo3E(c);
    fourDo3E(c,90,140,420,460,T>=tSeize0?H(16):'',T>=tSeize0?1:0);
    c.fillStyle='#a0703f'; c.fillRect(600,470,420,28); c.fillRect(630,498,24,160); c.fillRect(966,498,24,160);
    if(T>=tGouter0-.3) assietteDo3E(c,810,450,.95);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Seize heures,'),qd('c\'est :')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd('Quatre plus douze,'),rd('seize.'),rd('Seize heures,'),rd('c\'est quatre heures'),rd('de l\'après-midi.'),rd('Miam, le goûter !')];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="10" y="10" width="310" height="230" rx="20" fill="#ced4da" stroke="#868e96" stroke-width="6"/>`+
    `<rect x="45" y="45" width="240" height="110" rx="14" fill="#212529"/><text x="165" y="128" font-family="Segoe UI" font-weight="800" font-size="84" fill="#69db7c" text-anchor="middle">16&#160;h</text></svg>`;
  poserMiniature(outils,q-.3,'16&nbsp;h&nbsp;:<br>le matin ou<br>l\'après-midi&nbsp;?',miniC);
  return { clips,FIN,titre:'L\'heure du goûter',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`${H(4)} du matin`,tq('A'),tq('matin')],[`${H(6)} du soir`,tq('B'),tq('soir')],[`${H(4)} de<br>l'après-midi`,tq('C'),tq('l\'après-midi')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tApresR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
