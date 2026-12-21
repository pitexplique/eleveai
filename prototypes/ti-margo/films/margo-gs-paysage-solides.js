/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 37 : « Les boîtes de l'épicier » (micro gs_solide_decrire, avec de vrais objets), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-solides-paysage.json.
   Tout le film en PLEIN ÉCRAN : l'épicerie d'Omar, une grande planche en pente, puis un plateau de farine vu du dessus.
   Ce qui roule tourne vraiment (rotation = distance ÷ rayon) : la feuille de l'orange, la languette et les tomates de la conserve le montrent.
   Q1 : que mettre tout en bas de la tour ? A la boîte de biscuits, B l'orange, C la conserve couchée → A.
   Q2 : qui a laissé la trace carrée ? A la conserve, B le gros savon, C l'orange → B. Les traces ont exactement la taille des objets.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['solides']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':17.24,'01-pente':13.69,'02-conserve':10.985,'03-question':20.59,'03b-reponse':14.365,'04-trace':11.55,'05-question':19.12,'05b-reponse':15.495,'06-appris':8.39,'07-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-pente':1.4,'02-conserve':1.5,'03-question':10.4,'03b-reponse':1.8,'04-trace':1.5,'05-question':10.4,'05b-reponse':1.6,'06-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,s4,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tOmar=m0('Omar'), tEpi=m0('épicier'), tBoi=m0('boîtes'), tPaq=m0('paquets'), tFru=m0('fruits'), tOups=m0('Oups'), tTom=m0('tombée'), tRou=m0('roule'), tAuj=m0("Aujourd'hui");
  const m1=m('01-pente'), tHaut=m1('haut'), tPla=m1('planche'), tR1=m1('roule'), tBou=m1('boule'), tR2=m1('roule',2), tSens=m1('sens'), tRiz=m1('riz'), tPas=m1('roule',3), tPlat=m1('plat'), tCot=m1('côtés');
  const m2=m('02-conserve'), tCou=m2('couche'), tR3=m2('roule'), tMets=m2('mets'), tDeb=m2('debout'), tPlus=m2('plus'), tCob=m2('côté'), tDeux=m2('deux'), tG=tMets-.2;
  const mq=m('03-question'), tTour=mq('tour'), tBas=mq('bas'), cq1=[mq('biscuits'),mq("l'orange"),mq('conserve')];
  const mr=m('03b-reponse'), tBis=mr('biscuits'), tPl=mr('plate'), tTo=mr('tour'), tTient=mr('tient'), tOrR=mr("L'orange"), tRoR=mr('roule',2), tCoR=mr('conserve'), tRoC=mr('roule',3), tCoC=mr('couchée'), tPat=mr('Patatras');
  const mt=m('04-trace'), tApp=mt("j'appuie"), tBout=mt('bout'), tSou=mt('soulève'), tTra=mt('trace'), tReg=mt('Regarde'), tDis=mt('disque');
  const mq2=m('05-question'), tTrQ=mq2('trace'), tCaQ=mq2('carré'), cq2=[mq2('conserve'),mq2('savon'),mq2("l'orange")];
  const ms=m('05b-reponse'), tSav=ms('savon'), tCub=ms('cube'), tPos=ms('pose'), tLai=ms('laisse'), tCar=ms('carré'), tTou=ms('tourne'), tEnc=ms('encore'), tCa2=ms('carré',2), tCoS=ms('conserve'), tLa2=ms('laisse',2), tDi2=ms('disque'), tOrS=ms("l'orange"), tRoS=ms('roule');
  const mA=m('06-appris'), tBoA=mA('boule'), tRoA=mA('roule'), tSeA=mA('sens'), tPlA=mA('plat'), tEmp=mA("l'empiler");
  const finTitre=tOmar-.25;
  const passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, ptM=(a,b,u)=>[mel(a[0],b[0],u),mel(a[1],b[1],u)], courbe=(A,B,C,u)=>[0,1].map(i=>(1-u)*(1-u)*A[i]+2*u*(1-u)*B[i]+u*u*C[i]);

  /* ---------- de vrais objets : un petit dessin en volume (suffixe EP) ----------
     Un objet = son centre et trois directions à l'écran (U, V, W, dans le bon ordre) ; versNous dit quelles faces on voit. */
  const croix=(a,b)=>a[0]*b[1]-a[1]*b[0], plus=(p,...L)=>L.reduce((q,[v,k])=>[q[0]+v[0]*k,q[1]+v[1]*k],p), melV=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
  const versNous=(U,V,W)=>[-croix(V,W),-croix(W,U),-croix(U,V)];
  const chemin=(c,P)=>{ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); };
  function enveloppe(P){ const Q=[...P].sort((a,b)=>a[0]-b[0]||a[1]-b[1]), demi=L=>{ const H=[]; for(const p of L){ while(H.length>1&&croix([H[H.length-1][0]-H[H.length-2][0],H[H.length-1][1]-H[H.length-2][1]],[p[0]-H[H.length-1][0],p[1]-H[H.length-1][1]])<=0) H.pop(); H.push(p); } H.pop(); return H; }; return [...demi(Q),...demi(Q.reverse())]; }
  const haloEP=(c,x,y,rx,ry,l)=>{ if(l<=.02) return; c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.45,0,0,1); g.addColorStop(0,`rgba(255,196,0,${.95*l})`); g.addColorStop(.55,`rgba(255,212,59,${.6*l})`); g.addColorStop(1,'rgba(255,224,102,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); };
  const ombreEP=(c,x,y,rx,ry=12,al=.3)=>{ if(rx<=0||al<=0) return; c.save(); c.fillStyle=`rgba(40,20,5,${al})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.restore(); };
  /* une image de la carte ou de la miniature : le même dessin que dans le film */
  const imageEP=(w,h,peindre)=>{ const cv=document.createElement('canvas'); cv.width=w*2; cv.height=h*2; const d=cv.getContext('2d'); d.scale(2,2); peindre(d); return cv.toDataURL(); };
  /* La boîte de conserve : O = le centre d'un bout, W = la direction de l'autre bout ; tourne = de combien elle a roulé (la languette et les tomates tournent avec elle).
     or = {cote, bouts} : ce qui s'allume. */
  function conserveEP(c,O,U,V,W,{r,h,tourne=0,ep=5,or={}}={}){ const N=versNous(U,V,W), f0=Math.atan2(N[1],N[0]), pt=(f,z,k=1)=>plus(O,[U,r*k*Math.cos(f)],[V,r*k*Math.sin(f)],[W,h*z]);
    const bande=(z0,z1,a=-PI/2,b=PI/2)=>{ const P=[]; for(let i=0;i<=20;i++) P.push(pt(f0+a+(b-a)*i/20,z0)); for(let i=20;i>=0;i--) P.push(pt(f0+a+(b-a)*i/20,z1)); chemin(c,P); };
    c.save(); c.lineJoin='round'; const F=(k,...a)=>{ c.fillStyle=k; bande(...a); c.fill(); }; F('#ced4da',0,1); F('#e03131',.09,.91); F('#fff3d6',.24,.76);
    const borne=f=>{ let d=(f-f0)%(2*PI); if(d>PI) d-=2*PI; if(d<-PI) d+=2*PI; return d; }, tache=(f,z,rx,rz,k)=>{ const d=borne(f); if(Math.abs(d)>PI/2+rx) return; const P=[]; for(let i=0;i<24;i++){ const a=i*PI/12; P.push(pt(f0+Math.max(-PI/2,Math.min(PI/2,d+rx*Math.cos(a))),z+rz*Math.sin(a))); } c.fillStyle=k; chemin(c,P); c.fill(); };
    for(let i=0;i<3;i++){ const f=tourne+PI/2*3+i*2*PI/3, q=.2*h/r; tache(f,.49,q,.2,'#e8291c'); tache(f-.4*q,.56,.24*q,.045,'#ff8f80'); tache(f,.68,.5*q,.04,'#2f9e44'); tache(f,.72,.12*q,.05,'#2f9e44'); }
    for(let i=0;i<14;i++){ const a=-PI/2+i*PI/14, s=Math.sin(a+PI/28); c.fillStyle=s>0?`rgba(60,10,10,${.3*s*s})`:`rgba(60,10,10,${.2*s*s})`; bande(0,1,a,a+PI/14+.01); c.fill(); }
    c.fillStyle='rgba(255,255,255,.3)'; bande(.02,.98,-.62,-.38); c.fill();
    if(or.cote>0){ c.fillStyle=`rgba(255,212,59,${.62*or.cote})`; bande(0,1,-PI/2,-PI/2+PI*Math.min(1,or.cote)); c.fill(); }
    const rond=(z,k)=>Array.from({length:48},(_,i)=>pt(i*PI/24,z,k)); c.strokeStyle='#4a1d1d'; c.lineWidth=ep; chemin(c,enveloppe([...rond(0,1),...rond(1,1)])); c.stroke();
    const z=N[2]>0?1:0, q=(a,b)=>{ const t=tourne, x=a*Math.cos(t)-b*Math.sin(t), y=a*Math.sin(t)+b*Math.cos(t); return plus(O,[U,r*x],[V,r*y],[W,h*z]); }, cercle=(x,y,a,b)=>Array.from({length:28},(_,i)=>q(x+a*Math.cos(i*PI/14),y+b*Math.sin(i*PI/14)));
    c.fillStyle='#e3e8ec'; chemin(c,rond(z,1)); c.fill(); c.stroke(); c.lineWidth=ep*.7; c.strokeStyle='#8d979f'; c.fillStyle='#cfd6db'; chemin(c,rond(z,.84)); c.fill(); c.stroke(); c.fillStyle='#dfe5e9'; chemin(c,rond(z,.74)); c.fill();
    c.fillStyle='#8d979f'; c.strokeStyle='#5c656c'; c.lineWidth=ep*.6; chemin(c,cercle(0,.4,.24,.3)); c.fill(); c.stroke(); c.fillStyle='#dfe5e9'; chemin(c,cercle(0,.45,.13,.16)); c.fill(); c.stroke(); c.fillStyle='#8d979f'; chemin(c,cercle(0,.02,.13,.13)); c.fill(); c.stroke();
    if(or.bouts>0){ c.save(); c.shadowColor=`rgba(255,136,0,${or.bouts})`; c.shadowBlur=26; c.fillStyle=`rgba(255,212,59,${.6*or.bouts})`; chemin(c,rond(z,1)); c.fill(); for(const [k,w] of [['#e8590c',ep*3.2],['#ffe34d',ep*2]]){ c.strokeStyle=k; c.lineWidth=w*or.bouts; chemin(c,rond(z,1)); c.stroke(); const P=[]; for(let i=0;i<=20;i++) P.push(pt(f0-PI/2+PI*i/20,1-z)); c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); c.shadowBlur=0; } c.restore(); }
    c.restore(); }
  /* Une boîte : O = son centre, A (à droite), B (en haut), C (vers nous) = ses demi-côtés à l'écran ; faces = {a, b, c} : [couleur, dessin(c) dans le carré -1 → 1] */
  function boiteEP(c,O,A,B,C,faces,{bord='#343a40',ep=5}={}){ const N=versNous(A,B,C), ax={a:A,b:B,c:C}; c.save(); c.lineJoin='round'; ['a','b','c'].forEach((n,i)=>{ const s=Math.sign(N[i]); if(Math.abs(N[i])<1e-6) return; const o=plus(O,[ax[n],s]), [X,Y]=n==='a'?[plus([0,0],[C,-s]),B]:n==='b'?[A,plus([0,0],[C,-s])]:[plus([0,0],[A,s]),B], [f,d]=faces[n];
      const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>plus(o,[X,u],[Y,v])); c.fillStyle=f; chemin(c,P); c.fill(); if(d){ c.save(); chemin(c,P); c.clip(); c.transform(X[0],X[1],-Y[0],-Y[1],o[0],o[1]); d(c); c.restore(); } c.strokeStyle=bord; c.lineWidth=ep; chemin(c,P); c.stroke(); }); c.restore(); }
  /* L'orange : (x, y) = son centre ; a = de combien elle a tourné (la feuille le montre) */
  function orangeEP(c,x,y,r,a=0,ep=5){ c.save(); c.translate(x,y); const g=c.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r); g.addColorStop(0,'#ffc078'); g.addColorStop(.45,'#ff922b'); g.addColorStop(1,'#f06a00'); c.fillStyle=g; c.strokeStyle='#a84300'; c.lineWidth=ep; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.save(); c.rotate(a); c.fillStyle='rgba(190,70,0,.5)'; for(let k=0;k<26;k++){ const d=r*.88*Math.sqrt((k+.5)/26), t=k*2.4; c.beginPath(); c.arc(d*Math.cos(t),d*Math.sin(t),r*.024,0,7); c.fill(); }
    c.fillStyle='#40a047'; c.strokeStyle='#1b5e20'; c.lineWidth=ep*.7; c.beginPath(); c.moveTo(0,-r*.62); c.bezierCurveTo(r*.1,-r*.98,r*.5,-r*.86,r*.62,-r*.5); c.bezierCurveTo(r*.36,-r*.42,r*.12,-r*.44,0,-r*.62); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(r*.04,-r*.62); c.quadraticCurveTo(r*.3,-r*.7,r*.55,-r*.53); c.stroke(); c.fillStyle='#5c3a12'; c.beginPath(); c.arc(-r*.02,-r*.64,r*.09,0,7); c.fill(); c.restore();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-r*.45,-r*.5,r*.2,r*.12,-.7,0,7); c.fill(); c.restore(); }
  /* ---------- les boîtes de la tour, la boîte de biscuits, le paquet de riz ---------- */
  const FOND_=[.6,-.36];                                             /* une direction : vers le fond */
  const etoile=(c,n,R,r,k)=>{ c.fillStyle=k; c.beginPath(); for(let i=0;i<2*n;i++){ const a=i*PI/n-PI/2, d=i%2?r:R; c.lineTo(d*Math.cos(a),d*Math.sin(a)); } c.closePath(); c.fill(); };
  const rondC=(c,x,y,rx,ry,k)=>{ c.fillStyle=k; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); };
  /* un dessin d'étiquette sans déformation : dans un repère en pixels */
  const net=(w,h,d)=>c=>{ c.save(); c.scale(1/w,1/h); d(c); c.restore(); };
  const biscuit=(c,x,y,r)=>{ rondC(c,x,y,r,r,'#8a4b14'); rondC(c,x,y,r*.88,r*.88,'#e8a552'); for(const [u,v] of [[-.4,-.3],[.3,-.45],[.45,.25],[-.1,.1],[-.35,.5],[.12,.58]]) rondC(c,x+u*r,y+v*r,r*.15,r*.15,'#5c2e0a'); };
  const BIS=[132,46];
  /* (x, y) = le milieu du bas de la face avant */
  function biscuitsEP(c,x,y,k=1){ const [w,h]=BIS, C=[-15*k,9*k]; boiteEP(c,[x-C[0],y-h*k-C[1]],[w*k,0],[0,-h*k],C,{c:['#3b5bdb',net(w,h,d=>{ d.fillStyle='#ffe8b0'; d.fillRect(-w+14,-h+30,2*w-28,2*h-42); for(const i of [-1,0,1]) biscuit(d,i*74,9,25); d.fillStyle='#2b44a8'; d.fillRect(-w,-h,2*w,20); d.fillStyle='rgba(255,255,255,.35)'; d.fillRect(-w,-h+3,2*w,5); })],b:['#5c7cfa'],a:['#2b44a8']},{bord:'#182a6e',ep:5*Math.max(.8,k)}); }
  const PIECE=[[75,42,'#ffd43b','#e6b400','#7a5200',c=>etoile(c,8,29,15,'#e8590c')],[59,38,'#ff8fc0','#e0609a','#8f1547',c=>{ for(let i=0;i<5;i++) rondC(c,15*Math.cos(i*1.257-1.57),15*Math.sin(i*1.257-1.57),11,11,'#fff'); rondC(c,0,0,9,9,'#ffd43b'); }],[42,33,'#69db7c','#37b24d','#145222',c=>{ c.save(); c.rotate(-.6); rondC(c,0,0,24,12,'#17692c'); c.strokeStyle='#b2f2bb'; c.lineWidth=3; c.beginPath(); c.moveTo(-20,0); c.lineTo(20,0); c.stroke(); c.restore(); }]];
  /* la pièce k de la tour : (x, y) = le milieu du bas de sa face avant, a = son angle */
  function pieceEP(c,k,x,y,a=0,z=1){ const [w0,h0,f,f2,b,d]=PIECE[k], w=w0*z, h=h0*z, C=[-13*z,8*z], co=Math.cos(a), si=Math.sin(a), A=[w*co,w*si], B=[h*si,-h*co]; boiteEP(c,plus([x,y],[B,1],[C,-1]),A,B,C,{c:[f,net(w0,h0,d)],b:[f2],a:[f2]},{bord:b,ep:5*Math.max(.75,z)}); }
  /* la tour : les n premières pièces, posées en (x, y), penchées de a */
  function tourEP(c,x,y,a=0,n=3,z=1){ let p=[x,y]; for(let k=0;k<n;k++){ pieceEP(c,k,...p,a,z); const h=2*PIECE[k][1]*z; p=[p[0]+h*Math.sin(a),p[1]-h*Math.cos(a)]; } }
  const HTOUR=226;
  /* le paquet de riz, à plat : (x, y) = le milieu du bas de la face avant, a = la pente */
  const RIZ=[112,56];
  function rizEP(c,x,y,a,{k=1,cotes=null}={}){ const [w,h]=[RIZ[0]*k,RIZ[1]*k], C=[-36*k,21.6*k], co=Math.cos(a), si=Math.sin(a), A=[w*co,w*si], B=[h*si,-h*co]; const O=plus([x,y],[B,1],[C,-1]);
    boiteEP(c,O,A,B,C,{c:['#74c0fc',net(...RIZ,d=>{ d.fillStyle='#1c7ed6'; d.fillRect(-RIZ[0],-RIZ[1],2*RIZ[0],16); d.fillRect(-RIZ[0],RIZ[1]-14,2*RIZ[0],14); d.fillStyle='#fffdf2'; d.strokeStyle='#1c5fa8'; d.lineWidth=4; d.beginPath(); d.roundRect(-96,-32,112,66,16); d.fill(); d.stroke(); d.strokeStyle='#cdbf96'; d.lineWidth=4; d.lineCap='round'; for(let i=0;i<34;i++){ const u=-84+(i*37)%92, v=-22+(i*17)%48, t=i*1.9; d.beginPath(); d.moveTo(u-4*Math.cos(t),v-4*Math.sin(t)); d.lineTo(u+4*Math.cos(t),v+4*Math.sin(t)); d.stroke(); }
      /* le bol de riz */ d.fillStyle='#fff'; d.beginPath(); d.arc(62,4,27,PI,0); d.fill(); d.fillStyle='#e03131'; d.beginPath(); d.moveTo(30,4); d.lineTo(94,4); d.quadraticCurveTo(90,34,74,34); d.lineTo(50,34); d.quadraticCurveTo(34,34,30,4); d.fill(); })],b:['#a5d8ff',d=>{ d.fillStyle='rgba(28,126,214,.5)'; d.fillRect(-1,-.12,2,.24); }],a:['#4dabf7']},{bord:'#0b4a8f',ep:5*k});
    if(cotes) formeGF(c,{type:'rectangle',x:x+B[0],y:y+B[1],t:2*w,r:w/h,a},{coul:'rgba(0,0,0,0)',bord:'rgba(0,0,0,0)',ep:9,cotes}); }

  /* ---------- le gros savon : un cube de vrai savon, une image gravée sur chaque face ---------- */
  const grave=d=>c=>{ c.save(); c.translate(.025,.03); d(c,'rgba(255,255,255,.55)'); c.restore(); d(c,'#5f8a3f'); };
  const FLEUR=grave((c,k)=>{ for(let i=0;i<6;i++){ c.save(); c.rotate(i*PI/3); rondC(c,0,-.36,.13,.21,k); c.restore(); } rondC(c,0,0,.12,.12,k); });
  const FEUILLE=grave((c,k)=>{ c.strokeStyle=k; c.lineWidth=.06; c.lineCap='round'; c.beginPath(); c.moveTo(-.5,.5); c.quadraticCurveTo(0,.1,.5,-.5); c.stroke(); for(const [u,v,a] of [[-.32,.02,-1.5],[-.02,-.26,-1.5],[.02,.38,0],[.32,.08,0],[.42,-.42,-.78]]){ c.save(); c.translate(u,v); c.rotate(a); rondC(c,.1,0,.2,.09,k); c.restore(); } });
  const GOUTTE=grave((c,k)=>{ for(const [u,v,s] of [[0,-.1,1],[-.42,.3,.55],[.42,.3,.55]]){ c.save(); c.translate(u,v); c.scale(s,s); c.fillStyle=k; c.beginPath(); c.moveTo(0,-.5); c.bezierCurveTo(.1,-.2,.32,-.02,.32,.2); c.arc(0,.2,.32,0,PI); c.bezierCurveTo(-.32,-.02,-.1,-.2,0,-.5); c.fill(); c.restore(); } });
  const savonEP=(c,O,A,B,C)=>boiteEP(c,O,A,B,C,{a:['#9cc97c',FEUILLE],b:['#aed68f',GOUTTE],c:['#c5e6a8',FLEUR]},{bord:'#4a7330',ep:6});
  const bulleS=(c,x,y,r)=>{ c.save(); c.fillStyle='rgba(232,247,255,.85)'; c.strokeStyle='#8fbfdc'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.22,0,7); c.fill(); c.restore(); };
  const mousse=(c,x,y,k=1)=>{ for(const [u,v,r] of [[-118,-12,15],[-94,-7,10],[-134,-6,8],[108,-13,17],[132,-8,11],[88,-6,8],[-20,-4,8],[22,-5,10]]) bulleS(c,x+u*k,y+v*k,r*k); };

  /* ---------- Omar ---------- (x, y) = le milieu de sa taille, derrière le comptoir ; les bras à part : main = où va la main */
  const PEAU_O=['#c98a52','#7a4a1c'];
  function omar(c,T,x,y,s,{parle=false,oups=0}={}){ const h=parle?3*Math.sin(T*7):0; c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineWidth=4;
    c.fillStyle='#fff3d6'; c.strokeStyle='#8a6a2a'; c.beginPath(); c.moveTo(-46,-186); c.quadraticCurveTo(0,-206,46,-186); c.lineTo(62,20); c.lineTo(-62,20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3f78'; c.beginPath(); c.moveTo(-30,-138); c.lineTo(30,-138); c.lineTo(36,-84); c.lineTo(62,-66); c.lineTo(64,20); c.lineTo(-64,20); c.lineTo(-62,-66); c.lineTo(-36,-84); c.closePath(); c.fill(); c.stroke(); c.lineWidth=9; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*26,-136); c.lineTo(g*30,-190); c.stroke(); }
    c.fillStyle='#4dabf7'; c.lineWidth=4; c.beginPath(); c.roundRect(-26,-72,52,40,8); c.fill(); c.stroke();
    c.translate(0,h-4*oups); c.fillStyle=PEAU_O[0]; c.strokeStyle=PEAU_O[1]; c.beginPath(); c.roundRect(-14,-208,28,24,6); c.fill(); for(const g of [-1,1]){ c.beginPath(); c.arc(g*46,-242,10,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,-246,46,49,0,0,7); c.fill(); c.stroke();
    /* les cheveux, la moustache */ c.fillStyle='#2b2320'; c.beginPath(); c.moveTo(-47,-246); c.bezierCurveTo(-58,-316,58,-316,47,-246); c.quadraticCurveTo(40,-272,20,-276); c.quadraticCurveTo(-24,-280,-38,-268); c.quadraticCurveTo(-44,-260,-47,-246); c.closePath(); c.fill();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*16,-250,6.5+2*oups,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*16+2.5,-253,2.4,0,7); c.fill(); }
    c.strokeStyle='#2b2320'; c.lineWidth=4; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*8,-266-5*oups); c.quadraticCurveTo(g*16,-271-7*oups,g*25,-264-5*oups); c.stroke(); }
    c.fillStyle='rgba(240,90,60,.35)'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*30,-232,8,0,7); c.fill(); }
    const o=Math.max(oups,parle?.35+.4*Math.abs(Math.sin(T*9)):0); c.fillStyle='#7a1f1f'; if(o>0){ c.beginPath(); c.ellipse(0,-213,9+3*oups,3+9*o,0,0,7); c.fill(); } else { c.strokeStyle='#7a1f1f'; c.lineWidth=4; c.beginPath(); c.arc(0,-226,15,.4,PI-.4); c.stroke(); }
    c.fillStyle='#2b2320'; c.beginPath(); c.moveTo(0,-231); c.bezierCurveTo(-12,-238,-25,-228,-28,-220); c.quadraticCurveTo(-14,-218,0,-224); c.quadraticCurveTo(14,-218,28,-220); c.bezierCurveTo(25,-228,12,-238,0,-231); c.fill(); c.fillStyle='#b5743c'; c.beginPath(); c.ellipse(0,-237,8,6,0,0,7); c.fill(); c.restore(); }
  function brasO(c,x,y,s,g,[hx,hy],tendu=false){ const ex=x+g*44*s, ey=y-168*s, L=Math.hypot(hx-ex,hy-ey), plie=Math.min(66*s,Math.max(14,110*s-L*.35)), cx=Array.isArray(tendu)?tendu[0]:tendu?mel(ex,hx,.62):(ex+hx)/2+g*plie, cy=Array.isArray(tendu)?tendu[1]:tendu?Math.max(ey,hy)+44:(ey+hy)/2+plie*.5; c.save(); c.lineCap='round'; c.lineJoin='round'; const tr=(k,w,u0,u1)=>{ c.strokeStyle=k; c.lineWidth=w*s; c.beginPath(); for(let i=0;i<=16;i++){ const u=u0+(u1-u0)*i/16, p=courbe([ex,ey],[cx,cy],[hx,hy],u); i?c.lineTo(...p):c.moveTo(...p); } c.stroke(); };
    tr(PEAU_O[1],23,.55,1); tr(PEAU_O[0],16,.55,1); tr('#8a6a2a',33,0,.62); tr('#fff3d6',26,0,.62); c.fillStyle=PEAU_O[0]; c.strokeStyle=PEAU_O[1]; c.lineWidth=4; c.beginPath(); c.arc(hx,hy,16*s,0,7); c.fill(); c.stroke(); c.restore(); }
  const reposO=(x,y,s,g)=>[x+g*70*s,y-14];

  /* ---------- l'épicerie ---------- */
  const OX=1590, OY=645, OS=1.3, FAC=[[1,0],[0,-.26],[0,-.965]];     /* FAC : un objet debout, vu de face */
  const canEP=(c,x,y,r,h,o={})=>conserveEP(c,[x,y-.26*r],FAC[0],FAC[1],FAC[2],{r,h,...o});
  function bocal(c,x,y,k,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineWidth=4; c.strokeStyle='#6b5a4a'; c.fillStyle=k; c.beginPath(); c.roundRect(-26,-70,52,70,12); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(-18,-60,9,48); c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-24,-86,48,18,5); c.fill(); c.stroke(); c.restore(); }
  function paquet(c,x,y,k,k2,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineWidth=4; c.strokeStyle='#5a4632'; c.fillStyle=k; c.beginPath(); c.moveTo(-34,0); c.lineTo(-38,-84); c.lineTo(-30,-108); c.lineTo(30,-108); c.lineTo(38,-84); c.lineTo(34,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-37,-86); c.lineTo(37,-86); c.stroke(); rondC(c,0,-42,23,23,'#fff'); c.translate(0,-42); etoile(c,6,17,9,k2); c.restore(); }
  function carton(c,x,y,w,h,k,k2){ c.save(); c.lineWidth=4; c.strokeStyle='#5a4632'; c.fillStyle=k; c.beginPath(); c.rect(x-w/2,y-h,w,h); c.fill(); c.stroke(); c.fillStyle=k2; c.fillRect(x-w/2+2,y-h*.36,w-4,h*.16); rondC(c,x,y-h*.66,h*.16,h*.16,k2); c.restore(); }
  const cagette=(c,x,y,w,h)=>{ c.save(); c.fillStyle='#e3b778'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.rect(x-w/2,y-h,w,h); c.fill(); c.stroke(); c.lineWidth=4; for(const u of [1/3,2/3]){ c.beginPath(); c.moveTo(x-w/2,y-h*u); c.lineTo(x+w/2,y-h*u); c.stroke(); } c.fillStyle='#cf9d5a'; for(const g of [-1,1]){ c.beginPath(); c.rect(x+g*(w/2-13)-13,y-h,26,h); c.fill(); c.stroke(); } c.restore(); };
  const pomme=(c,x,y,r,k,b)=>{ c.fillStyle=k; c.strokeStyle=b; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.2,0,7); c.fill(); c.strokeStyle='#5c3a12'; c.beginPath(); c.moveTo(x,y-r*.75); c.lineTo(x+4,y-r*1.25); c.stroke(); };
  const ET=[196,398];                                               /* les deux étagères */
  function mur(c,y1){ const g=c.createLinearGradient(0,0,0,y1); g.addColorStop(0,'#fdf3dc'); g.addColorStop(1,'#f7e2b8'); c.fillStyle=g; c.fillRect(0,0,1920,y1); c.fillStyle='rgba(214,170,98,.16)'; for(let x=0;x<1920;x+=96) c.fillRect(x,0,48,y1); }
  function etageres(c){ for(const y of ET){ c.fillStyle='rgba(120,70,20,.22)'; c.fillRect(0,y+22,1920,14); c.fillStyle='#c08a4e'; c.strokeStyle='#7a4a22'; c.lineWidth=5; c.beginPath(); c.rect(-10,y,1940,24); c.fill(); c.stroke(); } }
  function garnir(c){ /* les côtés ; le milieu, qui s'allume, est dessiné à part */
    let y=ET[0]; bocal(c,40,y,'#ffd43b'); bocal(c,106,y,'#ff8787'); bocal(c,172,y,'#b2f2bb'); carton(c,262,y,84,104,'#ffa94d','#fff3d6'); canEP(c,352,y,34,84);
    for(const [x,k,q] of [[1330,'#ffd43b','#e8590c'],[1418,'#74c0fc','#1c5fa8']]) paquet(c,x,y,k,q); bocal(c,1500,y,'#ff8787'); bocal(c,1566,y,'#ffd43b'); bocal(c,1632,y,'#b2f2bb'); carton(c,1725,y,88,110,'#69db7c','#fff3d6'); canEP(c,1818,y,34,84); canEP(c,1892,y,34,84);
    y=ET[1]; carton(c,52,y,82,100,'#ff8fc0','#fff3d6'); paquet(c,140,y,'#69db7c','#17692c'); bocal(c,216,y,'#ffd43b'); bocal(c,282,y,'#ff8787'); canEP(c,364,y,34,84);
    bocal(c,1290,y,'#b2f2bb'); bocal(c,1356,y,'#ffd43b'); bocal(c,1422,y,'#ff8787'); carton(c,1750,y,80,100,'#ffd43b','#e8590c'); paquet(c,1838,y,'#ff8fc0','#8f1547'); bocal(c,1905,y,'#b2f2bb'); }
  const boites=(c)=>{ const y=ET[0]; biscuitsEP(c,545,y,.72); canEP(c,692,y,36,92); carton(c,782,y,86,112,'#4dabf7','#fff3d6'); };
  const paquets=(c)=>{ const y=ET[0]; paquet(c,920,y,'#ff8787','#8f1111',1.1); paquet(c,1015,y,'#ffd43b','#e8590c',1.1); paquet(c,1110,y,'#69db7c','#17692c',1.1); paquet(c,1205,y,'#74c0fc','#1c5fa8',1.1); };
  const FR=[640,960];                                               /* les cagettes d'oranges, de pommes */
  const fruits=(c,reste)=>{ const y=ET[1]; for(const [u,v] of [[-60,-86],[0,-90],[60,-86]]) orangeEP(c,FR[0]+u,y+v,34,u,4); orangeEP(c,FR[0]-30,y-116,34,1,4); if(reste) orangeEP(c,FR[0]+36,y-118,34,2.2,4); cagette(c,FR[0],y,210,76); for(const [u,v] of [[-60,-86],[0,-88],[60,-86],[-30,-116],[30,-116]]) pomme(c,FR[1]+u,y+v,33,'#f03e3e','#8f1111'); cagette(c,FR[1],y,210,76); };
  const sol=(c,y0)=>{ c.fillStyle='#d9a56b'; c.fillRect(0,y0,1920,1080-y0); c.save(); c.beginPath(); c.rect(0,y0,1920,1080-y0); c.clip(); for(let i=0;i<4;i++){ const a=y0+(1080-y0)*[0,.17,.42,.74][i], b=y0+(1080-y0)*[.17,.42,.74,1.1][i]; for(let k=-14;k<14;k++) if((k+i)%2){ const q=(y)=>.62+.75*(y-y0)/(1080-y0); c.fillStyle='#e7bd87'; c.beginPath(); c.moveTo(960+k*150*q(a),a); c.lineTo(960+(k+1)*150*q(a),a); c.lineTo(960+(k+1)*150*q(b),b); c.lineTo(960+k*150*q(b),b); c.closePath(); c.fill(); } } c.fillStyle='#a8743f'; c.fillRect(0,y0-20,1920,22); c.restore(); c.fillStyle='#b98048'; c.fillRect(0,y0-26,1920,28); };
  const SOL0=770, MUR=decorGF(c=>{ mur(c,SOL0); etageres(c); garnir(c); sol(c,SOL0); },true);
  /* la caisse de fruits par terre, à droite : ce qui roule s'arrête contre elle */
  const COMPT=decorGF(c=>{ c.fillStyle='#b5763a'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.rect(1262,OY+34,700,190); c.fill(); c.stroke(); c.lineWidth=4; for(let x=1345;x<1920;x+=88){ c.beginPath(); c.moveTo(x,OY+34); c.lineTo(x,OY+224); c.stroke(); } c.fillStyle='#dba566'; c.lineWidth=6; c.beginPath(); c.moveTo(1262,OY); c.lineTo(1940,OY); c.lineTo(1940,OY+38); c.lineTo(1236,OY+38); c.closePath(); c.fill(); c.stroke(); },true);

  /* ---------- la planche en pente ---------- le bord avant va de PA à PB ; PRO = sa profondeur */
  const PA=[420,505], PB=[1430,935], PRO=[122,-73], AL=Math.atan2(PB[1]-PA[1],PB[0]-PA[0]), UA=[Math.cos(AL),Math.sin(AL)], NA=[Math.sin(AL),-Math.cos(AL)];
  const surP=(x,q)=>{ const u=(x-PA[0])/(PB[0]-PA[0]); return [mel(PA[0],PB[0],u)+q*PRO[0],mel(PA[1],PB[1],u)+q*PRO[1]]; };   /* le point de la planche au-dessus de l'abscisse x du bord, à la profondeur q (0 → 1) */
  const PLANCHE=decorGF(c=>{ /* la pile de caisses qui la porte */ ombreEP(c,385,945,140,16); for(const y of [942,814,686]) { c.fillStyle='#8f6231'; c.strokeStyle='#5c3a18'; c.lineWidth=5; const h=128; chemin(c,[[292,y-h],[352,y-h-36],[532,y-h-36],[532,y-36],[472,y]]); c.fill(); c.stroke(); cagette(c,382,y,180,h); }
    ombreEP(c,1300,948,170,14,.22); const q=[PA,PB,plus(PB,[PRO,1]),plus(PA,[PRO,1])], bas=[[PA[0]-NA[0]*28,PA[1]-NA[1]*28]]; const g=c.createLinearGradient(PA[0],PA[1],PB[0],PB[1]); g.addColorStop(0,'#f0c98d'); g.addColorStop(1,'#e2b06c'); c.lineJoin='round'; c.fillStyle='#b5763a'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; chemin(c,[PA,PB,[PB[0]-62,PB[1]],bas[0]]); c.fill(); c.stroke(); c.fillStyle=g; chemin(c,q); c.fill(); c.stroke();
    c.strokeStyle='rgba(140,85,30,.45)'; c.lineWidth=4; for(const [a,b,v] of [[470,760,.3],[700,1180,.62],[900,1360,.24],[520,700,.8],[1130,1390,.82]]){ c.beginPath(); c.moveTo(...surP(a,v)); const w=surP((a+b)/2,v+.05); c.quadraticCurveTo(...w,...surP(b,v)); c.stroke(); } },true);
  /* le chemin du centre d'un objet rond de rayon r, posé à la profondeur q : la pente, puis le sol. d = la distance parcourue → {x, y, a} */
  function route(r,x0,q){ const p0=surP(x0,q), c0=[p0[0]+NA[0]*r,p0[1]+NA[1]*r], ys=PB[1]+q*PRO[1]-r, L=(ys-c0[1])/UA[1]; return d=>d<L?{x:c0[0]+UA[0]*d,y:c0[1]+UA[1]*d,a:d/r,s:0}:{x:c0[0]+UA[0]*L+d-L,y:ys,a:d/r,s:1}; }
  const ombreR=(c,p,r)=>{ c.save(); c.translate(p.x+(p.s?0:-NA[0]*r),p.y+(p.s?r:-NA[1]*r)); if(!p.s) c.rotate(AL); ombreEP(c,14,2,r*.72,11,.28); c.restore(); };
  const TIENT=[OX,OY];
  /* toute l'épicerie ; lum = ce qui s'allume sur les étagères */
  function shop(c,T,{lB=0,lP=0,lF=0,reste=false,parle=false,salue=0,tour=false}={}){ MUR(c); const gr=(l,x,y,rx,ry,d)=>{ haloEP(c,x,y,rx,ry,l); if(l>.02){ c.save(); const k=1+.06*l; c.translate(x,ET[y<250?0:1]); c.scale(k,k); c.translate(-x,-ET[y<250?0:1]); d(c); c.restore(); } else d(c); };
    gr(lB,650,136,270,125,boites); gr(lP,1062,136,260,125,paquets); for(const x of FR) haloEP(c,x,ET[1]-66,176,132,lF); gr(lF>.02?lF:0,800,336,1,1,d=>fruits(d,reste));
    omar(c,T,OX,OY+20,OS,{parle}); COMPT(c); brasO(c,OX,OY+20,OS,-1,[OX-92,OY+2]); brasO(c,OX,OY+20,OS,1,ptM([OX+92,OY+2],[OX+142+16*Math.sin(T*9),OY-246],salue),[OX+147+18*salue,OY-62]);
    if(tour){ biscuitsEP(c,1392,OY+18,.8); tourEP(c,1392,OY+18-92*.8,0,3,.8); }
    cagette(c,1868,945,120,96); for(const [u,k,b] of [[-32,'#ffd43b','#a86f00'],[22,'#94d82d','#3f7a12']]) pomme(c,1868+u,842,32,k,b); cagette(c,1868,945,120,96); PLANCHE(c); }

  /* ---------- 00 : l'orange tombe de la cagette sur la planche, et roule ---------- */
  const RO=78, X00=640, r00=route(RO,X00,.42), LO=route(RO,X00,.42), dFin=(r,rt)=>{ let d=0; while(rt(d).x<1804-r) d+=2; return d; }, D00=dFin(RO,r00);
  function accroche(c,T){ const tb=tTom+.05, t0=tb-.42; shop(c,T,{lB:lumGF(T,tBoi,tPaq-.15),lP:lumGF(T,tPaq,tFru-.15),lF:lumGF(T,tFru,tFru+1),reste:T<tOups+.35,parle:T>=tEpi-.2&&T<tFru+.5,salue:lumGF(T,tOmar,tOmar+1.7,.3,.3)});
    if(T<tOups+.35) return; const p0=r00(0); let p;
    if(T<t0){ const u=passe(T,tOups+.35,t0); p={x:mel(FR[0]+36,X00+42,u),y:ET[1]-118+8*u,a:2.2+.7*u}; orangeEP(c,p.x,p.y,mel(34,40,u),p.a,4); return; }
    if(T<tb){ const u=(T-t0)/(tb-t0); p={x:mel(X00+42,p0.x,u),y:mel(ET[1]-110,p0.y,u*u),a:mel(2.9,2*PI,u)}; orangeEP(c,p.x,p.y,mel(40,RO,Math.min(1,u*1.5)),p.a); return; }
    const v=T-tb, saut=v<.3?26*Math.sin(v/.3*PI):0, d=D00*passe(T,tRou-.3,tRou+1.75); p=r00(d); ombreR(c,p,RO); orangeEP(c,p.x+NA[0]*saut,p.y+NA[1]*saut,RO,p.a); }

  /* ---------- 01 : l'orange, puis le paquet de riz ---------- */
  const X01=590, r01=route(RO,X01,.42), D01=dFin(RO,r01), LACHE=tR1-.05, FERME=1.5;
  const orange01=T=>{ const d=D01*passe(T,LACHE,LACHE+1.95), aller=190*passe(T,tR2-.1,tR2+.45)-104*passe(T,tR2+.5,tR2+1.1); return r01(d-aller); };
  /* des flèches tout autour : elle peut partir dans tous les sens */
  const fleches=(c,x,y,r,l)=>{ if(l<=.02) return; c.save(); c.translate(x,y); c.lineJoin='round'; for(let k=0;k<8;k++){ c.save(); c.rotate(k*PI/4+PI/8); c.fillStyle='#ffe34d'; c.strokeStyle='#e8590c'; c.lineWidth=5; const a=r+16+10*l; c.beginPath(); c.moveTo(a+52*l,0); c.lineTo(a+16*l,-29*l); c.lineTo(a+16*l,-12*l); c.lineTo(a-8,-12*l); c.lineTo(a-8,12*l); c.lineTo(a+16*l,12*l); c.lineTo(a+16*l,29*l); c.closePath(); c.fill(); c.stroke(); c.restore(); } c.restore(); };
  const XRZ=735, POSR=surP(XRZ,.2), DEP=[330,640], tRz=tRiz+.35;
  const orangeMain=T=>{ const p=r01(0), u=passe(T,s1+.15,tHaut+.1); return [mel(DEP[0],p.x,u),mel(DEP[1],p.y,u)-60*Math.sin(u*PI)]; };
  const rizMain=T=>{ const u=passe(T,tRiz-.75,tRz); return [mel(DEP[0]+60,POSR[0],u),mel(DEP[1]+60,POSR[1],u)-90*Math.sin(u*PI),mel(0,AL,passe(T,tRiz-.4,tRz))]; };
  function pente(c,T){ shop(c,T,{}); const p=orange01(T);
    if(T<tHaut+.1){ const [x,y]=orangeMain(T); orangeEP(c,x,y,RO,0); } else { haloEP(c,p.x,p.y,RO*1.9,RO*1.9,lumGF(T,tBou,tR2-.2)); ombreR(c,p,RO); fleches(c,p.x,p.y,RO,lumGF(T,tR2+1.1,tSens+1,.3)); orangeEP(c,p.x,p.y,RO,p.a); }
    if(T>=tRiz-.75){ const [x,y,a]=rizMain(T); if(T>=tRz-.1){ c.save(); c.translate(...surP(XRZ,.35)); c.rotate(AL); ombreEP(c,14,0,RIZ[0]*1.12,16,.25); c.restore(); } rizEP(c,x,y,a,{cotes:[0,1,2,3].map(k=>lumGF(T,tPlat+k*.24,tCot+1.2))}); } }

  /* ---------- 02 : la boîte de conserve, debout, couchée, debout ---------- */
  const RC=74, HC=178, XC2=600, r02=route(RC,XC2,.1), D02=dFin(RC+40,r02), WC=[.62,-.371];
  /* la conserve sur la planche : k = 0 debout (perpendiculaire à la planche), 1 couchée ; d = la distance roulée ; leve = pas encore posée */
  function canPente(c,k,d,{lx=0,ly=0,or={}}={}){ const p=r02(d), th=k*PI/2, D=melV([.12,-.3],WC,k), V=plus([0,0],[D,Math.cos(th)],[NA,-Math.sin(th)]), W=plus([0,0],[NA,Math.cos(th)],[D,Math.sin(th)]), b=surP(XC2,.45), O=[mel(b[0],p.x,k)+lx,mel(b[1],p.y,k)+ly];
    conserveEP(c,O,UA,V,W,{r:RC,h:HC,tourne:k*p.a,or}); return O; }
  const sombreCan=(c,k,d)=>{ if(k<.5){ c.save(); c.translate(...surP(XC2,.45)); c.rotate(AL); ombreEP(c,16,4,RC*1.12,22,.26); c.restore(); } else { const p=r02(d); c.save(); c.translate(p.x+(p.s?0:-NA[0]*RC),p.y+(p.s?RC:-NA[1]*RC)); chemin(c,[plus([0,0],[p.s?[1,0]:UA,-6]),plus([0,0],[p.s?[1,0]:UA,58]),plus([0,0],[p.s?[1,0]:UA,64],[WC,HC]),plus([0,0],[p.s?[1,0]:UA,0],[WC,HC])]); c.fillStyle='rgba(40,20,5,.26)'; c.fill(); c.restore(); } };
  const kCan=T=>passe(T,tCou-.15,tCou+.4), LAC2=tR3-.05, leve2=T=>1-passe(T,s2+.1,s2+1);
  const canMain=T=>{ const b=surP(XC2,.45), l=leve2(T), k=kCan(T), p=r02(0); return [mel(mel(b[0]+NA[0]*HC*.5,p.x-20,k),DEP[0]+30,l),mel(mel(b[1]+NA[1]*HC*.5,p.y,k),DEP[1],l)-70*Math.sin(l*PI)]; };
  /* le gros plan : la même planche, Z fois plus grande */
  const Z=2, PZ=surP(XC2,.45), CZ=[1010,850], zoome=([x,y])=>[(x-PZ[0])*Z+CZ[0],(y-PZ[1])*Z+CZ[1]];
  const leve3=T=>1-passe(T,tG,tDeb+.1);
  function conserveScene(c,T){ if(T<tG){ shop(c,T,{}); const k=kCan(T), d=D02*passe(T,LAC2,LAC2+1.25), l=leve2(T), M=canMain(T), b=surP(XC2,.45); if(l<.05) sombreCan(c,k,d); canPente(c,k,d,l>0?{lx:M[0]-b[0]-NA[0]*HC*.5,ly:M[1]-b[1]-NA[1]*HC*.5}:{}); return; }
    c.save(); c.translate(CZ[0]-PZ[0]*Z,CZ[1]-PZ[1]*Z); c.scale(Z,Z); shop(c,T,{}); const l=leve3(T); if(l<.05) sombreCan(c,0,0); canPente(c,0,0,{lx:-150*l,ly:-40*l-50*Math.sin(l*PI),or:{cote:T<tDeux-.25?passe(T,tCob-.05,tCob+.75):0,bouts:lumGF(T,tDeux,1e9)}}); c.restore(); }

  /* ---------- la tour d'Omar ---------- le comptoir vu de près */
  const CB=842, CF=905, XQ=[232,640,1046], RB=80, HB=150, WB=[.6,-.36], OQ=[640,CB+14], SQ=1.62;
  const MURQ=decorGF(c=>{ mur(c,900); c.save(); c.translate(0,-10); etageres(c); garnir(c); boites(c); paquets(c); fruits(c,true); c.restore(); c.fillStyle='rgba(255,248,230,.62)'; c.fillRect(0,0,1920,900); },true);
  const COMQ=decorGF(c=>{ c.fillStyle='#b5763a'; c.fillRect(0,CF+22,1920,200); c.strokeStyle='#8a5526'; c.lineWidth=5; for(let x=30;x<1920;x+=204){ c.beginPath(); c.moveTo(x,CF+26); c.lineTo(x,1080); c.stroke(); } c.fillStyle='#e6b678'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.rect(-10,CB,1940,CF-CB+4); c.fill(); c.stroke(); c.fillStyle='#cf9853'; c.beginPath(); c.rect(-10,CF+4,1940,24); c.fill(); c.stroke(); c.strokeStyle='rgba(140,85,30,.4)'; c.lineWidth=4; for(const [x,y,l] of [[60,860,260],[470,880,320],[880,856,280],[1260,884,360],[1660,862,200]]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+l/2,y-7,x+l,y); c.stroke(); } },true);
  const YQ=CF-14, YPA=1006, PASTQ=[0,1,2].map(i=>({type:'disque',x:XQ[i],y:YPA-61,t:10}));
  /* les trois choix, posés sur le comptoir ; d = la distance roulée */
  const choixQ=[(c,l=0)=>{ haloEP(c,XQ[0]+8,YQ-48,215,125,l); ombreEP(c,XQ[0]+14,YQ-2,150,14); biscuitsEP(c,XQ[0],YQ,1+.05*l); },
    (c,l=0,d=0)=>{ const r=RB*(1+.05*l); haloEP(c,XQ[1]+d,YQ-RB,155,155,l); ombreEP(c,XQ[1]+d+8,YQ-1,62,11); orangeEP(c,XQ[1]+d,YQ-r,r,d/RB); },
    (c,l=0,d=0)=>{ const r=RB*(1+.05*l), x=XQ[2]-44+d; haloEP(c,x+46,YQ-RB-26,190,165,l); c.fillStyle='rgba(40,20,5,.26)'; chemin(c,[[x-4,YQ],[x+66,YQ],[x+70+WB[0]*HB,YQ+WB[1]*HB+8],[x+WB[0]*HB,YQ+WB[1]*HB]]); c.fill(); conserveEP(c,[x,YQ-r],[1,0],[0,1],WB,{r,h:HB,tourne:d/RB}); }];
  /* la tour dont rêve Omar : une bulle, et « ? » tout en bas */
  function reve(c,T,z,b){ if(z<=0) return; c.save(); c.translate(262,300); c.scale(Math.min(1.08,z),Math.min(1.08,z)); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=6; for(const [x,y,r] of [[200,30,20],[246,46,13],[284,58,8]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(-172,-262,344,480,110); c.fill(); c.stroke(); tourEP(c,0,60,0,3,1.18); c.restore(); demandeCT(c,262,300+130,58*(1+.12*b),z>0?1:0); }
  function questionQ(c,T){ MURQ(c); omar(c,T,...OQ,SQ,{parle:T>=tTour-1&&T<tBas+1.8}); const tend=lumGF(T,tBas-.4,tBas+1.8,.4,.4); COMQ(c); choixQ.forEach((d,i)=>d(c,lumGF(T,cq1[i],cq1[i]+1.2)));
    brasO(c,...OQ,SQ,-1,ptM([OQ[0]-150,CB+10],[OQ[0]-196,560],tend)); brasO(c,...OQ,SQ,1,[OQ[0]+150,CB+10]); reve(c,T,zoom(T,tTour,.35),lumGF(T,tBas,tBas+1.4)); K.pastilles(c,T,0,PASTQ,{dirs:[PI/2,PI/2,PI/2],r:42,ep:14}); }

  /* la réponse : la tour tient sur la boîte plate ; sur l'orange et sur la conserve couchée, elle glisse */
  const XM=868, tMA=tBis-.9, tMB=tOrR-1.05, HBI=2*BIS[1], NP=[tTo-.62,tTo-.05,tTient+.12], DUREE=.62, tB0=tRoR+.95, tB1=tB0+.85, tC0=tCoC-.55, tC1=tCoC+.25, tP=tPat+.02;
  const omarX=T=>mel(mel(OQ[0],XQ[0],passe(T,tMA,tMA+.9)),XM,passe(T,tMB,tMB+1));
  const dO=T=>T<tP?-46*Math.sin(2*PI*entreE(T,tRoR-.05,tRoR+.95)):62*passe(T,tP+.05,tP+.9), dC=T=>T<tP?-46*Math.sin(2*PI*entreE(T,tRoC-.1,tRoC+.85)):-118*passe(T,tP+.05,tP+1);
  /* la tour posée sur un rond : elle bascule autour du point de contact, sans s'enfoncer */
  const surRond=(x,y,r,a)=>[x+r*Math.sin(a)-r*a*Math.cos(a),y-r*Math.cos(a)-r*a*Math.sin(a)];
  const branle=(T,t)=>T<t?0:.055*Math.sin((T-t)*5.2)*Math.min(1,(T-t)*1.6);
  const monte=(T,t0,t1,x,y)=>{ const u=entreE(T,t0,t1); return u<.62?[x,mel(1150,y-46,douxE(u/.62))]:[x,mel(y-46,y,douxE((u-.62)/.38))]; };
  /* la chute de la pièce k : du haut de la tour au comptoir, ou derrière le comptoir */
  const CHUTE={B:[[480,YQ,-2*PI,.62,0],[548,CB+260,-1.9,.75,1],[600,CB+260,1.4,.85,1]],C:[[1172,YQ,2*PI,.62,0],[1110,CB+260,1.9,.75,1],[1016,CB+260,-1.4,.85,1]]};
  function chute(T,cote,k,x0,y0,a0){ const [x1,y1,a1,d]=CHUTE[cote][k], u=Math.min(1,(T-tP)/d), h=[70,60,50][k]; return {x:mel(x0,x1,u),y:mel(y0,y1,u*u)-h*Math.sin(Math.min(1,u*1.25)*PI)*.6,a:mel(a0,a1,douxE(u)),u}; }
  function reponseQ(c,T){ const x=omarX(T), marche=Math.abs(Math.sin(T*9))*6*((T>tMA&&T<tMA+.9)||(T>tMB&&T<tMB+1)?1:0), oups=T>=tP-.05?1:0, o=[x,OQ[1]-marche]; MURQ(c); if(T>tTient-.1&&T<tMB) haloEP(c,XQ[0],YQ-130,250,270,lumGF(T,tTient,tOrR-.7)); omar(c,T,...o,SQ,{oups,parle:T>tPl-.2&&T<tTient+.4});
    const dep=(k,t0,x0,y0)=>monte(T,t0,t0+DUREE,x0,y0), yA=YQ-HBI, yk=[yA,yA-84,yA-160], hs=[], arr=[false,false], avant=[], derriere=[];
    /* la tour A, une pièce après l'autre */
    for(let k=0;k<3;k++){ const t0=NP[k]-DUREE+.1; if(T<t0) continue; const [px,py]=monte(T,t0,t0+DUREE,XQ[0],yk[k]), u=entreE(T,t0,t0+DUREE); (u<.6?derriere:avant).push(()=>pieceEP(c,k,px,py)); hs.push([t0,[px-PIECE[k][0]-14,py-PIECE[k][1]],[px+PIECE[k][0]+10,py-PIECE[k][1]],u<.6]); }
    /* les tours B et C : Omar en tient une dans chaque main */
    const xo=XQ[1]+dO(T), xc=XQ[2]-44+dC(T)+WB[0]*HB/2, yb=YQ-RB, yc=YQ-RB+WB[1]*HB/2, mains=[null,null];
    [[xo,yb,tB0,tB1,'B',0],[xc,yc,tC0,tC1,'C',1]].forEach(([cx,cy,t0,t1,n,g])=>{ if(T<t0) return; const a=branle(Math.min(T,tP),t1)*(g?1:-1); if(T<tP){ const [bx,by]=surRond(cx,cy,RB,a), [px,py]=T<t1?monte(T,t0,t1,bx,by):[bx,by]; (entreE(T,t0,t1)<.6?derriere:avant).push(()=>tourEP(c,px,py,a)); mains[g]=[px+(g?-1:1)*(PIECE[0][0]+10)*Math.cos(a),py-42]; if(entreE(T,t0,t1)<.6) arr[g]=true; return; }
      const cx0=g?XQ[2]-44+WB[0]*HB/2:XQ[1]; let p=surRond(cx0,cy,RB,a); for(let k=0;k<3;k++){ const q=chute(T,n,k,p[0],p[1],a); const der=CHUTE[n][k][4]; (der&&q.y>CB-60?derriere:der||q.u<1?avant:avant).push(()=>{ if(!der&&q.u>=1) ombreEP(c,q.x+12,YQ-1,86,11); pieceEP(c,k,q.x,q.y,q.a); }); const h=2*PIECE[k][1]; p=[p[0]+h*Math.sin(a),p[1]-h*Math.cos(a)]; } });
    const ouv=passe(T,tP-.02,tP+.25), rep=g=>ptM([o[0]+g*150,CB+10],[o[0]+g*88,CB-78],passe(T,tMA-.35,tMA+.05)); let G=rep(-1), D=rep(1); /* les mains passent d'une pièce à la suivante sans saut */ for(const [t0,g,d,der] of hs){ const v=passe(T,t0,t0+.16); G=ptM(G,g,v); D=ptM(D,d,v); if(T<tMB) arr[0]=arr[1]=der; } if(hs.length){ const v=passe(T,NP[2]+.2,NP[2]+.5); G=ptM(G,rep(-1),v); D=ptM(D,rep(1),v); }
    if(T>=tMB){ const pr=(t0,t1,g)=>{ const w=mains[g<0?0:1]; return w?ptM(rep(g),w,passe(T,t0,t0+.2)):rep(g); }; G=pr(tB0,tB1,-1); D=pr(tC0,tC1,1); if(T>=tP){ const a0=[XQ[1]+PIECE[0][0]+10,yb-RB-42], b0=[XQ[2]-44+WB[0]*HB/2-PIECE[0][0]-10,yc-RB-42]; G=ptM(a0,[o[0]-128,470],ouv); D=ptM(b0,[o[0]+128,470],ouv); } }
    const co=T>=tMB&&T<tP, brG=()=>brasO(c,...o,SQ,-1,G,co&&!!mains[0]), brD=()=>brasO(c,...o,SQ,1,D,co&&!!mains[1]);
    derriere.forEach(d=>d()); if(arr[0]) brG(); if(arr[1]) brD(); COMQ(c); choixQ[0](c,lumGF(T,tBis,tTo-.7)); choixQ[1](c,lumGF(T,tOrR,tRoR-.1),dO(T)); choixQ[2](c,lumGF(T,tCoR,tRoC-.15),dC(T)); avant.forEach(d=>d());
    if(!arr[0]) brG(); if(!arr[1]) brD();
    if(T>=tP) patatras(c,T); K.pastilles(c,T,0,PASTQ,{dirs:[PI/2,PI/2,PI/2],r:42,ep:14}); }
  function patatras(c,T){ const u=entreE(T,tP+.5,tP+1.05); if(u<=0||u>=1) return; c.save(); c.strokeStyle='#e8590c'; c.lineCap='round'; c.lineWidth=9*(1-.6*u); for(const x of [480,1172]) for(const g of [-1,1]) for(const [a,l] of [[.3,34],[.8,28]]){ const d=96+34*u; c.beginPath(); c.moveTo(x+g*d*Math.cos(a),YQ-30-d*.6*Math.sin(a)); c.lineTo(x+g*(d+l)*Math.cos(a),YQ-30-(d+l)*.6*Math.sin(a)); c.stroke(); } c.restore(); }

  /* ---------- le plateau de farine, vu du dessus ---------- ce qui est debout sur la farine monte un peu vers le haut de l'écran : HAU */
  const HAU=[.1,-.42], TA=[1,0], TB=[0,-1];
  function farine(c,x,y,w,h){ c.save(); c.fillStyle='rgba(50,25,5,.35)'; c.beginPath(); c.roundRect(x+10,y+16,w,h,34); c.fill(); c.fillStyle='#c08a4e'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,34); c.fill(); c.stroke(); c.fillStyle='#fffaf0'; c.lineWidth=5; c.beginPath(); c.roundRect(x+30,y+30,w-60,h-60,18); c.fill(); c.stroke(); c.clip();
    c.fillStyle='rgba(120,80,30,.16)'; c.fillRect(x+30,y+30,w-60,16); c.fillRect(x+30,y+30,14,h-60); for(let k=0;k<150;k++){ const u=x+40+(k*197)%(w-80), v=y+44+(k*131)%(h-88); c.fillStyle=k%3?'rgba(214,190,150,.45)':'rgba(255,255,255,.95)'; c.beginPath(); c.ellipse(u,v,5+k%5*2.4,3+k%4*1.4,k,0,7); c.fill(); } c.restore(); }
  const table=(c)=>{ c.fillStyle='#a9713c'; c.fillRect(0,0,1920,1080); for(let k=0;k<7;k++){ c.fillStyle=k%2?'rgba(255,220,160,.10)':'rgba(70,35,10,.10)'; c.fillRect(0,k*156,1920,156); c.strokeStyle='rgba(70,35,10,.5)'; c.lineWidth=5; c.beginPath(); c.moveTo(0,k*156); c.lineTo(1920,k*156); c.stroke(); c.strokeStyle='rgba(70,35,10,.22)'; c.lineWidth=4; for(let j=0;j<4;j++){ const x=(k*337+j*520)%1920; c.beginPath(); c.moveTo(x,k*156+60+j*12); c.quadraticCurveTo(x+130,k*156+44+j*12,x+260,k*156+62+j*12); c.stroke(); } } };
  /* une trace : la farine est poussée, on voit le bois du plateau ; bords nets, exactement la taille de l'objet */
  function traceEP(c,F,l=0){ formeGF(c,{...F,t:F.t+16},{coul:'#ffffff',bord:'#e6d5b0',ep:4}); formeGF(c,F,{coul:'#d3a266',bord:'#a26f35',ep:7,decor:d=>{ d.fillStyle='rgba(90,50,10,.22)'; const t=F.t/2; if(F.type==='disque'){ d.beginPath(); d.arc(0,0,t,0,7); d.arc(8,12,t,0,7,true); d.fill(); } else { d.fillRect(-t,-t,2*t,12); d.fillRect(-t,-t,10,2*t); } },...(F.type==='disque'?{tour:l}:{cotes:cotesGF(4,[0,1,2,3],l)})}); }
  const poudre=(c,x,y,r,u)=>{ if(u<=0||u>=1) return; c.save(); c.globalAlpha=(1-u)*.9; c.fillStyle='#fff'; c.strokeStyle='#e0cfa8'; c.lineWidth=3; for(let k=0;k<12;k++){ const a=k*PI/6, d=r+20+46*u; c.beginPath(); c.arc(x+d*Math.cos(a),y+d*Math.sin(a),13+8*Math.sin(k*2)*(1-u)+6*u,0,7); c.fill(); c.stroke(); } c.restore(); };
  /* la main de Ti Margo, qui vient d'en haut : le bras et la paume derrière l'objet, les doigts devant, de chaque côté. (x, y) = le milieu du haut de l'objet, w = sa demi-largeur */
  const VERT=['#8cc81e','#2c6b1f','#4aa02c'];
  function brasTR(c,x,y,w){ const k=Math.max(1,w/88); c.save(); c.fillStyle=VERT[0]; c.strokeStyle=VERT[1]; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.roundRect(x-32*k,-90,64*k,Math.max(20,y+90-10*k),12); c.fill(); c.stroke(); c.fillStyle=VERT[2]; for(let i=0;y-96*k-i*78>-60;i++){ c.beginPath(); c.ellipse(x+(i%2?13:-12)*k,y-96*k-i*78,8*k,11*k,.4,0,7); c.fill(); }
    c.fillStyle=VERT[0]; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*w*.4,y-52*k); c.quadraticCurveTo(x+g*(w+22*k),y-56*k,x+g*(w+20*k),y+6*k); c.lineTo(x+g*(w-14*k),y+10*k); c.quadraticCurveTo(x+g*(w-16*k),y-16*k,x+g*w*.4,y-10*k); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
  function doigtsTR(c,x,y,w,L=74){ const k=Math.max(1,w/88); c.save(); c.fillStyle=VERT[0]; c.strokeStyle=VERT[1]; c.lineWidth=5; for(const g of [-1,1]) for(const [d,l] of g<0?[[0,L]]:[[-1,L*.7],[0,L]]){ c.save(); c.translate(x+g*(w+3)+d*30*k,y-6*k); c.rotate(g*.08); c.beginPath(); c.roundRect(-15*k,-10*k,30*k,l+10*k,15*k); c.fill(); c.stroke(); c.beginPath(); c.arc(0,l,18*k,0,7); c.fill(); c.stroke(); c.fillRect(-12.5*k,-12*k,25*k,l*.75); c.restore(); }
    c.beginPath(); c.roundRect(x-w*.74,y-60*k,w*1.48,76*k,34*k); c.fill(); c.stroke(); c.fillRect(x-29.5*k,y-66*k,59*k,20*k); c.restore(); }

  /* ---------- 04 : le bout de la conserve laisse un disque ---------- */
  const R4=168, H4=330, P4=[770,610], TR4={type:'disque',x:P4[0],y:P4[1],t:2*R4}, V4=[1330,610];
  const FOND4=decorGF(c=>{ table(c); farine(c,210,70,1500,945); },true);
  function trace4(c,T){ FOND4(c); const des=passe(T,tApp-.05,tBout+.05), lev=passe(T,tSou-.1,tSou+.55), va=passe(T,tSou+.35,tSou+1.35), z=mel(230*(1-des),230,lev), x=mel(P4[0],V4[0],va), y=P4[1], tasse=des>=1&&lev<=0?5*Math.max(0,Math.sin((T-tBout)*4.2)):0;
    if(des>=1) traceEP(c,TR4,Math.max(lumGF(T,tTra,tReg-.5),lumGF(T,tDis,1e9)));
    ombreEP(c,x+20+z*.18,y+22+z*.12,R4*1.05,R4*1.05,mel(.34,.16,z/230)); poudre(c,P4[0],P4[1],R4,entreE(T,tBout,tBout+.7));
    const O=plus([x,y+tasse*.3],[HAU,z]), S=plus(O,[HAU,H4-tasse]); brasTR(c,S[0],S[1]-R4,R4); conserveEP(c,O,TA,TB,HAU,{r:R4,h:H4-tasse,tourne:PI,ep:6,or:{bouts:0}}); doigtsTR(c,S[0],S[1]-R4,R4,120);
    if(T>=tDis) lumiereTourGF(c,TR4,entreE(T,tDis+.2,tDis+1.8),18); }

  /* ---------- Q2 : le plateau en haut ; sur l'étagère du bas, les trois objets ---------- */
  const PL=[16,14,1252,668], YT=296, XT=[232,640,1048], S5=88, R5=76, H5=196, YS=1012, CAR={type:'carre',x:XT[1],y:YT,t:2*S5}, CAR2={...CAR,x:XT[2]}, DIS={type:'disque',x:XT[0],y:YT,t:2*R5}, YO=552;
  const FOND2=decorGF(c=>{ table(c); farine(c,...PL); /* l'étagère */ c.fillStyle='#fdf3dc'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(16,706,1252,366,20); c.fill(); c.stroke(); c.fillStyle='rgba(214,170,98,.18)'; for(let x=40;x<1240;x+=96) c.fillRect(x,712,48,280); c.save(); c.beginPath(); c.roundRect(19,709,1246,360,17); c.clip(); c.fillStyle='#8f6231'; c.fillRect(16,YS+30,1252,60); c.fillStyle='#c08a4e'; c.lineWidth=5; c.beginPath(); c.rect(10,YS-10,1264,42); c.fill(); c.stroke(); c.restore(); },true);
  const SAV0=[[.707*S5,.25*S5],[.707*S5,-.25*S5],[0,-.935*S5]], OSAV=[XT[1]-6,YS+8-1.435*S5];     /* le savon sur l'étagère, un coin devant */
  const savonPose=c=>{ ombreEP(c,OSAV[0]+10,YS+4,140,12); savonEP(c,OSAV,...SAV0); mousse(c,OSAV[0],YS+12); };
  const canPose=(c,k=1)=>{ ombreEP(c,XT[0]+8,YS+4,R5*1.15,13); conserveEP(c,[XT[0],YS+4-.26*R5],...FAC,{r:R5*k,h:H5*k,tourne:.5}); }, orangePose=(c,k=1)=>{ ombreEP(c,XT[2]+8,YS+4,64,12); orangeEP(c,XT[2],YS+2-S5*k,S5*k,0); };
  const PAST2=[[78,790],[448,790],[888,790]].map(([x,y])=>({type:'disque',x,y:y-61,t:10})), P2=(c,T)=>K.pastilles(c,T,1,PAST2,{dirs:[PI/2,PI/2,PI/2],r:42,ep:14});
  const HALO2=[[XT[0],YS-105,165,175],[XT[1]-6,YS-125,200,190],[XT[2],YS-S5,170,165]];
  const grossit=(c,x,l,d)=>{ c.save(); const k=1+.05*l; c.translate(x,YS+4); c.scale(k,k); c.translate(-x,-YS-4); d(c); c.restore(); };
  function question5(c,T){ FOND2(c); traceEP(c,CAR); demandeCT(c,XT[1]+232,YT-20,60,zoom(T,tTrQ,.4)); const L=cq2.map(t=>lumGF(T,t,t+1.2)); HALO2.forEach((h,i)=>haloEP(c,...h,L[i])); [canPose,savonPose,orangePose].forEach((d,i)=>grossit(c,XT[i],L[i],d)); P2(c,T); }
  /* un objet tenu : (x, y) = sa place sur la farine, z = sa hauteur */
  const tA1=tSav-.35, tA2=tCub+.15, tA3=tPos-.15, tA4=tPos+.12, tL1=tLai-.1, tL2=tLai+.42, tT1=tTou-.35, tT2=tTou+.3, tT3=tEnc-.35, tT4=tEnc-.12, tL3=tEnc+.12, tL4=tEnc+.5, tV0=tCa2+.45, tV1=tCa2+1.2;
  function savonMain(c,T){ const u=passe(T,tA1,tA2), z=T<tL1?110*(1-passe(T,tA3,tA4)):T<tT3?130*passe(T,tL1,tL2):130*(1-passe(T,tT3,tT4)+passe(T,tL3,tL4)), x=mel(XT[1],XT[2],passe(T,tL2,tT2+.05)), th=passe(T,tT1,tT2)*PI/2, C3=[HAU[0]*S5,HAU[1]*S5], B3=[0,-S5], co=Math.cos(th), si=Math.sin(th);
    const V=[[S5,0],plus([0,0],[B3,co],[C3,-si]),plus([0,0],[C3,co],[B3,si])], [A,B,C]=T<tA2?V.map((v,i)=>melV(SAV0[i],v,u)):V, haut=T>=tV0?passe(T,tV0,tV1)*900:0, O1=plus([x,YT],[HAU,z+S5]), O=[mel(OSAV[0],O1[0],u),mel(OSAV[1],O1[1],u)-haut];
    if(u>.7&&haut<200) ombreEP(c,x+12+z*.18,YT+14+z*.14,S5*1.05,S5*1.02,mel(.32,.15,z/130)); const y0=Math.min(...[-1,1].flatMap(a=>[-1,1].flatMap(b=>[-1,1].map(k=>plus(O,[A,a],[B,b],[C,k])[1])))), w=mel(S5*.95,S5,u); brasTR(c,O[0]+6*u,y0+8,w); savonEP(c,O,A,B,C); doigtsTR(c,O[0]+6*u,y0+8,w,mel(78,62,u)); }
  const tC1b=tCoS-.55, tC2b=tCoS+.45, tC3b=tLa2-.25, tC4b=tLa2-.02, tC5=tLa2+.05, tC6=tDi2-.02, tC7=tDi2+.45, tC8=tDi2+1.15;
  function canMain2(c,T){ const u=passe(T,tC1b,tC2b), z=T<tC5?110*(1-passe(T,tC3b,tC4b)):130*passe(T,tC5,tC6), haut=passe(T,tC7,tC8)*900, O=ptM([XT[0],YS+4-.26*R5],plus([XT[0],YT],[HAU,z]),u); O[1]-=haut; const [U,V,W]=[TA,melV(FAC[1],TB,u),melV(FAC[2],HAU,u)]; if(u>.7&&haut<200) ombreEP(c,XT[0]+12+z*.18,YT+14+z*.14,R5*1.05,R5*1.05,mel(.32,.15,z/130));
    const S=plus(O,[W,H5]), rv=-V[1]*R5; brasTR(c,S[0],S[1]-rv+4,R5); conserveEP(c,O,U,V,W,{r:R5,h:H5,tourne:mel(.5,PI,u)}); doigtsTR(c,S[0],S[1]-rv+4,R5,62); }
  const tO1=tDi2+.95, tO2=tOrS+.05, XO=[1130,150], tO3=tRoS-.05;
  function orangeMain2(c,T){ const u=passe(T,tO1,tO2), d=(XO[0]-XO[1])*passe(T,tO3,tO3+1.35), x=mel(XT[2],XO[0],u)-d, y=mel(YS+2-S5,YO,u)-60*Math.sin(u*PI), part=passe(T,tO2+.1,tO2+.65); if(d>0){ c.save(); c.lineCap='round'; for(const [k,w,dy] of [['#e6d5b0',36,0],['#d3a266',26,0],['rgba(90,50,10,.22)',7,-9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(XO[0],YO+S5*.55+dy); c.lineTo(XO[0]-d,YO+S5*.55+dy); c.stroke(); } c.restore(); }
    if(u>.7) ombreEP(c,x+16,y+S5*.6,S5*.9,S5*.5,.24); const yb=y-S5+8-part*900; if(part<1) brasTR(c,mel(x,XO[0],part>0?1:0),yb,S5*.8); orangeEP(c,x,y,S5,-d/S5); if(part<1) doigtsTR(c,part>0?XO[0]:x,yb,S5*.8,60); }
  function reponse5(c,T){ FOND2(c); const c1=T>=tL2-.1?lumGF(T,tCar,tTou-.35):0, c2=lumGF(T,tCa2,tCoS-.5), c3=lumGF(T,tDi2,tOrS-.2); traceEP(c,CAR,c1); if(T>=tT4) traceEP(c,CAR2,c2); if(T>=tC4b) traceEP(c,DIS,c3); demandeCT(c,XT[1]+232,YT-20,60,1-passe(T,r2+.5,r2+.8));
    poudre(c,XT[1],YT,S5+8,entreE(T,tA4,tA4+.6)); poudre(c,XT[2],YT,S5+8,entreE(T,tT4,tT4+.6)); poudre(c,XT[0],YT,R5,entreE(T,tC4b,tC4b+.6));
    const pris=(t,d)=>{ if(T<t) d(c); else { c.save(); c.globalAlpha=.28; d(c); c.restore(); } }; haloEP(c,...HALO2[1],lumGF(T,ms('B'),tA1)); haloEP(c,...HALO2[0],lumGF(T,tCoS-.9,tC1b)); pris(tC1b,canPose); pris(tA1,savonPose); pris(tO1,orangePose);
    P2(c,T); if(T>=tO1) orangeMain2(c,T); if(T>=tA1&&T<tV1) savonMain(c,T); if(T>=tC1b&&T<tC8) canMain2(c,T); }

  /* ---------- 06 : trois dessins ---------- */
  const P6=[560,60,1336,960], Y6=400, Y7=925, X7=[905,1545];
  const FOND6=decorGF(c=>{ MUR(c); c.fillStyle='rgba(255,246,222,.72)'; c.fillRect(0,0,1920,SOL0-26); const [x,y,w,h]=P6; c.fillStyle='#8a5530'; c.strokeStyle='#4d2c12'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,26); c.fill(); c.stroke(); const g=c.createRadialGradient(x+w/2,y+h/2,60,x+w/2,y+h/2,800); g.addColorStop(0,'#fffdf5'); g.addColorStop(1,'#ffe9b8'); c.fillStyle=g; c.lineWidth=4; c.beginPath(); c.roundRect(x+18,y+18,w-36,h-36,16); c.fill(); c.stroke();
    for(const [a,b,yy] of [[640,1816,Y6],[640,1170,Y7],[1260,1816,Y7]]){ c.fillStyle='#d99f5a'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; if(a===1260){ farine(c,1275,535,540,410); continue; } c.beginPath(); c.roundRect(a,yy,b-a,28,8); c.fill(); c.stroke(); } },true);
  function appris(c,T){ FOND6(c); const r=96, x0=1228, d=410*Math.sin(2*PI*entreE(T,tRoA-.1,tRoA+3.1))*(T<tRoA+3.1?1:0), lb=lumGF(T,tBoA,tRoA+.2), x=x0+d; haloEP(c,x,Y6-r,r*1.9,r*1.75,lb); fleches(c,x,Y6-r,r,0); ombreEP(c,x+6,Y6-1,70,9); orangeEP(c,x,Y6-r,r,d/r,6);
    const lp=lumGF(T,tPlA,tPlA+1.1); haloEP(c,X7[0],Y7-55,240,130,lp); biscuitsEP(c,X7[0],Y7,1.12); const Yb=Y7-2*BIS[1]*1.12; let y=Yb; for(let k=0;k<3;k++){ const z=Math.min(1.06,zoom(T,tEmp-.75+k*.4,.45)); if(z>0) pieceEP(c,k,X7[0],y,0,1.12*z); y-=2*PIECE[k][1]*1.12; }
    traceEP(c,{type:'carre',x:X7[1],y:740,t:220},0); }

  /* ---------- la fin : l'épicerie, la tour sur le comptoir ---------- */
  const TM={shop:{x:196,sol:1012,ech:180,ry:.08},gros:{x:262,sol:1640,ech:330,ry:.12},appris:{x:255,sol:1000,ech:178,ry:.12},cache:{x:-1500,sol:1010,ech:182,ry:0}};
  const plein=T=>T>=f?TM.shop:T>=ap?TM.appris:T>=q1?TM.cache:T>=tG?TM.gros:TM.shop;
  function dessiner(T){ const c=K.fond; if(T>=f) { shop(c,T,{tour:true,salue:1}); } else if(T>=ap) appris(c,T); else if(T>=r2) reponse5(c,T); else if(T>=q2) question5(c,T); else if(T>=s4) trace4(c,T); else if(T>=r1) reponseQ(c,T); else if(T>=q1) questionQ(c,T); else if(T>=s2) conserveScene(c,T); else if(T>=s1) pente(c,T); else accroche(c,T); }

  const carte=(peindre)=>`<img src="${imageEP(330,222,peindre)}" width="330" height="222" style="display:block">`;
  const bisC=carte(c=>{ c.translate(158,160); biscuitsEP(c,0,0,1.08); }), orC=carte(c=>orangeEP(c,165,111,88)), canC=carte(c=>conserveEP(c,[122,137],[1,0],[0,1],WB,{r:74,h:138})), debC=carte(c=>conserveEP(c,[165,190],...FAC,{r:66,h:164,tourne:.5})), savC=carte(c=>{ c.translate(165,111); c.scale(.8,.8); savonEP(c,[0,0],...SAV0); mousse(c,0,1.42*S5,.98); });
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,finR:s4,choix:[bisC,orC,canC].map((s,i)=>[s,cq1[i]])}),question({qc:'05-question',rc:'05b-reponse',bonne:1,finR:ap,choix:[debC,savC,orC].map((s,i)=>[s,cq2[i]])})];
  /* la miniature : trois objets sur la planche de l'épicier */
  const mini=imageEP(1000,560,c=>{ c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); mur(c,560); c.fillStyle='#c08a4e'; c.strokeStyle='#7a4a22'; c.lineWidth=6; c.beginPath(); c.rect(-10,470,1020,110); c.fill(); c.stroke(); c.fillStyle='#e6b678'; c.beginPath(); c.rect(-10,400,1020,72); c.fill(); c.stroke();
    ombreEP(c,172,446,96,14); orangeEP(c,160,324,120,0,7); c.fillStyle='rgba(40,20,5,.26)'; chemin(c,[[430,446],[520,446],[640,376],[550,376]]); c.fill(); conserveEP(c,[428,330],[1,0],[0,1],WB,{r:114,h:190,ep:7}); c.translate(818,0); ombreEP(c,10,452,124,14); c.translate(0,324); c.scale(1.1,1.1); savonEP(c,[0,0],...SAV0.map(v=>[v[0]*.94,v[1]*.94])); });
  miniPaysageGS(outils,s1+.5,`Ça roule${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${mini}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:"Les boîtes de l'épicier",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,tG,q1,r1,s4,q2,r2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,s4],[q2,r2,ap]],f,plein,
      geste:(P,T,g)=>{ if(T>=ap){ g.pouce(); return true; } g.ouvre();
        if(T>=s1&&T<LACHE+.12){ const [x,y]=orangeMain(T); mainVersGF(P,x-52,y+34,TM.shop); return true; }
        if(T>=tRiz-.75&&T<tRz+.7){ const [x,y]=rizMain(T); const r=passe(T,tRz+.1,tRz+.7); mainVersGF(P,mel(x-108,x-190,r),mel(y-70,y+40,r),TM.shop); return true; }
        if(T>=s2&&T<LAC2+.1){ const [x,y]=canMain(T); mainVersGF(P,x-60,y+18,TM.shop); return true; }
        if(T>=tG&&T<tPlus+1){ const l=leve3(T), b=[surP(XC2,.45)[0]+NA[0]*HC*.5,surP(XC2,.45)[1]+NA[1]*HC*.5], [x,y]=zoome([b[0]-150*l-RC+4,b[1]-40*l-50*Math.sin(l*PI)+10]), r=passe(T,tPlus+.2,tPlus+.9); mainVersGF(P,x-190*r,y+60*r,TM.gros); return true; }
        return T>=acc+1.4&&T<f; }}) };
};
