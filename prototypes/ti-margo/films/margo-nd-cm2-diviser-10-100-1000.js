/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 15 : « Les dix cyclistes » (micro decimal_diviser_puissance_dix), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-diviser-10-100-1000-short.json.
   Dix cyclistes se partagent 38,5 km en parts égales : 38,5 ÷ 10. A 385, B 0,385, C 3,85 → C (un rang vers la droite).
   ✗ A × 10 ; ✗ B ÷ 100. À toi : avec 100 cyclistes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND15).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND15(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND15(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND15(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND15(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND15(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND15(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND15(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND15(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
  const N={c:'centaines',d:'dizaines',u:'unités',di:'dixièmes',ce:'centièmes',mi:'millièmes'}, K={c:'#faa2c1',d:'#ffc078',u:'#74c0fc',di:'#63e6be',ce:'#e599f7',mi:'#ffe066'};
  const n=rangs.length, h=Math.min(w*1.12,190), x0=x-n*w/2, X=i=>x0+w*(i+.5); c.save(); c.font='800 100px "Segoe UI"'; const tM=w*90/Math.max(...rangs.map(r=>c.measureText(N[r]).width)); if(tM<tE&&tM>=tE*.8) tE=tM; c.font=`800 ${tE}px "Segoe UI"`;
  const etages=Math.max(...rangs.map(r=>c.measureText(N[r]).width))>w*.92?2:1, hE=tE*1.4, haut=y-h/2-hE*etages; c.restore();
  const yN=i=>etages===2&&i%2?y-h/2-hE*1.52:y-h/2-hE*.5, iu=rangs.indexOf('u'); c.save(); c.font=`800 ${tE}px "Segoe UI"`;
  rangs.forEach((r,i)=>{ c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0+i*w,y-h/2,w,h); if(lu[r]){ const lg=c.measureText(N[r]).width+16; c.fillStyle='rgba(255,212,59,.34)'; c.fillRect(x0+i*w,y-h/2,w,h); c.beginPath(); c.roundRect(X(i)-lg/2,yN(i)-tE*.62,lg,tE*1.2,9); c.fill(); } }); c.restore();
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y-h/2,n*w,h); c.lineWidth=3.5; c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2); c.lineTo(x0+i*w,i===iu+1&&T>=tV?y+h*.1:y+h/2); } c.stroke();
  if(etages===2){ c.lineWidth=3; rangs.forEach((r,i)=>{ if(i%2){ c.strokeStyle=K[r]; c.beginPath(); c.moveTo(X(i),y-h/2-hE*.98); c.lineTo(X(i),y-h/2-5); c.stroke(); } }); }
  rangs.forEach((r,i)=>ecrire(c,N[r],X(i),yN(i),tE,K[r]));
  const td=Math.min(w*.86,h*.84); for(const [t,s,i,v,t0,t1,coul] of chif) if(T>=t){ const q=v==null?0:entreE(T,t0,t1), e=q*q*(3-2*q), xx=X(i)+(v==null?0:(X(v)-X(i))*e); ecrire(c,s,xx,y+h*.03-Math.sin(e*Math.PI)*h*.1,td*Math.min(1.12,zoom(T,t,.4)),coul||K[rangs[i]]); }
  if(T>=tV){ const xv=x0+(iu+1)*w; ecrire(c,',',xv,y+h*.06,td*1.15*Math.min(1.2,zoom(T,tV,.4)),'#ff6b6b'); }
  return {X,haut,bas:y+h/2}; }
/* Un CYCLISTE de profil (il roule vers la droite) : (x, yBas) = le sol sous le pédalier, ≈ 250 px de haut à s = 1 ; margo = la tête et la queue de Ti Margo ; cargo = un grand bac de colis devant */
function cyclisteND15(c,x,yBas,s,T,{maillot='#e03131',casque='#1c7ed6',peau='#e0ac69',cheveux='#3b2314',margo=false,cargo=false,sac=false,v=5}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const av=cargo?205:92;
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
/* La ROUTE de campagne, le peloton */
function routeND15(c,T){ c.fillStyle='#cfe8fc'; c.fillRect(0,0,1056,360); c.fillStyle='#a3d977'; c.beginPath(); c.moveTo(0,300); c.quadraticCurveTo(260,190,560,290); c.quadraticCurveTo(820,200,1056,280); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); for(let k=0;k<5;k++){ const x=((k*260-T*40+4000)%1300)-120; c.fillStyle='#8a5a2b'; c.fillRect(x-8,290,16,70); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,272,44,0,7); c.fill(); } c.fillStyle='#6c757d'; c.fillRect(0,410,1056,310); c.strokeStyle='#fff'; c.lineWidth=8; c.setLineDash([70,60]); c.lineDashOffset=T*220; c.beginPath(); c.moveTo(0,562); c.lineTo(1056,562); c.stroke(); c.setLineDash([]); }
function pelotonND15(c,T,s=.92){ const M=['#e03131','#1c7ed6','#fcc419','#7048e8','#e8590c','#0ca678','#e64980','#495057','#4dabf7'], P=['#e0ac69','#8d5a35','#f1c27d','#b07a4a']; for(let k=0;k<5;k++) cyclisteND15(c,130+k*195,545,s,T+k*.4,{maillot:M[k],casque:M[(k+3)%9],peau:P[k%4]}); for(let k=0;k<5;k++) if(k===2) cyclisteND15(c,110+k*205,700,s*1.12,T+k*.7,{margo:true,maillot:'#f76707',casque:'#e03131'}); else cyclisteND15(c,110+k*205,700,s,T+k*.7,{maillot:M[(k+5)%9],casque:M[(k+1)%9],peau:P[(k+1)%4]}); }
/* Le SAUT d'un rang vers la droite, sous le tableau */
function sautND15(c,X,y,i,u,coul='#ffa94d'){ if(u<=0) return; const a=X(i)+8, b=X(i+1)-8, p=Math.min(1,u); c.strokeStyle=c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.ellipse((a+b)/2,y,(b-a)/2,30,0,Math.PI,Math.PI-p*Math.PI,true); c.stroke(); if(p>=1){ c.beginPath(); c.moveTo(b+3,y-6); c.lineTo(b-19,y+5); c.lineTo(b+1,y+21); c.closePath(); c.fill(); } }

FILMS['diviser-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.94, '01-question':16.68, '01b-reponse':12.38, '02-commentaire':5.76, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['diviser-10-100-1000'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Dix')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND15(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND15(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : un rang vers la droite */
      ardoise(c); const tg=mr('un'), t1=tg+1.2, tf=mr('trois'), tA=R('A'), tB=R('B'); const {X,bas}=tableauND15(c,T,528,205,220,['d','u','di','ce'],[[r,'3',0,1,tg-.1,t1,'#ffc078'],[r,'8',1,2,tg-.1,t1,'#faa2c1'],[r,'5',2,3,tg-.1,t1,'#8ce99a']],{tE:46});
      for(let k=0;k<3;k++) sautND15(c,X,bas+48,k,entreE(T,tg-.1,t1));
      li([[mr('Trente-huit'),'38,5'],[mr('divisé'),' ÷ 10'],[tf,' = '],[tf,'3,85',VERT],[mr('kilomètres'),' km']],528,470,86,{maxW:980,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : × 10',290,630,56,ROUGE); et(tB,'✗ B : ÷ 100',760,630,56,ROUGE);
      tab.maj(); return; }
    routeND15(c,T); pelotonND15(c,T);
    if(T<q){ et(m0('Dix'),'10 cyclistes',230,80,60,BLEU); et(m0('trente-huit'),`38,5${NBSP}km`,740,90,92,ORANGE,{lueur:1}); et(m0('parts'),'en parts égales',740,225,54,VERT); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,170,75,60,ORANGE); et(mc('cent'),`et avec 100 cyclistes${NBSP}?`,528,200,66,ROSE,{lueur:1}); tab.maj(); return; }
    li([[q,'38,5 ÷ 10'],[mq('chacun'),' = ?',ROSE]],528,110,100,{lueur:1}); et(mq('chacun'),'combien de km pour chacun'+NBSP+'?',528,255,50,BLEU);
    tab.maj();
  }

  const phraseQ=[ph('Combien de km',mq('Combien'),mq('de'),mq('kilomètres')),ph(`pour chacun${NBSP}?`,mq('pour'),mq('chacun'))], choix=['385','0,385','3,85'];
  const rep=[ph('÷ 10 : 1 rang',mr('divisé'),mr('dix'),mr('un'),mr('un'),mr('rang')),ph('vers la droite',mr('vers'),mr('la'),mr('droite'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`38,5 ÷ 10 = ${NBSP}?`,ardoiseMini([["385 ?","#ffd43b"],["3,85 ?"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les dix cyclistes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','C'),'C !']],reponse:rep,suite:[] },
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
