/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 08 : « Le chrono du 100 mètres » (micro decimal_valeur_chiffre), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-valeur-chiffre-short.json.
   Ti Margo court le 100 mètres en 14,28 s. Q : que vaut le chiffre 2 ? A 2 dixièmes de seconde, B 2 centièmes de seconde, C 2 secondes → A.
   Réponse : le tableau des rangs, 1 4 , 2 8 ; 2 dixièmes = 0,2 s ; B : les centièmes, c'est le 8 ; C : le 2 est après la virgule. À toi : que vaut le 1 ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd08).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd08(n,d){ return `<span class="frNd08"><span>${n}</span><span>${d}</span></span>`; }
function decNd08(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd08(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd08(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd08(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd08(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd08(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeNd08(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd08(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd08(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; court = 0 à l'arrêt ; coiffe : 'chapeau' (de brousse) ou rien ; dossard */
function margoNd08(c,x,yBas,s,T,{court=0,coiffe=null,dossard=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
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
/* La PISTE et les gradins au fond */
function pisteNd08(c,y=430){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,y); c.fillStyle='#ced4da'; c.fillRect(0,y-150,1056,90); for(let k=0;k<40;k++){ c.fillStyle=['#e03131','#1c7ed6','#f59f00','#2f9e44','#ae3ec9'][k%5]; c.beginPath(); c.arc(14+k*27,y-118+(k%3)*18,9,0,7); c.fill(); }
  c.fillStyle='#69db7c'; c.fillRect(0,y-60,1056,62); c.fillStyle='#d9573f'; c.fillRect(0,y,1056,720-y); c.strokeStyle='#fff'; c.lineWidth=5; for(let k=1;k<4;k++){ const yy=y+k*(720-y)/3.6; c.beginPath(); c.moveTo(0,yy); c.lineTo(1056,yy); c.stroke(); } }
/* Le CHRONO géant : (x, y) = le centre, w ; lueurs sur les caractères de « 14,28 » */
function chronoNd08(c,x,y,w,texte,{z=1,lueurs={}}={}){ const h=w*.36; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,26); c.fill(); c.stroke();
  if(texte&&z>0){ const t=w*.23, l=decimalND(c,texte,x-w*.07,y,t,{coul:'#ffec99',z,lueurs}); ecrire(c,'s',x-w*.07+l/2+w*.07,y+2,t*.75,'#ffec99'); } }

FILMS['valeur-chiffre']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.04, '01-question':14.6, '01b-reponse':12.99, '02-commentaire':5.61, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frNd08{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1em;}
    .frNd08 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd08 span:last-child{padding-top:2px;} #carte .choix{font-size:47px!important;line-height:1.1;min-height:112px!important;}`; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const finTitre=m0('Je')-.08, tReponds=mc('Réponds');
  const tCourir=m0('courir'), tCent=m0('cent'), tChr=m0('chrono'), tQuat0=m0('quatorze');
  const tQue=mq('Que'), tDeuxQ=mq('deux');
  const tA=mr('A'), tDeux=mr('deux'), tDeuxD=mr('deux',2), tZero=mr('zéro'), tLes=mr('Les'), tCest=mr("c'est"), tHuit=mr('huit'), tC=mr('C'), tPlace=mr('place'), tVir=mr('virgule',3);
  const tToi=mc('toi'), tUn=mc('un'), tQueC=mc('que');
  const rep=tDeux-.2-.12;

  function dessiner(T){ const c=tab.c; tab.effacer(); const aToi=T>=com, enR=T>=rep&&!aToi;
    if(T<q){ /* l'accroche : je franchis la ligne d'arrivée, le chrono géant */
      pisteNd08(c); for(let i=0;i<3;i++) for(let j=0;j<12;j++){ c.fillStyle=(i+j)%2?'#212529':'#fff'; c.fillRect(600+i*26,430+j*24.2,26,24.2); }
      const u=entreE(T,tCourir-.5,tCourir+1.8); margoNd08(c,190+u*650,670,1.5,T,{court:u<1?1:0,dossard:true});
      et(c,T,tCent,`100${NBSP}m`,170,90,64,BLEU);
      if(T>=tChr) chronoNd08(c,640,140,560,T>=tQuat0?'14,28':null,{z:zoom(T,tQuat0,.4)}); }
    else if(aToi){ pisteNd08(c,400); /* à toi : que vaut le 1 ? */
      et(c,T,tToi,`À toi${NBSP}!`,170,60,58,ORANGE); chronoNd08(c,528,255,720,'14,28',{lueurs:{0:T>=tUn?2*clig(T):0}});
      panneau(450,250); texteNd08(c,T,tQueC,`que vaut le 1${NBSP}?`,528,580,90,RG); }
    else if(!enR){ pisteNd08(c,400); /* la question : que vaut le 2 ? */
      chronoNd08(c,528,210,860,'14,28',{lueurs:{3:T>=tDeuxQ?2*clig(T):0}});
      panneau(450,250); texteNd08(c,T,tDeuxQ,`que vaut le 2${NBSP}?`,528,580,90,RG); }
    else { /* la réponse : le tableau des rangs */
      tableauND(c,T,528,213,215,['1','4','2','8'],{rangs:['d','u','di','ce'],lueurs:{di:T>=tDeux&&T<tLes?1:0,ce:T>=tLes&&T<tC?1:0}});
      ligneNd08(c,T,528,410,100,[{w:`2${NBSP}dixièmes`,t:tDeuxD,c:DI,k:.75},{w:'=',t:tZero},{n:'0,2',t:tZero,c:OK},{w:'s',t:tZero+.9,c:OK,k:.75}]);
      piegeNd08(c,T,'B',120,535,["les centièmes, c'est le 8"],tLes,tCest-.3,tHuit+.6,{taille:54,r:32});
      piegeNd08(c,T,'C',120,645,['le 2 est après la virgule'],tC,tPlace,tVir+.8,{taille:54,r:32}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mq(w,k)-q;
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
    phrase:[phraseE('Que vaut',[tQue,mq('vaut')]),phraseE(`le chiffre 2${NBSP}?`,[mq('le'),mq('chiffre'),tDeuxQ])],pause:pauseQ,
    choix:[[`2${NBSP}dixièmes<br>de seconde`,tq('A'),tq('deux',2)],[`2${NBSP}centièmes<br>de seconde`,tq('B'),tq('deux',3)],[`2${NBSP}secondes`,tq('C'),tq('deux',4)]],
    tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[phraseE('deux dixièmes',[tDeuxD,mr('dixièmes')]),phraseE('de seconde',[mr('de'),mr('seconde')])],suite:[] };

  poserMiniature(outils,tDeuxQ+1,`Que vaut<br>le chiffre 2${NBSP}?`,ardoiseMini([['14,28 s','#ffd43b'],[`le 2 vaut ?`,'#ff8787']]));
  return { clips,FIN,titre:"Le chrono du 100 mètres",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
