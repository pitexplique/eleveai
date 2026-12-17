/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — SHORT 42 : « Les hirondelles » (micro calcul_addition_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-addition-posee-short.json.
   4 650 km déjà volés, encore 3 870 km : 4 650 + 3 870 ? A 7 420 (retenues oubliées), B 8 520, C 780 (soustraction) → B. À toi : 5 270 + 2 960.
   Ceinture blanche. Dessins propres à l'épisode (suffixe CA42).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA42(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA42(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA42(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA42(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA42(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA42(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA42(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoCA42(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* L'OPÉRATION POSÉE du CM2 (épisodes 42 à 45, même dessin) : + ou −, deux ou trois nombres, entiers (jusqu'aux dizaines de mille) ou décimaux (dixièmes, centièmes).
   (x, y) = le milieu de la colonne des UNITÉS, sur la première ligne ; t = la hauteur des chiffres ; une colonne = 0,8 t, une ligne = 1,15 t.
   nombres = ['24865', '13752'] ou ['12,6', '3,45', '5'] ; tNb = l'instant de chaque nombre ; res, tRes = {u: instant, d: …} : le résultat, chiffre par chiffre ; tV = l'instant de sa virgule (rouge) ;
   zeros = [[ligne, rang, instant], …] : un zéro ajouté, en rouge (avec la virgule si le nombre est entier) ; ret = [[rang, instant], …] : un « 1 » orange au-dessus du rang ;
   cas = [[rang, instant, 'nouveau'], …] : le chiffre du haut est barré, le nouveau au-dessus ('' : barré seulement) ; lum = [[t0, t1, rang], …] : la colonne s'éclaire ; tAl = [t0, t1] : la colonne de la virgule s'éclaire.
   Place : 1,75 t au-dessus de y (en-têtes DM M C D U 1/10 1/100). Renvoie { X, yL, yRes }. */
function poseeCA42(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
  const PL={dm:-4,m:-3,c:-2,d:-1,u:0,di:1.28,ce:2.28}, EN=['u','d','c','m','dm'], DE=['di','ce'], COL={dm:'#8ce99a',m:CRAIE.r3,c:CRAIE.r2,d:CRAIE.r1,u:CRAIE.r0,di:'#63e6be',ce:'#e599f7'}, ROUGE='#ff6b6b';
  const w=t*.8, pas=t*1.15, X={}; for(const r in PL) X[r]=x+PL[r]*w;
  const rangs=s=>{ const [e,d='']=String(s).split(','), R={}; [...e].reverse().forEach((k,i)=>R[EN[i]]=k); [...d].forEach((k,i)=>R[DE[i]]=k); return R; };
  const N=nombres.map(rangs), R=res?rangs(res):{}, yL=N.map((_,i)=>y+i*pas), n=N.length, yT=yL[n-1]+t*.62, yRes=yT+t*.68;
  const pris=new Set(['u']); [...N,R].forEach(o=>Object.keys(o).forEach(r=>pris.add(r))); zeros.forEach(z=>pris.add(z[1])); const cols=Object.keys(PL).filter(r=>pris.has(r)), dec=cols.includes('di');
  const bande=(xc,l,a)=>{ c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.roundRect(xc-l/2,y-t*1.72,l,yRes+t*.56-y+t*1.72,14); c.fill(); };
  for(const [a,b,r] of lum) if(T>=a&&T<b) bande(X[r],w*.96,.24); if(tAl&&dec&&T>=tAl[0]&&T<tAl[1]) bande(x+w*.64,w*.36,.4);
  for(const r of cols) if(r in {di:1,ce:1}){ const k=t*.3, X0=X[r]; ecrire(c,'1',X0,y-t*1.5,k,COL[r]); ecrire(c,r==='di'?'10':'100',X0,y-t*1.13,k,COL[r]); c.strokeStyle=COL[r]; c.lineWidth=Math.max(3,t*.03); c.beginPath(); c.moveTo(X0-k*.85,y-t*1.32); c.lineTo(X0+k*.85,y-t*1.32); c.stroke(); } else ecrire(c,r.toUpperCase(),X[r],y-t*1.32,t*.42,COL[r]);
  const virg=(yy,coul,k=1)=>ecrire(c,',',x+w*.64,yy+t*.02,t*k,coul);
  N.forEach((o,i)=>{ const a=tNb[i]||0; if(T<a) return; const k=tNb[i]?Math.min(1.08,zoom(T,a,.35)):1; for(const r in o) ecrire(c,o[r],X[r],yL[i],t*k,CRAIE.blanc); if('di' in o) virg(yL[i],CRAIE.blanc,k); });
  for(const [l,r,a] of zeros) if(T>=a){ const k=Math.min(1.25,zoom(T,a,.4)); ecrire(c,'0',X[r],yL[l],t*k,ROUGE); if(r==='di'&&!('di' in N[l])) virg(yL[l],ROUGE,k); }
  const haut={}; for(const k of cas) if(T>=k[1]) haut[k[0]]=k;
  for(const r in haut){ const [,a,v]=haut[r]; c.strokeStyle='#ff8787'; c.lineWidth=Math.max(5,t*.07); c.lineCap='round'; c.beginPath(); c.moveTo(X[r]-t*.27,y+t*.32); c.lineTo(X[r]+t*.27,y-t*.32); c.stroke(); if(v) ecrire(c,v,X[r],y-t*.73,t*(v.length>1?.5:.56)*Math.min(1.25,zoom(T,a,.4)),CRAIE.ret); }
  for(const [r,a] of ret) if(T>=a) ecrire(c,'1',X[r],y-t*.73,t*.56*Math.min(1.25,zoom(T,a,.4)),CRAIE.ret);
  if(T>=(tNb[n-1]||0)){ const xG=X[cols[0]]-w*1.05; ecrire(c,signe,xG,yL[n-1],t*.9,CRAIE.jaune); c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,t*.055); c.lineCap='round'; c.beginPath(); c.moveTo(xG-w*.42,yT); c.lineTo(X[cols[cols.length-1]]+w*.5,yT); c.stroke(); }
  for(const r in R) if(tRes[r]!=null&&T>=tRes[r]) ecrire(c,R[r],X[r],yRes,t*Math.min(1.25,zoom(T,tRes[r],.4)),CRAIE.ok);
  if('di' in R&&tV!=null&&T>=tV) virg(yRes,ROUGE,Math.min(1.25,zoom(T,tV,.4)));
  return { X,yL,yRes }; }
/* Une HIRONDELLE qui vole vers la droite : (x, y) = le milieu du corps, ≈ 190 px de long à s = 1 ; k décale ses battements d'ailes */
function hirondelleCA42(c,x,y,s,T,k=0){ const b=Math.sin(T*7+k*1.7), N='#1d2a5e', N2='#33458f'; c.save(); c.translate(x,y+Math.sin(T*1.6+k)*9*s); c.rotate(-.1); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle=N2; c.beginPath(); c.moveTo(18,-8); c.quadraticCurveTo(0,-50-b*34,-58,-84-b*52); c.quadraticCurveTo(-40,-40-b*16,-22,-4); c.closePath(); c.fill();
  c.fillStyle=N; c.beginPath(); c.moveTo(-44,-6); c.quadraticCurveTo(-90,-14,-132,-34); c.quadraticCurveTo(-98,-6,-80,0); c.quadraticCurveTo(-100,10,-128,30); c.quadraticCurveTo(-84,18,-44,10); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-56,0); c.quadraticCurveTo(-10,-28,44,-20); c.quadraticCurveTo(72,-18,76,-4); c.quadraticCurveTo(64,16,30,18); c.quadraticCurveTo(-16,20,-56,0); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-46,4); c.quadraticCurveTo(0,12,50,6); c.quadraticCurveTo(34,22,4,22); c.quadraticCurveTo(-24,20,-46,4); c.fill();
  c.fillStyle='#c0392b'; c.beginPath(); c.ellipse(58,4,14,9,.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(74,-8); c.lineTo(92,-2); c.lineTo(74,2); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(58,-9,5,0,7); c.fill(); c.fillStyle='#000'; c.beginPath(); c.arc(59,-9,2.6,0,7); c.fill();
  c.fillStyle=N; c.beginPath(); c.moveTo(28,-6); c.quadraticCurveTo(6,-56-b*46,-74,-112-b*66); c.quadraticCurveTo(-46,-44-b*20,-20,2); c.closePath(); c.fill(); c.restore(); }
