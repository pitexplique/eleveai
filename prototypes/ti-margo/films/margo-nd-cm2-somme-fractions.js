/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 12 : « Le saut en hauteur » (micro decimal_somme_fractions), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-somme-fractions-short.json.
   La barre est à 2,05 m. A 2 + 5/10, B 2 + 5/1000, C 2 + 5/100 → C (le 0 aux dixièmes, le 5 aux centièmes).
   ✗ A le 0 oublié ; ✗ B trop loin : millièmes. À toi : 2,12 m.
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND12).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND12(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND12(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND12(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND12(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND12(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND12(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND12(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND12(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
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
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : casque (sa couleur) ou 'bandeau' ; maillot = sa couleur */
function margoND12(c,x,yBas,s,{coiffe=null,maillot=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); });
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-35,-138,69,70,18); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=7; c.beginPath(); c.moveTo(-31,-100); c.lineTo(30,-100); c.stroke(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bandeau'){ c.strokeStyle='#e03131'; c.lineWidth=10; c.beginPath(); c.moveTo(-26,-180); c.quadraticCurveTo(16,-192,58,-178); c.stroke(); }
  else if(coiffe){ c.fillStyle=coiffe; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-32,-204); c.quadraticCurveTo(-30,-254,18,-254); c.quadraticCurveTo(66,-252,66,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const dx of [-10,18,44]){ c.beginPath(); c.moveTo(dx,-242); c.lineTo(dx+4,-212); c.stroke(); } }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); c.restore(); }
/* Une fraction empilée, pour les choix de la carte (HTML) */
function fracHND12(n,d,k=.86){ return `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:${k}em;margin:2px 6px"><span style="padding:0 8px 2px;border-bottom:5px solid currentColor">${n}</span><span style="padding-top:2px">${d}</span></span>`; }
/* Le STADE : ciel, gradins, piste rouge, pelouse */
function stadeND12(c){ c.fillStyle='#bfe3ff'; c.fillRect(0,0,1056,330); c.fillStyle='#ced4da'; c.fillRect(0,250,1056,120); for(let j=0;j<3;j++) for(let k=0;k<30;k++){ c.fillStyle=['#e03131','#1c7ed6','#fcc419','#f8f9fa','#2b8a3e'][(k*7+j*3)%5]; c.globalAlpha=.75; c.beginPath(); c.arc(18+k*36+(j%2)*16,275+j*32,9,0,7); c.fill(); } c.globalAlpha=1;
  c.fillStyle='#69b374'; c.fillRect(0,368,1056,352); c.fillStyle='#d9622b'; c.fillRect(0,600,1056,120); c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.moveTo(0,640); c.lineTo(1056,640); c.stroke(); }
/* Le SAUTOIR : deux poteaux, la barre rayée à la hauteur yB, le tapis derrière ; (x, yBas) = le milieu au sol */
function sautoirND12(c,x,yBas,w,yB){ c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d7a'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.42,yBas-120,w*.84,112,16); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(x-w*.42,yBas-120,w*.84,34,14); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x+sg*w/2-9,yB-46,18,yBas-yB+46,5); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x+sg*w/2-34,yBas-12,68,14,5); c.fill(); c.stroke(); } for(let k=0;k<10;k++){ c.fillStyle=k%2?'#e03131':'#fff'; c.fillRect(x-w/2+k*w/10,yB-8,w/10,16); } c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x-w/2,yB-8,w,16); }

FILMS['somme-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.99, '01-question':16.09, '01b-reponse':11.11, '02-commentaire':8.29, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['somme-fractions'];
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
  const finTitre=m0('Au')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND12(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND12(c,T,parts,x,y,taille,o);
    const CE='#9c36b5';
    if(T>=r&&T<com){ /* la réponse : 2,05 = 2 + 5/100 */
      ardoise(c); const tz=mr('zéro'), t5=mr('cinq'), tf=mr('deux'), tA=R('A'), tB=R('B');
      tableauND12(c,T,528,215,225,['u','di','ce','mi'],[[r,'2',0],[r,'0',1],[r,'5',2]],{tE:46,lu:{di:T>=tz&&T<t5,ce:T>=t5&&T<tf}});
      li([[r,'2,05'],[tf,' = '],[tf,'2',BLEU],[mr('plus'),' + '],[mr('cinq',2),['5','100'],CE]],528,430,94,{lueur:T>=mr('cinq',2)&&T<tA?1:0});
      et(tA,'✗ A : le 0 oublié',272,620,52,ROUGE); et(tB,'✗ B : millièmes',790,620,52,ROUGE);
      tab.maj(); return; }
    stadeND12(c); const enC=T>=com, monte=enC?entreE(T,mc('monte'),mc('monte')+1.2):0, yB=360-40*monte;
    sautoirND12(c,660,640,620,yB);
    if(T<q||enC){ const s=Math.abs(Math.sin(T*2.6))*16; margoND12(c,170,672-s,1.35,{coiffe:'bandeau',maillot:'#e03131',mains:[[-52,-168],[66,-170]],pieds:[[-20,0],[24,0]]}); }
    else margoND12(c,170,672,1.35,{coiffe:'bandeau',maillot:'#e03131',mains:[[-30,-92],[46,-150]]});
    if(T<q){ et(m0('hauteur'),'le saut en hauteur',330,75,58,BLEU); et(m0('deux'),`2,05${NBSP}m`,700,235,100,ORANGE,{lueur:1}); tab.maj(); return; }
    if(enC){ et(mc('toi'),`À toi${NBSP}!`,180,80,62,ORANGE); li([[mc('deux'),`2,12${NBSP}m`,ORANGE],[mc('somme'),' = ?',ROSE]],670,200,100,{lueur:1}); if(T>=mc('somme')) et(mc('somme'),'en somme de fractions',660,475,44,BLEU); tab.maj(); return; }
    li([[mq('deux'),'2,05',ORANGE],[mq('deux'),' = ?',ROSE]],660,195,110,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('2,05 : quelle somme',mq('Quelle'),mq('Quelle'),mq('Quelle'),mq('somme')),ph(`est égale${NBSP}?`,mq('est'),mq('égale'))], choix=[`2 + ${fracHND12(5,10)}`,`2 + ${fracHND12(5,1000)}`,`2 + ${fracHND12(5,100)}`];
  const rep=[ph('le 5 est',mr('cinq')),ph('aux centièmes',mr('centièmes'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`2,05 m = 2 + ${NBSP}?`,ardoiseMini([["2,05 =","#ffd43b"],["2 + … ?"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le saut en hauteur",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
