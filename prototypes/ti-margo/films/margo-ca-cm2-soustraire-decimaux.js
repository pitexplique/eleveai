/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — SHORT 45 : « L'équitation » (micro calcul_decimal_soustraction), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-soustraire-decimaux-short.json.
   Une barre à 0,95 m, puis à 1,3 m : 1,3 − 0,95 ? A 0,35, B 1,65 (colonnes à l'envers), C 0,45 (dixième cassé, pas enlevé) → A. À toi : 1,5 − 0,95.
   Ceinture blanche. Dessins propres à l'épisode (suffixe CA45).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA45(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA45(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA45(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA45(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA45(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA45(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA45(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoCA45(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function poseeCA45(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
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
/* Le TERRAIN d'équitation : ciel, arbres, barrière blanche, sable ; yS = le bord du sable */
function terrainCA45(c,yS){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,yS-90,1056,100); for(const [x,r] of [[70,74],[230,56],[420,66],[640,58],[830,70],[1000,60]]){ c.fillStyle='#7f4f24'; c.fillRect(x-8,yS-130,16,60); c.fillStyle='#51cf66'; for(const [a,b,k] of [[0,.8,1],[-.6,.3,.7],[.6,.3,.7]]){ c.beginPath(); c.arc(x+a*r,yS-110-r*b,r*k,0,7); c.fill(); } }
  c.fillStyle='#e6c38a'; c.fillRect(0,yS,1056,800); c.strokeStyle='#fff'; c.lineWidth=11; for(const y of [yS-62,yS-26]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); } for(let x=30;x<1056;x+=142){ c.beginPath(); c.moveTo(x,yS-80); c.lineTo(x,yS+4); c.stroke(); } }
