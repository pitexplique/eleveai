/* MOYENNE SECTION 32 « Les coussins du coin calme » (ms_forme_classer), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §7.
   Pour ranger, je regarde la forme, pas la couleur. Le coin calme de la classe : six gros coussins plats en vrac sur le tapis (triangles,
   carrés, disques), trois grands paniers d'osier : à gauche les carrés, au milieu les disques, à droite les triangles.
   Le disque ROUGE hésite devant le carré rouge, puis va avec les disques. Question : un coussin jaune en triangle, penché ;
   piège : le carré jaune du panier de gauche → le panier des triangles, à droite. 12 s de silence. Aucun rectangle, formes plates. */
FILMS['forme-classer']=function(){
  const RIM=850, PX=[840,1270,1700], SOLC=320, SB=85, DX=105, SV=85;
  const K=kitMS({'00-accroche':11.088,'01-modeles':14.085,'02-trier':21.213,'03-question':12.994,'03b-reponse':14.781,'04-jeu':13.957},
    {classe:decorClasse,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,mod,tri]=K.t;
  const m0=K.m('00-accroche'), tCoin=m0('coin'), tPartout=m0('partout'), tPaniers0=m0('paniers');
  const m1=K.m('01-modeles'), tPan1=m1('panier'), tTri1=m1('triangles'), tTrois1=m1('trois'), tPan2=m1('panier',2), tCar1=m1('carres'), tQuatre1=m1('quatre'), tPan3=m1('panier',3), tDis1=m1('disques'), tRonds1=m1('ronds'), tPointe1=m1('pointe');
  const m2=K.m('02-trier'), tCoussin2=m2('coussin'), tRouge2=m2('rouge'), tCarre2=m2('carre'), tMais2=m2('mais'), tRond2=m2('rond'), tVa2=m2('va'), tDis2=m2('disques'),
    tCelui1=m2('celuici'), tTrois2=m2('trois'), tTriangles2=m2('triangles'), tCelui2=m2('celuici',2), tQuatre2=m2('quatre'), tCarres2=m2('carres');
  const mq=K.m('03-question'), tVoiciQ=mq('voici'), tFormeQ=mq('forme'), tQuel=mq('quel');
  const mr=K.m('03b-reponse'), tJauneR=mr('jaune'), tCarreR=mr('carre'), tMaisR=mr('mais'), tTroisR=mr('trois'), tTroisR2=mr('trois',2), tPanierR=mr('panier'), tTrianglesR=mr('triangles');
  const mj=K.m('04-jeu'), tRondsJ=mj('ronds'), tCarresJ=mj('carres'), tTas=mj('tas'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function decorClasse(c){ c.fillStyle='#e3f2e1'; c.fillRect(0,0,1920,SOLC); c.fillStyle='rgba(120,180,120,.16)'; for(let x=30;x<1920;x+=150) c.fillRect(x,0,75,SOLC);
    fenetreMS(c,1540,20,320,236);   /* relecture 4 : un peu plus haute, cachée en entier par le titre et le bandeau de la miniature */
    /* une étagère à livres, un pot de fleurs */
    c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=5; c.beginPath(); c.roundRect(640,190,420,22,6); c.fill(); c.stroke();
    [['#e599a6',110],['#9cc8e8',130],['#f5c46b',100],['#a9d8a4',122],['#c5b3e6',108]].forEach(([k,h],i)=>{ c.fillStyle=k; c.strokeStyle='#5b4a3a'; c.lineWidth=4; c.beginPath(); c.roundRect(670+i*44,190-h,38,h,5); c.fill(); c.stroke(); });
    c.fillStyle='#e8590c'; c.strokeStyle='#a33d08'; c.beginPath(); c.moveTo(930,190); c.lineTo(1010,190); c.lineTo(996,130); c.lineTo(944,130); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#40c057'; for(const [a,b] of [[-26,-30],[0,-52],[26,-30]]){ c.beginPath(); c.ellipse(970+a,130+b,18,32,a/60,0,7); c.fill(); }
    plancherMS(c,SOLC,'#e6c294','#d2a46c'); tapisMS(c,1270,500,650,190,'#d0ebff','#4dabf7'); }
  function decorMaison(c){ chambreMS(c,{sol:700}); }

  /* ---------- un coussin plat : f = 'tri' | 'car' | 'dis' ; (x, y) son centre ; s sa demi-taille ---------- */
  const BAS={tri:.625,car:1,dis:1.08};
  function sommets(f,s){ if(f==='tri'){ const R=s*1.25; return [[0,-R],[R*.866,R*.5],[-R*.866,R*.5]]; } if(f==='car') return [[-s,-s],[s,-s],[s,s],[-s,s]]; return null; }
  function polyRond(c,P,rr){ const n=P.length, mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]; c.moveTo(...mid(P[n-1],P[0])); for(let i=0;i<n;i++){ const a=P[i], b=P[(i+1)%n]; c.arcTo(a[0],a[1],b[0],b[1],rr); } c.closePath(); }
  /* cotes[i] = la lumière du côté i ; pointes[i] = celle de la pointe i ; rond = le tour du disque */
  function coussin(c,f,x,y,s,coul,{a=0,l=0,cotes=[],pointes=[],rond=0}={}){ const [cl,cf,cm]=DE_MS[coul], P=sommets(f,s);
    const chemin=cc=>{ if(P) polyRond(cc,P,s*.3); else cc.arc(0,0,s*1.08,0,7); };
    c.save(); c.translate(x,y); c.rotate(a); if(l>0) lueurMS(c,0,0,s*1.9,s*1.9,l*.85);
    c.lineJoin='round'; c.lineCap='round'; c.fillStyle=cm; c.strokeStyle=cf; c.lineWidth=Math.max(5,s*.08); c.beginPath(); chemin(c); c.fill(); c.stroke();
    c.save(); c.scale(.76,.76); c.fillStyle=cl; c.beginPath(); chemin(c); c.fill(); c.setLineDash([s*.13,s*.1]); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=s*.06; c.stroke(); c.restore();
    c.fillStyle=cf; c.beginPath(); c.arc(0,0,s*.11,0,7); c.fill();
    c.shadowColor='#ffc400'; c.shadowBlur=s*.35; c.strokeStyle='#ffd43b'; c.lineWidth=s*.17;
    if(P) cotes.forEach((v,i)=>{ if(v<=0) return; const A=P[i], B=P[(i+1)%P.length], e=.2; c.globalAlpha=Math.min(1,v); c.beginPath(); c.moveTo(A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e); c.lineTo(B[0]-(B[0]-A[0])*e,B[1]-(B[1]-A[1])*e); c.stroke(); c.stroke(); });
    if(!P&&rond>0){ c.globalAlpha=Math.min(1,rond); c.beginPath(); c.arc(0,0,s*1.08,0,7); c.stroke(); c.stroke(); }
    c.globalAlpha=1; c.shadowBlur=0;
    if(P) pointes.forEach((v,i)=>{ if(v<=0) return; const [px,py]=P[i]; lueurMS(c,px*.86,py*.86,s*.55,s*.55,v); c.fillStyle=`rgba(255,255,255,${Math.min(1,v)})`; c.beginPath(); c.arc(px*.86,py*.86,s*.12,0,7); c.fill(); });
    c.restore(); }
  /* allume les n côtés un à un à partir de t, jusqu'à t2 */
  const unAun=(T,n,t,t2,d=.28)=>Array.from({length:n},(_,i)=>luMS(T,t+i*d,t2));

  /* ---------- les paniers d'osier : le fond (derrière les coussins), le devant ---------- */
  const devantP=x=>cc=>{ cc.moveTo(x-195,RIM); cc.lineTo(x+195,RIM); cc.lineTo(x+165,RIM+165); cc.quadraticCurveTo(x,RIM+182,x-165,RIM+165); cc.closePath(); };
  function panierFond(c,x,pale=0){ if(pale>0) lueurMS(c,x,RIM-40,280,230,pale); c.fillStyle='#6b4420'; c.beginPath(); c.ellipse(x,RIM,192,30,0,0,7); c.fill(); }
  function panierDevant(c,x,l=0){ haloMS(c,devantP(x),l,{ep:26}); c.fillStyle='#d9a35b'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); devantP(x)(c); c.fill(); c.stroke();
    c.save(); c.beginPath(); devantP(x)(c); c.clip(); c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5; for(let y=RIM+36;y<RIM+182;y+=34){ c.beginPath(); c.moveTo(x-220,y); c.lineTo(x+220,y); c.stroke(); }
    for(let k=-6;k<=6;k++){ c.beginPath(); c.moveTo(x+k*32,RIM); c.lineTo(x+k*27,RIM+185); c.stroke(); } c.restore();
    c.fillStyle='#c4864a'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x-205,RIM-14,410,30,15); c.fill(); c.stroke(); }
  /* la place d'un coussin dans un panier : posé, le bas juste sous le bord */
  const place=(b,dx,f,s=SB,haut=0)=>[PX[b]+dx,RIM-6-BAS[f]*s-haut];

  /* ---------- les six coussins du tapis, dans l'ordre où on les range ---------- */
  const C=[{f:'tri',k:'bleu',v:[1155,440,.2],b:2,dx:-DX},{f:'car',k:'rouge',v:[1785,515,-.15],b:0,dx:-DX},{f:'dis',k:'vert',v:[945,515,0],b:1,dx:-DX},
    {f:'dis',k:'rouge',v:[1575,440,0],b:1,dx:DX},{f:'tri',k:'orange',v:[1365,515,-.3],b:2,dx:DX},{f:'car',k:'jaune',v:[735,440,.25],b:0,dx:DX}];
  C.forEach(o=>{ o.p=place(o.b,o.dx,o.f); });
  /* les étapes : [début, fin, x, y, s, a, saut] */
  C[0].e=[[tPan1+.3,tTri1+.4,...C[0].p,SB,0,170]];
  C[1].e=[[tPan2+.3,tCar1+.4,...C[1].p,SB,0,170]];
  C[2].e=[[tPan3+.3,tDis1+.4,...C[2].p,SB,0,170]];
  C[3].e=[[tCoussin2-.2,tRouge2+.3,950,596,SV,0,90],[tVa2-.2,tDis2+.3,...C[3].p,SB,0,150]];
  C[4].e=[[tCelui1-.1,tCelui1+.7,1365,470,100,0,40],[tTriangles2-.7,tTriangles2+.3,...C[4].p,SB,0,150]];
  C[5].e=[[tCelui2-.1,tCelui2+.7,760,470,100,0,40],[tCarres2-.7,tCarres2+.3,...C[5].p,SB,0,150]];
  function etat(o,T){ let [x,y,a]=o.v, s=SV, range=false;
    for(const [t0,t1,x1,y1,s1,a1,h] of o.e){ const u=douxE(entreE(T,t0,t1)); if(u<=0) break; x+= (x1-x)*u; y+=(y1-y)*u-Math.sin(Math.PI*u)*h; s+=(s1-s)*u; a+=(a1-a)*u; if(u<1) break; }
    const last=o.e[o.e.length-1]; range=T>=last[1]; return {x,y,s,a,range}; }
  /* les lumières de chaque coussin */
  function lum(k,T){ const o=C[k], L={};
    if(k===0){ L.cotes=unAun(T,3,tTrois1-.1,tPan2-.3,.3); L.l=luMS(T,tPan1+.2,tTrois1-.2)*.5; }
    if(k===1){ L.cotes=unAun(T,4,tQuatre1-.1,tPan3-.3,.25); L.l=luMS(T,tPan2+.2,tQuatre1-.2)*.5; L.l=Math.max(L.l,luMS(T,tCarre2-.3,tMais2-.1)*.95); }
    if(k===2){ L.rond=luMS(T,tRonds1-.3,K.fin('01-modeles')); L.l=luMS(T,tPan3+.2,tRonds1-.2)*.5; }
    if(k===3){ L.l=luMS(T,tCoussin2-.2,tCarre2)*.7; L.rond=Math.max(luMS(T,tMais2+.6,tRond2-.3)*.45,luMS(T,tRond2-.3,tDis2+.6)); }
    if(k===4){ L.cotes=unAun(T,3,tTrois2-.1,tTriangles2+.6,.3); L.l=luMS(T,tCelui1-.1,tTrois2-.2)*.6; }
    if(k===5){ L.cotes=unAun(T,4,tQuatre2-.1,tCarres2+.6,.25); L.l=luMS(T,tCelui2-.1,tQuatre2-.2)*.6; }
    if(T>=q&&k===5) L.l=T>=r?luMS(T,tJauneR-.3,tMaisR+.2)*.95:0;
    if(T>=q) { delete L.cotes; delete L.rond; if(k!==5) L.l=0; }
    return L; }

  /* le coussin de la question : un triangle jaune, penché */
  function etatQ(T){ const z=entreE(T,tVoiciQ-.4,tVoiciQ+.3); let x=1270, y=480, s=140, a=.5;
    if(T>=r){ a=.5*(1-douxE(entreE(T,tMaisR+.2,tMaisR+1.4))); const u=douxE(entreE(T,tPanierR-.8,tPanierR+.4)), [x1,y1]=place(2,0,'tri',SB,30);   /* relecture 4 : au fond du panier, entre les deux triangles (plus en équilibre dessus) */
      x+=(x1-x)*u; y+=(y1-y)*u-Math.sin(Math.PI*u)*140; s+=(SB-s)*u; }
    return {x,y,s,a,z,range:T>=r&&T>=tPanierR+.4}; }

  function dessiner(T){
    /* relecture 4 : les deux tas sont là dès le début du jeu (plus de décor vide) ; chacun s'allume quand on le nomme */
    if(T>=j){ K.debut('maison'); const zr=entreE(T,j+.2,j+.8), zc=entreE(T,j+.4,j+1), lt0=luMS(T,tTas-.3,tBye-.3)*.8;
      const disque=(x,y,rr,k,b,f)=>{ fond.fillStyle=k; fond.strokeStyle=b; fond.lineWidth=7; fond.beginPath(); fond.arc(x,y,rr,0,7); fond.fill(); fond.stroke(); f&&f(x,y,rr); };
      const carre=(x,y,h,a,k,b,f)=>{ fond.save(); fond.translate(x,y); fond.rotate(a); fond.fillStyle=k; fond.strokeStyle=b; fond.lineWidth=7; fond.lineJoin='round'; fond.beginPath(); fond.roundRect(-h,-h,2*h,2*h,10); fond.fill(); fond.stroke(); f&&f(h); fond.restore(); };
      if(zr>0){ const lt=Math.max(lt0,luMS(T,tRondsJ-.3,tRondsJ+1.4)*.75); fond.save(); fond.globalAlpha=zr; if(lt>0) lueurMS(fond,990,870,300,230,lt);
        /* le tas des objets tout ronds : une assiette, un couvercle dessus, un dessous de verre */
        disque(960,880,160,'#fff','#4dabf7',(x,y,rr)=>{ fond.strokeStyle='#a5d8ff'; fond.lineWidth=10; fond.beginPath(); fond.arc(x,y,rr*.7,0,7); fond.stroke(); });
        disque(1030,850,100,'#adb5bd','#495057',(x,y)=>{ fond.fillStyle='#495057'; fond.beginPath(); fond.arc(x,y,22,0,7); fond.fill(); });
        disque(905,800,58,'#e8590c','#a33d08',(x,y)=>{ fond.fillStyle='#ffa94d'; fond.beginPath(); fond.arc(x,y,32,0,7); fond.fill(); });
        fond.restore(); }
      if(zc>0){ const lt=Math.max(lt0,luMS(T,tCarresJ-.3,tCarresJ+1.4)*.75); fond.save(); fond.globalAlpha=zc; if(lt>0) lueurMS(fond,1580,870,300,230,lt);
        /* le tas des objets carrés : un livre, une serviette pliée dessus, une petite boîte */
        carre(1580,880,150,.04,'#7950f2','#4c2fa8',h=>{ fond.fillStyle='#5f3dc4'; fond.fillRect(-h+5,-h+5,34,2*h-10); });
        carre(1620,850,100,-.12,'#ffe066','#c99a00',h=>{ fond.strokeStyle='#c99a00'; fond.lineWidth=5; fond.beginPath(); fond.moveTo(-h,-h); fond.lineTo(h,h); fond.stroke(); });
        carre(1500,790,55,.1,'#69db7c','#2b8a3e',h=>{ fond.fillStyle='#2b8a3e'; fond.fillRect(-h,-10,2*h,20); });
        fond.restore(); }
      K.nuit(T); return; }
    K.debut('classe');
    const R=T>=r, pale=T>=q&&!R&&T>=tQuel-.4?luMS(T,tQuel-.4)*.55:0;
    /* la lueur des paniers quand la voix les montre */
    const lp=[0,0,0];
    if(T>=acc&&T<mod) for(let b=0;b<3;b++) lp[b]=luMS(T,tPaniers0-.3+b*.2,tPaniers0+1.4)*.6;
    if(T>=mod&&T<tri){ lp[2]=luMS(T,tPan1-.3,tPan2-.5)*.6; lp[0]=luMS(T,tPan2-.3,tPan3-.5)*.6; lp[1]=luMS(T,tPan3-.3,K.fin('01-modeles'))*.6; }
    if(T>=tri&&T<q){ lp[0]=luMS(T,tCarre2-.3,tMais2)*.5; lp[1]=luMS(T,tDis2-.4,tDis2+1.2)*.6; lp[2]=luMS(T,tTriangles2-.4,tTriangles2+1.2)*.6; lp[0]=Math.max(lp[0],luMS(T,tCarres2-.4,tCarres2+1.2)*.6); }
    const halo=R?luMS(T,tPanierR-.3)*.95:0;
    for(let b=0;b<3;b++) panierFond(fond,PX[b],Math.max(pale,lp[b]));
    /* les coussins rangés, derrière le devant des paniers ; le reste après */
    const E=C.map(o=>etat(o,T)), Q=T>=q?etatQ(T):null;
    const dessQ=()=>{ fond.save(); fond.globalAlpha=Q.z; const lq=R?0:Math.max(luMS(T,tVoiciQ-.3,tVoiciQ+1.4)*.6,luMS(T,tFormeQ-.4,tFormeQ+1.2)*.8);
      const cotes=R?unAun(T,3,tTroisR-.1,1e9,.3):[], pointes=R?unAun(T,3,tTroisR2-.1,tPanierR-.4,.3):[];
      coussin(fond,'tri',Q.x,Q.y,Q.s,'jaune',{a:Q.a,l:lq,cotes,pointes}); fond.restore(); };
    /* à la réponse, le coussin jaune passe derrière les coussins rangés : il se glisse au fond du panier sans saut de plan */
    if(Q&&Q.range) coussin(fond,'tri',Q.x,Q.y,Q.s,'jaune',{cotes:[1,1,1].map(v=>v*luMS(T,tTroisR-.1,K.fin('03b-reponse'))),l:luMS(T,tPanierR-.3)*.6});
    else if(Q&&R&&Q.z>0) dessQ();
    C.forEach((o,k)=>{ if(E[k].range) coussin(fond,o.f,E[k].x,E[k].y,E[k].s,o.k,{a:E[k].a,...lum(k,T)}); });
    for(let b=0;b<3;b++) panierDevant(fond,PX[b],b===2?halo:0);
    C.forEach((o,k)=>{ if(!E[k].range) coussin(fond,o.f,E[k].x,E[k].y,E[k].s,o.k,{a:E[k].a,...lum(k,T)}); });
    if(Q&&!R&&Q.z>0) dessQ();
    if(T<acc+3.5) ceintureMS(fond,1270,150,.7);
    K.nuit(T); }

  miniMS(tTroisR2+1.0,'Je range par <span style="color:#e8590c">forme</span> !',{x:560,w:1320,y:14,fs:100,bas:817,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<mod) T<tCoin-.3?g.ouvre():g.montre();
      else if(T<tri) g.montre();
      else if(T<q) T<tMais2-.3?g.montre():T<tRond2-.3?g.reflechit():T<tCelui1-.3?g.fier():T<tCarres2+.3?g.montre():g.fier();
      else if(T<r) T<tQuel-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tMaisR-.3?g.regarde():T<tTroisR-.3?g.reflechit():T<tTrianglesR-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
