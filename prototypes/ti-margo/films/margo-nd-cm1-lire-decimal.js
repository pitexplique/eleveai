/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 06 : « Le crocodile du fleuve » (micro decimal_lire), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-lire-decimal-short.json.
   Ti Margo, en barque, regarde de loin un crocodile de 3,46 m. Q : que vaut chaque chiffre ? A 3 unités et 46 dixièmes,
   B 3 unités, 4 dixièmes et 6 centièmes, C 34 unités et 6 dixièmes → B. 3,46 m = 3 unités et 46 centièmes. À toi : 0,28 m.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd06).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd06(n,d){ return `<span class="frNd06"><span>${n}</span><span>${d}</span></span>`; }
function decNd06(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd06(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd06(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd06(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd06(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd06(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre, et l'explication aussi si elle est fausse (faux = true) */
function piegeNd06(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd06(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd06(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; court = 0 à l'arrêt ; coiffe : 'chapeau' (de brousse) ou rien ; dossard */
function margoNd06(c,x,yBas,s,T,{court=0,coiffe=null,dossard=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066';
  c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ const b=sg*a; c.strokeStyle=coul; c.lineWidth=17;
    c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.sin(b)*34,-32); c.lineTo(Math.sin(b)*34+10,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(Math.sin(b)*34+18,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(8,-118); c.lineTo(8-28*Math.cos(a),-92); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(dossard){  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-6,-118,34,30,4); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(0,-108,22,5); c.fillRect(0,-99,16,5); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-118); c.lineTo(10+30*Math.cos(a),-94); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-208,62,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-10,-210); c.quadraticCurveTo(-6,-250,22,-246); c.quadraticCurveTo(50,-250,54,-210); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.restore(); }
/* Un CROCODILE couché, de profil, la tête à droite : (x, yBas) = sous le ventre, au milieu ; L = sa longueur */
function crocoNd06(c,x,yBas,L,T=0,coul='#5c940d'){ c.save(); c.translate(x,yBas); const s=L/600; c.scale(s,s); const F='#2b4a08';
  c.fillStyle=coul; c.strokeStyle=F; c.lineWidth=6; c.lineJoin='round';
  const bz=(a,b,d,u)=>a.map((v,i)=>(1-u)*(1-u)*v+2*u*(1-u)*b[i]+u*u*d[i]); /* les écailles, posées SUR la ligne du dos */
  c.fillStyle=F; for(let k=0;k<15;k++){ const u=k/14*1.9, [xx,yy]=u<1?bz([-300,-14],[-190,-74],[-110,-92],.2+u*.8):bz([-110,-92],[0,-122],[90,-94],u-1), t=10+8*Math.min(1,u); c.beginPath(); c.moveTo(xx-t*.8,yy+6); c.lineTo(xx-2,yy-t); c.lineTo(xx+t*.8,yy+6); c.fill(); }
  c.fillStyle=coul;
  c.beginPath(); c.moveTo(-300,-14); c.quadraticCurveTo(-190,-74,-110,-92); c.quadraticCurveTo(0,-122,90,-94); c.quadraticCurveTo(130,-118,160,-94); c.lineTo(285,-62); c.quadraticCurveTo(304,-52,296,-40); c.lineTo(140,-30); c.quadraticCurveTo(0,-2,-130,-12); c.quadraticCurveTo(-220,-6,-300,-14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d8e8a8'; c.beginPath(); c.moveTo(-150,-14); c.quadraticCurveTo(0,-34,140,-32); c.quadraticCurveTo(0,0,-150,-14); c.fill();
  c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.moveTo(292,-48); c.lineTo(168,-56); c.stroke(); c.fillStyle='#fff'; for(let k=0;k<7;k++){ c.beginPath(); c.moveTo(186+k*15,-55+k*.9); c.lineTo(193+k*15,-44+k*.9); c.lineTo(200+k*15,-54+k*.9); c.fill(); }
  c.fillStyle=coul; c.lineWidth=6; for(const px of [-95,75]){ c.beginPath(); c.moveTo(px-30,-52); c.quadraticCurveTo(px-40,-18,px-18,-6); c.lineTo(px-14,12); c.lineTo(px+46,12); c.quadraticCurveTo(px+44,-4,px+20,-8); c.quadraticCurveTo(px+34,-30,px+24,-54); c.stroke(); c.fill(); c.beginPath(); c.moveTo(px+8,12); c.lineTo(px+8,2); c.moveTo(px+26,12); c.lineTo(px+26,2); c.stroke(); }
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(140,-100,13,0,7); c.fill(); c.lineWidth=4; c.stroke(); c.fillStyle='#212529'; c.fillRect(138,-110,5,20); c.restore(); }
/* Le FLEUVE : ciel, berge de sable, herbes, eau (de yE jusqu'en bas) ; yB = le haut de la berge */
function fleuveNd06(c,T,yB=190,yE=400){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,yB+60); c.fillStyle='#8fbf5a'; c.beginPath(); c.moveTo(0,yB+20); for(let k=0;k<=8;k++) c.quadraticCurveTo(k*132+30,yB-70-(k%3)*24,k*132+132,yB+20); c.lineTo(1056,yB+60); c.lineTo(0,yB+60); c.fill();
  c.fillStyle='#f1d9a0'; c.fillRect(0,yB+10,1056,yE-yB); c.fillStyle='#4dabf7'; c.fillRect(0,yE,1056,720-yE); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4;
  for(let k=0;k<12;k++){ const x=((k*197+T*22)%1120)-40, y=yE+34+(k*53)%(720-yE-50); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+22,y-9,x+44,y); c.stroke(); }
  c.strokeStyle='#5c940d'; c.lineWidth=6; for(let k=0;k<7;k++){ const x=960+k*13; c.beginPath(); c.moveTo(x,yE+6); c.quadraticCurveTo(x+Math.sin(T+k)*6,yE-40,x+(k-3)*5,yE-78-(k%3)*14); c.stroke(); } }

FILMS['lire-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.97, '01-question':19.79, '01b-reponse':15.53, '02-commentaire':10.21, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frNd06{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1em;}
    .frNd06 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd06 span:last-child{padding-top:2px;} #carte .choix{font-size:43px!important;line-height:1.12;min-height:116px!important;}`; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const finTitre=m0('Je')-.08, tReponds=mc('Réponds');
  const tBarque=m0('barque'), tFleuve=m0('fleuve'), tLoin=m0('loin'), tCroco=m0('crocodile'), tTrois0=m0('trois');
  const tTroisQ=mq('trois'), tQue=mq('que');
  const tB=mr('B'), tTroisR=mr('Trois'), tQuatR=mr('quatre'), tSixR=mr('six'), tLe=mr('Le'), tTroisR2=mr('trois',2), tEtR=mr('et'), tQSix=mr('quarante-six'), tMetre=mr('mètre'), tA=mr('A'), tDixA=mr('dixièmes',2), tC=mr('C'), tDep=mr('déplacé');
  const tToi=mc('toi'), tPetit=mc('petit'), tZeroC=mc('zéro'), tComC=mc('Comment');
  const U=coulRangND('u');
  const rep=tTroisR-.12;

  function dessiner(T){ const c=tab.c; tab.effacer(); const aToi=T>=com, enR=T>=rep&&!aToi;
    if(T<q){ /* l'accroche : en barque, de loin ; le crocodile sur la rive */
      fleuveNd06(c,T); crocoNd06(c,668,372,590,T);
      margoNd06(c,222,610+Math.sin(T*1.3)*5,1.15,T,{coiffe:'chapeau'}); barqueE(c,222,620+Math.sin(T*1.3)*5,1.25,{T:0,rameur:false,a:Math.sin(T*1.3)*.03});
      if(T<tCroco) et(c,T,tFleuve,'le fleuve',760,560,56,BLEU);
      if(T>=tTrois0) et(c,T,tTrois0,`3,46${NBSP}m`,668,160,84,VERT,1); }
    else if(aToi){ /* à toi : le petit, 0,28 m */
      fleuveNd06(c,T,150,330); crocoNd06(c,600,318,400,T,'#74b816'); et(c,T,tToi,`À toi${NBSP}!`,190,70,58,ORANGE);
      panneau(410,292); if(T>=tZeroC) ligneNd06(c,T,528,505,150,[{n:'0,28',t:tZeroC},{w:'m',t:tZeroC,k:.8}]);
      texteNd06(c,T,tComC,`comment le lis-tu${NBSP}?`,528,640,60,RG); }
    else if(!enR){ /* la question : que vaut chaque chiffre ? */
      fleuveNd06(c,T,150,330); crocoNd06(c,540,318,620,T); panneau(410,292);
      decimalND(c,'3,46',528,505,180,{z:T<tTroisQ?1:zoom(T,tTroisQ,.4)}); texteNd06(c,T,tQue,`que vaut chaque chiffre${NBSP}?`,528,645,58,RG); }
    else { /* la réponse : le tableau des rangs */
      tableauND(c,T,528,213,215,['3','4','6'],{tCh:[tTroisR,tQuatR,tSixR],tVirgule:tTroisR,lueurs:{u:T>=tTroisR&&T<tQuatR?1:0,di:T>=tQuatR&&T<tSixR?1:0,ce:T>=tSixR&&T<tLe?1:0}});
      ligneNd06(c,T,528,402,80,[{n:'3,46',t:tLe},{w:'m',t:tLe,k:.75},{w:'=',t:tTroisR2},{w:`3${NBSP}unités`,t:tTroisR2,c:U,k:.66},{w:'et',t:tEtR,k:.66},{w:`46${NBSP}centièmes`,t:tQSix,c:CE,k:.64}],{jour:.32});
      piegeNd06(c,T,'A',110,530,['des dixièmes en trop'],tA,tDixA-.2,tC-.2,{taille:54,r:32});
      piegeNd06(c,T,'C',110,645,['la virgule est après le 3'],tC,tDep,tDep+1.5,{taille:54,r:32}); }
    tab.maj(); }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('que'); const phraseQ=[phraseE('Que vaut',[mq('que'),mq('vaut')]),phraseE(`chaque chiffre${NBSP}?`,[mq('chaque'),mq('chiffre')])];
  const tq=(w,k=1)=>mq(w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
    phrase:phraseQ,pause:pauseQ,
    choix:[[`3${NBSP}unités<br>et 46${NBSP}dixièmes`,tq('A'),tq('trois',2)],[`3${NBSP}unités, 4${NBSP}dixièmes<br>et 6${NBSP}centièmes`,tq('B'),tq('trois',3)],[`34${NBSP}unités<br>et 6${NBSP}dixièmes`,tq('C'),tq('trente-quatre')]],
    tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseE('trois unités, quatre',[tTroisR,mr('unités'),tQuatR]),phraseE('dixièmes, six centièmes',[mr('dixièmes'),tSixR,mr('centièmes')])],suite:[] };

  poserMiniature(outils,tQue+1,`Que vaut<br>chaque chiffre${NBSP}?`,ardoiseMini([[`${NBSP}3,46${NBSP}m${NBSP}`,'#8ce99a'],[`3 ? 4 ? 6 ?`,'#ff8787']]));
  return { clips,FIN,titre:"Le crocodile du fleuve",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
