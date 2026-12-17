/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 15 : « Les colis du coursier » (micro decimal_diviser_puissance_dix), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-diviser-10-100-1000-paysage.json.
   Yanis partage 45,6 kg en 10 colis : chaque chiffre glisse d'un rang vers la droite, 45,6 ÷ 10 = 4,56 ; ÷ 100 : 2 rangs, ÷ 1 000 : 3 rangs.
   Q1 : 345 ÷ 1 000 ? A 3,45, B 0,345, C 34,5 → B. Q2 : 7,5 ÷ 100 ? A 0,075, B 0,75, C 0,0075 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND15P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND15P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND15P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND15P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND15P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND15P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND15P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND15P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND15P(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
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
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieLND15P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND15P(c,txt,0,0,taille,'','',false); texteVND15P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un CYCLISTE de profil (il roule vers la droite) : (x, yBas) = le sol sous le pédalier, ≈ 250 px de haut à s = 1 ; margo = la tête et la queue de Ti Margo ; cargo = un grand bac de colis devant */
function cyclisteND15P(c,x,yBas,s,T,{maillot='#e03131',casque='#1c7ed6',peau='#e0ac69',cheveux='#3b2314',margo=false,cargo=false,sac=false,v=5}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const av=cargo?205:92;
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
/* Un COLIS de carton scotché, (x, yBas) */
function colisND15P(c,x,yBas,w,h=w*.78,txt=null){ c.fillStyle='#d9a066'; c.strokeStyle='#7a4a1d'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,6); c.fill(); c.stroke(); c.fillStyle='#f3d9b1'; c.fillRect(x-w*.09,yBas-h+2,w*.18,h-4); if(txt) ecrire(c,txt,x,yBas-h*.45,w*.3,'#5c3d0a'); }
/* Une pile de LIVRES */
function livresND15P(c,x,yBas,w,n){ for(let k=0;k<n;k++){ const l=w*(.86+.14*Math.abs(Math.sin(k*2.3))), dx=Math.sin(k*4.1)*w*.06, h=w*.15, y=yBas-(k+1)*h; c.fillStyle=['#e03131','#1c7ed6','#2b8a3e','#f59f00','#7048e8','#0b7285'][k%6]; c.strokeStyle='#212529'; c.lineWidth=3.5; c.beginPath(); c.roundRect(x-l/2+dx,y,l,h,5); c.fill(); c.stroke(); c.fillStyle='#fff9db'; c.fillRect(x+l/2+dx-w*.1,y+h*.2,w*.09,h*.6); } }
/* Les SAUTS : n rangs vers la droite, sous le tableau, depuis la colonne i ; u = de 0 à n */
function sautsND15P(c,X,y,i,n,u,coul='#ffa94d'){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let k=0;k<n&&u>k;k++){ const a=X(i+k)+8, b=X(i+k+1)-8, p=Math.min(1,u-k), m=(a+b)/2, r=(b-a)/2; c.beginPath(); c.ellipse(m,y,r,30,0,Math.PI,Math.PI-p*Math.PI,true); c.stroke(); if(p>=1){ c.beginPath(); c.moveTo(b+3,y-6); c.lineTo(b-19,y+5); c.lineTo(b+1,y+21); c.closePath(); c.fill(); } } }

