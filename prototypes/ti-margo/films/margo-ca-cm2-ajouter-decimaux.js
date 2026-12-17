/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — SHORT 44 : « Le ski de fond » (micro calcul_decimal_addition), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-ajouter-decimaux-short.json.
   Une boucle de 3,6 km et une de 2,75 km : 3,6 + 2,75 ? A 5,35 (retenue oubliée), B 3,11 (mal aligné), C 6,35 → C. À toi : 4,9 + 2,35.
   Ceinture blanche. Dessins propres à l'épisode (suffixe CA44).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA44(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA44(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA44(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA44(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA44(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA44(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA44(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoCA44(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function poseeCA44(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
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
/* Un SAPIN enneigé : (x, yBas), h */
function sapinCA44(c,x,yBas,h,co='#2b8a3e'){ c.fillStyle='#7f4f24'; c.fillRect(x-h*.04,yBas-h*.16,h*.08,h*.16); for(let k=0;k<3;k++){ const y=yBas-h*(.12+k*.26), l=h*(.3-k*.07); c.fillStyle=co; c.beginPath(); c.moveTo(x-l,y); c.lineTo(x,y-h*.38); c.lineTo(x+l,y); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-l*.52,y-h*.18); c.lineTo(x,y-h*.385); c.lineTo(x+l*.52,y-h*.18); c.quadraticCurveTo(x+l*.26,y-h*.12,x,y-h*.17); c.quadraticCurveTo(x-l*.26,y-h*.12,x-l*.52,y-h*.18); c.fill(); } }
/* La FORÊT enneigée qui défile ; yS = le bord de la piste ; les traces sont à yP */
function foretCA44(c,T,yS,yP){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#e7f5ff'; c.beginPath(); c.moveTo(0,yS); c.lineTo(0,yS-190); c.quadraticCurveTo(260,yS-330,520,yS-200); c.quadraticCurveTo(800,yS-340,1056,yS-210); c.lineTo(1056,yS); c.fill();
  for(let k=0;k<11;k++){ const x=1180-((k*119+T*22)%1300); sapinCA44(c,x,yS+4,170+(k*37)%70,'#5c940d'); } c.fillStyle='#f8f9fa'; c.fillRect(0,yS,1056,800); for(let k=0;k<6;k++){ const x=1240-((k*233+T*55)%1420); sapinCA44(c,x,yS+36,250+(k*53)%60); }
  c.strokeStyle='#a5d8ff'; c.lineWidth=7; for(const d of [-12,12]){ c.beginPath(); c.moveTo(0,yP+d); c.lineTo(1056,yP+d); c.stroke(); } c.strokeStyle='#d0ebff'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<8;k++){ const x=1150-((k*163+T*130)%1300), y=yP+(k%2?46:-44)+(k%3)*9; c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y); c.stroke(); } }
