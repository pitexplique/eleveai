/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 05 : « Les quarts d'orange de la mi‑temps » (micro fraction_mixte_regrouper), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-regrouper-short.json.
   C'est la mi-temps : Ti Margo a coupé les oranges en quatre. Q : 3 oranges + 2/4 d'orange ; A 6/4, B 5/4, C 14/4 → C.
   Réponse : 3 = 12/4 ; 12/4 + 2/4 = 14/4 ; A « 3 × 2 » et B « 3 + 2 » barrés. À toi : 1 + 3/4 = …/4 ? Fractions toujours EMPILÉES.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd05).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd05(n,d){ return `<span class="frNd05"><span>${n}</span><span>${d}</span></span>`; }
function decNd05(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd05(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd05(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd05(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd05(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd05(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeNd05(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd05(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd05(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; court = 0 à l'arrêt ; coiffe : 'chapeau' (de brousse) ou rien ; dossard */
function margoNd05(c,x,yBas,s,T,{court=0,coiffe=null,dossard=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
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
/* Une ORANGE coupée en 4 quarts : les « pris » premiers sont là ; ecarte (0 → 1) les sépare */
function orangeNd05(c,x,y,r,pris=4,{ecarte=0,z=1,lueur=0}={}){ if(z<=0) return; const R=r*Math.min(1.12,z);
  for(let i=0;i<4;i++) if(i<pris){ const a0=-Math.PI/2+i*Math.PI/2, am=a0+Math.PI/4, e=R*(.05+.28*ecarte); quartNd05(c,x+Math.cos(am)*e,y+Math.sin(am)*e,R,a0,lueur); }
    else { c.save(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; c.setLineDash([9,9]); const a0=-Math.PI/2+i*Math.PI/2, e=R*.05, am=a0+Math.PI/4; c.beginPath(); c.moveTo(x+Math.cos(am)*e,y+Math.sin(am)*e); c.arc(x+Math.cos(am)*e,y+Math.sin(am)*e,R*.97,a0,a0+Math.PI/2); c.closePath(); c.stroke(); c.restore(); } }
/* Un QUART d'orange : la pointe en (x, y), rayon r, depuis l'angle a0 */
function quartNd05(c,x,y,r,a0,lueur=0){ const a1=a0+Math.PI/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*1.14,a0-.06,a1+.06); c.closePath(); c.fill(); }
  c.fillStyle='#f76707'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a0,a1); c.closePath(); c.fill();
  c.fillStyle='#fff3d6'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*.9,a0,a1); c.closePath(); c.fill();
  c.fillStyle='#ffa01c'; for(let k=0;k<2;k++){ const b0=a0+k*Math.PI/4+.07, b1=b0+Math.PI/4-.14, bm=(b0+b1)/2; c.beginPath(); c.moveTo(x+Math.cos(bm)*r*.13,y+Math.sin(bm)*r*.13); c.arc(x,y,r*.82,b0,b1); c.closePath(); c.fill(); }
  c.strokeStyle='#b84300'; c.lineWidth=Math.max(2.5,r*.035); c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a0,a1); c.closePath(); c.stroke(); }
/* Le TERRAIN de foot : ciel, herbe en bandes, un but au fond */
function terrainNd05(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,250); c.fillStyle='#69db7c'; c.fillRect(0,250,1056,470); c.fillStyle='#51cf66'; for(let k=0;k<3;k++) c.fillRect(0,290+k*150,1056,70);
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=2; for(let k=1;k<14;k++){ c.beginPath(); c.moveTo(330+k*28,90); c.lineTo(330+k*28,262); c.stroke(); } for(let k=1;k<7;k++){ c.beginPath(); c.moveTo(330,90+k*25); c.lineTo(726,90+k*25); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=12; c.beginPath(); c.moveTo(330,268); c.lineTo(330,90); c.lineTo(726,90); c.lineTo(726,268); c.stroke(); c.lineWidth=6; c.beginPath(); c.moveTo(0,268); c.lineTo(1056,268); c.stroke(); }
/* La GLACIÈRE bleue ouverte : (x, yBas), w */
function glaciereNd05(c,x,yBas,w,h=150){ c.fillStyle='#e7f5ff'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2-12,yBas-h-18,w+24,40,12); c.fill(); c.stroke();
  c.fillStyle='#228be6'; c.beginPath(); c.roundRect(x-w/2,yBas-h+10,w,h-10,16); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.fillRect(x-w/2+10,yBas-h*.5,w-20,12); }

FILMS['regrouper']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.04, '01-question':17.47, '01b-reponse':13.97, '02-commentaire':7.22, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frNd05{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1em;}
    .frNd05 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd05 span:last-child{padding-top:2px;} #titre{font-size:45px!important;}`; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const finTitre=m0("C'est")-.08, tReponds=mc('Réponds');
  const tMi=m0('mi-temps'), tCoupe=m0('coupé'), tOr0=m0('oranges'), tQ0=m0('quatre');
  const tTrois=mq('trois'), tOrQ=mq('oranges'), tEtQ=mq('et'), tDeux=mq('deux'), tComb=mq('Combien');
  const tC=mr('C'), tTroisR=mr('Trois'), tCestR=mr("c'est"), tDouze=mr('douze'), tPlusR=mr('Plus'), tDeuxR=mr('deux'), tQuat=mr('quatorze'), tA=mr('A'), tMuA=mr('trois',3), tB=mr('B'), tAjB=mr('trois',4);
  const tToi=mc('toi'), tUneC=mc('une'), tEtC=mc('et'), tTroisC=mc('trois'), tFait=mc('fait'), tCombC=mc('combien');
  const rep=tTroisR-.12;

  function dessiner(T){ const c=tab.c; tab.effacer(); const aToi=T>=com, enR=T>=rep&&!aToi;
    if(T<q){ terrainNd05(c); /* l'accroche : la mi-temps, la glacière d'oranges */
      ballonFootE(c,930,610,52); margoNd05(c,190,690,1.55,T);
      [[500,400],[590,392],[680,400],[545,372],[640,370]].forEach(([x,y],k)=>quartNd05(c,x,y,62,Math.PI*1.05+k*.18));
      glaciereNd05(c,590,590,330,170);
      if(T<tOr0) et(c,T,tMi,'la mi-temps',528,90,66,BLEU,1);
      if(T>=tOr0){ c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(284,20,490,300,26); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke();
        orangeNd05(c,426,170,94,4,{z:zoom(T,tOr0,.4),ecarte:entreE(T,tQ0,tQ0+.5)}); if(T>=tQ0) ecrire(c,'en 4',660,172,76*Math.min(1.05,zoom(T,tQ0,.4)),J); } }
    else if(aToi){ terrainNd05(c); /* à toi : 1 + 3/4 = …/4 ? */
      et(c,T,tToi,`À toi${NBSP}!`,175,70,58,ORANGE);
      if(T>=tUneC) orangeNd05(c,400,285,118,4,{z:zoom(T,tUneC,.4)}); if(T>=tTroisC) orangeNd05(c,760,285,118,3,{z:zoom(T,tTroisC,.4)});
      panneau(440,262);
      ligneNd05(c,T,528,575,120,[{w:'1',t:tUneC,c:OR},{w:'+',t:tEtC},{f:[3,4],t:tTroisC,c:BL},{w:'=',t:tFait},{f:['…',4],t:tCombC},{w:`?`,t:tCombC,c:RG}]); }
    else if(!enR){ terrainNd05(c); /* la question : 3 oranges + 2/4 d'orange */
      if(T>=tTrois) for(let i=0;i<3;i++) orangeNd05(c,135+i*235,225,100,4,{z:zoom(T,tTrois+i*.15,.4)});
      if(T>=tDeux) orangeNd05(c,910,225,100,2,{z:zoom(T,tDeux,.4)});
      panneau(410,292);
      ligneNd05(c,T,528,510,100,[{w:'3',t:tTrois,c:OR},{w:'oranges',t:tOrQ,k:.6},{w:'+',t:tEtQ},{f:[2,4],t:tDeux,c:BL},{w:"d'orange",t:tDeux+.4,k:.6}]);
      texteNd05(c,T,tComb,`combien de quarts en tout${NBSP}?`,528,645,56,RG); }
    else { /* la réponse : 14 quarts ; 3 = 12/4 ; 12/4 + 2/4 = 14/4 ; A et B barrés */
      terrainNd05(c);
      for(let i=0;i<14;i++){ const rg=i<8?0:1, j=rg?i-8:i, gr=Math.floor(j/4), t=i<12?tCestR+i*.14:tDeuxR+(i-12)*.2; if(T<t) continue;
        quartNd05(c,(rg?228:116)+j*112+gr*40,rg?318:170,74,-Math.PI*.75,T>=tQuat&&T<tA?.8:0); }
      panneau(372,336);
      ligneNd05(c,T,185,478,80,[{w:'3',t:tTroisR,c:OR},{w:'=',t:tCestR},{f:[12,4],t:tDouze,c:OR}]);
      ligneNd05(c,T,690,478,88,[{f:[12,4],t:tPlusR,c:OR},{w:'+',t:tPlusR},{f:[2,4],t:tDeuxR,c:BL},{w:'=',t:tQuat},{f:[14,4],t:tQuat,c:OK}]);
      piegeNd05(c,T,'A',190,640,['3 × 2'],tA,tMuA,tMuA+.9,{taille:62,faux:true,r:32});
      piegeNd05(c,T,'B',620,640,['3 + 2'],tB,tAjB,tAjB+.7,{taille:62,faux:true,r:32}); }
    tab.maj(); }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Combien'); const phraseQ=[qd("Combien de quarts"),qd(`d'orange en tout${NBSP}?`)];
  const tq=(w,k=1)=>mq(w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const dO=`${NBSP}d'orange`;
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
    phrase:phraseQ,pause:pauseQ,
    choix:[[fracNd05(6,4)+dO,tq('A'),tq('six')],[fracNd05(5,4)+dO,tq('B'),tq('cinq')],[fracNd05(14,4)+dO,tq('C'),tq('quatorze')]],
    tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[phraseE("quatorze quarts d'orange",[tQuat,mr('quarts',4),mr("d'orange")])],suite:[] };

  poserMiniature(outils,tComb+1,`Combien<br>de quarts${NBSP}?`,ardoiseMini([['3 oranges','#ffa94d'],['+ 2 quarts','#74c0fc'],[`= ? quarts`,'#ff8787']],360,310));
  return { clips,FIN,titre:"Les quarts d'orange de la mi‑temps",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
