/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 13 : « La gourde du cycliste », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-comparer-fractions-short.json.
   Avant la pause, j'ai bu 4/10 L ; après, 35/100 L. Quand ai-je bu le plus ? A avant, B après, C autant → A (4/10 = 40/100 > 35/100). À toi : 40/100 + 35/100 ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe De13).
   ============================================================ */

/* Une fraction empilée, pour la carte (HTML) */
function fracDe13(n,d){ return `<span class="frDe13"><span>${n}</span><span>${d}</span></span>`; }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe13(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe13(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe13(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe13(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe13(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=950}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe13(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe13(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe13(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; coiffe 'chapeau' ; poids : la boule au creux du cou ;
   haut = 1 : les deux bras levés ; lance = 1 : le bras tendu vers la droite ; gilet : gilet de sauvetage ; jumelles ; court = 1 : il court ; casque de vélo ; maillot : sa couleur ; boit : il boit à sa gourde */
function margoDe13(c,x,yBas,s,T,{coiffe=null,poids=false,haut=0,lance=0,gilet=false,jumelles=false,court=0,casque=false,maillot=null,boit=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066', b=Math.sin(T*9)*5*haut;
  c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; const p=court?Math.sin(T*9+(sg>0?0:Math.PI)):0, pl=court?Math.max(0,Math.cos(T*9+(sg>0?0:Math.PI)))*22:0, gx=court?p*30+6:sg*14, px=court?p*46:sg*14+4; c.beginPath(); c.moveTo(0,-62); c.lineTo(gx,-32-pl*.6); c.lineTo(px,-4-pl); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(px+8,-4-pl,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(haut){ c.lineTo(-52,-160+b); c.lineTo(-58,-212+b); } else c.lineTo(-34,-92); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(gilet){ c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-136,66,66,16); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-98); c.lineTo(29,-98); c.moveTo(4,-132); c.lineTo(4,-74); c.stroke(); }
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-35,-138,69,64,18); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=7; c.beginPath(); c.moveTo(-31,-104); c.lineTo(30,-104); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(casque){ c.fillStyle='#e03131'; c.strokeStyle='#7d1a1a'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-26,-252,24,-252); c.quadraticCurveTo(74,-250,76,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const dx of [-10,24,56]){ c.beginPath(); c.moveTo(dx,-238); c.lineTo(dx+6,-212); c.stroke(); } }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-208,62,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-10,-210); c.quadraticCurveTo(-6,-250,22,-246); c.quadraticCurveTo(50,-250,54,-210); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  if(poids){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(66,-136,19,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(60,-143,5,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120);
  if(haut){ c.lineTo(78,-150+b); c.lineTo(88,-206+b); } else if(boit){ c.lineTo(84,-112); c.lineTo(104,-152); } else if(lance){ c.lineTo(60,-140); c.lineTo(104,-172); } else if(poids){ c.lineTo(54,-92); c.lineTo(68,-116); } else if(jumelles){ c.lineTo(58,-92); c.lineTo(50,-116); } else c.lineTo(40,-94);
  c.stroke();
  if(boit){ c.save(); c.translate(100,-164); c.rotate(-1.15+Math.sin(T*2)*.05); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-17,-20,34,66,9); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-11,-34,22,15,4); c.fill(); c.fillStyle='#e7f5ff'; c.fillRect(-13,2,26,14); c.restore(); }
  if(jumelles){ c.strokeStyle='#212529'; c.lineWidth=3; for(const d of [0,26]){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(26+d,-130,22,32,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(37+d,-129,9,5,0,0,7); c.fill(); } }
  c.restore(); }
/* Un VÉLO de profil, sur sa béquille : (x, y) = entre les roues, à hauteur des moyeux ; s */
function veloDe13(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  for(const rx of [-84,84]){ c.strokeStyle='#212529'; c.lineWidth=10; c.beginPath(); c.arc(rx,0,52,0,7); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(rx,0); c.lineTo(rx+46*Math.cos(a),46*Math.sin(a)); c.stroke(); } }
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,4); c.lineTo(-46,56); c.stroke();
  c.strokeStyle='#1c7ed6'; c.lineWidth=11; c.beginPath(); c.moveTo(-84,0); c.lineTo(-8,4); c.lineTo(46,-78); c.lineTo(-34,-78); c.closePath(); c.moveTo(-8,4); c.lineTo(-40,-96); c.moveTo(84,0); c.lineTo(44,-100); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.moveTo(34,-106); c.lineTo(62,-108); c.quadraticCurveTo(86,-100,70,-82); c.stroke(); c.lineWidth=13; c.beginPath(); c.moveTo(-60,-100); c.lineTo(-22,-100); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(-8,4,14,0,7); c.fill(); c.stroke(); c.restore(); }
/* La CAMPAGNE : ciel, collines, champs, la route à partir de yR */
function routeDe13(c,T,yR){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,730); c.fillStyle='#fff'; for(const [x,y] of [[230,yR*.18],[760,yR*.12]]){ const d=(T*6)%60; c.beginPath(); c.ellipse(x+d,y,64,19,0,0,7); c.ellipse(x+d+36,y-13,40,21,0,0,7); c.fill(); }
  c.fillStyle='#a9dda0'; c.beginPath(); c.moveTo(0,yR*.72); c.quadraticCurveTo(220,yR*.4,470,yR*.68); c.quadraticCurveTo(760,yR*.36,1056,yR*.64); c.lineTo(1056,730); c.lineTo(0,730); c.fill(); c.fillStyle='#ffe08a'; c.beginPath(); c.moveTo(0,yR*.9); c.quadraticCurveTo(300,yR*.72,620,yR*.9); c.lineTo(1056,yR*.8); c.lineTo(1056,730); c.lineTo(0,730); c.fill(); c.fillStyle='#74b86a'; c.fillRect(0,yR-22,1056,760);
  c.fillStyle='#868e96'; c.fillRect(0,yR,1056,740); c.fillStyle='#f8f9fa'; c.fillRect(0,yR+5,1056,6); for(let x=20;x<1056;x+=170) c.fillRect(x,yR+(yR>500?100:78),90,9); }
/* Une COLONNE d'eau graduée en dixièmes de litre : (x, yHaut) = le milieu du haut, w × h ; u = ce qui est bu (0 → 1) */
function jaugeDe13(c,x,yH,w,h,u,coul){ c.fillStyle='rgba(255,255,255,.1)'; c.beginPath(); c.roundRect(x-w/2,yH,w,h,12); c.fill(); c.save(); c.beginPath(); c.roundRect(x-w/2,yH,w,h,12); c.clip(); c.fillStyle=coul; c.fillRect(x-w/2,yH+h*(1-u),w,h*u); c.restore();
  c.strokeStyle='#f8f9fa'; c.lineWidth=3; for(let i=1;i<10;i++){ c.beginPath(); c.moveTo(x-w/2,yH+h*i/10); c.lineTo(x-w/2+w*.35,yH+h*i/10); c.stroke(); } c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,yH,w,h,12); c.stroke(); }

FILMS['comparer-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.62, '01-question':19.41, '01b-reponse':10.17, '02-commentaire':6.25, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['comparer-fractions'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frDe13{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.86em;}
    .frDe13 span:first-child{border-bottom:5px solid currentColor;padding:0 8px 2px;} .frDe13 span:last-child{padding-top:2px;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k);
  const mq=(w,k=1)=>mot('01-question',w,k), MQ=(l,k=1)=>lettreT('01-question',l,k);
  const mr=(w,k=1)=>mot('01b-reponse',w,k), MR=(l,k=1)=>lettreT('01b-reponse',l,k);
  const mc=(w,k=1)=>mot('02-commentaire',w,k);
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Pause')-.08, tBa=m0('balade'), tGo=m0('gourde'), tLi=m0('litre');
  const tAv=mq('Avant'), tQ4=mq('quatre'), tAp=mq('Après'), tQ35=mq('trente-cinq'), tQd=mq('Quand');
  const tA=MR('A'), tR4=mr('Quatre'), tR40=mr('quarante'), tRp=mr('plus'), tR35=mr('trente-cinq'), tB=MR('B'), tPi=mr('piéger'), tB35=mr('trente-cinq',2);
  const tCc=mc('combien'), tCe=mc('centièmes'), tTo=mc('tout'), rep=tR4-.12;
  const halte=(c,T,yR)=>{ routeDe13(c,T,yR); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la pause au bord de la route */
      halte(c,T,540); veloDe13(c,745,560,1.75); margoDe13(c,270,650,1.95,T,{casque:true,maillot:'#f59f00',boit:T>=tGo-.3});
      if(T<tGo) et(c,T,tBa,'balade à vélo',680,110,62,BLEU); else et(c,T,tGo,T>=tLi-.35?`ma gourde : 1${NBSP}L`:'ma gourde',680,110,66,VERT,1); }
    else if(T>=com){ /* à toi : en tout ? */
      halte(c,T,300); veloDe13(c,820,318,.98); margoDe13(c,170,385,1.02,T,{casque:true,maillot:'#f59f00'}); et(c,T,com+.2,`À toi${NBSP}!`,500,80,60,ORANGE); panneau(410,292);
      ligneDe13(c,T,528,555,126,[{f:['40','100'],t:tCc,c:BL,cb:CE},{w:'+',t:tCc},{f:['35','100'],t:tCc,c:OR,cb:CE},{w:'=',t:tTo-.3},{f:['?','100'],t:tTo,c:RG,cb:CE}]); }
    else if(T<rep){ /* la question : 4/10 L avant, 35/100 L après */
      halte(c,T,300); veloDe13(c,820,318,.98); margoDe13(c,170,385,1.02,T,{casque:true,maillot:'#f59f00',boit:true}); panneau(410,292);
      texteDe13(c,T,tAv,'avant la pause',280,456,54,BL); ligneDe13(c,T,280,590,92,[{f:['4','10'],t:tQ4,c:B,cb:DI},{w:'L',t:tQ4+.6,k:.8}]);
      texteDe13(c,T,tAp,'après la pause',776,456,54,OR); ligneDe13(c,T,776,590,92,[{f:['35','100'],t:tQ35,c:B,cb:CE},{w:'L',t:tQ35+.8,k:.8}]); }
    else { /* la réponse */
      const g=(x,t,u,coul,s)=>{ if(T<t) return; jaugeDe13(c,x,36,120,350,u*Math.min(1,(T-t)/.8),coul); ecrire(c,s,x,430,50,coul); };
      g(110,rep,.4,BL,'avant'); g(946,tRp,.35,OR,'après');
      ligneDe13(c,T,528,122,112,[{f:['4','10'],t:tR4,c:DI,cb:DI},{w:'=',t:tR40-.3},{f:['40','100'],t:tR40,c:CE,cb:CE}]);
      ligneDe13(c,T,528,360,112,[{f:['40','100'],t:tRp-.3,c:OK,cb:OK},{w:'>',t:tRp,c:J},{f:['35','100'],t:tR35,c:CE,cb:CE}]);
      piegeDe13(c,T,'B',150,590,['35 > 4, mais','ce sont des centièmes'],tB,tPi-.2,tB35+.6,{taille:60,r:36}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
    phrase:[ph('Quand ai-je bu',tQd,mq('ai-je'),mq('bu',2)),ph(`le plus${NBSP}?`,mq('le'),mq('plus'))],pause:pauseQ,
    choix:[['avant la pause',MQ('A')-q,mq('avant',2)-q],['après la pause',MQ('B')-q,mq('après',2)-q],['autant',MQ('C')-q,mq('autant')-q]],
    tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[ph('quarante centièmes',tR40,mr('centièmes'))],suite:[] };
  poserMiniature(outils,tQd+1,`Quand ai-je<br>bu le plus${NBSP}?`,ardoiseMini([['4/10 L','#74c0fc'],['35/100 L','#ffa94d']],400,250));
  return { clips,FIN,titre:"La gourde du cycliste",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
