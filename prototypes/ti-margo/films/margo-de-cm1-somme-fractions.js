/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 12 : « La baleine à bosse », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-somme-fractions-short.json.
   Un baleineau mesure 4,35 m. 4,35 = 4 + combien de centièmes ? A 3, B 35, C 5 → B (3/10 = 30/100 ; 30/100 + 5/100 = 35/100). À toi : la maman, 14,6 m = 14 + combien de dixièmes ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe De12).
   ============================================================ */

/* Une fraction empilée, pour la carte (HTML) */
function fracDe12(n,d){ return `<span class="frDe12"><span>${n}</span><span>${d}</span></span>`; }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe12(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe12(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe12(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe12(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe12(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe12(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; coiffe 'chapeau' ; poids : la boule au creux du cou ;
   haut = 1 : les deux bras levés ; lance = 1 : le bras tendu vers la droite ; gilet : gilet de sauvetage ; jumelles */
function margoDe12(c,x,yBas,s,T,{coiffe=null,poids=false,haut=0,lance=0,gilet=false,jumelles=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066', b=Math.sin(T*9)*5*haut;
  c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(haut){ c.lineTo(-52,-160+b); c.lineTo(-58,-212+b); } else c.lineTo(-34,-92); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(gilet){ c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-136,66,66,16); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-98); c.lineTo(29,-98); c.moveTo(4,-132); c.lineTo(4,-74); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-208,62,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-10,-210); c.quadraticCurveTo(-6,-250,22,-246); c.quadraticCurveTo(50,-250,54,-210); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  if(poids){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(66,-136,19,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(60,-143,5,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120);
  if(haut){ c.lineTo(78,-150+b); c.lineTo(88,-206+b); } else if(lance){ c.lineTo(60,-140); c.lineTo(104,-172); } else if(poids){ c.lineTo(54,-92); c.lineTo(68,-116); } else if(jumelles){ c.lineTo(58,-92); c.lineTo(50,-116); } else c.lineTo(40,-94);
  c.stroke();
  if(jumelles){ c.strokeStyle='#212529'; c.lineWidth=3; for(const d of [0,26]){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(26+d,-130,22,32,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(37+d,-129,9,5,0,0,7); c.fill(); } }
  c.restore(); }
/* L'OCÉAN : ciel, l'île aux montagnes vertes au loin, la mer à partir de yE */
function oceanDe12(c,T,yE){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,yE+10); c.fillStyle='#fff'; for(const [x,y] of [[180,60],[640,46]]){ c.beginPath(); c.ellipse(x,y,66,20,0,0,7); c.ellipse(x+38,y-14,40,22,0,0,7); c.fill(); }
  c.fillStyle='#74b88a'; c.beginPath(); c.moveTo(600,yE+4); c.lineTo(690,yE-70); c.lineTo(745,yE-48); c.lineTo(830,yE-128); c.lineTo(890,yE-86); c.lineTo(940,yE-108); c.lineTo(1056,yE-20); c.lineTo(1056,yE+4); c.fill(); c.fillStyle='#4f9a68'; c.beginPath(); c.moveTo(830,yE-128); c.lineTo(890,yE-86); c.lineTo(850,yE+4); c.lineTo(790,yE+4); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(0,yE,1056,730-yE); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<14;k++){ const x=((k*171+T*26)%1180)-60, y=yE+26+(k*59)%Math.max(30,690-yE); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+26,y-12,x+52,y); c.stroke(); } }
/* Une BALEINE À BOSSE, la tête à droite : (x, y) = le centre, L = sa longueur, a = l'angle (− = elle saute) ; longue nageoire blanche, bosses sur la tête */
function baleineDe12(c,x,y,L,a=0,T=0){ c.save(); c.translate(x,y); c.rotate(a); const s=L/600; c.scale(s,s); const K='#3b5b7a', F='#1d3247'; c.lineJoin='round'; c.lineCap='round'; c.strokeStyle=F; c.lineWidth=6;
  c.fillStyle=K; c.beginPath(); c.moveTo(-210,6); c.quadraticCurveTo(-262,-22,-300,-78); c.quadraticCurveTo(-316,-20,-268,14); c.quadraticCurveTo(-310,40,-292,88); c.quadraticCurveTo(-250,50,-206,30); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-232,10); c.quadraticCurveTo(-90,-96,90,-92); c.quadraticCurveTo(250,-84,298,-14); c.quadraticCurveTo(290,52,150,76); c.quadraticCurveTo(-60,92,-232,28); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-92,-72); c.quadraticCurveTo(-92,-104,-122,-108); c.quadraticCurveTo(-126,-76,-140,-58); c.fill(); c.stroke();
  c.fillStyle='#e7eef5'; c.beginPath(); c.moveTo(290,4); c.quadraticCurveTo(200,18,120,24); c.quadraticCurveTo(0,36,-70,74); c.quadraticCurveTo(60,90,150,76); c.quadraticCurveTo(280,56,290,4); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#9fb3c8'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(268-k*14,22+k*12); c.quadraticCurveTo(130,34+k*13,10-k*6,62+k*7); c.stroke(); }
  c.fillStyle='#f1f5f9'; c.strokeStyle=F; c.lineWidth=6; const b=Math.sin(T*2.2)*.12; c.save(); c.translate(96,34); c.rotate(.5+b); c.beginPath(); c.moveTo(-26,0); c.quadraticCurveTo(-60,90,-96,158); c.quadraticCurveTo(-30,140,22,14); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle=F; for(const [p,q2] of [[170,-72],[200,-62],[228,-48],[252,-32],[190,-44],[222,-28]]){ c.beginPath(); c.arc(p,q2,6,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(168,-4,13,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(171,-3,7.5,0,7); c.fill(); c.restore(); }
/* Des GERBES d'eau à la base d'un saut */
function gerbeDe12(c,x,y,w,T){ c.fillStyle='#e7f5ff'; for(let k=0;k<13;k++){ const u=k/12*2-1; c.beginPath(); c.ellipse(x+u*w,y-Math.abs(Math.sin(T*5+k*1.7))*26*(1.2-Math.abs(u)),w*.14,18,0,0,7); c.fill(); } }

FILMS['somme-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.64, '01-question':16.39, '01b-reponse':14.73, '02-commentaire':9.62, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['somme-fractions'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frDe12{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.86em;}
    .frDe12 span:first-child{border-bottom:5px solid currentColor;padding:0 8px 2px;} .frDe12 span:last-child{padding-top:2px;} #carte .choix{font-size:43px!important;line-height:1.05;min-height:116px!important;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const mq=(w,k=1)=>mot('01-question',w,k), MQ=(l,k=1)=>lettreT('01-question',l,k);
  const mr=(w,k=1)=>mot('01b-reponse',w,k), MR=(l,k=1)=>lettreT('01b-reponse',l,k);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), MC=(l,k=1)=>lettreT('02-commentaire',l,k);
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Chaque')-.08, tBal=m0('baleines'), tVie=m0('viennent'), tBeb=m0('baleineau'), tQ0=m0('quatre');
  const tCest=mq("c'est"), tQ2=mq('quatre'), tPl=mq('plus'), tCom=mq('combien');
  const tB=MR('B'), tTr=mr('Trois'), tTre=mr('trente'), tPlu=mr('Plus'), tCq=mr('cinq'), tT35=mr('trente-cinq'), tA=MR('A'), tGar=mr('garde'), tT3=mr('trois'), tC=MR('C'), tC5=mr('cinq',2), tLes=mr('les');
  const tMam=mc('maman'), tQz=mc('quatorze'), tCes=mc("C'est"), tPlc=mc('plus'), tCmb=mc('combien'), rep=tTr-.12;
  const bateau=(c,T,x,y,s)=>{ const a=Math.sin(T*1.3)*.03; margoDe12(c,x,y-8*s+Math.sin(T*1.3)*4,s*.92,T,{gilet:true}); barqueE(c,x,y,s,{T:0,rameur:false,a}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la baleine et son baleineau sautent */
      oceanDe12(c,T,300); const h=Math.sin(T*1.5)*10; baleineDe12(c,690,315+h,560,-.5,T); baleineDe12(c,395,400-h,270,-.42,T+1); c.fillStyle='#1c7ed6'; c.fillRect(240,470,800,90); gerbeDe12(c,560,478,180,T); gerbeDe12(c,330,478,76,T+1);
      bateau(c,T,200,600,1.1);
      if(T<tVie) et(c,T,tBal,'les baleines à bosse',560,650,58,BLEU); else if(T<tBeb) et(c,T,tVie,'chaque hiver',560,650,58,BLEU); et(c,T,tBeb,T>=tQ0?`baleineau : 4,35${NBSP}m`:'un baleineau',715,650,60,VERT,1); }
    else if(T>=com){ /* à toi : la maman, 14,6 m */
      oceanDe12(c,T,210); baleineDe12(c,610,245,640,-.04,T); c.fillStyle='rgba(28,126,214,.55)'; c.fillRect(0,290,1056,130); bateau(c,T,150,350,.72); if(T<tMam+.1) et(c,T,com+.2,`À toi${NBSP}!`,300,90,58,ORANGE); et(c,T,tMam+.1,'la maman',300,90,58,VERT);
      panneau(410,292); const t0=T>=tCes; if(!t0&&T>=tQz) ligneDe12(c,T,528,555,150,[{n:'14,6',t:tQz},{w:'m',t:tQz,k:.75}]);
      if(t0) ligneDe12(c,T,528,555,122,[{n:'14,6',t:com},{w:'=',t:tCes,c:J},{w:'14',t:tCes+.3,c:U,k:1},{w:'+',t:tPlc},{f:['?','10'],t:tCmb,c:RG,cb:DI}]); }
    else if(T<rep){ /* la question : 4,35 = 4 + ?/100 */
      oceanDe12(c,T,210); baleineDe12(c,620,250,430,-.12,T); c.fillStyle='rgba(28,126,214,.55)'; c.fillRect(0,300,1056,120); bateau(c,T,140,345,.8); panneau(410,292);
      ligneDe12(c,T,528,555,114,[{n:'4,35',t:q},{w:'=',t:tCest,c:J},{w:'4',t:mq('quatre',2),c:U},{w:'+',t:tPl},{f:['?','100'],t:tCom,c:RG,cb:CE}]); }
    else { /* la réponse */
      ligneDe12(c,T,528,82,84,[{f:['3','10'],t:tTr,c:DI,cb:DI},{w:'=',t:tTre-.2},{f:['30','100'],t:tTre,c:CE,cb:CE}]);
      ligneDe12(c,T,528,262,84,[{f:['30','100'],t:tPlu,c:CE,cb:CE},{w:'+',t:tPlu},{f:['5','100'],t:tCq,c:CE,cb:CE},{w:'=',t:tT35-.2},{f:['35','100'],t:tT35,c:OK,cb:OK}]);
      ligneDe12(c,T,528,444,88,[{n:'4,35',t:tT35+.8},{w:'=',t:tT35+.8,c:J},{w:'4',t:tT35+.8,c:U},{w:'+',t:tT35+.8},{f:['35','100'],t:tT35+.8,c:OK,cb:OK}]);
      piegeDe12(c,T,'A',90,592,['seulement le 3 : il vaut 30 centièmes'],tA,tGar,tT3+.5,{taille:46,r:32}); piegeDe12(c,T,'C',90,672,['seulement le 5'],tC,tC5-.4,tC5+.5,{taille:46,r:32}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
    phrase:[ph("C'est quatre plus",tCest,mq('quatre',2),tPl),ph(`combien de centièmes${NBSP}?`,tCom,mq('de'),mq('centièmes'))],pause:pauseQ,
    choix:[[fracDe12('3','100'),MQ('A')-q,mq('trois')-q],[fracDe12('35','100'),MQ('B')-q,mq('trente-cinq',2)-q],[fracDe12('5','100'),MQ('C')-q,mq('cinq')-q]],
    tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[ph('trente-cinq centièmes',tT35,mr('centièmes',3))],suite:[] };
  poserMiniature(outils,tCom+1,`4,35 = 4 +<br>combien${NBSP}?`,ardoiseMini([['4,35 m','#74c0fc'],['4 + ?','#ffd43b']],400,250));
  return { clips,FIN,titre:"La baleine à bosse",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