function neigeCA44(c,T){ c.fillStyle='#fff'; for(let k=0;k<34;k++){ c.beginPath(); c.arc((k*97+Math.sin(T+k)*18+1056)%1056,(k*61+T*(38+k%5*8))%720,4+k%3*1.5,0,7); c.fill(); } }
/* Ti Margo en SKI DE FOND, vers la droite : (x, yBas) = la neige, s */
function skieurCA44(c,x,yBas,s,T){ const p=T*3.1, k=Math.sin(p)*30, b=Math.sin(p); const ski=(dx,co)=>{ c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.moveTo(dx-125,-5); c.lineTo(dx+118,-5); c.quadraticCurveTo(dx+146,-7,dx+158,-30); c.stroke(); c.strokeStyle=co; c.lineWidth=8; c.stroke(); };
  const h1=[-30-b*26,-104-b*6], h2=[58+b*24,-116+b*8]; c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const baton=(h)=>{ const xb=h[0]-52, yb=-2; c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(h[0]+4,h[1]-16); c.lineTo(xb,yb); c.stroke(); c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.beginPath(); c.moveTo(xb-9,yb-16); c.lineTo(xb+17,yb-10); c.stroke(); };
  ski(-22-k,'#e03131'); baton(h1); margoCA44(c,0,-8,1,{coiffe:'bonnet',mains:[h1,h2],pieds:[[-22-k,0],[22+k,0]],a:.07}); ski(22+k,'#ff6b6b'); baton(h2); c.fillStyle='#7cc242'; c.beginPath(); c.arc(h2[0]+8,h2[1]-8,10,0,7); c.fill();
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-14,-143,48,15,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-8,-134); c.quadraticCurveTo(-44,-140+b*6,-66,-122+b*10); c.lineTo(-60,-108+b*10); c.quadraticCurveTo(-38,-122+b*6,-6,-122); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['ajouter-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.63, '01-question':18.11, '01b-reponse':22.25, '02-commentaire':6.54, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ajouter-decimaux'];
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
  const finTitre=m0('En')-.08, BONNE='C', nb=s=>s.replace(/ /g,NBSP), RT='#e8590c', RZ='#e03131';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA44(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA44(c,T,parts,x,y,taille,o);
    if(T<q){ foretCA44(c,T,400,620); skieurCA44(c,430,628,1.75,T); neigeCA44(c,T); et(m0('ski'),'le ski de fond',230,62,56,ORANGE); if(T>=m0('trois')) et(m0('trois'),nb('3,6 km'),800,150,108,ROUGE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ foretCA44(c,T,440,640); skieurCA44(c,500,648,1.22,T); neigeCA44(c,T); et(com+.1,nb('À toi !'),160,62,60,ORANGE); if(T>=mc('quatre')) li([[mc('quatre'),'4,9'],[mc('plus'),' + '],[mc('deux'),'2,35'],[mc('trente-cinq')+.3,' = ?',ROSE]],528,205,110,{lueur:1,maxW:1000}); tab.maj(); return; }
    ardoise(c);
    if(T<r){ const t2=mq('deux'), tQ=mq('Combien'); li([[q+.1,nb('3,6 km')],[t2,nb(' + 2,75 km')],[tQ,' = ?',ROSE]],528,86,92,{lueur:T>=tQ?1:0,maxW:1000});
      c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(28,180,1000,510,28); c.fill(); for(const [x,y,h] of [[90,330,130],[528,300,110],[970,330,130],[80,680,120],[985,680,130],[528,680,120]]) sapinCA44(c,x,y,h);
      const B=[[300,460,185,135],[765,460,170,115]]; B.forEach(([x,y,a,b],i)=>{ if(T<(i?mq('Puis'):0)) return; c.strokeStyle='#4dabf7'; c.lineWidth=24; c.beginPath(); c.ellipse(x,y,a,b,0,0,7); c.stroke(); c.strokeStyle='#d0ebff'; c.lineWidth=6; c.setLineDash([22,16]); c.beginPath(); c.ellipse(x,y,a,b,0,0,7); c.stroke(); c.setLineDash([]); });
      ecrire(c,nb('boucle 1'),300,425,42,'#1864ab'); { const l=texteCA44(c,nb('3,6 km'),0,0,66,'','',false); texteCA44(c,nb('3,6 km'),300-l/2,490,66,'#c2255c'); } if(T>=mq('une')) ecrire(c,nb('boucle 2'),765,425,42,'#1864ab'); if(T>=t2){ const l=texteCA44(c,nb('2,75 km'),0,0,64,'','',false); texteCA44(c,nb('2,75 km'),765-l/2,490,64,'#c2255c'); }
      { const [x,y,a,b]=B[T<mq('Puis')?0:1], an=-Math.PI/2+.5*Math.sin((T-(T<mq('Puis')?q:mq('Puis')))*.7); skieurCA44(c,x+a*Math.cos(an),y+b*Math.sin(an)+8,.42,T); } }
    else { const t5=mr('Cinq'), t6=mr('Six',2), tu=mr('Trois',4), tf=mr('Six',4), tA=R('A'), tB=R('B');
      poseeCA44(c,T,795,192,['3,6','2,75'],{t:108,res:'6,35',zeros:[[0,'ce',mr('soixante')]],tRes:{ce:t5,di:mr('trois',3),u:mr('six',3)},tV:tu-.3,ret:[['u',mr('retiens')]],tAl:[r+.8,t5-.1],lum:[[t5,t6-.1,'ce'],[t6,mr('retiens')-.1,'di'],[mr('retiens')-.1,tf-.1,'u']]});
      const L=(p,y,q2,o)=>li(p,325,y,q2,Object.assign({maxW:590},o)); L([[mr('Trois'),'3,6'],[mr("c'est"),' = '],[mr('trois',2),'3,6'],[mr('soixante'),'0',RZ]],70,74); L([[t5,'5 centièmes']],178,62); L([[t6,'6'],[mr('sept'),' + 7'],[mr('treize'),' = 13 dixièmes']],282,62); L([[tu,'3'],[mr('deux'),' + 2'],[mr('un',2),' + 1',RT],[mr('six',3),' = 6']],386,62);
      L([[tf,nb('6,35 km'),VERT]],494,68,{lueur:T<tA?1:0}); et(tA,nb('✗ A : retenue oubliée'),528,597,48,ROUGE); et(tB,nb('✗ B : chiffres mal alignés'),528,680,48,ROUGE); }
    tab.maj();
  }

  const phraseQ=[ph('Combien de km',mq('Combien')),ph(`en tout${NBSP}?`,mq('en'),mq('tout'))], choix=['5,35','3,11','6,35'];
  const rep=[ph('3,6 + 2,75 =',mr('Six',4)),ph(nb('6,35 km'),mr('trente-cinq'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Deux boucles de ski&nbsp;:<br>combien de km en tout&nbsp;?`,ardoiseMini([['3,6'],['+ 2,75','#ffd43b'],['= ?','#ff8787']],420,306));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le ski de fond",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