/* La MER : ciel, soleil, nuages, vagues ; yM = l'horizon */
function merCA42(c,T,yM,x1=1056){ c.fillStyle='#cfeafe'; c.fillRect(0,0,x1,yM); c.fillStyle='#ffe066'; c.beginPath(); c.arc(960,yM-70,52,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.85)'; for(const [x,y,r] of [[130,yM-120,26],[620,yM-170,22]]){ c.beginPath(); c.arc(x,y,r,0,7); c.arc(x+r*1.1,y-r*.5,r*1.2,0,7); c.arc(x+r*2.4,y,r,0,7); c.fill(); } c.fillStyle='#339af0'; c.fillRect(0,yM,x1,720-yM); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<22;k++){ const y=yM+28+Math.floor(k/6)*52, x=((k*197+T*16)%(x1+120))-60; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y-11,x+40,y); c.stroke(); } }
/* Ti Margo sur la falaise, ses jumelles devant les yeux */
function guetteurCA42(c,x,yBas,s){ c.fillStyle='#8d6e4a'; c.beginPath(); c.moveTo(0,720); c.lineTo(0,yBas-10); c.quadraticCurveTo(x*.8,yBas-14,x+120*s*.8,yBas-4); c.quadraticCurveTo(x+150*s*.8,yBas+70,x+130*s*.8,720); c.closePath(); c.fill(); c.fillStyle='#69b04a'; c.beginPath(); c.moveTo(0,yBas-12); c.quadraticCurveTo(x*.8,yBas-16,x+120*s*.8,yBas-5); c.quadraticCurveTo(x+125*s*.8,yBas+16,x+90*s*.8,yBas+18); c.lineTo(0,yBas+20); c.closePath(); c.fill();
  margoCA42(c,x,yBas+2,s,{a:-.06,mains:[[26,-182],[60,-184]],apres:k=>{ k.fillStyle='#343a40'; k.strokeStyle='#111'; k.lineWidth=3; k.beginPath(); k.roundRect(2,-212,44,27,7); k.roundRect(30,-209,50,29,7); k.fill(); k.stroke(); k.fillStyle='#74c0fc'; k.beginPath(); k.ellipse(81,-194,6,13,0,0,7); k.fill(); k.stroke(); k.strokeStyle='#2b8a3e'; k.fillStyle='#7cc242'; for(const [a,b] of [[22,-180],[56,-177]]){ k.beginPath(); k.arc(a,b,10,0,7); k.fill(); k.stroke(); } }}); }

FILMS['addition-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.825, '01-question':18.7, '01b-reponse':19.725, '02-commentaire':7.615, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['addition-posee'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XC=528;
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Avant')-.08, BONNE='B', nb=s=>s.replace(/ /g,NBSP), RT='#e8590c';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA42(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA42(c,T,parts,x,y,taille,o);
    if(T<q){ merCA42(c,T,470); for(const [x,y,s,k] of [[625,240,.85,0],[860,190,.8,1],[720,380,1,2],[955,330,.62,3],[440,395,.6,4]]) hirondelleCA42(c,x+Math.sin(T*.5+k)*16,y,s,T,k); guetteurCA42(c,150,600,1.35); et(finTitre+.1,'les hirondelles',256,64,56,BLEU); if(T>=m0('quatre')) et(m0('quatre'),nb('4 650 km'),640,610,104,ROUGE,{lueur:1}); else if(T>=m0('pays')-.3) et(m0('pays')-.3,'vers les pays chauds',640,610,62,ORANGE); tab.maj(); return; }
    if(T>=com){ merCA42(c,T,460); for(const [x,y,s,k] of [[200,545,.85,0],[520,600,.95,1],[830,560,.85,2]]) hirondelleCA42(c,x+Math.sin(T*.5+k)*16,y,s,T,k); et(com+.1,nb('À toi !'),528,62,60,ORANGE); li([[mc('cinq'),nb('5 270')],[mc('plus'),' + '],[mc('deux',2),nb('2 960')],[mc('soixante'),' = ?',ROSE]],528,225,104,{lueur:1,maxW:1000}); tab.maj(); return; }
    ardoise(c);
    if(T<r){ const t3=mq('trois'), tQ=mq('Quelle'); poseeCA42(c,T,925,222,['4650','3870'],{t:120,tNb:[q+.1,t3]}); if(T>=tQ) ecrire(c,'?',769,222+2.45*120,130*Math.min(1.15,zoom(T,tQ,.5)),'#ff8787');
      et(q+.1,nb('déjà : 4 650 km'),240,70,50,BLEU,{maxW:440}); et(mq('reste'),'il reste :',240,178,50,ORANGE); et(t3,nb('3 870 km'),240,272,60,ORANGE); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(28,338,425,255,24); c.fill(); for(const [x,y,s,k] of [[130,455,.6,0],[350,490,.62,1],[195,548,.6,2]]) hirondelleCA42(c,x+Math.sin(T*.5+k)*10,y,s,T,k); et(tQ,nb('longueur du voyage ?'),528,655,56,ROSE); }
    else { const t5=mr('Cinq'), t6=mr('Six'), t4=mr('Quatre'), tf=mr('Huit',3), tA=R('A'), tC=R('C');
      poseeCA42(c,T,930,200,['4650','3870'],{t:108,res:'8520',tRes:{u:r+.5,d:mr('deux'),c:mr('cinq',2),m:mr('huit',2)},ret:[['c',mr('un')],['m',mr('un',3)]],lum:[[t5,t6-.1,'d'],[t6,t4-.1,'c'],[t4,tf-.1,'m']]});
      li([[t5,'5'],[mr('sept'),' + 7'],[mr('douze'),' = 12']],258,72,68,{maxW:480}); li([[t6,'6'],[mr('huit'),' + 8'],[mr('un',2),' + 1',RT],[mr('quinze'),' = 15']],262,188,66,{maxW:466}); li([[t4,'4'],[mr('trois'),' + 3'],[mr('un',4),' + 1',RT],[mr('huit',2),' = 8']],258,304,68,{maxW:480}); li([[tf,nb('8 520 km'),VERT]],258,440,74,{lueur:T<tA?1:0,maxW:480});
      et(tA,nb('✗ A : retenues oubliées'),528,580,52,ROUGE); et(tC,nb('✗ C : 4 650 − 3 870'),528,668,50,ROUGE); }
    tab.maj();
  }

  const phraseQ=[ph('Quelle longueur',mq('Quelle'),mq('longueur')),ph(`pour le voyage${NBSP}?`,mq('du'),mq('du'),mq('voyage'))], choix=['7 420','8 520','780'].map(nb);
  const rep=[ph(nb('4 650 + 3 870')+' =',mr('Huit',3)),ph(nb('8 520 km'),mr('mille'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`4&nbsp;650 km volés,<br>et 3&nbsp;870 encore&nbsp;!`,ardoiseMini([['4 650'],['+ 3 870','#ffd43b'],['= ?','#ff8787']],420,306));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les hirondelles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf(BONNE),tBon:lettre('01b-reponse',BONNE)-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse',BONNE),BONNE+' !']],reponse:rep,suite:[] },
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
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
