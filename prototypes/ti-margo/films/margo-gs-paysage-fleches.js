/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 41 : « Le robot du roboticien » (notion « Se repérer dans l'espace », micro gs_espace_fleches), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-fleches-paysage.json.
   Tout le film en PLEIN ÉCRAN : l'entrepôt de Théo, puis sa tablette en grand, avec le sol à cases vu d'EN HAUT.
   Une flèche = une case. Les places sont des cases [colonne, ligne], depuis le coin en bas à gauche ; l'arrivée est CALCULÉE d'après les flèches (erreur si elle n'est pas la bonne).
   Q1 : droite, droite, haut, haut ; A le jaune (une case trop tôt), B le rouge, C le bleu → B.
   Q2 : aller à la prise ; A vertes haut gauche, B orange haut droite droite, C violettes haut gauche gauche → C.
   Pendant une question, le robot ne bouge pas et aucun chemin n'est tracé. Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['fleches']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.15,'01-une':11.67,'02-suite':12.55,'03-question':22.01,'03b-reponse':19.825,'04-question':21.125,'04b-reponse':18.385,'05-appris':10.02,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-une':1.5,'02-suite':1.6,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.6,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tTheo=m0('Théo'), tVa=m0('va'), tCol0=m0('colis'), tIl=m0('Il'), tMots=m0('mots'), tSeul=m0('seulement'), tFl0=m0('flèches'), tMontre=m0('montre');
  const m1=m('01-une'), tF1=m1('flèche'), tC1=m1('case'), tF2=m1('flèche',2), tAv1=m1('avance'), tC2=m1('case',2), tF3=m1('flèche',3), tAv2=m1('avance',2), tC3=m1('case',3);
  const m2=m('02-suite'), tTrois=m2('trois'), tUne=[m2('une'),m2('par'),m2('une',2)], P02=[[m2('Vers'),m2('droite')],[m2('Encore'),m2('droite',2)],[m2('Et',2),m2('haut')]], tTrouve2=m2('trouvé');
  const mq=m('03-question'), tFlQ=[1,2,3,4].map(k=>mq('vers',k)), cq1=['jaune','rouge','bleu'].map(w=>mq(w));
  const mr=m('03b-reponse'), P1=[[mr('Vers'),mr('droite')],[mr('Encore'),mr('droite',2)],[mr('Vers',3),mr('haut')],[mr('Encore',2),mr('haut',2)]], tTrR=mr('trouve'), tJau=mr('jaune'), tDev=mr('devant'), tReste=mr('reste'), tBleu=mr('bleu'), tFall=mr('fallait');
  const mq2=m('04-question'), tPile=mq2('pile'), tPrise=mq2('prise'), tQuelles=mq2('Quelles'), cq2=['vertes','orange','violettes'].map(w=>mq2(w));
  const ms=m('04b-reponse'), P2=[[ms('Vers'),ms('haut')],[ms('Vers',2),ms('gauche')],[ms('Encore'),ms('gauche',2)]], tHop=ms('hop'), tBra=ms('branché'), tAvV=ms('Avec'), tVer=ms('vertes'), tMan=ms('manque'), tAvO=ms('avec',2), tOra=ms('orange');
  const mA=m('05-appris'), tFA=mA('flèche'), tCA=mA('case'), tSuis=mA('suis'), tA3=[mA('une',3),mA('une',4),mA("l'ordre")], tArr=mA("j'arrive"), tBon=mA('bon');
  const finTitre=tTheo-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les flèches et les cases (suffixe RV) ---------- */
  const DIR={d:[1,0,0],g:[-1,0,PI],h:[0,1,-PI/2],b:[0,-1,PI/2]};
  const arriveeRV=(dep,F)=>F.reduce(([x,y],k)=>[x+DIR[k][0],y+DIR[k][1]],dep);
  const verifieRV=(nom,dep,F,but)=>{ const a=arriveeRV(dep,F); if(a[0]!==but[0]||a[1]!==but[1]) throw new Error(`${nom} : arrivée ${a} au lieu de ${but}`); };
  const FC={bleu:['#1098ad','#0b5563'],vert:['#40c057','#1b6e2d'],orange:['#ff922b','#a84300'],violet:['#9775fa','#4a2aa8']};
  const POINTE=[[-.5,-.16],[.02,-.16],[.02,-.43],[.5,0],[.02,.43],[.02,.16],[-.5,.16]];
  const contourRV=(c,L)=>{ c.beginPath(); POINTE.forEach(([u,v],i)=>i?c.lineTo(u*L,v*L):c.moveTo(u*L,v*L)); c.closePath(); };
  /* une grosse flèche pleine, longue de L ; dir = d, g, h ou b */
  function flecheRV(c,x,y,L,dir,coul='bleu',alpha=1){ const [a,b]=FC[coul]; c.save(); c.globalAlpha*=alpha; c.translate(x,y); c.rotate(DIR[dir][2]); contourRV(c,L); c.fillStyle=a; c.strokeStyle=b; c.lineWidth=L*.055; c.lineJoin='round'; c.fill(); c.stroke(); c.restore(); }
  /* la même dans son carreau ; l = allumée */
  function tuileRV(c,x,y,t,dir,coul,{l=0,z=1,alpha=1}={}){ if(z<=0) return; const k=Math.min(1.15,z)*(1+.07*l); c.save(); c.globalAlpha*=alpha; c.translate(x,y); c.scale(k,k); c.save(); if(l>.02){ c.shadowColor=`rgba(255,170,0,${l})`; c.shadowBlur=34; } c.fillStyle=l>.02?`rgb(255,${Math.round(255-26*l)},${Math.round(255-163*l)})`:'#fff'; c.beginPath(); c.roundRect(-t/2,-t/2,t,t,t*.16); c.fill(); c.restore();
    c.strokeStyle=l>.5?'#e8590c':FC[coul][1]; c.lineWidth=t*.045; c.beginPath(); c.roundRect(-t/2,-t/2,t,t,t*.16); c.stroke(); flecheRV(c,0,0,t*.74,dir,coul); c.restore(); }
  /* une grille : x = le bord gauche, y = le bas, s = le côté d'une case, n colonnes, p lignes */
  const centreRV=(G,[a,b])=>[G.x+(a+.5)*G.s,G.y-(b+.5)*G.s];
  function solRV(c,G){ c.save(); for(let a=0;a<G.n;a++) for(let b=0;b<G.p;b++){ c.fillStyle=(a+b)%2?'#e6ecf4':'#f6f9fc'; c.fillRect(G.x+a*G.s,G.y-(b+1)*G.s,G.s,G.s); } c.strokeStyle='#7587a1'; c.lineWidth=6; c.lineCap='square';
    for(let a=0;a<=G.n;a++){ c.beginPath(); c.moveTo(G.x+a*G.s,G.y); c.lineTo(G.x+a*G.s,G.y-G.p*G.s); c.stroke(); } for(let b=0;b<=G.p;b++){ c.beginPath(); c.moveTo(G.x,G.y-b*G.s); c.lineTo(G.x+G.n*G.s,G.y-b*G.s); c.stroke(); } c.restore(); }
  function caseRV(c,G,[a,b],l){ if(l<=.01) return; c.save(); c.fillStyle=`rgba(255,212,59,${.62*l})`; c.fillRect(G.x+a*G.s+3,G.y-(b+1)*G.s+3,G.s-6,G.s-6); c.strokeStyle=`rgba(232,89,12,${l})`; c.lineWidth=9; c.strokeRect(G.x+a*G.s+4,G.y-(b+1)*G.s+4,G.s-8,G.s-8); c.restore(); }
  /* le chemin d'un robot : tps = [[départ, arrivée], …], une paire par flèche ; dec(case) = où il s'arrête dans la case, en pixels depuis son centre */
  function trajetRV(T,G,dep,F,tps,dec=()=>[0,0]){ const C=[dep]; F.forEach(k=>C.push(arriveeRV(C[C.length-1],[k]))); const P=C.map(q=>{ const [x,y]=centreRV(G,q), [u,v]=dec(q); return [x+u,y+v]; }); let [x,y]=P[0], reg=[0,0], fil=[P[0]], i=-1;
    F.forEach((k,j)=>{ if(T<tps[j][0]) return; i=j; const u=passe(T,...tps[j]), A=P[j], B=P[j+1], V=DIR[k][1]!==0, pt=v=>[mel(A[0],B[0],V?passe(v,.25,.75):v),mel(A[1],B[1],v)]; [x,y]=pt(u); reg=u<1?[DIR[k][0],-DIR[k][1]]:[0,0];
      /* vers le haut ou le bas : le robot part tout droit, puis contourne doucement le colis */ for(let v=1;v<16&&v/16<u;v++) fil.push(pt(v/16)); fil.push([x,y]); }); return {x,y,reg,fil,i,P,fini:T>=tps[F.length-1][1]}; }
  const filRV=(c,P,k,l=1,w=20,tirets=false)=>{ if(l<=0||P.length<2) return; c.save(); c.globalAlpha*=l; c.lineJoin='round'; c.lineCap='round'; if(tirets) c.setLineDash([4,34]); c.strokeStyle=k; c.lineWidth=w; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); c.restore(); };
  /* un pas part au premier mot de la flèche et s'arrête sur « droite », « gauche » ou « haut » */
  const pasRV=L=>L.map(([a,b])=>[a,Math.max(a+.55,b+.28)]);

  /* ---------- le robot ---------- */
  /* son visage : un écran ; reg = où il regarde ; joie, fatigue : 0 → 1 */
  function visageRV(c,w,h,{reg=[0,0],joie=0,fatigue=0}={}){ c.fillStyle='#12324a'; c.strokeStyle='#0b1f2e'; c.lineWidth=w*.035; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.36); c.fill(); c.stroke(); const ux=reg[0]*w*.07, uy=reg[1]*h*.1-h*.08; c.strokeStyle=c.fillStyle=joie>.5?'#ffe066':'#66f0ff'; c.lineCap='round'; c.lineWidth=h*.1;
    for(const g of [-1,1]){ const x=g*w*.21+ux; if(joie>.5){ c.beginPath(); c.arc(x,uy+h*.1,h*.15,PI*1.05,PI*1.95); c.stroke(); } else if(fatigue>.5){ c.beginPath(); c.moveTo(x-h*.13,uy+h*.02); c.lineTo(x+h*.13,uy+h*.02); c.stroke(); } else { c.beginPath(); c.ellipse(x,uy,h*.12,h*.17,0,0,7); c.fill(); } }
    c.lineWidth=h*.08; c.beginPath(); if(fatigue>.5) c.arc(ux*.6,h*.4,h*.13,PI*1.15,PI*1.85); else c.arc(ux*.6,h*.1,h*(.17+.04*joie),.2*PI,.8*PI); c.stroke(); }
  /* vu d'en haut, dans une case ; r = son rayon */
  function robotRV(c,x,y,r,{reg=[0,0],joie=0,fatigue=0,pile=null,alpha=1,halo=0}={}){ c.save(); c.globalAlpha*=alpha; c.translate(x,y); if(alpha===1){ c.fillStyle='rgba(20,40,70,.24)'; c.beginPath(); c.arc(r*.08,r*.14,r*1.02,0,7); c.fill(); }
    if(halo>.02){ c.save(); c.shadowColor='#ffb700'; c.shadowBlur=60*halo; c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,r*(1+.08*halo),0,7); c.fill(); c.fill(); c.restore(); }
    c.fillStyle='#2b3a4d'; for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*r*.9-r*.14,-r*.36,r*.28,r*.72,r*.1); c.fill(); }
    c.fillStyle='#22b8cf'; c.strokeStyle='#0b5563'; c.lineWidth=r*.07; c.beginPath(); c.arc(0,0,r*.95,0,7); c.fill(); c.stroke(); c.fillStyle='#f3fcff'; c.beginPath(); c.arc(0,0,r*.78,0,7); c.fill();
    c.strokeStyle='#0b5563'; c.lineWidth=r*.07; c.beginPath(); c.moveTo(0,-r*.72); c.lineTo(0,-r*.86); c.stroke(); c.fillStyle=joie>.5?'#ffd43b':'#ff6b6b'; c.beginPath(); c.arc(0,-r*.88,r*.12,0,7); c.fill(); c.stroke();
    c.save(); c.translate(0,-r*.12); visageRV(c,r*1.26,r*.8,{reg,joie,fatigue}); c.restore(); if(pile!==null) pileRV(c,0,r*.52,r*.56,pile); c.restore(); }
  /* une pile couchée, large de w ; n = son niveau, 0 → 1 (rouge quand elle est vide) */
  function pileRV(c,x,y,w,n){ const h=w*.5; c.save(); c.translate(x,y); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(w*.48,-h*.22,w*.1,h*.44,w*.03); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=w*.075; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.09); c.fill(); c.stroke(); c.fillStyle=n<.3?'#f03e3e':'#37b24d'; const g=w*.1; c.fillRect(-w/2+g,-h/2+g,(w-2*g)*Math.max(.16,n),h-2*g); c.restore(); }
  /* vu de face, dans l'entrepôt : (x, y) = le sol ; colis = la couleur du colis posé sur son plateau */
  function robotFaceRV(c,x,y,s,{reg=[0,0],joie=0,colis=null,penche=0,non=0}={}){ c.save(); c.fillStyle='rgba(20,40,70,.25)'; c.beginPath(); c.ellipse(x,y,112*s,15*s,0,0,7); c.fill(); c.translate(x,y); c.scale(s,s); c.rotate(penche);
    c.fillStyle='#2b3a4d'; c.strokeStyle='#131c27'; c.lineWidth=5; for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*70-24,-58,48,58,16); c.fill(); c.stroke(); }
    c.fillStyle='#8fa3b8'; c.beginPath(); c.rect(-12,-222,24,30); c.fill(); c.stroke(); c.fillStyle='#22b8cf'; c.strokeStyle='#0b5563'; c.lineWidth=6; c.beginPath(); c.arc(0,-112,92,0,7); c.fill(); c.stroke(); c.fillStyle='#f3fcff'; c.beginPath(); c.arc(0,-112,76,0,7); c.fill();
    c.fillStyle='#22b8cf'; c.beginPath(); c.roundRect(-34,-62,68,18,9); c.fill(); c.save(); c.translate(non*8,-122); visageRV(c,128,82,{reg,joie}); c.restore();
    c.fillStyle='#5c6f86'; c.strokeStyle='#131c27'; c.lineWidth=5; c.beginPath(); c.roundRect(-84,-234,168,16,8); c.fill(); c.stroke(); c.restore(); if(colis) colisRV(c,x,y-(234+56)*s,106*s,colis); }
  /* un colis : une boîte de couleur, son ruban ; le même vu d'en haut et de face */
  const CC={jaune:COUL_GF.jaune,rouge:COUL_GF.rouge,bleu:COUL_GF.bleu,vert:COUL_GF.vert,marron:['#d9a066','#7a4a1e'],rose:COUL_GF.rose};
  function colisRV(c,x,y,t,coul,{l=0,ombre=false}={}){ const [a,b]=CC[coul], k=1+.08*l; c.save(); c.translate(x,y); c.scale(k,k); if(ombre){ c.fillStyle='rgba(20,40,70,.24)'; c.fillRect(-t/2+5,-t/2+8,t,t); } c.save(); if(l>.02){ c.shadowColor=`rgba(255,170,0,${l})`; c.shadowBlur=44; } c.fillStyle=a; c.fillRect(-t/2,-t/2,t,t); if(l>.02) c.fillRect(-t/2,-t/2,t,t); c.restore();
    c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-t*.09,-t/2,t*.18,t); c.fillRect(-t/2,-t*.09,t,t*.18); c.strokeStyle=b; c.lineWidth=t*.06; c.lineJoin='round'; c.strokeRect(-t/2,-t/2,t,t); c.restore(); }
  /* la prise de courant, large de t */
  function priseRV(c,x,y,t,l=0){ c.save(); c.translate(x,y); const k=1+.08*l; c.scale(k,k); c.save(); c.shadowColor=l>.02?`rgba(255,170,0,${l})`:'rgba(20,40,70,.35)'; c.shadowBlur=l>.02?46:8; c.fillStyle=l>.5?'#fff3bf':'#fff'; c.beginPath(); c.roundRect(-t/2,-t/2,t,t,t*.17); c.fill(); if(l>.02) c.fill(); c.restore();
    c.strokeStyle='#495057'; c.lineWidth=t*.055; c.beginPath(); c.roundRect(-t/2,-t/2,t,t,t*.17); c.stroke(); c.fillStyle='#dde3ea'; c.beginPath(); c.arc(0,0,t*.34,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*t*.15,0,t*.06,0,7); c.fill(); } c.restore(); }
  /* le fil du robot, de (x0, y) à la prise ; u = 0 → 1 */
  function cableRV(c,x0,xp,y,u,s=1){ if(u<=0) return; const x1=mel(x0,xp,u), g=Math.sign(xp-x0); c.save(); c.strokeStyle='#343a40'; c.lineWidth=13*s; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(x1-18*s+g*2,y-21*s,36*s,42*s,9*s); c.fill(); c.stroke(); c.restore(); }
  function eclatsRV(c,x,y,r,T,t0,d=1.3){ const u=(T-t0)/d; if(u<=0||u>=1) return; c.save(); c.translate(x,y); c.lineCap='round'; c.strokeStyle='#f59f00'; c.lineWidth=11*(1-u); for(let k=0;k<10;k++){ const a=k*PI/5+.3, q=r+44*u; c.beginPath(); c.moveTo(q*Math.cos(a),q*Math.sin(a)); c.lineTo((q+26)*Math.cos(a),(q+26)*Math.sin(a)); c.stroke(); } c.restore(); }

  /* ---------- l'entrepôt, de face ---------- */
  const SOL=770;
  function rayonRV(c,x,w,graine){ c.save(); const H=[250,425,600], noms=['marron','rose','marron','bleu','jaune','marron','vert','marron','rouge']; c.fillStyle='rgba(90,110,140,.16)'; c.fillRect(x,110,w,SOL-110);
    for(const [i,y] of [...H,SOL-16].entries()){ let u=x+30, k=graine+i*3; for(;;k++){ const t=74+(k*37)%40; if(u+t>x+w-22) break; if((k*7)%5!==1) colisRV(c,u+t/2,y-t/2-3,t,noms[k%9]); u+=t+18; } c.fillStyle='#ff922b'; c.strokeStyle='#a84300'; c.lineWidth=4; c.beginPath(); c.rect(x,y,w,16); c.fill(); c.stroke(); }
    c.fillStyle='#3b6fb5'; c.strokeStyle='#1c3c69'; for(const u of [x-6,x+w-16]){ c.beginPath(); c.rect(u,100,22,SOL-96); c.fill(); c.stroke(); } c.restore(); }
  function peintEntrepotRV(c){ let g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#cfe0f2'); g.addColorStop(1,'#eaf2fa'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.strokeStyle='rgba(110,140,175,.28)'; c.lineWidth=4; for(let x=60;x<1920;x+=120){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,SOL); c.stroke(); }
    /* la grande porte ouverte sur le ciel */ c.save(); c.beginPath(); c.rect(690,250,480,SOL-250); c.fillStyle='#8ed0fb'; c.fill(); c.clip(); c.fillStyle='#fff'; for(const [x,y,s] of [[800,372,.8],[1056,450,.62]]){ for(const [dx,dy,r] of [[-60,8,36],[-14,-12,48],[42,0,40]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } } c.fillStyle='#8fcf86'; c.beginPath(); c.moveTo(690,690); c.quadraticCurveTo(930,630,1170,700); c.lineTo(1170,SOL); c.lineTo(690,SOL); c.closePath(); c.fill(); c.restore();
    c.strokeStyle='#4f6785'; c.lineWidth=14; c.beginPath(); c.rect(690,250,480,SOL-250); c.stroke(); c.fillStyle='#c3d2e3'; c.lineWidth=5; for(let k=0;k<3;k++){ c.beginPath(); c.rect(690,176+k*27,480,27); c.fill(); c.stroke(); }
    rayonRV(c,36,560,2); rayonRV(c,1270,614,5);
    /* le sol à cases */ g=c.createLinearGradient(0,SOL,0,1080); g.addColorStop(0,'#b9c7d8'); g.addColorStop(1,'#e2eaf3'); c.fillStyle=g; c.fillRect(0,SOL,1920,1080-SOL); c.strokeStyle='#8496ae'; c.lineWidth=5; for(const y of [SOL,806,858,934,1044]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let k=-9;k<=9;k++){ c.beginPath(); c.moveTo(960+k*150,SOL); c.lineTo(960+k*150*2.24,1080); c.stroke(); } }
  const ENTREPOT=decorGF(peintEntrepotRV,true);
  /* ---------- la tablette de Théo, en grand ---------- */
  const cadreRV=(c,x,y,w,h,fond)=>{ peintEntrepotRV(c); c.fillStyle='rgba(233,241,250,.55)'; c.fillRect(0,0,1920,1080); c.save(); c.shadowColor='rgba(15,30,55,.5)'; c.shadowBlur=36; c.fillStyle='#2b3445'; c.beginPath(); c.roundRect(x,y,w,h,44); c.fill(); c.restore(); c.strokeStyle='#121824'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,44); c.stroke(); c.fillStyle=fond; c.beginPath(); c.roundRect(x+22,y+22,w-44,h-44,24); c.fill(); };
  const TABLETTE=G=>decorGF(c=>{ cadreRV(c,14,14,1248,1052,'#bccbdc'); solRV(c,G); },true);
  const G1={x:98,y:1026,s:270,n:4,p:3}, G2={x:48,y:1026,s:236,n:5,p:3}, TU=150, YT=126, XT=n=>Array.from({length:n},(_,i)=>638+(i-(n-1)/2)*(TU+18)), RR=57;

  /* ---------- Théo, sa tablette dans les deux mains ; ecran(c) dessine dans l'écran, 150 × 96, centre (0, 0) ; coucou : une main salue, l'autre tient la tablette ---------- */
  function theoRV(c,x,y,s,T,{ecran=null,coucou=false,parle=false}={}){ const PE='#9a6238', PT='#5c3517'; c.save(); c.fillStyle='rgba(20,40,70,.25)'; c.beginPath(); c.ellipse(x,y+2,92*s,13*s,0,0,7); c.fill(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const hoche=parle?2*Math.sin(T*7):0;
    /* le pantalon, les chaussures */ c.fillStyle='#46546b'; c.strokeStyle='#222b3a'; c.lineWidth=3.5; for(const g of [-1,1]){ c.beginPath(); c.rect(g*22-18,-172,36,162); c.fill(); c.stroke(); } c.fillStyle='#f8f9fa'; for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*27-27,-20,54,20,9); c.fill(); c.stroke(); }
    /* la chemise, le cou, le col */ c.fillStyle='#ffa94d'; c.strokeStyle='#9c4a05'; c.beginPath(); c.moveTo(-40,-318); c.quadraticCurveTo(-56,-312,-58,-290); c.lineTo(-52,-158); c.lineTo(52,-158); c.lineTo(58,-290); c.quadraticCurveTo(56,-312,40,-318); c.closePath(); c.fill(); c.stroke(); c.fillStyle=PE; c.fillRect(-13,-336,26,26); c.fillStyle='#fff4e6'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(0,-300); c.lineTo(g*28,-322); c.lineTo(g*34,-304); c.closePath(); c.fill(); c.stroke(); }
    /* la tête */ c.save(); c.translate(0,hoche); c.fillStyle=PE; c.strokeStyle=PT; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*47,-372,8,12,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,-374,46,49,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#1f1713'; c.beginPath(); c.moveTo(-48,-378); c.bezierCurveTo(-60,-436,-26,-444,0,-442); c.bezierCurveTo(30,-446,60,-432,48,-378); c.bezierCurveTo(42,-402,26,-408,0,-406); c.bezierCurveTo(-26,-408,-42,-402,-48,-378); c.closePath(); c.fill(); for(const [u,v] of [[-34,-424],[-12,-438],[12,-438],[34,-424]]){ c.beginPath(); c.arc(u,v,14,0,7); c.fill(); }
    c.fillStyle='#fff'; c.strokeStyle='#1864ab'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.arc(g*19,-374,14.5,0,7); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(-5,-375); c.lineTo(5,-375); c.stroke(); c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*19+3,-373,6,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*19+5,-376,2.1,0,7); c.fill(); }
    if(parle){ c.fillStyle='#6b1d1d'; c.beginPath(); c.ellipse(0,-343,10,4+5*Math.abs(Math.sin(T*9)),0,0,7); c.fill(); } else { c.strokeStyle='#3b1d0c'; c.lineWidth=4; c.beginPath(); c.arc(0,-355,15,.22*PI,.78*PI); c.stroke(); } c.restore();
    /* les bras : la manche, l'avant-bras, qui passe DERRIÈRE la tablette ; les doigts reviennent devant */
    const bras=(g,cx,cy,hx,hy)=>{ for(const [k,w] of [[PT,23],[PE,17]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(cx,cy); c.lineTo(hx,hy); c.stroke(); } for(const [k,w] of [['#9c4a05',33],['#ffa94d',27]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(g*46,-296); c.lineTo(cx,cy); c.stroke(); } };
    const MX=88, MY=-222; bras(-1,-98,-206,-MX+6,MY+8); if(!coucou) bras(1,98,-206,MX-6,MY+8);
    c.save(); c.translate(0,-226); c.fillStyle='#2b3445'; c.strokeStyle='#121824'; c.lineWidth=3; c.beginPath(); c.roundRect(-86,-58,172,116,11); c.fill(); c.stroke(); c.fillStyle='#dff3ff'; c.beginPath(); c.roundRect(-75,-48,150,96,6); c.fill(); c.save(); c.clip(); if(ecran) ecran(c); c.restore(); c.restore();
    c.fillStyle=PE; c.strokeStyle=PT; c.lineWidth=2.6; for(const g of coucou?[-1]:[-1,1]) for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(g>0?MX-20:-MX-6,MY-20+k*12,26,12,6); c.fill(); c.stroke(); }
    if(coucou){ const a=.16*Math.sin(T*9), hx=118+16*Math.sin(T*9), hy=-384; bras(1,104,-276,hx,hy+20); c.save(); c.translate(hx,hy); c.rotate(a); c.fillStyle=PE; c.strokeStyle=PT; c.lineWidth=2.6; for(let k=0;k<5;k++){ c.save(); c.rotate(k===4?-1.15:(k-1.5)*.22); c.beginPath(); c.roundRect(-5.5,k===4?-28:-36,11,k===4?26:32,5.5); c.fill(); c.stroke(); c.restore(); } c.beginPath(); c.arc(0,2,17,0,7); c.fill(); c.stroke(); c.restore(); }
    c.restore(); }
  /* une bulle de parole ; la queue va vers (qx, qy) */
  function bulleRV(c,x,y,w,h,z,qx,qy,dedans){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.1,z),Math.min(1.1,z)); c.fillStyle='#fff'; c.strokeStyle='#17452a'; c.lineWidth=12; c.lineJoin='round'; const a=Math.atan2(qy-y,qx-x), ux=Math.cos(a), uy=Math.sin(a), queue=()=>{ c.beginPath(); c.moveTo(ux*w*.3-uy*30,uy*h*.3+ux*30); c.lineTo(qx-x,qy-y); c.lineTo(ux*w*.3+uy*30,uy*h*.3-ux*30); c.closePath(); }, rond=()=>{ c.beginPath(); c.ellipse(0,0,w/2,h/2,0,0,7); }; queue(); c.stroke(); rond(); c.stroke(); queue(); c.fill(); rond(); c.fill(); dedans(c); c.restore(); }

  /* ---------- 00 et la fin ---------- */
  const TM={droite:{x:1530,sol:1016,ech:186,ry:-.08},cote:{x:1560,sol:1016,ech:176,ry:-.16},appris:{x:240,sol:1000,ech:178,ry:.12},cache:{x:-2500,sol:1010,ech:182,ry:0}};
  const XTH=300, YTH=1010, STH=1.62, XR0=690, XC0=1070, XR1=880, YR=1000, SR=1.16;
  /* le petit sol à cases dans l'écran de la tablette */
  function solEcran(d){ d.fillStyle='#f6f9fc'; d.fillRect(-75,-48,150,96); d.strokeStyle='#7587a1'; d.lineWidth=2.5; for(const x of [-60,-20,20,60]){ d.beginPath(); d.moveTo(x,-48); d.lineTo(x,48); d.stroke(); } for(const y of [-20,20]){ d.beginPath(); d.moveTo(-75,y); d.lineTo(75,y); d.stroke(); } robotRV(d,-40,0,16,{}); colisRV(d,40,0,22,'jaune'); }
  function accroche(c,T){ ENTREPOT(c); const u=passe(T,tVa-.1,tCol0-.1), v=entreE(T,tCol0+.05,tCol0+.8), x=mel(XR0,XR1,u), pris=T>=tCol0+.8, zM=zoom(T,tIl+.15,.35)*(1-passe(T,tSeul-.45,tSeul-.15)), zF=zoom(T,tFl0-.1,.35), joie=(T>=tCol0+.4&&T<tIl)||T>=tFl0;
    theoRV(c,XTH,YTH,STH,T,{ecran:d=>T<tFl0-.1?solEcran(d):flecheRV(d,0,0,86*Math.min(1.1,zF),'d'),coucou:T<tTheo+1.5&&T>=tTheo-.1,parle:zM>.3});
    /* le colis attend par terre ; il saute sur le plateau du robot */ if(T<tCol0+.05){ c.fillStyle='rgba(20,40,70,.25)'; c.beginPath(); c.ellipse(XC0,YR,70,10,0,0,7); c.fill(); }
    const roule=u>0&&u<1; robotFaceRV(c,x,YR,SR,{reg:roule?[1,0]:T<tVa?[0,0]:zM>.3?[-1,-.4]:[0,0],joie:joie?1:0,penche:roule?.05*Math.sin(u*PI):0,colis:pris?'jaune':null,non:T>=tMots-.3&&T<tSeul-.3?Math.sin(T*13):0});
    if(!pris) /* il monte d'abord, puis passe au-dessus du plateau */ colisRV(c,mel(XC0,XR1,passe(v,.42,1)),mel(YR-65,YR-(234+56)*SR-70*(1-passe(v,.72,1)),passe(v,0,.62)),106*SR,'jaune',{l:lumGF(T,tCol0-.05,tCol0+.3)});
    /* les mots : des gribouillis, barrés ; la flèche : il comprend */
    if(zM>0) bulleRV(c,680,186,330,200,zM,424,330,d=>{ d.strokeStyle='#495057'; d.lineWidth=10; d.lineCap='round'; [[-104,104,-42],[-112,90,2],[-84,60,46]].forEach(([a,b,y])=>{ d.beginPath(); d.moveTo(a,y+9*Math.sin(a*.17+y)); for(let k=a;k<=b;k+=6) d.lineTo(k,y+9*Math.sin(k*.17+y)); d.stroke(); }); const l=lumGF(T,tMots-.05,1e9,.2); if(l>.02){ d.strokeStyle='#e03131'; d.lineWidth=20; d.globalAlpha=l; for(const g of [-1,1]){ d.beginPath(); d.moveTo(-74*g,-58); d.lineTo(74*g,58); d.stroke(); } } });
    if(T>=tFl0-.1){ const zz=[0,1,2].map(i=>i?zoom(T,tMontre-.4+i*.32,.35):zF), w=passe(T,tMontre-.3,tMontre+.1); bulleRV(c,mel(690,800,w),180,mel(300,600,w),mel(190,210,w),Math.min(1.05,zF),424,330,d=>{ ['d','d','h'].forEach((k,i)=>{ if(zz[i]>0) flecheRV(d,mel(0,(i-1)*160,w),0,132*Math.min(1.08,zz[i]),k); }); }); } }
  function finale(c,T){ ENTREPOT(c); theoRV(c,XTH,YTH,STH,T,{ecran:d=>flecheRV(d,0,0,86,'d'),coucou:true}); robotFaceRV(c,XR1,YR-Math.abs(Math.sin((T-f)*3.4))*16,SR,{joie:1,colis:'jaune'}); }

  /* ---------- 01 : une flèche, une case ---------- */
  const FD1=TABLETTE(G1), FIL='#22b8cf', D1=[1,0], F1=['d','h'], T1=[[tAv1-.1,tC2+.35],[tAv2-.1,tC3+.35]]; verifieRV('01',D1,F1,[2,1]);
  function une(c,T){ FD1(c); const R=trajetRV(T,G1,D1,F1,T1), X=XT(2); caseRV(c,G1,[2,0],Math.max(lumGF(T,tC1,tF2-.4),lumGF(T,tC2,tF3-.4))); caseRV(c,G1,[2,1],lumGF(T,tC3)); filRV(c,R.fil,FIL,.5,22);
    if(T>=tF1) tuileRV(c,mel(638,X[0],passe(T,tF3-.25,tF3+.1)),YT,TU,'d','bleu',{z:zoom(T,tF1,.35),l:Math.max(lumGF(T,tF1+.1,tF2-.5),lumGF(T,tF2,tF3-.35))}); if(T>=tF3) tuileRV(c,X[1],YT,TU,'h','bleu',{z:zoom(T,tF3,.35),l:lumGF(T,tF3)});
    robotRV(c,R.x,R.y,RR*1.4,{reg:R.reg,joie:R.fini?1:0}); }

  /* ---------- 02 : trois flèches ---------- */
  /* dans une case qui a un colis : le colis à droite, le robot à gauche */
  const DEC=[-40,0], COL=[76,36], TC=102;
  const colisCase=(c,G,q,k,l=0)=>{ const [x,y]=centreRV(G,q); colisRV(c,x+COL[0],y+COL[1],TC,k,{l,ombre:true}); };
  const D2=[0,0], F2=['d','d','h'], V2=[2,1], T2=pasRV(P02); verifieRV('02',D2,F2,V2);
  const allume=(T,tps,k,fin=1.1)=>lumGF(T,tps[k][0],k+1<tps.length?tps[k+1][0]-.1:tps[k][1]+fin);
  function suite(c,T){ FD1(c); const R=trajetRV(T,G1,D2,F2,T2,q=>q[0]===V2[0]&&q[1]===V2[1]?DEC:[0,0]), X=XT(3); F2.forEach((_,k)=>caseRV(c,G1,arriveeRV(D2,F2.slice(0,k+1)),allume(T,T2,k)*.8)); filRV(c,R.fil,FIL,.5,22);
    F2.forEach((k,i)=>tuileRV(c,X[i],YT,TU,k,'bleu',{z:zoom(T,tTrois-.1+i*.2,.35),l:Math.max(allume(T,T2,i),lumGF(T,tUne[i],tUne[i]+.18))}));
    const [x,y]=centreRV(G1,V2); colisCase(c,G1,V2,'vert',lumGF(T,tTrouve2,1e9)); eclatsRV(c,x+COL[0],y+COL[1],78,T,tTrouve2); robotRV(c,R.x,R.y,RR,{reg:R.reg,joie:T>=tTrouve2-.1?1:0}); }

  /* ---------- question 1 ---------- */
  const D3=[0,0], F3=['d','d','h','h'], LIEU=[['jaune',[2,1]],['rouge',[2,2]],['bleu',[0,2]]], T3=pasRV(P1); verifieRV('Q1 B',D3,F3,LIEU[1][1]); verifieRV('Q1 A',D3,F3.slice(0,3),LIEU[0][1]); verifieRV('Q1 C',D3,F3.slice(2),LIEU[2][1]);
  const DEC1=q=>LIEU.some(([,p])=>p[0]===q[0]&&p[1]===q[1])?DEC:[0,0], FP1=LIEU.map(([,q])=>{ const [x,y]=centreRV(G1,q); return {type:'carre',x:x+COL[0],y:y+COL[1],t:TC,a:0}; }), O1={dirs:[-PI/2,-PI/2,-PI/2],r:33,ep:7};
  function scene1(c,T){ FD1(c); const rep=T>=r1, X=XT(4), R=trajetRV(T,G1,D3,F3,T3,DEC1); let l=[0,0,0], ti=[0,0,0,0], pale=1, fantJ=0, fantB=0;
    if(rep){ l=[lumGF(T,tJau,tBleu-.5),lumGF(T,tTrR,tJau-.3),lumGF(T,tBleu)]; fantJ=lumGF(T,tDev-.1,tBleu-.6,.3,.3); fantB=lumGF(T,tBleu,1e9,.3); const p=lumGF(T,tFall,1e9,.3); pale=1-.72*p; ti=F3.map((_,k)=>Math.max(allume(T,T3,k,.8),k>1?p:0,k===3?lumGF(T,tReste,tBleu-.6):0)); F3.forEach((_,k)=>caseRV(c,G1,arriveeRV(D3,F3.slice(0,k+1)),allume(T,T3,k,.4)*.8)); filRV(c,R.fil,FIL,.5*(1-.72*fantB),22); }
    else l=cq1.map(t=>lumGF(T,t,t+1.1));
    /* « pour le bleu » : le chemin sans les flèches vers la droite, en transparence */
    if(fantB>0){ const B=trajetRV(T,G1,D3,['h','h'],[[tFall-.1,tFall+.5],[tFall+.6,tFall+1.2]],DEC1); filRV(c,B.fil,'#3b8ef0',.5*fantB,18,true); robotRV(c,B.x,B.y,RR,{alpha:.42*fantB}); }
    F3.forEach((k,i)=>tuileRV(c,X[i],YT,TU,k,'bleu',{z:rep?1:zoom(T,tFlQ[i],.35),l:rep?ti[i]:lumGF(T,tFlQ[i],tFlQ[i]+.6),alpha:i<2?pale:1}));
    LIEU.forEach(([k,q],i)=>colisCase(c,G1,q,k,l[i])); if(fantJ>0) robotRV(c,...R.P[3],RR,{alpha:.5*fantJ});
    const [x,y]=centreRV(G1,LIEU[1][1]); if(rep) eclatsRV(c,x+COL[0],y+COL[1],78,T,tTrR); robotRV(c,R.x,R.y,RR,{reg:R.reg,joie:rep&&T>=tTrR-.1?1:0}); K.pastilles(c,T,0,FP1,O1); }

  /* ---------- question 2 : la prise ---------- */
  const FD2=TABLETTE(G2), D4=[2,0], PRI=[0,1], CH=[['vert',['h','g']],['orange',['h','d','d']],['violet',['h','g','g']]], T4=pasRV(P2); verifieRV('Q2 C',D4,CH[2][1],PRI); verifieRV('Q2 A',D4,CH[0][1],[1,1]); verifieRV('Q2 B',D4,CH[1][1],[4,1]);
  const TT=124, LG=(n,t=TT)=>n*t+(n-1)*7+22, XG=(()=>{ const w=CH.map(([,F])=>LG(F.length)), e=(1184-w[0]-w[1]-w[2])/2; let x=46; return w.map(v=>{ const r=x+v/2; x+=v+e; return r; }); })(), YG=212;
  const FP2=CH.map(([,F],i)=>({type:'rectangle',x:XG[i],y:YG,t:LG(F.length),r:LG(F.length)/(TT+22),a:0})), O2={dirs:[-PI/2,-PI/2,-PI/2],r:33,ep:6}, DP=q=>q[0]===PRI[0]&&q[1]===PRI[1]?[34,0]:[0,0];
  /* une rangée de flèches ; lum = l'intensité de chacune */
  function rangeeRV(c,x,y,t,[k,F],{l=0,lum=[]}={}){ const w=LG(F.length,t), h=t+22; c.save(); c.save(); if(l>.02){ c.shadowColor=`rgba(255,170,0,${l})`; c.shadowBlur=36; } c.fillStyle=l>.02?'#fff3bf':'#eef3f9'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,20); c.fill(); c.restore(); c.strokeStyle=FC[k][1]; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,20); c.stroke(); F.forEach((d,i)=>tuileRV(c,x-w/2+11+t/2+i*(t+7),y,t*.96,d,k,{l:lum[i]||0})); c.restore(); }
  function scene2(c,T){ FD2(c); const rep=T>=r2, R=trajetRV(T,G2,D4,CH[2][1],T4,DP), [px,py]=centreRV(G2,PRI); let l=cq2.map(t=>lumGF(T,t,t+1.1)), lum=[], lp=lumGF(T,tPrise,tPrise+1.2), bra=0, plein=0, fV=0, fO=0;
    if(rep){ bra=passe(T,tHop-.05,tHop+.35); plein=passe(T,tBra-.1,tBra+.7); fV=lumGF(T,tVer-.2,tAvO-.2,.3,.3); fO=lumGF(T,tOra-.2,1e9,.3); lum=CH[2][1].map((_,k)=>allume(T,T4,k,.5)); l=[lumGF(T,tVer,tAvO-.2),lumGF(T,tOra),0]; lp=lumGF(T,tHop,tAvV-.3);
      CH[2][1].forEach((_,k)=>caseRV(c,G2,arriveeRV(D4,CH[2][1].slice(0,k+1)),allume(T,T4,k,.3)*.8)); filRV(c,R.fil,FC.violet[0],.6*(1-.88*Math.max(fV,fO)),22); }
    /* les deux autres chemins, en transparence, quand la voix en parle */
    const fant=(i,l0,t0)=>{ if(l0<=0) return; const [k,F]=CH[i], V=trajetRV(T,G2,D4,F,F.map((_,j)=>[t0+j*.42,t0+j*.42+.4])); filRV(c,V.fil,FC[k][0],.6*l0,22); robotRV(c,V.x,V.y,RR+4,{alpha:.5*l0,fatigue:1,pile:.1}); };
    fant(0,fV,tVer+.05); fant(1,fO,tOra+.15);
    /* « il manque une flèche » : la flèche vide, en pointillés */ const mq0=fV>0?lumGF(T,tMan)*fV:0;
    if(mq0>.02){ const [ax,ay]=centreRV(G2,[1,1]), k=1+.06*Math.sin(T*6); c.save(); c.globalAlpha*=mq0; c.translate(ax-114,ay-80); c.scale(-k,k); contourRV(c,96); c.fillStyle='#fff'; c.fill(); c.setLineDash([11,8]); c.lineJoin='round'; c.strokeStyle='#1b6e2d'; c.lineWidth=6; c.stroke(); c.restore(); }
    priseRV(c,px-70,py,88,lp); cableRV(c,R.x-40,px-64,py,bra);
    robotRV(c,R.x,R.y,RR+(rep?mel(4,-2,passe(T,...T4[2])):4),{reg:rep?R.reg:[0,0],fatigue:plein<.3?1:0,joie:plein>.3?1:0,pile:Math.max(.1,plein),halo:rep?lumGF(T,tBra,tAvV-.2):0});
    /* « plus de pile » : la pile vide, en grand, dans une bulle */
    if(!rep){ const z=zoom(T,tPile-.1,.4)*(1-passe(T,tPrise+.8,tPrise+1.1)), [x,y]=centreRV(G2,[3,0]); bulleRV(c,x+26,y,190,190,z,x-154,y,d=>{ d.globalAlpha*=.8+.2*Math.cos(T*5); pileRV(d,-4,0,120,.1); }); }
    CH.forEach((v,i)=>{ if(rep||T>=tQuelles+i*.18) rangeeRV(c,XG[i],YG,TT,v,{l:l[i],lum:i===2?lum:[]}); }); if(rep) eclatsRV(c,R.x,R.y,72,T,tBra); K.pastilles(c,T,1,FP2,O2); }

  /* ---------- 05 : une flèche et une case ; un doigt qui suit ; le robot sur sa prise ---------- */
  const P5=[590,40,1296,1000], GA={x:1150,y:452,s:270,n:2,p:1}, GB={x:1190,y:990,s:214,n:3,p:2}, XF=[718,892,1066], YF=700, F5=['h','d','d'], B5=[2,1]; verifieRV('05',[0,0],F5,B5);
  const FOND5=decorGF(c=>{ const [x,y,w,h]=P5; cadreRV(c,x,y,w,h,'#fffdf5'); c.strokeStyle='#bccbdc'; c.lineWidth=6; c.beginPath(); c.moveTo(x+60,506); c.lineTo(x+w-60,506); c.stroke(); solRV(c,GA); solRV(c,GB); },true);
  const T5a=[[tCA-.35,tCA+.3]], T5b=tA3.map((t,i)=>[t,Math.min(t+.5,i<2?tA3[i+1]-.02:t+.65)]);
  function appris(c,T){ FOND5(c); const A=trajetRV(T,GA,[0,0],['d'],T5a), B=trajetRV(T,GB,[0,0],F5,T5b,q=>q[0]===2&&q[1]===1?[-40,0]:[0,0]), ok=T>=tArr, [px,py]=centreRV(GB,B5);
    caseRV(c,GA,[1,0],lumGF(T,tCA,tSuis-.4)); filRV(c,A.fil,FIL,.5,22); tuileRV(c,862,317,230,'d','bleu',{l:lumGF(T,tFA,tSuis-.4)}); robotRV(c,A.x,A.y,88,{reg:A.reg,joie:A.fini?1:0});
    F5.forEach((_,k)=>caseRV(c,GB,arriveeRV([0,0],F5.slice(0,k+1)),allume(T,T5b,k,.3)*.8)); filRV(c,B.fil,FIL,.5,20); priseRV(c,px+62,py,78,lumGF(T,tBon)); F5.forEach((k,i)=>tuileRV(c,XF[i],YF,152,k,'bleu',{l:allume(T,T5b,i,.3)}));
    cableRV(c,B.x+30,px+56,py,ok?passe(T,tArr,tArr+.35):0,.8); robotRV(c,B.x,B.y,mel(66,52,B.i>=2?passe(T,...T5b[2]):0),{reg:B.reg,joie:ok?1:0,halo:lumGF(T,tBon)}); eclatsRV(c,B.x,B.y,64,T,tBon);
    /* le doigt : il se pose sur chaque flèche, l'une après l'autre */ if(T>=tSuis-.3&&T<tArr+.6){ let x=XF[0]; for(const i of [1,2]) x=mel(x,XF[i],passe(T,tA3[i]-.3,tA3[i])); doigtGF(c,x+4,YF+62+320*(1-passe(T,tSuis-.3,tSuis+.25)+passe(T,tArr,tArr+.6)),.92,PI/2,{cadre:[P5[0]+22,510,P5[2]-44,P5[1]+P5[3]-22-510]}); } }

  const plein=T=>{ if(T>=f) return TM.droite; if(T>=ap) return TM.appris; if(T>=q1) return TM.cache; if(T>=s1) return TM.cote; const u=passe(T,.02,1.35); return {...TM.droite,x:mel(2160,TM.droite.x,u),ry:mel(-1.1,TM.droite.ry,passe(T,.9,1.5))}; };
  function dessiner(T){ const c=K.fond; if(T>=f) finale(c,T); else if(T>=ap) appris(c,T); else if(T>=q2) scene2(c,T); else if(T>=q1) scene1(c,T); else if(T>=s2) suite(c,T); else if(T>=s1) une(c,T); else accroche(c,T); }

  /* les choix de la carte : les mêmes dessins */
  const image=(w,h,d)=>{ const cv=document.createElement('canvas'); cv.width=w*2; cv.height=h*2; const c=cv.getContext('2d'); c.scale(2,2); d(c); return `<img src="${cv.toDataURL()}" width="${w}" height="${h}" style="display:block">`; };
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:q2,choix:LIEU.map(([k],i)=>[image(330,222,c=>colisRV(c,165,111,176,k)),cq1[i]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:ap,choix:CH.map((v,i)=>[image(390,222,c=>rangeeRV(c,195,111,112,v)),cq2[i]])})];
  /* la miniature */
  const mini=(()=>{ const cv=document.createElement('canvas'); cv.width=2000; cv.height=1120; const c=cv.getContext('2d'); c.scale(2,2); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.fillStyle='#bccbdc'; c.fillRect(0,0,1000,560); const G={x:80,y:548,s:168,n:5,p:2}; solRV(c,G); F2.forEach((k,i)=>tuileRV(c,500+(i-1)*190,104,160,k,'bleu')); robotRV(c,...centreRV(G,[0,0]),70); [['bleu',[0,1]],['rouge',[2,1]],['jaune',[4,0]]].forEach(([k,q])=>colisRV(c,...centreRV(G,q),110,k,{ombre:true})); return cv.toDataURL(); })();
  miniPaysageGS(outils,s1+.5,`Où va le robot${NBSP}?<div style="margin-top:22px;line-height:0"><img src="${mini}" width="1000" height="560"></div>`);
  return { clips,FIN,titre:'Le robot du roboticien',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,ap]],f,plein,
      geste:(P,T,g)=>{ if(T>=ap){ g.pouce(); return true; } if(T>=s1&&T<q1){ g.ouvre(); P.mg.set(-1.12,2.42,.34); P.cg.set(-.86,1.78,.14); return true; } return false; }}) };
};
