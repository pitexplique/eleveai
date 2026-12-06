/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — SHORT 01 : « Les biscuits du goûter » (micro ce1_figure_reconnaitre), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-figures-short.json.
   Ma petite sœur veut le biscuit carré. A : un carré posé sur la pointe ; B : un rectangle ; C : un triangle → A.
   Réponse : A tourne et se pose à plat, ses quatre côtés pareils s'éclairent. Commentaire : un objet rond (horloge, assiette, tapis en ombres).
   Dessins communs : figureFA, rectPtsFA (margo-dessins-ce1-figures.js). Ceinture blanche.
   ============================================================ */

/* La cuisine : mur carrelé crème, plan de travail gris */
function cuisineFa1E(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(250,176,5,.25)'; c.lineWidth=2; for(let x=0;x<1056;x+=80){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,540); c.stroke(); }
  for(let y=0;y<540;y+=80){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(0,540,1056,26); c.fillStyle='#dee2e6'; c.fillRect(0,566,1056,154); }
/* Un BISCUIT de n'importe quelle forme (pts = sommets, ou cercle si rond = [x, y, r]) : pâte dorée, bord cuit, grains de sucre */
function biscuitFa1E(c,pts,{z=1,alpha=1,lueurCotes={},rond=null,lw=9}={}){ if(z<=0) return;
  if(rond){ const [x,y,r]=rond; c.save(); c.globalAlpha=alpha; cercleFA(c,x,y,r,{coul:'#e9b872',trait:'#a0622d',lw,z}); c.restore(); }
  else figureFA(c,pts,{coul:'#e9b872',trait:'#a0622d',lw,z,alpha,lueurCotes});
  const [gx,gy]=rond?rond:centreFA(pts), k=Math.min(1.08,z); c.save(); c.globalAlpha=alpha; c.fillStyle='#a0622d';
  for(const [dx,dy] of [[-.3,-.15],[.25,-.25],[0,.2],[.3,.25],[-.25,.3]]){ const R=rond?rond[2]:28; c.beginPath(); c.arc(gx+dx*R*k*(rond?1:2.6),gy+dy*R*k*(rond?1:2.6),rond?5:8,0,7); c.fill(); }
  c.restore(); }
/* Ma petite sœur (petite margouillate verte, nœud rose) ; bras = la main tendue (0 → 1) */
function soeurFa1E(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#69db7c', VF='#2b8a3e';
  c.strokeStyle=VF; c.fillStyle=V; c.lineWidth=4;
  c.beginPath(); c.moveTo(30,-40); c.quadraticCurveTo(110,-30+6*Math.sin(T*3),120,-90); c.quadraticCurveTo(100,-40,30,-20); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-80,46,70,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#d3f9d8'; c.beginPath(); c.ellipse(0,-70,28,48,0,0,7); c.fill();
  c.fillStyle=V; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*24,-8,18,10,0,0,7); c.fill(); c.stroke(); }
  c.lineWidth=14; c.strokeStyle=V; c.lineCap='round';
  c.beginPath(); c.moveTo(-34,-110); c.lineTo(-34-60*bras-20,-118-30*bras); c.stroke();
  c.beginPath(); c.moveTo(34,-110); c.lineTo(56,-80); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-180,52,44,0,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(sx*22,-196,17,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(sx*22-4,-194,8,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.arc(0,-168,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#f06595'; c.beginPath(); c.moveTo(20,-222); c.lineTo(52,-240); c.lineTo(50,-206); c.closePath(); c.moveTo(20,-222); c.lineTo(-10,-244); c.lineTo(-8,-206); c.closePath(); c.fill();
  c.beginPath(); c.arc(20,-222,8,0,7); c.fill();
  c.restore(); }
/* La boîte en fer des biscuits, ouverte, avec des biscuits de toutes les formes */
function boiteFa1E(c,x,yBas,{z=1,k:kk=1}={}){ if(z<=0) return; const k=Math.min(1.06,z)*kk; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-230,-150,460,150,22); c.fill(); c.fillStyle='#ffd43b'; c.fillRect(-230,-110,460,16);
  c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(0,-150,230,40,0,0,7); c.fill();
  c.restore(); c.save(); c.translate(x,yBas); c.scale(k,k);
  biscuitFa1E(c,null,{rond:[-150,-175,42],lw:6}); biscuitFa1E(c,rectPtsFA(-85,-225,80,80,0),{lw:6});
  biscuitFa1E(c,rectPtsFA(20,-210,120,60,0),{lw:6}); biscuitFa1E(c,[[150,-150],[230,-150],[190,-225]],{lw:6});
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-230,-150,460,40,10); c.fill();
  c.restore(); }

