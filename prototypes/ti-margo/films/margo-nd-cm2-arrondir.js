/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 19 : « Le requin-baleine », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-arrondir-short.json.
   Le requin-baleine mesure 11,7 m : au mètre ? A 11, B 12, C 11,7 → B (7 dixièmes : je monte).
   ✗ A gardé ; ✗ C pas arrondi. À toi : 9,4 m au mètre ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND19).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND19(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND19(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND19(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND19(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND19(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND19(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND19(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : casque (sa couleur) ou 'bandeau' ; maillot = sa couleur */
function margoND19(c,x,yBas,s,{coiffe=null,maillot=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Une DROITE graduée en dixièmes, à la craie : de (x0, y) « a » à (x1, y) « b » ; n pas ; mil = [t, '4,5'] : le MILIEU marqué en orange ;
   pts = [[t, part de 0 à 1, 'texte', couleur], …] : un repère au-dessus du trait ; saut = [t, part de départ, part d'arrivée] : l'arc vers le bout le plus proche */
function droiteND19(c,T,x0,x1,y,a,b,{n=10,mil=null,pts=[],saut=null,taille=58,tb=0}={}){ const X=u=>x0+(x1-x0)*u; c.save(); c.strokeStyle='#f8f9fa'; c.lineCap='round'; c.lineWidth=7; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  for(let i=0;i<=n;i++){ const g=i===0||i===n, h=g?26:13; c.lineWidth=g?7:4; c.beginPath(); c.moveTo(X(i/n),y-h); c.lineTo(X(i/n),y+h); c.stroke(); }
  if(T>=tb){ texteVND19(c,a,x0-texteVND19(c,a,0,0,taille,'','',false)/2,y+72,taille,'#74c0fc','#ff6b6b'); texteVND19(c,b,x1-texteVND19(c,b,0,0,taille,'','',false)/2,y+72,taille,'#74c0fc','#ff6b6b'); }
  if(mil&&T>=mil[0]){ c.strokeStyle='#ffa94d'; c.lineWidth=9; c.beginPath(); c.moveTo(X(.5),y-30); c.lineTo(X(.5),y+30); c.stroke(); const t=taille*.86*Math.min(1.1,zoom(T,mil[0],.4)); texteVND19(c,mil[1],X(.5)-texteVND19(c,mil[1],0,0,t,'','',false)/2,y+72,t,'#ffa94d','#ff6b6b'); }
  if(saut&&T>=saut[0]){ const u=Math.min(1,(T-saut[0])/.9), xa=X(saut[1]), xb=X(saut[2]); c.strokeStyle='#8ce99a'; c.lineWidth=12; c.beginPath(); c.moveTo(xa,y); c.lineTo(xa+(xb-xa)*u,y); c.stroke(); c.fillStyle='#8ce99a'; c.beginPath(); c.arc(xa+(xb-xa)*u,y,13,0,7); c.fill(); }
  for(const [t,u,s,coul] of pts) if(T>=t){ const z=Math.min(1.12,zoom(T,t,.4)), q=taille*z, w=texteVND19(c,s,0,0,q,'','',false)+q*.6; c.fillStyle=coul; c.beginPath(); c.moveTo(X(u),y-8); c.lineTo(X(u)-17,y-44); c.lineTo(X(u)+17,y-44); c.closePath(); c.fill();
    c.fillStyle='#fff9db'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.roundRect(X(u)-w/2,y-46-q*1.36,w,q*1.36,14); c.fill(); c.stroke(); texteVND19(c,s,X(u)-w/2+q*.3,y-46-q*.65,q,coul); }
  c.restore(); return X; }
/* Le REQUIN-BALEINE, gris-bleu à taches blanches, énorme et calme, vers la droite : (x, y) = le centre, s (≈ 900 px de long à s = 1) */
function requinND19(c,x,y,s,T){ const q=Math.sin(T*1.1)*16; c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#4a6f91'; c.strokeStyle='#27435e'; c.lineWidth=5; c.beginPath(); c.moveTo(-300,-8); c.quadraticCurveTo(-380,-40,-450,-150+q); c.quadraticCurveTo(-400,-40,-394,0+q*.5); c.quadraticCurveTo(-410,50,-440,96+q); c.quadraticCurveTo(-360,40,-300,20); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-70,-96); c.quadraticCurveTo(-70,-160,-128,-182); c.quadraticCurveTo(-140,-130,-150,-78); c.closePath(); c.fill(); c.stroke();
  const corps=()=>{ c.beginPath(); c.moveTo(440,-34); c.quadraticCurveTo(436,-78,330,-98); c.quadraticCurveTo(60,-134,-150,-72); c.quadraticCurveTo(-280,-32,-350,-8+q*.3); c.quadraticCurveTo(-270,34,-120,66); c.quadraticCurveTo(140,118,350,62); c.quadraticCurveTo(440,30,440,-34); c.closePath(); }; corps(); c.fill(); c.save(); c.clip(); c.fillStyle='#dbe7f0'; c.beginPath(); c.moveTo(450,14); c.quadraticCurveTo(160,70,-260,26); c.lineTo(-200,150); c.lineTo(450,150); c.closePath(); c.fill(); c.fillStyle='#f1f7fb'; for(let j=0;j<5;j++) for(let i=0;i<19;i++){ const X=-310+i*38+(j%2)*19, Y=-104+j*27; if(X>355||Y>30-Math.abs(X)*.04) continue; c.beginPath(); c.arc(X,Y,5.5+((i*7+j*3)%3)*1.6,0,7); c.fill(); } c.restore(); corps(); c.stroke();
  c.strokeStyle='#27435e'; c.lineWidth=5; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(236-k*20,-30); c.quadraticCurveTo(226-k*20,0,236-k*20,28); c.stroke(); } c.lineWidth=8; c.beginPath(); c.moveTo(438,-22); c.quadraticCurveTo(400,-8,352,-10); c.stroke(); c.fillStyle='#4a6f91'; c.lineWidth=5; c.beginPath(); c.moveTo(150,44); c.quadraticCurveTo(110,130,20,164); c.quadraticCurveTo(40,100,70,56); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(346,-46,11,0,7); c.fill(); c.fillStyle='#0b1a2a'; c.beginPath(); c.arc(349,-46,7,0,7); c.fill(); c.restore(); }
/* Sous l'eau bleue : la lumière, les bulles */
function eauND19(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#3bc9db'); g.addColorStop(1,'#1864ab'); c.fillStyle=g; c.fillRect(0,0,1056,720); c.fillStyle='rgba(255,255,255,.1)'; for(const x of [120,420,760]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+90,0); c.lineTo(x+260,720); c.lineTo(x+60,720); c.closePath(); c.fill(); } c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let k=0;k<9;k++){ const y=720-((T*38+k*83)%740); c.beginPath(); c.arc(40+(k*131)%980,y,6+k%4*3,0,7); c.stroke(); } }

FILMS['arrondir']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.84,'01-question':13.37,'01b-reponse':10.485,'02-commentaire':8.9,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['arrondir'];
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

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND19(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND19(c,T,parts,x,y,taille,o);
    const mesure=(t,s,x0,x1,y)=>{ if(T<t) return; c.strokeStyle='#ffe066'; c.lineWidth=8; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.moveTo(x0,y-24); c.lineTo(x0,y+24); c.moveTo(x1,y-24); c.lineTo(x1,y+24); c.stroke(); et(t,s+`${NBSP}m`,(x0+x1)/2,y,84,ORANGE); };
    if(T>=r&&T<com){ ardoise(c); const a=R('A'); droiteND19(c,T,110,946,180,'11','12',{taille:84,pts:[[r+.5,.7,'11,7','#e67700']],saut:[mr('monte'),.7,1]}); et(mr('dixièmes'),'7 dixièmes : je monte',528,360,70,ORANGE,{lueur:T>=mr('monte')&&T<mr('douze')?1:0}); li([[mr('douze'),`11,7 → 12${NBSP}m`,VERT]],528,500,92,{lueur:T<a?1:0}); et(a,'✗ A : gardé',265,640,58,ROUGE,{maxW:480}); et(R('C'),'✗ C : pas arrondi',775,640,58,ROUGE,{maxW:500}); tab.maj(); return; }
    eauND19(c,T);
    if(T<q){ requinND19(c,560+20*Math.sin(T*.5),255,1.08,T); c.save(); c.translate(150+14*Math.sin(T*.8),655); c.rotate(1.15+.05*Math.sin(T*2)); margoND19(c,0,0,1,{mains:[[-40,-150],[50,-160]],pieds:[[-18+10*Math.sin(T*5),0],[18-10*Math.sin(T*5),0]]}); c.strokeStyle='#212529'; c.lineWidth=7; c.fillStyle='rgba(165,216,255,.45)'; c.beginPath(); c.roundRect(-24,-218,80,44,16); c.fill(); c.stroke(); c.strokeStyle='#e8590c'; c.lineWidth=9; c.beginPath(); c.moveTo(34,-148); c.quadraticCurveTo(80,-170,74,-250); c.stroke(); c.restore(); et(m0('requin-baleine'),'un requin-baleine',768,56,56,BLEU); mesure(m0('onze'),'11,7',90,1010,500); tab.maj(); return; }
    if(T>=com){ requinND19(c,528,262,.92,T); et(mc('toi'),`À toi${NBSP}!`,820,75,62,ORANGE); mesure(mc('neuf'),'9,4',120,930,480); et(mc('Arrondi'),`au mètre${NBSP}?`,740,628,70,ROSE,{lueur:1}); tab.maj(); return; }
    requinND19(c,540,215,1,T); mesure(q,'11,7',100,976,452); et(mq('mètre'),`au mètre${NBSP}?`,740,610,76,ROSE,{lueur:1}); tab.maj();
  }

  const phraseQ=[ph('11,7 m,',mq('Arrondi')),ph(`arrondi au mètre${NBSP}?`,mq('Arrondi'),mq('au'),mq('mètre'))], choix=['11','12','11,7'];
  const rep=[ph('7 dixièmes :',mr('sept'),mr('dixièmes')),ph('je monte, 12',mr('je'),mr('monte'),mr('douze'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`11,7 m,<br>arrondi<br>au mètre ?`,ardoiseMini([["11 ?","#ffd43b"],["12 ?"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le requin-baleine",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