/* Un OBSTACLE : deux montants et une barre rouge et blanche ; x = le milieu, yBas, w, H = la hauteur de la barre */
function obstacleCA45(c,x,yBas,w,H,fer='#1c7ed6'){ c.strokeStyle='#495057'; c.lineWidth=4; for(const g of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(x+g*w/2-11,yBas-H-42,22,H+42,5); c.fill(); c.stroke(); c.fillStyle=fer; c.beginPath(); c.roundRect(x+g*w/2-34,yBas-14,68,14,5); c.fill(); c.stroke(); } for(let k=0;k<6;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.fillRect(x-w/2+k*w/6,yBas-H,w/6+1,20); } c.strokeRect(x-w/2,yBas-H,w,20); }
/* Une hauteur : flèche verticale à deux pointes, de y1 (haut) à y2 (bas) */
function hauteurCA45(c,x,y1,y2,coul){ const k=Math.min(20,(y2-y1)*.3); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=8; c.beginPath(); c.moveTo(x,y1+k*.7); c.lineTo(x,y2-k*.7); c.stroke(); for(const [y,g] of [[y1,1],[y2,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x-k*.75,y+g*k*1.15); c.lineTo(x+k*.75,y+g*k*1.15); c.fill(); } }
/* Un CHEVAL brun vers la droite, Ti Margo dessus avec sa bombe : (x, yBas), s ; ≈ 440 px de haut à s = 1 ; vol (0 → 1) = il saute (pattes repliées), a = l'inclinaison */
function chevalCA45(c,x,yBas,s,T,vol=0,a=0){ const B='#a0622d', F='#5c2d12', S='#83491c', P=T*6, o=Math.abs(Math.sin(P))*8*(1-vol); c.save(); c.translate(x,yBas); c.scale(s,s); c.translate(0,-190); c.rotate(a); c.translate(0,190); c.lineCap='round'; c.lineJoin='round';
  const patte=(q,p,co,av)=>{ const k=Math.sin(p), l=Math.max(0,Math.cos(p))*20, m=(u,v)=>u+(v-u)*vol, gx=m(q+k*20,av?q+58:q-44), gy=m(-92,av?-166:-112), px=m(q+k*38,av?q+34:q-104), py=m(-12-l,av?-104:-86); c.strokeStyle=co; c.lineWidth=30; c.beginPath(); c.moveTo(q,-172); c.lineTo(gx,gy); c.stroke(); c.lineWidth=20; c.beginPath(); c.moveTo(gx,gy); c.lineTo(px,py); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=22; c.beginPath(); c.moveTo(px,py); c.lineTo(px+(av||vol<.5?10:-8),py+3); c.stroke(); };
  patte(-82,P+Math.PI,S,0); patte(92,P,S,1); c.translate(0,-o);
  c.strokeStyle=F; c.lineWidth=24; c.beginPath(); c.moveTo(-124,-212); c.quadraticCurveTo(-186,-214-vol*30,-182,-128-vol*60+Math.sin(T*4)*8); c.stroke();
  c.strokeStyle=F; c.lineWidth=72; c.beginPath(); c.moveTo(98,-208); c.lineTo(166,-316); c.stroke(); c.strokeStyle=B; c.lineWidth=63; c.stroke();
  margoCA45(c,-14,-186,.98,{pieds:[[-26,18],[34,20]],mains:[[46,-70],[64,-78]],apres:k=>{ k.fillStyle='#1b2a49'; k.strokeStyle='#0b1324'; k.lineWidth=4; k.beginPath(); k.moveTo(-28,-200); k.quadraticCurveTo(-24,-256,18,-256); k.quadraticCurveTo(58,-254,60,-206); k.closePath(); k.fill(); k.stroke(); k.beginPath(); k.ellipse(62,-205,24,7,.14,0,7); k.fill(); k.fillStyle='#ffd43b'; k.beginPath(); k.arc(18,-256,6,0,7); k.fill(); k.strokeStyle='#0b1324'; k.lineWidth=5; k.beginPath(); k.moveTo(-24,-200); k.quadraticCurveTo(-26,-150,0,-136); k.stroke(); }});
  c.fillStyle=B; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.ellipse(0,-188,142,62,0,0,7); c.fill(); c.stroke(); c.strokeStyle=B; c.lineWidth=58; c.beginPath(); c.moveTo(88,-206); c.lineTo(152,-304); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-64,-246,100,66,12); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-58,-250); c.quadraticCurveTo(-10,-230,38,-254); c.lineTo(30,-226); c.quadraticCurveTo(-10,-212,-52,-224); c.closePath(); c.fill(); c.strokeStyle='#7cc242'; c.lineWidth=18; c.beginPath(); c.moveTo(-4,-238); c.lineTo(16,-176); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(26,-166,23,12,0,0,7); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.arc(22,-168,19,0,7); c.stroke();
  c.save(); c.translate(172,-326); c.rotate(.42); c.fillStyle=B; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.moveTo(-22,-20); c.lineTo(-18,-60); c.lineTo(4,-32); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-34,0); c.quadraticCurveTo(-24,-36,20,-32); c.lineTo(86,-18); c.quadraticCurveTo(108,-6,102,14); c.quadraticCurveTo(92,28,62,24); c.lineTo(4,32); c.quadraticCurveTo(-34,30,-34,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f3d9b1'; c.beginPath(); c.moveTo(24,-30); c.lineTo(80,-18); c.lineTo(58,-12); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(22,-10,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(25,-9,6,0,7); c.fill(); c.beginPath(); c.arc(90,-2,4,0,7); c.fill(); c.strokeStyle=F; c.lineWidth=4; c.beginPath(); c.arc(80,6,13,.3,1.9); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(56,-24); c.lineTo(52,25); c.moveTo(54,4); c.lineTo(-18,-18); c.stroke(); c.restore();
  c.strokeStyle=F; c.lineWidth=22; c.beginPath(); c.moveTo(146,-362); c.quadraticCurveTo(102,-318,78,-250); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(206,-302); c.quadraticCurveTo(140,-262,50,-264); c.stroke();
  c.translate(0,o); patte(-106,P,B,0); patte(72,P+Math.PI,B,1); c.restore(); }

