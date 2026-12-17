/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — SHORT 43 : « Le chameau » (micro calcul_soustraction_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-soustraction-posee-short.json.
   1 320 km en tout, 475 km déjà faits : 1 320 − 475 ? A 1 155 (colonnes à l'envers), B 1 795 (addition), C 845 → C. À toi : 1 320 − 680.
   Ceinture blanche. Dessins propres à l'épisode (suffixe CA43).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA43(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA43(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA43(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA43(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA43(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA43(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA43(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoCA43(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function poseeCA43(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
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
/* Le DÉSERT : ciel, soleil, dunes qui glissent ; yS = le sable du premier plan */
function desertCA43(c,T,yS){ c.fillStyle='#ffe8b8'; c.fillRect(0,0,1056,720); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(930,yS-300,60,0,7); c.fill(); const dune=(y,h,L,v,co)=>{ c.fillStyle=co; c.beginPath(); c.moveTo(0,720); for(let x=0;x<=1056;x+=12) c.lineTo(x,y-h*(.5+.5*Math.sin((x+T*v)/L))); c.lineTo(1056,720); c.closePath(); c.fill(); }; dune(yS-40,120,130,8,'#f3c980'); dune(yS-6,72,95,16,'#e9b566'); c.fillStyle='#dda24d'; c.fillRect(0,yS-6,1056,800); c.strokeStyle='rgba(160,105,35,.4)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<9;k++){ const x=1120-((k*137+T*46)%1200), y=yS+30+(k*41)%Math.max(30,690-yS); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+34,y-12,x+68,y); c.stroke(); } }
/* Un CHAMEAU (deux bosses) qui marche vers la droite, Ti Margo entre les bosses, un foulard bleu sur la tête : (x, yBas), s ; ≈ 440 px de haut à s = 1 */
function chameauCA43(c,x,yBas,s,T){ const B='#c9924f', F='#8a5a24', P=T*3.2, o=Math.abs(Math.sin(P))*5; c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const patte=(a,p,co)=>{ const k=Math.sin(p), l=Math.max(0,Math.cos(p))*16; c.strokeStyle=co; c.lineWidth=26; c.beginPath(); c.moveTo(a,-165); c.lineTo(a+k*14,-88); c.stroke(); c.lineWidth=19; c.beginPath(); c.moveTo(a+k*14,-88); c.lineTo(a+k*34,-10-l); c.stroke(); c.fillStyle=F; c.beginPath(); c.ellipse(a+k*34+6,-7-l,21,9,0,0,7); c.fill(); };
  patte(-84,P+Math.PI,'#a87537'); patte(96,P,'#a87537'); c.translate(0,-o);
  c.strokeStyle=B; c.lineWidth=13; c.beginPath(); c.moveTo(-138,-190); c.quadraticCurveTo(-172,-160,-160,-110); c.stroke(); c.fillStyle=F; c.beginPath(); c.ellipse(-160,-100,11,20,.1,0,7); c.fill();
  c.strokeStyle=F; c.lineWidth=62; c.beginPath(); c.moveTo(120,-175); c.quadraticCurveTo(196,-150,206,-262); c.stroke(); c.strokeStyle=B; c.lineWidth=53; c.stroke();
  c.fillStyle=B; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.moveTo(-74,-200); c.quadraticCurveTo(-66,-318,-112,-312); c.quadraticCurveTo(-146,-300,-146,-190); c.closePath(); c.fill(); c.stroke();
  margoCA43(c,-10,-176,.98,{pieds:[[-30,18],[34,18]],mains:[[40,-74],[62,-82]],apres:k=>{ k.fillStyle='#1c7ed6'; k.strokeStyle='#0b4a85'; k.lineWidth=4; k.beginPath(); k.moveTo(-26,-206); k.quadraticCurveTo(-60,-160,-46,-104); k.lineTo(-18,-112); k.quadraticCurveTo(-26,-160,-12,-200); k.closePath(); k.fill(); k.stroke(); k.beginPath(); k.moveTo(-24,-206); k.quadraticCurveTo(-14,-262,18,-262); k.quadraticCurveTo(52,-260,56,-212); k.quadraticCurveTo(16,-232,-24,-206); k.closePath(); k.fill(); k.stroke(); k.strokeStyle='#ffd43b'; k.lineWidth=7; k.beginPath(); k.moveTo(-22,-212); k.quadraticCurveTo(16,-238,55,-217); k.stroke(); }});
  c.fillStyle=B; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.ellipse(0,-176,150,66,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(56,-214); c.quadraticCurveTo(54,-306,92,-310); c.quadraticCurveTo(132,-300,133,-196); c.fill(); c.beginPath(); c.moveTo(56,-222); c.quadraticCurveTo(54,-306,92,-310); c.quadraticCurveTo(132,-300,133,-206); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-62,-232); c.quadraticCurveTo(0,-222,50,-232); c.lineTo(44,-140); c.lineTo(-54,-140); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.moveTo(-54,-160); c.lineTo(44,-160); c.stroke(); for(let i=0;i<6;i++){ c.lineWidth=5; c.beginPath(); c.moveTo(-48+i*18,-138); c.lineTo(-48+i*18,-122); c.stroke(); }
  c.strokeStyle='#7cc242'; c.lineWidth=17; c.beginPath(); c.moveTo(8,-224); c.lineTo(20,-170); c.stroke(); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.ellipse(28,-162,17,9,0,0,7); c.fill(); c.stroke();
  c.fillStyle=F; c.beginPath(); c.ellipse(188,-306,9,17,-.5,0,7); c.fill(); c.fillStyle=B; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.ellipse(226,-284,48,28,.16,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(262,-272,24,20,.2,0,7); c.fill(); c.stroke(); c.fillStyle=B; c.beginPath(); c.ellipse(240,-280,24,17,.2,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(224,-294,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(227,-293,5.5,0,7); c.fill(); c.beginPath(); c.arc(274,-278,3.5,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(256,-272,16,.15*Math.PI,.75*Math.PI); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.moveTo(252,-262); c.quadraticCurveTo(150,-210,54,-258); c.stroke();
  c.translate(0,o); patte(-104,P,B); patte(76,P+Math.PI,B); c.restore(); }

FILMS['soustraction-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.485, '01-question':19.14, '01b-reponse':19.065, '02-commentaire':6.07, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['soustraction-posee'];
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
  const finTitre=m0('Mon')-.08, BONNE='C', nb=s=>s.replace(/ /g,NBSP), RT='#e8590c';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA43(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA43(c,T,parts,x,y,taille,o);
    if(T<q){ desertCA43(c,T,520); chameauCA43(c,370,690,1.28,T); et(finTitre+.1,'le désert',190,66,58,ORANGE); if(T>=m0('mille')) et(m0('mille'),nb('1 320 km'),785,130,88,ROUGE,{lueur:1}); if(T>=m0('en')) et(m0('en'),'en tout',880,262,58,BLEU); tab.maj(); return; }
    if(T>=com){ desertCA43(c,T,560); chameauCA43(c,500,700,.98,T); et(com+.1,nb('À toi !'),160,62,60,ORANGE); if(T>=mc('six')){ et(mc('six'),nb('680 km faits'),740,62,60,BLEU); li([[mc('six'),nb('1 320 − 680')],[mc('kilomètres'),' = ?',ROSE]],528,192,92,{lueur:1,maxW:1000}); } tab.maj(); return; }
    ardoise(c);
    if(T<r){ const t4=mq('quatre'), tQ=mq('Combien'); poseeCA43(c,T,925,222,['1320','475'],{t:120,signe:'−',tNb:[q+.1,t4]}); if(T>=tQ) ecrire(c,'?',820,222+2.45*120,130*Math.min(1.15,zoom(T,tQ,.5)),'#ff8787');
      et(q+.1,nb('en tout : 1 320 km'),240,66,50,BLEU,{maxW:440}); et(t4,nb('déjà : 475 km'),240,164,50,ORANGE,{maxW:440}); c.fillStyle='#dda24d'; c.beginPath(); c.roundRect(30,545,430,40,18); c.fill(); chameauCA43(c,215,566,.78,T); et(tQ,nb('combien de km en reste-t-il ?'),528,655,54,ROSE); }
    else { const t1=mr('casse'), tx=mr('dix'), t2=mr('centaine'), to=mr('onze'), t3=mr('millier'), td=mr('douze'), tf=mr('Huit',2), tA=R('A'), tB=R('B');
      poseeCA43(c,T,930,200,['1320','475'],{t:108,signe:'−',res:'845',tRes:{u:mr('cinq',2),d:mr('quatre'),c:mr('huit')},cas:[['d',t1,''],['d',mr('dizaine'),'1'],['u',tx-.3,''],['u',tx,'10'],['c',t2-.2,''],['c',t2,'2'],['d',to,'11'],['m',t3-.2,''],['m',t3,'0'],['c',td,'12']],lum:[[t1,tx-.4,'d'],[tx-.4,t2-.3,'u'],[t2-.2,to-.1,'c'],[to,t3-.3,'d'],[t3-.2,td-.1,'m'],[td,tf-.1,'c']]});
      const L=(t,a,b,e,te,f,tf2,y)=>T<t?et(a,b,258,y,48,RT,{maxW:470}):li([[t,e[0]],[te,e[1]],[tf2,f]],258,y,74,{maxW:480});
      L(tx,t1,nb('je casse 1 dizaine'),['10',' − 5'],mr('cinq'),' = 5',mr('cinq',2),80); L(to,t2-.2,nb('je casse 1 centaine'),['11',' − 7'],mr('sept'),' = 4',mr('quatre'),206); L(td,t3-.2,nb('je casse le millier'),['12',' − 4'],mr('quatre',2),' = 8',mr('huit'),332); li([[tf,nb('845 km'),VERT]],258,450,76,{lueur:T<tA?1:0,maxW:480});
      et(tA,nb('✗ A : colonnes à l’envers'),528,586,52,ROUGE); et(tB,nb('✗ B : 1 320 + 475'),528,674,52,ROUGE); }
    tab.maj();
  }

  const phraseQ=[ph('Combien de km',mq('Combien'),mq('en')),ph(`reste-t-il${NBSP}?`,mq('reste-t-il'))], choix=['1 155','1 795','845'].map(nb);
  const rep=[ph(nb('1 320 − 475')+' =',mr('Huit',2)),ph(nb('845 km'),mr('quarante-cinq'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`1&nbsp;320 km de désert&nbsp;:<br>combien en reste-t-il&nbsp;?`,ardoiseMini([['1 320'],['− 475','#ffd43b'],['= ?','#ff8787']],420,306));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le chameau",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