FILMS['figures']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.43,'01-question':8.61,'01b-reponse':8.66,'02-commentaire':6.9,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} #carte #cq[style*="64px"]{margin-bottom:22px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tHeure0=m0("l'heure"), tGouter0=m0('goûter'), tSoeur0=m0('sœur'), tCarre0=m0('carré');
  const mq=(w,n=1)=>mot('01-question',w,n), tLequelQ=mq('Lequel'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tPointeR=mr('pointe'), tMaisR=mr('mais'), tQuatreR=mr('quatre'), tPareilsR=mr('pareils'), tCarreR=mr('carré'), tMiamR=mr('Miam');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tObjetC=mc('objet'), tRondC=mc('rond'), tChezC=mc('chez'), tDis=mc('Dis-le');
  const finTitre=tHeure0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const XA=205, XB=535, XC=860, Y=330;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un objet rond ; la cuisine en ombres (horloge, assiette, tapis) */
      cuisineFa1E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const om='#343a40', z=zoom(T,com,.4);
      cercleFA(c,300,240,120,{coul:om,trait:'#212529',lw:8,z}); /* l'horloge */
      c.strokeStyle='#868e96'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(300,240); c.lineTo(300,165); c.moveTo(300,240); c.lineTo(355,258); c.stroke();
      c.fillStyle=om; c.fillRect(470,490,520,24); c.beginPath(); c.ellipse(730,474,170,34,0,0,7); c.fill(); /* la table et l'assiette */
      c.fillStyle='#495057'; c.beginPath(); c.ellipse(730,470,110,20,0,0,7); c.fill();
      c.fillStyle=om; c.beginPath(); c.ellipse(420,650,250,50,0,0,7); c.fill(); /* le tapis rond */
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,180,66,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tRondC) etiquetteME(c,'un objet rond',730,150,58,{z:zoom(T,tRondC,.45),coul:BLEU});
      if(T>=tChezC) rondNombreE(c,'?',730,320,62,{z:zoom(T,tChezC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* les trois biscuits, puis la réponse */
      const enR=T>=r; cuisineFa1E(c);
      c.fillStyle='#e8c99b'; c.beginPath(); c.roundRect(25,85,1006,490,30); c.fill(); c.strokeStyle='#b08150'; c.lineWidth=6; c.stroke(); /* la planche */
      const dim=enR&&T>=tA?.3:1;
      /* A : un carré posé sur la pointe ; à « mais », il tourne et se pose à plat */
      const rot=45*(1-douxE(entreE(T,tMaisR,tMaisR+.6))), s=240;
      const ptsA=rectPtsFA(XA-s/2,Y-s/2,s,s,enR?rot:45);
      const lc={}; if(enR) for(let i=0;i<4;i++){ const t=tQuatreR+i*.18; if(T>=t) lc[i]=Math.min(1,entreE(T,t,t+.2)); }
      biscuitFa1E(c,ptsA,{lueurCotes:lc});
      if(enR&&T>=tPointeR&&T<tMaisR){ const p=ptsA.reduce((m,v)=>v[1]>m[1]?v:m); c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(p[0],p[1],36,0,7); c.fill(); }
      biscuitFa1E(c,rectPtsFA(XB-140,Y-85,280,170,0),{alpha:dim});
      biscuitFa1E(c,[[XC-140,Y+125],[XC+140,Y+125],[XC,Y-145]],{alpha:dim});
      [['A',XA,tAQ],['B',XB,tBQ],['C',XC,tCQ]].forEach(([l,x,t])=>{ if(T>=t) rondNombreE(c,l,x,640,40,{z:zoom(T,t,.5),coul:enR&&l==='A'?VERT:'#e8590c',fond:'rgba(255,255,255,.95)'}); });
      if(!enR&&T>=tLequelQ) rondNombreE(c,'?',950,60,42,{z:zoom(T,tLequelQ,.5),coul:ORANGE});
      if(enR&&T>=tPointeR&&T<tMaisR) etiquetteME(c,'sur la pointe',XA+330,90,50,{z:zoom(T,tPointeR,.45)});
      if(enR&&T>=tPareilsR) etiquetteME(c,'4 côtés pareils',XA+380,90,54,{z:zoom(T,tPareilsR,.45),coul:BLEU});
      if(enR&&T>=tCarreR) etiquetteME(c,'un carré',XA+20,Y+200,56,{z:zoom(T,tCarreR,.45),coul:ROSE});
      tab.maj(); return; }

    /* l'accroche : la cuisine, la boîte de biscuits, ma petite sœur tend la main */
    cuisineFa1E(c);
    boiteFa1E(c,430,560,{z:zoom(T,tGouter0-.2,.4),k:1.45});
    if(T>=tSoeur0-.3) soeurFa1E(c,880,680,1.75,{T,bras:entreE(T,tCarre0-.4,tCarre0)});
    if(T>=tCarre0){ const z=zoom(T,tCarre0,.45); etiquetteME(c,`le carré${NBSP}!`,800,90,64,{z,coul:ROSE}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Lequel est'),qd(`le biscuit carré${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd('Il est posé sur la pointe,'),rd('mais ses quatre côtés'),rd(`sont pareils${NBSP}:`),rd("c'est un carré."),rd(`Miam${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#e8c99b"/>`+
    `<polygon points="110,40 190,120 110,200 30,120" fill="#e9b872" stroke="#a0622d" stroke-width="8" stroke-linejoin="round"/>`+
    `<polygon points="200,250 310,250 255,165" fill="#e9b872" stroke="#a0622d" stroke-width="8" stroke-linejoin="round"/>`+
    `<text x="265" y="120" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Lequel<br>est carré&nbsp;?',miniC);
  return { clips,FIN,titre:'Les biscuits du goûter',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tCarreR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