FILMS['diviser-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.815, '01-partager':7.805, '02-glisser':13.37, '03-rangs':4.795, '04-question':20.11, '04b-reponse':13.935, '05-question':21.815, '05b-reponse':11.595, '06-appris':14.965, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['diviser-10-100-1000'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Yanis')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND15P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND15P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const tg=mA('glisse'); li([[mA('dix'),'÷ 10'],[mA('cent'),' ; ÷ 100'],[mA('mille'),` ; ÷ 1${NBSP}000`]],528,75,72); et(mA('chaque'),`chaque chiffre : 10, 100 ou 1${NBSP}000 fois plus petit`,528,192,54,BLEU,{maxW:1180});
      et(tg,'il glisse vers la droite',528,300,58,ORANGE,{maxW:1180});
      li([[mA("d'un"),'÷ 10 : '],[mA("d'un"),'1 rang',VERT]],75,408,50); li([[mA('deux'),'÷ 100 : '],[mA('deux'),'2 rangs',VERT]],480,408,50); li([[mA('trois'),`÷ 1${NBSP}000 : `],[mA('trois'),'3 rangs',VERT]],930,408,50);
      li([[mA('Quarante-cinq'),'45,6'],[mA('divisé'),' ÷ 10'],[mA('quatre'),' = '],[mA('quatre'),'4,56',VERT]],528,560,118,{lueur:T>=mA('quatre')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 7,5 kg de papier pour 100 paquets ; réponse : 0,075 */
      ardoise(c);
      if(T<r2){ if(T>=n2('cent')) for(let k=0;k<100;k++) colisND15P(c,-58+(k%20)*27.5,186+Math.floor(k/20)*31,24,22); et(n2('cent'),'100 petits paquets',205,90,52,ORANGE,{maxW:560});
        if(T>=n2('sept')){ c.fillStyle='#f3d9b1'; c.strokeStyle='#7a4a1d'; c.lineWidth=5; c.beginPath(); c.roundRect(-60,400,230,92,12); c.fill(); c.stroke(); c.fillStyle='#e0b070'; c.beginPath(); c.ellipse(168,446,24,46,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(168,446,8,15,0,0,7); c.stroke(); } et(n2('sept'),['7,5 kg','de papier'],360,446,46,BLEU,{maxW:290}); if(T>=n2('Combien')) li([[n2('Combien'),'7,5 ÷ 100 = ?',ROSE]],205,630,72,{maxW:560}); }
      else { const td=p2('deux'), tz=p2('Zéro'), tB=P2('B'), tC=P2('C'), t1=td+1.1; const {X,bas}=tableauND15P(c,T,200,225,138,['u','di','ce','mi'],[[r2,'7',0,2,td-.1,t1,'#ffc078'],[r2,'5',1,3,td-.1,t1,'#ffc078'],[tz,'0',0],[tz+.3,'0',1]],{tE:40});
        sautsND15P(c,X,bas+48,0,2,entreE(T,td-.1,t1)*2); li([[r2,'7,5 ÷ 100'],[tz,' = '],[tz,'0,075',VERT]],205,440,76,{maxW:570,lueur:T>=tz&&T<tB?1:0});
        et(tB,'✗ B : 1 rang seulement',205,570,52,ROUGE,{maxW:570}); et(tC,'✗ C : 3 rangs, trop loin',205,665,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 1 000 boîtes, 345 kg ; réponse : 0,345 */
      ardoise(c);
      if(T<r1){ const t=n1('mille'); if(T>=n1('palette')){ c.fillStyle='#b98450'; c.strokeStyle='#6b4423'; c.lineWidth=4; c.beginPath(); c.roundRect(-45,470,500,18,4); c.fill(); c.stroke(); for(const X of [-40,185,410]){ c.beginPath(); c.roundRect(X,488,40,26,3); c.fill(); c.stroke(); } for(let k=0;k<60;k++) colisND15P(c,-20+(k%10)*50,470-Math.floor(k/10)*42,48,40); } et(t,`1${NBSP}000 boîtes`,205,75,62,ORANGE); et(n1('trois'),`345${NBSP}kg`,205,330,96,BLEU,{lueur:1}); if(T>=n1('Combien')) li([[n1('Combien'),`345 ÷ 1${NBSP}000 = ?`,ROSE]],205,625,72,{maxW:560}); }
      else { const t0=p1('Trois'), td=p1('mille'), tg=p1('glisse'), t1=tg+1.7, tz=p1('Zéro'), tA=P1('A'), tC=P1('C'); const {X,bas}=tableauND15P(c,T,214,225,87,['c','d','u','di','ce','mi'],[[r1,'3',0,3,tg-.1,t1,'#ffc078'],[r1,'4',1,4,tg-.1,t1,'#ffc078'],[r1,'5',2,5,tg-.1,t1,'#ffc078'],[tz,'0',2]],{tE:32,tV:tz});
        sautsND15P(c,X,bas+48,0,3,entreE(T,tg-.1,t1)*3); if(T>=tg) et(tg,'3 rangs',405,bas+42,40,ORANGE); li([[t0,'345'],[td,` ÷ 1${NBSP}000`],[tz,' = '],[tz,'0,345',VERT]],205,435,76,{maxW:570,lueur:T>=tz&&T<tA?1:0});
        et(tA,'✗ A : ÷ 100',205,565,54,ROUGE); et(tC,'✗ C : ÷ 10 seulement',205,662,54,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : le nombre de rangs */
      ardoise(c); const L=[[l3,'÷ 10 : ','1 rang',1,l3],[m3('cent'),'÷ 100 : ','2 rangs',2,m3('deux')],[m3('mille'),`÷ 1${NBSP}000 : `,'3 rangs',3,m3('trois')]]; const X=i=>560+i*165;
      L.forEach(([t,a,b,n,tb],j)=>{ const y=125+j*232; li([[t,a],[tb,b,VERT]],180,y,78,{maxW:560}); if(T>=t){ for(let k=0;k<4;k++){ c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(X(k)-70,y-46,140,112); c.strokeRect(X(k)-70,y-46,140,112); } const u=entreE(T,tb,tb+.4*n+.3); c.fillStyle='#ffc078'; c.beginPath(); c.arc(X(0)+(X(n)-X(0))*u,y+10,36,0,7); c.fill(); sautsND15P(c,X,y-58,0,n,u*n); } });
      tab.maj(); return; }

    if(T>=l2){ /* 02 : chaque chiffre glisse d'un rang vers la droite */
      ardoise(c); const tg=m2('glisse'), t1=tg+1.5, t4=m2('quatre'), tf=m2('quatre',3); const {X,bas}=tableauND15P(c,T,528,245,215,['d','u','di','ce'],[[l2-.1,'4',0,1,tg-.1,t1,'#ffc078'],[l2-.1,'5',1,2,tg-.1,t1,'#faa2c1'],[l2-.1,'6',2,3,tg-.1,t1,'#8ce99a']],{tE:46,lu:{d:T>=t4&&T<m2('unités')-.3,u:T>=m2('unités')-.3&&T<tf}});
      for(let k=0;k<3;k++) sautsND15P(c,X,bas+50,k,1,entreE(T,tg-.1+k*.1,t1)); if(T<t4) et(m2('dix',2),'chaque chiffre : 10 fois plus petit',528,480,58,ORANGE); else li([[t4,'4 dizaines',ORANGE],[m2('deviennent'),' → '],[m2('quatre',2),'4 unités',BLEU]],528,480,64);
      li([[l2,'45,6 ÷ 10'],[tf,' = '],[tf,'4,56',VERT],[m2('kilos'),' kg par colis']],528,635,84,{maxW:1180,lueur:T>=tf?1:0});
      tab.maj(); return; }

    if(T>=l1){ /* 01 : 45,6 kg de livres dans 10 colis */
      ardoise(c); const t=m1('quarante-cinq'), td=m1('dix'); if(T>=t-.2) livresND15P(c,90,480,300,9); et(t,`45,6${NBSP}kg`,90,555,76,BLEU);
      for(let k=0;k<10;k++) if(T>=td+k*.08) colisND15P(c,480+(k%5)*140,260+Math.floor(k/5)*150,118,96); et(td,'10 colis égaux',760,90,62,ORANGE); li([[m1('quarante-cinq',2),'45,6'],[m1('divisé'),' ÷ '],[m1('dix',2),'10']],760,570,112,{lueur:1});
      tab.maj(); return; }

    /* l'accroche : la rue, Yanis sur son vélo-cargo */
    c.fillStyle='#cfe8fc'; c.fillRect(-120,0,1300,560); const dep=(T*46)%1480; for(let k=0;k<9;k++){ const x=((k*185-dep+3000)%1665)-330, h=250+(k*67)%140; c.fillStyle=['#f4b183','#ffe08a','#e8a0a0','#b8d8ba','#d8c3e8'][k%5]; c.strokeStyle='rgba(60,40,30,.5)'; c.lineWidth=4; c.beginPath(); c.rect(x,520-h,180,h+10); c.fill(); c.stroke(); for(let j=0;j<Math.floor(h/90);j++) for(const d of [26,104]){ c.fillStyle='#74a9d8'; c.beginPath(); c.roundRect(x+d,545-h+j*88,48,54,6); c.fill(); c.stroke(); } }
    c.fillStyle='#ced4da'; c.fillRect(-120,520,1300,50); c.fillStyle='#6c757d'; c.fillRect(-120,566,1300,154); c.strokeStyle='#fff'; c.lineWidth=9; c.setLineDash([70,60]); c.lineDashOffset=T*230; c.beginPath(); c.moveTo(-120,690); c.lineTo(1180,690); c.stroke(); c.setLineDash([]);
    cyclisteND15P(c,410,652,1.8,T,{maillot:'#2b8a3e',casque:'#e8590c',peau:'#8d5a35',cheveux:'#1c1410',cargo:true,sac:true});
    et(m0('Yanis'),'Yanis',60,70,62,BLEU); et(m0('coursier'),'coursier à vélo',420,70,58,VERT); et(m0('colis'),'il livre des colis',900,215,54,ORANGE,{maxW:500});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[ph('Combien pèse',n1('Combien'),n1('pèse',2)),ph(`une boîte${NBSP}?`,n1('une',2),n1('boîte'))],['3,45','0,345','34,5'],[ph(`÷ 1${NBSP}000 : chaque chiffre`,p1('divisé'),p1('mille'),p1('mille'),p1('chaque'),p1('chiffre')),ph('glisse de 3 rangs',p1('glisse'),p1('glisse'),p1('trois',2),p1('rangs'))]),
    question('05-question','05b-reponse','A',[ph('Combien',n2('Combien')),ph(`par paquet${NBSP}?`,n2('par'),n2('paquet'))],['0,075','0,75','0,0075'],[ph('÷ 100 : chaque chiffre',p2('Divisé'),p2('cent'),p2('cent'),p2('cent')),ph('glisse de 2 rangs',p2('deux'),p2('deux'),p2('deux'),p2('rangs'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-partager')-.3,'45,6 ÷ 10&nbsp;:<br>où va la<br>virgule&nbsp;?');
  return { clips,FIN,titre:"Les colis du coursier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
