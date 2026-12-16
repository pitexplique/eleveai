/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 15 : « La barre du saut à la perche », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-ajouter-dixiemes-short.json.
   La barre est à 2,85 m, le juge la monte de 5 cm (0,05 m) : A 3,35 m, B 2,86 m, C 2,9 m → C (85 + 5 = 90 centièmes : 2,90 = 2,9). À toi : 2,9 m + 0,1 m ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe De15).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe15(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe15(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe15(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe15(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe15(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe15(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=950}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe15(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe15(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe15(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; coiffe 'chapeau' ; poids : la boule au creux du cou ;
   haut = 1 : les deux bras levés ; lance = 1 : le bras tendu vers la droite ; gilet : gilet de sauvetage ; jumelles ; court = 1 : il court ; casque de vélo ; maillot : sa couleur ; boit : il boit à sa gourde */
function margoDe15(c,x,yBas,s,T,{coiffe=null,poids=false,haut=0,lance=0,gilet=false,jumelles=false,court=0,casque=false,maillot=null,boit=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Le STADE : ciel, tribunes, pelouse, la piste d'élan à partir de yP */
function stadeDe15(c,yP){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,730); c.fillStyle='#ced4da'; c.fillRect(0,yP*.42,1056,yP*.3); for(let j=0;j<3;j++) for(let k=0;k<34;k++){ c.fillStyle=['#ff8787','#74c0fc','#ffd43b','#b197fc','#63e6be'][(k*3+j*2)%5]; c.beginPath(); c.arc(16+k*32,yP*(.47+j*.085),yP*.022,0,7); c.fill(); }
  c.fillStyle='#69b35e'; c.fillRect(0,yP*.72,1056,740); c.fillStyle='#d9694a'; c.fillRect(0,yP,1056,730); c.fillStyle='#f8f9fa'; c.fillRect(0,yP+6,1056,6); }
/* Le SAUTOIR : deux poteaux en (x0, x1), de yBas à yH ; la barre à yB ; le tapis derrière */
function sautoirDe15(c,x0,x1,yBas,yH,yB,coul='#e03131'){ c.lineJoin='round'; c.fillStyle='#4263eb'; c.strokeStyle='#2b3f9e'; c.lineWidth=5; c.beginPath(); c.roundRect(x0+26,yBas-(yBas-yH)*.2,x1-x0-52,(yBas-yH)*.2,14); c.fill(); c.stroke();
  for(const x of [x0,x1]){ c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(x-8,yH,16,yBas-yH); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(x-30,yBas-12,60,14); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x-15,yB-10,30,26,5); c.fill(); c.stroke(); }
  c.strokeStyle='#212529'; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(x0-22,yB); c.lineTo(x1+22,yB); c.stroke(); c.strokeStyle=coul; c.lineWidth=9; c.stroke(); c.strokeStyle='#fff'; c.setLineDash([34,44]); c.lineCap='butt'; c.beginPath(); c.moveTo(x0+16,yB); c.lineTo(x1-16,yB); c.stroke(); c.setLineDash([]); }
/* Ti Margo, la perche à la main : (x, yBas) = les pieds, s ; L = la longueur de la perche */
function perchisteDe15(c,x,yBas,s,T,L=420,haut=0){ c.strokeStyle='#5c3d0a'; c.lineWidth=13*s; c.lineCap='round'; const a=x+42*s, d=()=>{ c.beginPath(); c.moveTo(a-14*s,yBas-2); c.lineTo(a+30*s,yBas-L*s); c.stroke(); }; d(); c.strokeStyle='#ffd43b'; c.lineWidth=7*s; d(); margoDe15(c,x,yBas,s,T,{maillot:'#e03131',haut}); }

FILMS['ajouter-dixiemes']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.41, '01-question':20.0, '01b-reponse':15.63, '02-commentaire':9.88, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['ajouter-dixiemes'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}`; document.head.append(css);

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
  const finTitre=m0('Concours')-.08, tPe=m0('perche'), tBa=m0('barre'), tDe=m0('deux');
  const tMo=mq('monte'), tC5=mq('cinq'), tCc=mq('cinq',2), tAq=mq('quelle');
  const tC=MR('C'), tQ=mr('Quatre-vingt-cinq'), tP=mr('plus'), tCi=mr('cinq'), tQd=mr('quatre-vingt-dix'), tCt=mr('centièmes',3), tDx=mr('deux'), tEs=mr("c'est"), tD2=mr('deux',2), tA=MR('A'), tA5=mr('cinquante'), tB=MR('B'), tB1=mr('seul');
  const tJu=mc('juge'), tDi=mc('dixième'), tQl=mc('Quelle'), rep=tQ-.12;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : il vient de passer la barre */
      stadeDe15(c,560); sautoirDe15(c,470,950,620,150,262); perchisteDe15(c,200,665,1.6,T,360,T>=m0('Je')&&T<tDe?1:0);
      if(T<tBa) et(c,T,tPe-.4,'le saut à la perche',680,70,60,BLEU); else et(c,T,tDe,`2,85${NBSP}m`,710,175,84,ROSE,1); }
    else if(T>=com){ /* à toi : un dixième de plus */
      stadeDe15(c,320); sautoirDe15(c,560,960,360,70,T>=tDi?112:132); margoDe15(c,200,388,1.05,T,{maillot:'#e03131'}); et(c,T,com+.2,`À toi${NBSP}!`,400,75,58,ORANGE); panneau(410,292);
      ligneDe15(c,T,528,555,132,[{n:'2,9',t:com},{w:'m',t:com,k:.75},{w:'+',t:mc('monte'),c:J},{n:'0,1',t:tDi-.2,c:DI},{w:'m',t:tDi+.4,k:.75},{w:'=',t:tQl},{w:'?',t:tQl,c:RG}],{jour:.26,max:850}); }
    else if(T<rep){ /* la question : la barre monte de 5 cm */
      stadeDe15(c,320); const u=lisse((T-tMo)/1); sautoirDe15(c,560,960,360,70,146-24*u); margoDe15(c,200,388,1.05,T,{maillot:'#e03131'});
      if(T>=tMo){ c.strokeStyle=c.fillStyle='#c2255c'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(1010,182); c.lineTo(1010,108); c.stroke(); c.beginPath(); c.moveTo(1010,80); c.lineTo(990,114); c.lineTo(1030,114); c.closePath(); c.fill(); }
      panneau(410,292); ligneDe15(c,T,528,490,120,[{n:'2,85',t:q},{w:'m',t:q,k:.75},{w:'+',t:tMo,c:J},{n:'5',t:tC5,c:CE},{w:'cm',t:tC5+.3,k:.75,c:CE}]);
      ligneDe15(c,T,528,630,92,[{n:'5',t:tCc,c:CE},{w:'cm',t:tCc,k:.75,c:CE},{w:'=',t:tCc+.3},{n:'0,05',t:tCc+.4,c:CE},{w:'m',t:tCc+1,k:.75,c:CE}]); }
    else { /* la réponse */
      ligneDe15(c,T,528,82,96,[{n:'85',t:tQ,c:CE},{w:'+',t:tP,c:J},{n:'5',t:tCi,c:CE},{w:'=',t:tQd-.2},{n:'90',t:tQd,c:CE},{w:'centièmes',t:tCt,c:CE,k:.72}],{jour:.3});
      ligneDe15(c,T,528,235,128,[{n:'2,85',t:tDx-.4},{w:'+',t:tDx-.4,c:J},{n:'0,05',t:tDx-.4,c:CE},{w:'=',t:tDx-.2},{n:'2,90',t:tDx,c:OK}]);
      ligneDe15(c,T,528,395,128,[{n:'2,90',t:tEs-.3},{w:'=',t:tEs},{n:'2,9',t:tD2,c:OK},{w:'m',t:tD2+.9,k:.75,c:OK}]);
      texteDe15(c,T,tD2+.4,'10 centièmes = 1 dixième',528,515,58,J);
      piegeDe15(c,T,'A',130,630,[`+ 0,5${NBSP}m`],tA,tA5-.4,tA5+.9,{taille:66,r:36}); piegeDe15(c,T,'B',600,630,[`+ 0,01${NBSP}m`],tB,tB1-.2,tB1+.8,{taille:66,r:36}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
    phrase:[ph('À quelle',mq('À'),tAq),ph(`hauteur${NBSP}?`,mq('hauteur'))],pause:pauseQ,
    choix:[[decDe15(`3,35${NBSP}m`),MQ('A')-q,mq('trois')-q],[decDe15(`2,86${NBSP}m`),MQ('B')-q,mq('deux')-q],[decDe15(`2,9${NBSP}m`),MQ('C')-q,mq('deux',2)-q]],
    tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[ph('deux virgule neuf',tD2,mr('virgule',2),mr('neuf')),ph('mètres',mr('mètres'))],suite:[] };
  poserMiniature(outils,tAq+1,`La barre monte<br>de 5${NBSP}centimètres`,ardoiseMini([['2,85 m','#74c0fc'],['+ 5 cm','#ffd43b']],400,250));
  return { clips,FIN,titre:"La barre du saut à la perche",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
