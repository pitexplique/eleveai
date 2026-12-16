/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 16 : « Le record du club », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-decimaux-defi-short.json.
   Record du club : 3,6 m ; je saute 3,45 m et je gagne 0,05 m à chaque saut. Record battu au bout de ? A 3 sauts, B 2, C 4 → C : au 3e, 3,60 = 3,6, égalité ; au 4e, 3,65 > 3,6. À toi : 3,8 m ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe De16).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe16(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe16(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe16(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe16(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe16(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe16(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=950}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe16(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe16(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe16(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Des DÉCIMAUX l'un SOUS l'autre, VIRGULES ALIGNÉES sur x = xv : lignes = {n:'2,5', t, zo (instant où le 0 ajouté paraît, en orange), ok (instant où la ligne passe au vert)} ;
   lueurs = {u, di, ce} : la colonne du rang s'éclaire. Renvoie les y des lignes. */
function colonneDe16(c,T,xv,y,taille,lignes,{pas=1.12,lueurs={}}={}){ const X={u:xv-.475*taille,di:xv+.475*taille,ce:xv+1.095*taille}, Y=lignes.map((_,i)=>y+i*pas*taille);
  const haut=y-.62*taille, bas=Y[Y.length-1]+.66*taille;
  for(const r in lueurs) if(lueurs[r]>0){ c.fillStyle=`rgba(255,212,59,${.32*lueurs[r]})`; c.beginPath(); c.roundRect(X[r]-.32*taille,haut,.64*taille,bas-haut,14); c.fill(); }
  c.save(); c.strokeStyle='rgba(255,107,107,.45)'; c.lineWidth=4; c.setLineDash([10,12]); c.beginPath(); c.moveTo(xv,haut); c.lineTo(xv,bas); c.stroke(); c.restore();
  lignes.forEach((l,i)=>{ if(T<l.t) return; const z=Math.min(1.15,zoom(T,l.t,.4)), vert=l.ok!=null&&T>=l.ok, [e,d='']=l.n.split(',');
    const K=r=>l.coul?l.coul:vert?CRAIE.ok:coulRangND(r); [...e].forEach((ch,j)=>{ const p=e.length-1-j; ecrire(c,ch,X.u-p*.62*taille,Y[i],taille*z,K(p?'d':'u')); }); if(!d) return; ecrire(c,',',xv,Y[i],taille*z,COUL_VIRGULE_ND);
    ecrire(c,d[0],X.di,Y[i],taille*z,K('di')); if(d[1]) ecrire(c,d[1],X.ce,Y[i],taille*z,K('ce'));
    else if(l.zo!=null&&T>=l.zo) ecrire(c,'0',X.ce,Y[i],taille*Math.min(1.15,zoom(T,l.zo,.4)),'#ffa94d'); }); return Y; }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; coiffe 'chapeau' ; poids : la boule au creux du cou ;
   haut = 1 : les deux bras levés ; lance = 1 : le bras tendu vers la droite ; gilet : gilet de sauvetage ; jumelles ; court = 1 : il court ; casque de vélo ; maillot : sa couleur ; boit : il boit à sa gourde */
function margoDe16(c,x,yBas,s,T,{coiffe=null,poids=false,haut=0,lance=0,gilet=false,jumelles=false,court=0,casque=false,maillot=null,boit=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Le stade du SAUT EN LONGUEUR : ciel, tribunes, pelouse, la piste d'élan et le bac à sable à partir de yP */
function stadeDe16(c,yP){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,730); c.fillStyle='#ced4da'; c.fillRect(0,yP*.45,1056,yP*.28); for(let j=0;j<3;j++) for(let k=0;k<34;k++){ c.fillStyle=['#ff8787','#74c0fc','#ffd43b','#b197fc','#63e6be'][(k*3+j*2)%5]; c.beginPath(); c.arc(16+k*32,yP*(.5+j*.08),yP*.02,0,7); c.fill(); }
  c.fillStyle='#69b35e'; c.fillRect(0,yP*.73,1056,740); c.fillStyle='#d9694a'; c.fillRect(0,yP,360,730); c.fillStyle='#f8f9fa'; c.fillRect(0,yP+6,360,6); c.fillRect(338,yP,22,730);
  c.fillStyle='#f1d9a5'; c.fillRect(360,yP,696,730); c.fillStyle='#d9b872'; c.fillRect(360,yP,696,8); for(let k=0;k<46;k++){ c.beginPath(); c.arc(380+(k*97)%660,yP+26+(k*53)%Math.max(60,700-yP),3.5,0,7); c.fill(); } }
/* Un fanion planté dans le sable : (x, yBas), h */
function fanionDe16(c,x,yBas,h,coul,T){ c.strokeStyle='#495057'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.stroke(); c.fillStyle=coul; c.beginPath(); c.moveTo(x+3,yBas-h); c.lineTo(x+h*.46,yBas-h*.82+Math.sin(T*4)*4); c.lineTo(x+3,yBas-h*.62); c.closePath(); c.fill(); }

FILMS['decimaux-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.35, '01-question':17.3, '01b-reponse':18.61, '02-commentaire':6.88, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['decimaux-defi'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Le')-.08, tRe=m0('record'), tT=m0('trois'), tMo=m0('Moi'), tT2=m0('trois',2);
  const tCh=mq('chaque'), tC5=mq('cinq'), tAu=mq('Au'), tCo=mq('combien'), tRq=mq('record');
  const tC=MR('C'), t1=mr('Trois'), t2=mr('trois',2), t3=mr('trois',3), tEg=mr('égalité'), tQu=mr('quatrième'), t4=mr('trois',4), tBa=mr('record'), tA=MR('A'), tAe=mr("l'égalité"), tB=MR('B'), tTo=mr('tôt');
  const tCc=mc('combien'), tJa=mc("j'atteins"), tHu=mc('trois'), rep=t1-.12;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le record, puis mon saut */
      stadeDe16(c,470); const v=Math.max(0,Math.min(1,(T-tMo)/1.5)), vol=v>0&&v<1; margoDe16(c,170+470*v,(v>0?640:610)-(vol?4*150*v*(1-v):0),1.5,T,{maillot:'#1c7ed6',haut:vol?1:0});
      fanionDe16(c,860,640,210,'#e03131',T); if(v>=1) fanionDe16(c,760,690,120,'#1c7ed6',T);
      et(c,T,tRe,T>=tT?`record du club : 3,6${NBSP}m`:'record du club',528,66,58,ROSE); et(c,T,tT2-.3,T>=tT2?`mon saut : 3,45${NBSP}m`:'mon saut',528,180,58,BLEU,1); }
    else if(T>=com){ /* à toi : 3,8 m */
      stadeDe16(c,300); margoDe16(c,170,375,1,T,{maillot:'#1c7ed6'}); fanionDe16(c,880,380,150,'#e03131',T); et(c,T,com+.2,`À toi${NBSP}!`,528,90,60,ORANGE); panneau(410,292);
      ligneDe16(c,T,528,480,84,[{n:'3,45',t:com+.2},{w:'m',t:com+.2,k:.75},{w:'+',t:com+.2,c:DI},{n:'0,05',t:com+.2,c:CE},{w:'m',t:com+.2,k:.75},{w:'à chaque saut',t:com+.2,k:.62,c:J}],{jour:.24,max:860});
      ligneDe16(c,T,528,616,110,[{n:'3,8',t:tHu},{w:'m :',t:tHu,k:.7},{w:`combien de sauts${NBSP}?`,t:tCc,k:.55,c:RG}],{max:860}); }
    else if(T<rep){ /* la question : 5 centièmes de plus à chaque saut */
      stadeDe16(c,300); const u=(T%2.4)/1.1, v=Math.min(1,u), vol=u<1; margoDe16(c,170+420*v,375-(vol?4*34*v*(1-v):0),1,T,{maillot:'#1c7ed6',haut:vol?1:0}); fanionDe16(c,880,380,150,'#e03131',T); et(c,T,q+.1,`record : 3,6${NBSP}m`,790,72,52,ROSE); et(c,T,q+.1,`mon saut : 3,45${NBSP}m`,265,72,46,BLEU); panneau(410,292);
      ligneDe16(c,T,528,490,112,[{w:'+',t:tC5,c:DI},{n:'0,05',t:tC5,c:CE},{w:'m',t:tC5+1,k:.75},{w:'à chaque saut',t:tCh,k:.58,c:J}],{max:860});
      texteDe16(c,T,tAu,'record battu',528,598,56,B); texteDe16(c,T,tCo,`au bout de combien de sauts${NBSP}?`,528,662,50,RG); }
    else { /* la réponse : saut par saut, virgules alignées */
      const t=[t1,t2,t3,t4], N=['3,50','3,55','3,60','3,65'], p=112, Y=i=>66+i*p, ok=T>=tBa-.2;
      colonneDe16(c,T,430,66,100,N.map((n,i)=>({n,t:t[i],coul:i===3&&ok?OK:i===2&&T>=tEg?OR:null})),{pas:p/100});
      t.forEach((ti,i)=>texteDe16(c,T,i===3?tQu:ti,`saut ${i+1}`,60,Y(i),54,i===3?OK:B,'left'));
      ligneDe16(c,T,600,Y(2),88,[{w:'=',t:tEg-.3,c:J},{n:'3,6',t:tEg-.3,c:'#ff6b6b'}],{align:'left'}); texteDe16(c,T,tEg,'égalité',868,Y(2),44,OR,'left');
      ligneDe16(c,T,600,Y(3),88,[{w:'>',t:tBa-.2,c:J},{n:'3,6',t:tBa-.2,c:'#ff6b6b'}],{align:'left'}); texteDe16(c,T,tBa,`battu${NBSP}!`,868,Y(3),48,OK,'left');
      if(T<tEg-.3) { texteDe16(c,T,rep,'record',860,66,48,'#ff6b6b'); texteDe16(c,T,rep,`3,6${NBSP}m`,860,130,64,'#ff6b6b'); }
      piegeDe16(c,T,'A',96,536,['égalité, pas battu'],tA,tAe-.2,tAe+.8,{taille:58,r:36}); piegeDe16(c,T,'B',96,642,['trop tôt'],tB,tTo-.4,tTo+.5,{taille:58,r:36}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
    phrase:[ph('Au bout de combien',tAu,mq('bout'),mq('de',2),tCo),ph('de sauts',mq('de',3),mq('sauts')),ph(`je bats le record${NBSP}?`,mq('je',2),mq('bats'),mq('le'),tRq)],pause:pauseQ,
    choix:[[`3${NBSP}sauts`,MQ('A')-q,mq('trois')-q],[`2${NBSP}sauts`,MQ('B')-q,mq('deux')-q],[`4${NBSP}sauts`,MQ('C')-q,mq('quatre')-q]],
    tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[ph('au quatrième saut',mr('Au'),tQu,mr('saut')),ph(`record battu${NBSP}!`,tBa,mr('battu',2))],suite:[] };
  poserMiniature(outils,tRq+1,`Record battu<br>en combien de sauts${NBSP}?`,ardoiseMini([['3,45 m','#74c0fc'],['+ 0,05 m','#ffd43b']],420,250));
  return { clips,FIN,titre:"Le record du club",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