FILMS['soustraire-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.105, '01-question':18.635, '01b-reponse':20.44, '02-commentaire':5.855, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['soustraire-decimaux'];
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
  const finTitre=m0('En')-.08, BONNE='A', nb=s=>s.replace(/ /g,NBSP), RT='#e8590c', RZ='#e03131';
  /* le saut : de x1 à x2 entre t0 et t0 + d, hauteur hs */
  const saut=(c,T,t0,d,x1,x2,yBas,s,hs)=>{ const u=T<t0?0:Math.min(1,(T-t0)/d), p=Math.sin(Math.PI*u); chevalCA45(c,x1+(x2-x1)*u,yBas-hs*p,s,T,Math.min(1,p*1.5),u>0&&u<1?-.3*Math.cos(Math.PI*u)*Math.min(1,p*2):0); };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA45(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA45(c,T,parts,x,y,taille,o);
    if(T<q){ terrainCA45(c,430); const z=m0('zéro'); obstacleCA45(c,500,660,210,170); saut(c,T,m0('sautait')-.35,1.5,150,830,680,.78,250); et(finTitre+.1,'l’équitation',218,62,56,ORANGE); if(T>=z){ hauteurCA45(c,345,492,658,'#c2255c'); et(z,nb('0,95 m'),270,235,96,ROUGE,{lueur:1}); } tab.maj(); return; }
    if(T>=com){ terrainCA45(c,480); obstacleCA45(c,500,690,210,130); saut(c,T,mc('saute')-.2,1.6,155,820,700,.72,95); et(com+.1,nb('À toi !'),160,62,60,ORANGE); if(T>=mc('un')) li([[mc('un'),nb('1,5 m')],[mc('mètre'),nb(' − 0,95 m')],[mc('mètre')+.3,' = ?',ROSE]],528,204,84,{lueur:1,maxW:1010}); tab.maj(); return; }
    ardoise(c);
    if(T<r){ const tu=mq('un'), tQ=mq('Combien'), tp=mq('plus'), yS=670, k=300; c.fillStyle='#e6c38a'; c.beginPath(); c.roundRect(28,yS-4,1000,34,12); c.fill(); if(T>=tu) li([[tu,nb('1,3 m')],[tQ,nb(' − 0,95 m')],[tQ,' = ?',ROSE]],528,82,80,{lueur:T>=tQ?1:0,maxW:1000});
      obstacleCA45(c,200,yS,230,.95*k); et(q+.1,nb('0,95 m'),200,yS-110,62,BLEU); if(T>=mq("Aujourd'hui")){ obstacleCA45(c,850,yS,230,1.3*k,'#e8590c'); et(tu,nb('1,3 m'),850,yS-110,62,ORANGE); }
      if(T>=tQ){ c.strokeStyle='#ffd43b'; c.lineWidth=6; c.setLineDash([18,14]); for(const y of [yS-.95*k,yS-1.3*k]){ c.beginPath(); c.moveTo(y<yS-300?430:345,y); c.lineTo(705,y); c.stroke(); } c.setLineDash([]); hauteurCA45(c,655,yS-1.3*k+6,yS-.95*k-6,'#ff8787'); et(tp,nb('? m'),540,yS-1.125*k,48,ROSE); chevalCA45(c,520,yS-2,.5,T); } }
    else { const t1=mr('casse'), tx=mr('dix'), t2=mr('casse',2), td=mr('douze'), tf=mr('Zéro'), tB=R('B'), tC=R('C');
      poseeCA45(c,T,795,192,['1,3','0,95'],{t:108,signe:'−',res:'0,35',zeros:[[0,'ce',mr('trente')]],tRes:{ce:mr('cinq',2),di:mr('trois',2),u:tf},tV:mr('virgule',3),cas:[['di',t1,''],['di',mr('dixième'),'2'],['ce',tx-.2,''],['ce',tx,'10'],['u',t2,''],['u',mr("l'unité"),'0'],['di',td,'12']],tAl:[r+.8,t1-.1],lum:[[t1-.1,tx-.2,'di'],[tx-.2,t2-.1,'ce'],[t2-.1,td-.1,'u'],[td-.1,tf-.1,'di'],[tf-.1,tf+1.4,'u']]});
      const L=(p,y,q2,o)=>li(p,325,y,q2,Object.assign({maxW:590},o)); L([[mr('Un'),'1,3'],[mr("c'est"),' = '],[mr('un',2),'1,3'],[mr('trente'),'0',RZ]],62,68); if(T<tx) et(t1,nb('je casse 1 dixième'),325,178,56,RT); else L([[tx,'10'],[mr('cinq'),' − 5'],[mr('cinq',2),' = 5']],178,68); if(T<td) et(t2,nb('je casse l’unité'),325,294,56,RT); else L([[td,'12'],[mr('neuf'),' − 9'],[mr('trois',2),' = 3']],294,68);
      L([[tf,nb('0,35 m'),VERT]],440,80,{lueur:T<tB?1:0}); et(tB,nb('✗ B : colonnes à l’envers'),528,584,50,ROUGE); et(tC,nb('✗ C : dixième cassé, pas enlevé'),528,672,48,ROUGE); }
    tab.maj();
  }

  const phraseQ=[ph('Combien de mètres',mq('Combien'),mq('de'),mq('mètres')),ph(`en plus${NBSP}?`,mq('en'),mq('plus'))], choix=['0,35','1,65','0,45'];
  const rep=[ph('1,3 − 0,95 =',mr('Zéro')),ph(nb('0,35 mètre'),mr('trente-cinq'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Il saute plus haut&nbsp;:<br>de combien&nbsp;?`,ardoiseMini([['1,3'],['− 0,95','#ffd43b'],['= ?','#ff8787']],420,306));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'équitation",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
