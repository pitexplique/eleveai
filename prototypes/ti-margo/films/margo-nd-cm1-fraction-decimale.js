/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 07 : « Les sauts de la grenouille » (micro decimal_fraction), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-fraction-decimale-short.json.
   Au bord de la mare, Ti Margo mesure les sauts d'une grenouille sur un mètre ruban en 10 parts égales. Q : 6/10 de m ; A 6,10 m, B 0,6 m, C 6 m → B.
   Réponse : 6/10 = 0,6 ; A : la virgule n'est pas la barre de fraction ; C : 6 unités, pas 6 dixièmes. À toi : 0,45 m = …/100 de m ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd07).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd07(n,d){ return `<span class="frNd07"><span>${n}</span><span>${d}</span></span>`; }
function decNd07(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd07(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd07(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd07(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd07(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd07(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeNd07(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd07(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd07(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; court = 0 à l'arrêt ; coiffe : 'chapeau' (de brousse) ou rien ; dossard */
function margoNd07(c,x,yBas,s,T,{court=0,coiffe=null,dossard=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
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
/* La MARE : ciel, roseaux, eau, l'herbe devant (de yH jusqu'en bas) */
function mareNd07(c,T,yH=330){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,200); c.fillStyle='#8ce99a'; c.fillRect(0,110,1056,yH-100); c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(528,yH-70,620,110,0,0,7); c.fill();
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let k=0;k<6;k++){ const x=((k*211+T*18)%960)+30, y=yH-130+(k*29)%70; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y-8,x+40,y); c.stroke(); }
  for(const [x,h] of [[40,130],[70,170],[102,120],[960,150],[992,180],[1024,130]]){ const b=Math.sin(T+x)*4; c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.moveTo(x,yH-10); c.lineTo(x+b,yH-40-h); c.stroke(); c.fillStyle='#7a4a1d'; c.beginPath(); c.roundRect(x-9+b,yH-60-h,18,50,9); c.fill(); }
  c.fillStyle='#51cf66'; c.beginPath(); c.moveTo(0,yH); c.quadraticCurveTo(528,yH-34,1056,yH); c.lineTo(1056,720); c.lineTo(0,720); c.fill(); }
/* Le MÈTRE RUBAN en 10 parts égales : de x0 à x1, haut en y ; pris = les dixièmes coloriés */
function rubanNd07(c,x0,x1,y,pris=0){ const p=(x1-x0)/10; c.fillStyle='#ffe066'; c.fillRect(x0,y,x1-x0,46);
  if(pris>0){ c.fillStyle='#38d9a9'; c.fillRect(x0,y,p*pris,46); } c.strokeStyle='#212529'; c.lineWidth=5; c.strokeRect(x0,y,x1-x0,46); c.beginPath(); for(let k=1;k<10;k++){ c.moveTo(x0+k*p,y); c.lineTo(x0+k*p,y+46); } c.stroke(); }

FILMS['fraction-decimale']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.37, '01-question':16.6, '01b-reponse':13.55, '02-commentaire':9.85, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frNd07{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1em;}
    .frNd07 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd07 span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const finTitre=m0('Je')-.08, tReponds=mc('Réponds');
  const tSauts=m0('sauts');
  const tSaute=mq('saute'), tSix=mq('six'), tDix=mq('dixièmes'), tDe=mq('de'), tQuelle=mq('Quelle');
  const tB=mr('B'), tSixR=mr('Six'), tZero=mr('zéro'), tMetre=mr('mètre'), tA=mr('A'), tConf=mr('confond'), tBar=mr('barre'), tC=mr('C'), tSixU=mr('six',3), tPas=mr('pas'), tSautG=mr('saut');
  const tToi=mc('toi'), tZeroC=mc('zéro'), tMetC=mc('mètre'), tComb=mc('Combien'), tCent=mc('centièmes'), tSautC=mc('saut');
  const X0=110, X1=930;
  const rep=tSixR-.12;

  function dessiner(T){ const c=tab.c; tab.effacer(); const aToi=T>=com, enR=T>=rep&&!aToi;
    const saut=(t,a,b,y,s)=>{ const u=entreE(T,t,t+.8), x=a+(b-a)*u; grenouilleE(c,x,y-Math.sin(Math.PI*u)*110,s); };
    const arc=(a,b,y,h,coul)=>{ c.save(); c.strokeStyle=coul; c.lineWidth=7; c.setLineDash([16,12]); c.beginPath(); c.moveTo(a,y); c.quadraticCurveTo((a+b)/2,y-h*2,b,y); c.stroke(); c.restore(); };
    if(T<q){ /* l'accroche : Ti Margo, le mètre ruban et la grenouille au bord de la mare */
      mareNd07(c,T,400); rubanNd07(c,330,1010,620); margoNd07(c,170,690,1.5,T);
      grenouilleE(c,660,616-Math.abs(Math.sin(T*2.2))*36,1.9);
      et(c,T,tSauts,"les sauts d'une grenouille",540,80,56,VERT,1); }
    else if(aToi){ /* à toi : 0,45 m = …/100 de m ? */
      mareNd07(c,T,300); et(c,T,tToi,`À toi${NBSP}!`,330,64,58,ORANGE); rubanNd07(c,X0,X1,326); ecrire(c,`1${NBSP}m`,995,350,46,'#212529');
      if(T>=tSautC) arc(X0,X0+(X1-X0)*.45,312,95,'#e67700'); saut(tSautC,X0,X0+(X1-X0)*.45,322,1.25);
      panneau(410,292);
      ligneNd07(c,T,528,555,102,[{n:'0,45',t:tZeroC},{w:'m',t:tMetC,k:.6},{w:'=',t:tComb},{f:['…',100],t:tCent,c:RG},{w:`de${NBSP}m${NBSP}?`,t:tCent+.5,k:.6}],{jour:.24}); }
    else if(!enR){ /* la question : un saut de 6/10 de m */
      mareNd07(c,T,300); rubanNd07(c,X0,X1,326,T>=tSix?6:0); ecrire(c,`1${NBSP}m`,995,350,46,'#212529');
      if(T>=tSaute) arc(X0,X0+(X1-X0)*.6,312,110,'#e67700'); saut(tSaute,X0,X0+(X1-X0)*.6,322,1.3);
      panneau(410,292);
      ligneNd07(c,T,528,505,96,[{f:[6,10],t:tSix,c:OK},{w:`de${NBSP}m`,t:tDe,k:.62}],{jour:.28});
      texteNd07(c,T,tQuelle,`quelle écriture décimale${NBSP}?`,528,655,54,RG); }
    else { /* la réponse : 6/10 = 0,6 */
      tableauND(c,T,265,212,205,['0','6'],{rangs:['u','di'],tCh:[tZero,tSixR],tVirgule:tZero,lueurs:{di:T>=tSixR&&T<tA?1:0}});
      ligneNd07(c,T,780,125,112,[{f:[6,10],t:tSixR,c:OK},{w:'=',t:tZero},{n:'0,6',t:tZero,rangs:true}]);
      et(c,T,tMetre,`0,6${NBSP}m`,775,295,64,VERT);
      piegeNd07(c,T,'A',95,425,["la virgule n'est pas",'la barre de fraction'],tA,tConf,tBar+1,{taille:54,r:32});
      piegeNd07(c,T,'C',95,600,[`6${NBSP}unités,`,`pas 6${NBSP}dixièmes`],tC,tSixU,tPas+1.3,{taille:54,r:32});
      if(T>=tSautG){ const u=entreE(T,tSautG,tSautG+.5); grenouilleE(c,860,690-Math.abs(Math.sin(T*3))*24,1.2+1.3*u); } }
    tab.maj(); }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Quelle'); const phraseQ=[qd('Quelle écriture'),qd(`décimale${NBSP}?`)];
  const tq=(w,k=1)=>mq(w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
    phrase:phraseQ,pause:pauseQ,
    choix:[[decNd07('6,10')+`${NBSP}m`,tq('A'),tq('six',2)],[decNd07('0,6')+`${NBSP}m`,tq('B'),tq('zéro')],[`6${NBSP}m`,tq('C'),tq('six',4)]],
    tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseE('zéro virgule six mètre',[tZero,mr('virgule'),mr('six',2),tMetre])],suite:[] };

  poserMiniature(outils,tQuelle+1,`Quelle écriture<br>décimale${NBSP}?`,ardoiseMini([['6 dixièmes','#8ce99a'],[`= ?`,'#ff8787']]));
  return { clips,FIN,titre:"Les sauts de la grenouille",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
