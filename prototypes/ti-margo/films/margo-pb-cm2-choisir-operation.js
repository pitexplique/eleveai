/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 49 : « Le toucan » (micro probleme_choisir_operation), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-choisir-operation-short.json.
   18 fruits par jour pendant 7 jours : A 18 + 7, B 18 ÷ 7, C 18 × 7 → C (126). ✗ A : des fruits + des jours ; ✗ B : un partage. À toi : 90 fruits pour 5 toucans.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB49).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB49(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePB49(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePB49(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePB49(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB49(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePB49(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePB49(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPB49(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Un FRUIT rouge, (x, y) = le centre */
function fruitPB49(c,x,y,r){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=Math.max(1.2,r*.14); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.strokeStyle='#2b8a3e'; c.lineWidth=Math.max(1.5,r*.2); c.beginPath(); c.moveTo(x,y-r*.8); c.lineTo(x+r*.35,y-r*1.45); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.22,0,7); c.fill(); }
/* Le TOUCAN de profil, le bec à droite, posé sur une branche : (x, y) = le centre du corps, ≈ 400 px de large à s = 1 ; mange = un fruit au bout du bec */
function toucanPB49(c,x,y,s,{mange=0,a=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const N='#23272e', O='#0b0d10';
  c.fillStyle=N; c.strokeStyle=O; c.lineWidth=5; c.beginPath(); c.moveTo(-52,62); c.lineTo(-128,196); c.lineTo(-84,206); c.lineTo(-8,104); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#4dabf7'; c.lineWidth=11; for(const d of [0,34]){ c.beginPath(); c.moveTo(d,100); c.lineTo(d+4,132); c.stroke(); for(const e of [-14,4,20]){ c.beginPath(); c.moveTo(d+4,130); c.lineTo(d+4+e,142); c.stroke(); } }
  c.fillStyle=N; c.strokeStyle=O; c.lineWidth=5; c.beginPath(); c.ellipse(0,20,78,102,.35,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(-14,108,26,14,.5,0,7); c.fill(); c.fillStyle='#3b4250'; c.beginPath(); c.ellipse(-26,34,40,78,.45,0,7); c.fill();
  c.translate(40,-78); c.rotate(a); c.fillStyle=N; c.strokeStyle=O; c.beginPath(); c.arc(0,0,58,0,7); c.fill(); c.stroke(); c.fillStyle='#fffdf5'; c.beginPath(); c.ellipse(16,24,38,44,-.2,0,7); c.fill();
  const ou=mange?.12:0; c.fillStyle='#fd7e14'; c.strokeStyle='#a6460a'; c.lineWidth=4; c.save(); c.rotate(ou); c.beginPath(); c.moveTo(44,8); c.quadraticCurveTo(130,14,196,42); c.quadraticCurveTo(120,48,44,32); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle='#ff922b'; c.save(); c.rotate(-ou*.4); c.beginPath(); c.moveTo(44,-34); c.quadraticCurveTo(170,-58,212,30); c.quadraticCurveTo(206,52,194,40); c.quadraticCurveTo(140,8,44,14); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(192,-6); c.quadraticCurveTo(208,14,212,30); c.quadraticCurveTo(206,52,194,40); c.quadraticCurveTo(184,26,176,20); c.closePath(); c.fill(); c.restore();
  if(mange) fruitPB49(c,206,54,21); c.fillStyle='#4dabf7'; c.beginPath(); c.arc(14,-14,22,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(14,-14,14,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(17,-14,9,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(20,-18,3,0,7); c.fill(); c.restore(); }
/* Un PANIER de 18 fruits (7 + 6 + 5) : (x, y) = le bord du panier, w = la largeur */
function panierPB49(c,x,y,w){ const r=w*.066; [5,6,7].forEach((n,j)=>{ for(let k=0;k<n;k++) fruitPB49(c,x+(k-(n-1)/2)*r*2.02,y-r*.4-(2-j)*r*1.8,r); }); c.fillStyle='#c98f4d'; c.strokeStyle='#7a4f24'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.lineTo(x+w*.4,y+w*.46); c.lineTo(x-w*.4,y+w*.46); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-w*.46,y+w*.14); c.lineTo(x+w*.46,y+w*.14); c.stroke(); ecrire(c,'18',x,y+w*.31,w*.3,'#3b2209'); }
/* La FORÊT tropicale : grandes feuilles, et une branche à yB */
function foretPB49(c,yB){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#d8f5d0'); g.addColorStop(1,'#9fdc9a'); c.fillStyle=g; c.fillRect(0,0,1056,720); for(let k=0;k<11;k++){ c.fillStyle=k%2?'#69b96b':'#4fa65a'; const a=k*105-10, b=k%3*34+610; c.beginPath(); c.ellipse(a,b,40,150,(k%5-2)*.28,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; c.beginPath(); c.moveTo(a,b+100); c.lineTo(a,b-110); c.stroke(); } if(yB){ c.strokeStyle='#6b4423'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(1090,yB-26); c.quadraticCurveTo(760,yB+16,330,yB+4); c.stroke(); for(const [a,b] of [[360,-30],[960,-58],[1010,26]]){ c.fillStyle='#37b24d'; c.beginPath(); c.ellipse(a,yB+b,52,18,-.5,0,7); c.fill(); } } }

FILMS['choisir-operation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.73, '01-question':16.135, '01b-reponse':12.45, '02-commentaire':8.155, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['choisir-operation'];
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
  const finTitre=m0('toucan')-.4, BONNE='C';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB49(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePB49(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 7 paniers de 18 fruits */
      ardoise(c); const t=mr('Sept'), tx=mr('multiplie')-.3, tf=mr('Cent'), tA=R('A'), tB=R('B'); for(let k=0;k<7;k++) if(T>=t+k*.14) panierPB49(c,96+k*144,118,126);
      et(t,'7 jours, 7 paniers',XC,262,56,BLEU); li([[tx,'18 × 7'],[tf,' = '],[tf,'126',VERT],[tf+.8,' fruits']],XC,412,98,{lueur:T>=tf&&T<tA?1:0}); et(tA,['✗ A : des fruits','+ des jours'],270,610,56,ROUGE); et(tB,'✗ B : un partage',790,610,56,ROUGE); tab.maj(); return; }
    if(T>=com){ ardoise(c); const t=mc('cinq'), t9=mc('quatre-vingt-dix'); for(let k=0;k<5;k++) if(T>=t-.2+k*.12){ c.strokeStyle='#8a5a33'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(36+k*202,310); c.lineTo(190+k*202,310); c.stroke(); toucanPB49(c,98+k*202,240,.48); } et(mc('toi'),`À toi${NBSP}!`,XC,66,60,ORANGE);
      li([[t9,'90 fruits',BLEU],[t9+.4,' pour 5 toucans']],XC,430,78); li([[mc('Quel')-.1,'quel calcul ?',ROSE]],XC,600,100,{lueur:1}); tab.maj(); return; }
    foretPB49(c,T<q?520:574);
    if(T<q){ toucanPB49(c,600,382,1.18,{mange:1,a:Math.sin(T*2.4)*.05}); margoPB49(c,170,700,1.6,{mains:[[-38,-84],[58,-118]],ouverte:1}); et(m0('dix-huit'),'18 fruits par jour',XC,90,78,ORANGE,{lueur:1}); tab.maj(); return; }
    toucanPB49(c,690,451,1.02,{mange:1,a:Math.sin(T*2.4)*.05}); et(q+.1,'18 fruits par jour',290,80,56,ORANGE); et(mq('sept'),'7 jours',800,80,62,BLEU); et(mq('nombre'),'combien de fruits ?',XC,215,80,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph(`Quel calcul${NBSP}?`,mq('Quel'),mq('calcul')),ph('18 fruits, 7 jours',mq('fruits'),mq('fruits'),mq('sept'),mq('jours'))], choix=[`18${NBSP}+${NBSP}7`,`18${NBSP}÷${NBSP}7`,`18${NBSP}×${NBSP}7`];
  const rep=[ph('18 × 7 = 126',mr('multiplie')-.3,mr('multiplie')-.3,mr('multiplie')-.3,mr('Cent'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`18 fruits par jour,<br>7 jours&nbsp;: quel calcul&nbsp;?`,ardoiseMini([['+ − ×','#ffd43b'],['÷ ?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le toucan",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
