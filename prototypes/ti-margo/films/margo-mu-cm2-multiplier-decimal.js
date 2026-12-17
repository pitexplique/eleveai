/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 25 : « Le triathlon » (micro multiplication_decimale_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-decimal-short.json.
   6 tours de 4,35 km : 4,35 × 6. A 26,1, B 261, C 2,61 → A (435 × 6 = 2 610, 2 chiffres après la virgule : 26,10). ✗ B : virgule oubliée ; ✗ C : virgule trop tôt. À toi : 3 tours.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU25).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU25(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU25(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU25(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU25(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU25(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU25(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU25(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La MULTIPLICATION POSÉE, chiffre par chiffre, au rythme de la voix : xU = le milieu de la colonne des unités, y0 = le milieu de la 1re rangée, t = la hauteur des chiffres ;
   els = [[instant, 'signe', colonne (0 = unités, 1 = dizaines…), rangée, {coul, k (échelle), fin (instant où il s'efface), vers (colonne), dy}], …] ; barres = [[instant, rangée sous laquelle elle passe], …] ; n = nombre de colonnes ;
   prises = [[t0, t1, colonne, rangée haute, rangée basse], …] : les chiffres que l'on multiplie s'éclairent */
function poseeMU25(c,T,xU,y0,t,els,{barres=[],n=4,prises=[]}={}){ const p=t*.76, X=k=>xU-k*p, Y=r=>y0+r*t*1.04;
  for(const [a,b,k,r0,r1] of prises) if(T>=a&&T<b){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(X(k)-p*.5,Y(r0)-t*.5,p,(r1-r0)*t*1.04+t,t*.16); c.fill(); }
  for(const [a,r] of barres) if(T>=a){ const u=Math.min(1,(T-a)/.35); c.strokeStyle=CRAIE.jaune; c.lineWidth=Math.max(5,t*.065); c.lineCap='round'; c.beginPath(); c.moveTo(X(n-1)-p*.5,Y(r)+t*.53); c.lineTo(X(n-1)-p*.5+n*p*u,Y(r)+t*.53); c.stroke(); }
  for(const [a,s,k,r,{coul=CRAIE.blanc,k:e=1,fin=1e9,dy=0}={}] of els) if(T>=a&&T<fin+.5){ c.save(); c.globalAlpha=T<fin?1:Math.max(0,1-(T-fin)/.5); ecrire(c,s,X(k),Y(r)+dy*t,t*e*Math.min(1.25,zoom(T,a,.45)),coul); c.restore(); }
  return {X,Y}; }
/* Les chiffres d'un nombre rangés dans la posée, des unités vers la gauche ; pas = l'écart entre deux chiffres (0 : tous ensemble) */
const nombreMU25=(t,s,r,o={},pas=0)=>[...s].reverse().map((ch,k)=>[t+k*pas,ch,k,r,o]);
/* Un CYCLISTE de profil (il roule vers la droite) : (x, yBas) = le sol sous le pédalier, ≈ 250 px de haut à s = 1 ; margo = la tête et la queue de Ti Margo ; cargo = un grand bac de colis devant */
function cyclisteMU25(c,x,yBas,s,T,{maillot='#e03131',casque='#1c7ed6',peau='#e0ac69',cheveux='#3b2314',margo=false,cargo=false,sac=false,v=5}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const av=cargo?205:92;
  const roue=(X,r)=>{ c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.arc(X,-r,r-4,0,7); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=2.5; for(let k=0;k<6;k++){ const a=T*v+k*Math.PI/3; c.beginPath(); c.moveTo(X,-r); c.lineTo(X+Math.cos(a)*(r-8),-r+Math.sin(a)*(r-8)); c.stroke(); } };
  const a=T*v, M=[0,-50], H=[-34,-148], pied=k=>[M[0]+Math.cos(a+k*Math.PI)*24,M[1]+Math.sin(a+k*Math.PI)*24];
  const jambe=(k,coul)=>{ const P=pied(k), dx=P[0]-H[0], dy=P[1]-H[1], D=Math.hypot(dx,dy), L=68, h=Math.sqrt(Math.max(0,L*L-D*D/4)), K=[(H[0]+P[0])/2+dy/D*h,(H[1]+P[1])/2-dx/D*h]; c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(...H); c.lineTo(...K); c.lineTo(...P); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(P[0]+6,P[1]+3,16,8,0,0,7); c.fill(); };
  if(margo){ c.strokeStyle='#7cc242'; c.lineWidth=15; c.beginPath(); c.moveTo(-36,-140); c.quadraticCurveTo(-110,-150,-124,-190); c.quadraticCurveTo(-124,-216,-102,-210); c.stroke(); }
  jambe(1,margo?'#2b8a3e':'#343a40'); roue(-88,46); roue(av,cargo?34:46); c.strokeStyle=margo?'#e8590c':'#1864ab'; c.lineWidth=8; c.beginPath(); c.moveTo(-88,-46); c.lineTo(0,-50); c.lineTo(-30,-128); c.lineTo(-88,-46); c.moveTo(0,-50); c.lineTo(58,-122); c.lineTo(-27,-120); c.stroke(); c.beginPath(); if(cargo){ c.moveTo(58,-122); c.lineTo(76,-52); c.lineTo(av,-36); } else { c.moveTo(62,-146); c.lineTo(av,-46); } c.moveTo(58,-122); c.lineTo(62,-150); c.stroke(); c.strokeStyle='#212529'; c.beginPath(); c.moveTo(62,-150); c.lineTo(80,-154); c.moveTo(-50,-134); c.lineTo(-12,-134); c.stroke();
  if(cargo){ const b=(X,Y,w,h,cl)=>{ c.fillStyle=cl; c.strokeStyle='#7a4a1d'; c.lineWidth=4; c.beginPath(); c.roundRect(X,Y,w,h,5); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=7; c.beginPath(); c.moveTo(X+w/2,Y+3); c.lineTo(X+w/2,Y+h-3); c.stroke(); }; b(92,-172,64,50,'#d9a066'); b(160,-160,56,40,'#c98b4b'); b(120,-214,62,42,'#e0b070'); c.fillStyle='#fcc419'; c.strokeStyle='#b7791f'; c.lineWidth=5; c.beginPath(); c.moveTo(82,-126); c.lineTo(228,-126); c.lineTo(212,-58); c.lineTo(92,-58); c.closePath(); c.fill(); c.stroke(); }
  const E=[14,-212]; c.strokeStyle=maillot; c.lineWidth=42; c.beginPath(); c.moveTo(-28,-150); c.lineTo(6,-198); c.stroke(); if(sac){ c.save(); c.translate(-26,-196); c.rotate(.6); c.fillStyle='#e8590c'; c.strokeStyle='#7c2d12'; c.lineWidth=4; c.beginPath(); c.roundRect(-44,-34,58,74,12); c.fill(); c.stroke(); c.restore(); } jambe(0,margo?'#7cc242':'#495057');
  c.strokeStyle=margo?'#7cc242':maillot; c.lineWidth=14; c.beginPath(); c.moveTo(E[0],-200); c.lineTo(40,-166); c.lineTo(72,-156); c.stroke(); c.fillStyle=margo?'#7cc242':peau; c.beginPath(); c.arc(74,-157,9,0,7); c.fill();
  if(margo){ c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(34,-232,38,28,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(42,-256,15,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(43,-257,11,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(46,-256,6,0,7); c.fill(); c.strokeStyle='#5c1f0e'; c.beginPath(); c.arc(48,-230,15,.1*Math.PI,.65*Math.PI); c.stroke(); c.fillStyle=casque; c.strokeStyle='#212529'; c.beginPath(); c.moveTo(-8,-252); c.quadraticCurveTo(-4,-292,30,-290); c.quadraticCurveTo(62,-288,64,-268); c.lineTo(24,-262); c.closePath(); c.fill(); c.stroke(); }
  else { c.fillStyle=peau; c.beginPath(); c.arc(28,-234,27,0,7); c.fill(); c.fillStyle=cheveux; c.beginPath(); c.arc(20,-232,24,.45*Math.PI,1.2*Math.PI); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(42,-236,3.8,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=3; c.beginPath(); c.arc(40,-226,8,.1*Math.PI,.7*Math.PI); c.stroke(); c.fillStyle=casque; c.strokeStyle='#212529'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-4,-242); c.quadraticCurveTo(0,-276,32,-274); c.quadraticCurveTo(60,-270,60,-248); c.closePath(); c.fill(); c.stroke(); }
  c.restore(); }
/* Le bord de mer : ciel, mer, fanions, route du circuit */
function circuitMU25(c,T){ c.fillStyle='#cfe8fc'; c.fillRect(0,0,1056,330); c.fillStyle='#4dabf7'; c.fillRect(0,300,1056,110); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<9;k++){ const x=((k*140-T*18+4000)%1260)-100; c.beginPath(); c.moveTo(x,330+(k%3)*24); c.quadraticCurveTo(x+24,320+(k%3)*24,x+48,330+(k%3)*24); c.stroke(); } c.fillStyle='#a3d977'; c.fillRect(0,404,1056,70); c.fillStyle='#6c757d'; c.fillRect(0,470,1056,250); c.strokeStyle='#fff'; c.lineWidth=9; c.setLineDash([80,66]); c.lineDashOffset=T*240; c.beginPath(); c.moveTo(0,700); c.lineTo(1056,700); c.stroke(); c.setLineDash([]); for(let k=0;k<8;k++){ const x=((k*160-T*150+8000)%1280)-110; c.fillStyle='#868e96'; c.fillRect(x-4,350,8,90); c.fillStyle=['#e03131','#fcc419','#1c7ed6','#2f9e44'][k%4]; c.beginPath(); c.moveTo(x+4,352); c.lineTo(x+58,372); c.lineTo(x+4,392); c.closePath(); c.fill(); } }
/* Ti Margo à vélo, avec son DOSSARD dans le dos */
function veloMU25(c,x,yBas,s,T){ cyclisteMU25(c,x,yBas,s,T,{margo:true,maillot:'#f76707',casque:'#e03131'}); c.save(); c.translate(x,yBas); c.scale(s,s); c.translate(-24,-181); c.rotate(-.95); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-21,-15,42,30,5); c.fill(); c.stroke(); ecrire(c,'7',0,1,25,'#1864ab'); c.restore(); }

FILMS['multiplier-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.33, '01-question':16.495, '01b-reponse':15.515, '02-commentaire':5.93, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-decimal'];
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
  const finTitre=m0('Au')-.08, BONNE='A', RET={coul:CRAIE.faux,k:.52,dy:.1}, OK={coul:CRAIE.ok}, VG={coul:CRAIE.faux,k:1.15};

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU25(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU25(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 435 × 6 posé, puis la virgule */
      ardoise(c); const t=mr('Quatre'), t6=mr('six'), tr=mr('deux'), tv=mr('Deux',2), tf=mr('vingt-six'), t2=mr('vingt-six',2), tB=R('B'), tC=R('C');
      poseeMU25(c,T,348,155,120,[...nombreMU25(t,'435',0),[t6-.2,'×',3,1,{coul:CRAIE.jaune}],[t6,'6',0,1],[tr-.9,'3',1,-1,RET],[tr-.6,'2',2,-1,RET],...nombreMU25(tr,'2610',2,OK,.2),[tf,',',1.5,2,VG]],{n:4,barres:[[t6+.4,1]]});
      li([[t,'435 × 6'],[tr,` = 2${NBSP}610`]],745,90,66,{maxW:560}); et(tv,['2 chiffres','après la virgule'],745,240,56,ROUGE); li([[tf,'26,10'],[t2,' = '],[t2,'26,1',VERT],[t2+.4,' km',VERT]],745,405,78,{maxW:560,lueur:T<tB?1:0});
      et(tB,'✗ B : virgule oubliée',XC,562,54,ROUGE); et(tC,'✗ C : virgule trop tôt',XC,660,54,ROUGE); tab.maj(); return; }
    circuitMU25(c,T);
    if(T<q){ const t=m0('tour'); veloMU25(c,360,680,1.65,T); if(T>=t-.4){ c.fillStyle='#7a4a1d'; c.fillRect(822,380,20,250); c.fillStyle='#fff9db'; c.strokeStyle='#e8590c'; c.lineWidth=9; c.beginPath(); c.roundRect(640,200,384,210,20); c.fill(); c.stroke(); if(T>=t) ecrire(c,'1 tour',832,258,64,'#1864ab'); } if(T>=m0('quatre')) ecrire(c,`4,35${NBSP}km`,832,348,86,'#c92a2a'); et(m0('triathlon'),'le triathlon',250,80,62,VERT); et(m0('vélo'),'le vélo',700,80,62,BLEU); tab.maj(); return; }
    veloMU25(c,T>=com?400:420,692,1.24,T);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,180,64,60,ORANGE); et(mc('trois'),'3 tours',720,64,62,BLEU); li([[mc('trois'),'4,35 × 3 = ?',ROSE]],XC,218,102,{lueur:1}); tab.maj(); return; }
    et(q+.1,`1 tour : 4,35${NBSP}km`,290,64,56,BLEU); et(mq('six'),'6 tours',800,64,62,ORANGE); if(T>=mq('Combien')) li([[mq('Combien'),'4,35 × 6 = ?',ROSE]],XC,218,102,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien',mq('Combien')),ph(`de kilomètres${NBSP}?`,mq('de'),mq('kilomètres'))], choix=['26,1','261','2,61'];
  const rep=[ph(`435 × 6 = 2${NBSP}610,`,mr('Quatre'),mr('fois'),mr('six'),mr('deux')),ph('26,10 = 26,1',mr('vingt-six'),mr('vingt-six',2),mr('vingt-six',2))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Où placer<br>la virgule&nbsp;?`,ardoiseMini([['435 × 6','#ffd43b'],['= 2 610']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le triathlon",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
