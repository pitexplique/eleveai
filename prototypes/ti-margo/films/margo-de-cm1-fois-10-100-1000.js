/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 14 : « Les foulées en forêt », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-fois-10-100-1000-short.json.
   Une foulée : 1,25 m ; 100 foulées : 1,25 × 100 ? A 101,25, B 125, C 12,5 → B : chaque chiffre glisse de deux rangs vers la gauche, la virgule ne bouge pas. À toi : 1,25 × 1 000 ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe De14).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe14(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe14(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe14(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe14(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe14(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe14(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=950}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe14(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe14(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe14(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; coiffe 'chapeau' ; poids : la boule au creux du cou ;
   haut = 1 : les deux bras levés ; lance = 1 : le bras tendu vers la droite ; gilet : gilet de sauvetage ; jumelles ; court = 1 : il court ; casque de vélo ; maillot : sa couleur ; boit : il boit à sa gourde */
function margoDe14(c,x,yBas,s,T,{coiffe=null,poids=false,haut=0,lance=0,gilet=false,jumelles=false,court=0,casque=false,maillot=null,boit=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Les CHIFFRES qui GLISSENT dans le tableau des rangs (tableauND) ; la virgule ne bouge pas. nb = le nombre de départ (« 0,75 ») ; k rangs vers la gauche (k < 0 : vers la droite),
   à partir de t0 ; une flèche par chiffre sous le tableau ; le 0 des unités, devenu inutile, s'efface ; zeros = rangs vides où un 0 garde la place (orange). Renvoie les X. */
function glisseDe14(c,T,x,y,w,rangs,nb,k,t0,{longs=true,zeros=[],lueurs={},d=1.3}={}){ const X=tableauND(c,T,x,y,w,rangs.map(()=>''),{rangs,longs,lueurs});
  const xDe=i=>x-rangs.length*w/2+w*(i+.5), v=(T-t0)/d, u=lisse(v), iu=rangs.indexOf('u'), [e,dec='']=nb.split(',');
  const L=[...e].map((ch,j)=>[ch,iu-(e.length-1-j)]).concat([...dec].map((ch,j)=>[ch,iu+1+j])); let n=0;
  for(const [ch,i] of L){ const nul=ch==='0'&&i===iu&&k>0, but=i-k;
    if(nul){ c.globalAlpha=1-u; ecrire(c,ch,xDe(i),y+w*.04,w*.62,coulRangND('u')); c.globalAlpha=1; continue; }
    if(v>0){ const a=xDe(i), b=xDe(but), y0=y+w*.525+14, p=34+n*24, f=Math.min(1,v/.7); c.strokeStyle=c.fillStyle=J_De14; c.lineWidth=7; c.lineCap='round'; c.beginPath(); for(let s=0;s<=f;s+=.04) c.lineTo(a+(b-a)*s,y0+4*p*s*(1-s)); c.stroke();
      if(f>=1){ const sg=Math.sign(a-b); c.beginPath(); c.moveTo(b-sg*2,y0-12); c.lineTo(b+sg*30,y0+2); c.lineTo(b+sg*6,y0+24); c.closePath(); c.fill(); } }
    ecrire(c,ch,xDe(i)+(xDe(but)-xDe(i))*u,y+w*.04,w*.62,coulRangND(rangs[u<.5?i:but])); n++; }
  if(u>=1) for(const r of zeros) ecrire(c,'0',X[r]||0,y+w*.04,w*.62*Math.min(1.15,zoom(T,t0+d,.4)),'#ffa94d');
  return X; }
const J_De14='#ffd43b';
/* La FORÊT : lumière, troncs, feuillages, le chemin à partir de yC ; dx = le décor qui défile quand Ti Margo court */
function foretDe14(c,yC,dx=0){ c.fillStyle='#e3f7d4'; c.fillRect(0,0,1056,730); c.fillStyle='#b9e3a0'; for(let k=0;k<9;k++){ const x=((k*150-dx*.3)%1350+1350)%1350-120; c.beginPath(); c.arc(x,yC*.5,110,0,7); c.fill(); }
  for(let k=0;k<6;k++){ const x=((k*225-dx)%1350+1350)%1350-140, w=34+(k%3)*8; c.fillStyle='#7a5230'; c.fillRect(x-w/2,0,w,yC+4); c.fillStyle='#5f3f24'; c.fillRect(x+w*.18,0,w*.18,yC+4); for(const [a,b,r] of [[-60,-20,82],[50,-34,90],[0,20,70]]){ c.fillStyle=k%2?'#4f9a55':'#62ad5f'; c.beginPath(); c.arc(x+a,b,r*Math.min(1,yC/420),0,7); c.fill(); } }
  c.fillStyle='#6fae5c'; c.fillRect(0,yC-34,1056,760); c.fillStyle='#d9b382'; c.beginPath(); c.moveTo(0,yC); c.lineTo(1056,yC-8); c.lineTo(1056,730); c.lineTo(0,730); c.fill();
  for(let k=0;k<12;k++){ const x=((k*113-dx)%1356+1356)%1356-100; c.fillStyle=['#c96f2e','#8f5a2a','#5f9a4c'][k%3]; c.beginPath(); c.ellipse(x,yC-18+(k*7)%14,11,5,k,0,7); c.fill(); } }
/* Une EMPREINTE de patte (trois doigts) */
function empreinteDe14(c,x,y,s=1){ c.fillStyle='#7a5230'; c.beginPath(); c.ellipse(x,y,20*s,11*s,0,0,7); c.fill(); for(const a of [-.5,0,.5]){ c.beginPath(); c.ellipse(x+28*s*Math.cos(a),y+22*s*Math.sin(a),11*s,5*s,a,0,7); c.fill(); } }
/* Une cote : double flèche de x0 à x1 */
function coteDe14(c,x0,x1,y,coul){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=8; c.beginPath(); c.moveTo(x0+18,y); c.lineTo(x1-18,y); c.stroke(); for(const [x,s] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+s*28,y-17); c.lineTo(x+s*28,y+17); c.closePath(); c.fill(); } }

FILMS['fois-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.49, '01-question':15.56, '01b-reponse':11.63, '02-commentaire':6.12, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['fois-10-100-1000'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tFo=m0('forêt'), tUne=m0('Une'), tUn=m0('un');
  const tCo=mq('Combien'), tCe=mq('cent');
  const tB=MR('B'), tX=mr('Fois'), tXc=mr('cent'), tGl=mr('glisse'), tR=mr('cent',2), tA=MR('A'), tAj=mr('ajouté'), tAc=mr('cent',3), tC=MR('C'), tMu=mr('multiplié'), tDi=mr('dix'), tSe=mr('seulement');
  const tMi=mc('mille'), tCb=mc('combien'), rep=tX-.12;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : il court, une empreinte à chaque foulée */
      const stop=tUne-.1, dx=Math.min(T,stop)*210, court=T<stop; foretDe14(c,500,dx); margoDe14(c,court?430:520,court?540-Math.abs(Math.sin(T*9))*22:545,1.6,T,{maillot:'#1c7ed6',court:court?1:0});
      for(let k=0;k<5;k++){ const x=court?((k*300-dx)%1500+1500)%1500-200:[-20,270,560,850,1140][k]; if(x<(court?400:600)) empreinteDe14(c,x,582,1.2); }
      if(court) et(c,T,tFo,'en forêt',780,90,60,VERT); else { coteDe14(c,270,560,622,'#c2255c'); et(c,T,tUn,`1 foulée : 1,25${NBSP}m`,528,90,66,BLEU,1); } }
    else if(T>=com){ /* à toi : mille foulées */
      foretDe14(c,300); for(const x of [420,620,820]) empreinteDe14(c,x,345,.9); margoDe14(c,180,382,1.06,T,{maillot:'#1c7ed6'}); et(c,T,com+.2,`À toi${NBSP}!`,540,90,60,ORANGE); panneau(410,292);
      texteDe14(c,T,tMi,`1${NBSP}000 foulées`,528,464,58,J); ligneDe14(c,T,528,590,130,[{n:'1,25',t:tMi},{w:'×',t:tMi},{n:'1 000',t:tMi},{w:'=',t:tCb},{w:'?',t:tCb,c:RG}],{max:840}); }
    else if(T<rep){ /* la question : cent foulées */
      foretDe14(c,300,T*150); margoDe14(c,300,372-Math.abs(Math.sin(T*9))*14,1.1,T,{maillot:'#1c7ed6',court:1}); et(c,T,q+.1,`1 foulée : 1,25${NBSP}m`,700,90,52,BLEU); panneau(410,292);
      texteDe14(c,T,tCe,'100 foulées',528,464,58,J); ligneDe14(c,T,528,590,130,[{n:'1,25',t:tCe+.3},{w:'×',t:tCe+.3},{n:'100',t:tCe+.3},{w:'=',t:tCo+2},{w:'?',t:tCo+2,c:RG},{w:'m',t:tCo+2,k:.75}],{max:840}); }
    else { /* la réponse : deux rangs vers la gauche */
      glisseDe14(c,T,528,206,200,['c','d','u','di','ce'],'1,25',2,tGl);
      ligneDe14(c,T,528,492,130,[{n:'1,25',t:rep},{w:'×',t:tX,c:J},{n:'100',t:tXc},{w:'=',t:tR-.2},{n:'125',t:tR,c:OK},{w:'m',t:tR+.6,k:.75}]);
      piegeDe14(c,T,'A',110,632,['+ 100'],tA,tAj+.2,tAc+.4,{taille:66,r:36}); piegeDe14(c,T,'C',510,632,['× 10 seulement'],tC,tMu+.3,tSe+.5,{taille:58,r:36}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
    phrase:[ph('Combien de mètres',tCo,mq('de'),mq('mètres')),ph(`pour cent foulées${NBSP}?`,mq('pour'),tCe,mq('foulées'))],pause:pauseQ,
    choix:[[decDe14(`101,25${NBSP}m`),MQ('A')-q,mq('cent',2)-q],[`125${NBSP}m`,MQ('B')-q,mq('cent',3)-q],[decDe14(`12,5${NBSP}m`),MQ('C')-q,mq('douze')-q]],
    tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[ph('cent vingt-cinq',tR,mr('vingt-cinq')),ph('mètres',mr('mètres'))],suite:[] };
  poserMiniature(outils,tCe+1.5,`Combien de mètres<br>en 100 foulées${NBSP}?`,ardoiseMini([['1,25 m','#74c0fc'],['× 100','#ffd43b']],400,250));
  return { clips,FIN,titre:"Les foulées en forêt",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
