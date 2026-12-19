/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 09 : « L'escalier du soir » (micro ps_quantite_comptine), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§7). Les nombres se disent toujours dans le même ordre, en partant de un. Mot nouveau : la comptine.
   Chaque mot de la comptine allume une marche ; on ne dit jamais « il y a six marches ». Ti Margo (bonnet de nuit) monte en sautant de marche en marche.
   Question : quel nombre ai-je oublié ? → trois, la carte BLEUE, à droite (trois doigts). 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

FILMS['comptine']=function(outils){
  const DUR={'00-accroche':8.183,'01-comptine':6.459,'02-ensemble':8.364,'03-question':15.801,'03b-reponse':14.366,'04-jeu':11.382};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {FIN,fond,dev,m}=K, [acc,c1,c2,q,r,jeu]=K.t;
  const NB=['un','deux','trois','quatre','cinq','six'];
  const m0=m('00-accroche'), tCompte=m0('compte');
  const m1=m('01-comptine'), w1=NB.map(n=>m1(n)), tHaut=m1('haut');
  const m2=m('02-ensemble'), w2=NB.map(n=>m2(n)), tDis=m2('Dis');
  const mq=m('03-question'), wq=[mq('un'),mq('deux'),mq('quatre'),mq('cinq'),mq('six')], tOh=mq('Oh'), tMontre=mq('Montre');
  const mr=m('03b-reponse'), wr=[mr('un',1),mr('deux',1),mr('trois',1)], tOubl=mr('trois',2), tTD=mr('trois',3), tCarte=mr('carte'), tBleue=mr('bleue'), wf=NB.map((n,i)=>mr(n,[2,2,4,1,1,1][i]));
  const mj=m('04-jeu'), tSix=mj('six'), tCompt=mj('comptine'), tBye=mj('bientôt');

  const X0=560, SW=170, SH=56;   /* l'escalier : la 1re marche commence en X0 ; largeur et hauteur d'une marche */
  function decor(c){ let g=c.createLinearGradient(0,0,0,940); g.addColorStop(0,'#3b4a7a'); g.addColorStop(1,'#56689c'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    /* la fenêtre du soir, la lune */
    c.fillStyle='#22305c'; c.strokeStyle='#e9d8a6'; c.lineWidth=12; c.beginPath(); c.roundRect(120,120,300,320,20); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(320,220,46,0,7); c.fill(); c.fillStyle='#22305c'; c.beginPath(); c.arc(342,206,40,0,7); c.fill();
    c.fillStyle='#fff9db'; for(const [x,y] of [[180,190],[230,330],[370,370],[170,400]]){ c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }
    c.strokeStyle='#e9d8a6'; c.lineWidth=8; c.beginPath(); c.moveTo(270,120); c.lineTo(270,440); c.moveTo(120,280); c.lineTo(420,280); c.stroke();
    /* la lampe allumée, au mur */
    g=c.createRadialGradient(760,250,10,760,250,330); g.addColorStop(0,'rgba(255,224,130,.75)'); g.addColorStop(1,'rgba(255,224,130,0)'); c.fillStyle=g; c.fillRect(400,0,720,620);
    c.fillStyle='#ffe066'; c.strokeStyle='#c99a06'; c.lineWidth=5; c.beginPath(); c.moveTo(710,200); c.lineTo(810,200); c.lineTo(790,140); c.lineTo(730,140); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.fillRect(754,200,12,70);
    /* le sol du couloir */
    g=c.createLinearGradient(0,940,0,1080); g.addColorStop(0,'#a87b52'); g.addColorStop(1,'#8b6240'); c.fillStyle=g; c.fillRect(0,940,1920,140);
    c.strokeStyle='rgba(60,30,10,.2)'; c.lineWidth=3; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,940); c.lineTo(x-60,1080); c.stroke(); } }

  /* l'escalier ; al[i] = la lumière de la marche i (0 → 5) */
  function escalierPS(c,al){ for(let i=0;i<6;i++){ const x=X0+i*SW, y=940-(i+1)*SH, l=Math.min(1,al[i]||0);
      c.fillStyle='#c9925e'; c.strokeStyle='#7a4f2a'; c.lineWidth=6; c.beginPath(); c.rect(x,y,1920-x+10,SH); c.fill(); c.stroke();
      c.fillStyle='#e0b07a'; c.beginPath(); c.rect(x,y,1920-x+10,14); c.fill();
      if(l>0){ lueurPS(c,x+SW/2,y+10,SW*.9,70,l); c.save(); c.globalAlpha=l; c.fillStyle='#ffd43b'; c.strokeStyle='#e8a700'; c.lineWidth=5; c.beginPath(); c.roundRect(x+6,y+4,SW-12,SH-10,10); c.fill(); c.stroke(); c.restore(); } }
    c.strokeStyle='#7a4f2a'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(X0+40,940-SH-230); c.lineTo(X0+5*SW+120,940-6*SH-230); c.stroke();
    c.lineWidth=8; for(let i=0;i<6;i++){ const x=X0+40+i*SW+(i===5?80:0), y=940-(i+1)*SH; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-230-(i===5?0:0)); c.stroke(); } }
  /* la place de Ti Margo sur la marche k (0 = le sol, en bas) */
  const PM=k=>k===0?[400,940]:[X0+(k-1)*SW+(k===6?140:85),940-k*SH];
  /* où est Ti Margo : cles = [[instant d'arrivée, marche], …] ; un petit saut de d secondes avant chaque arrivée */
  function ouEst(T,cles,d=.32){ let k=cles[0][1]; for(const [t,j] of cles.slice(1)){ if(T>=t){ k=j; continue; } if(T>t-d){ const u=(T-t+d)/d, a=PM(k), b=PM(j), h=Math.abs(j-k)>1?110:60;
      return [a[0]+(b[0]-a[0])*douxE(u),a[1]+(b[1]-a[1])*u-Math.sin(Math.PI*u)*h]; } break; } return PM(k); }
  const DESC=[6,5,4,3,2,1,0].map((k,i)=>[c2+.6+i*.2,k]);
  const CLES=T=>T<c1?[[0,0]]:T<c2?[[0,0],...w1.map((t,i)=>[t+.05,i+1])]:T<q?[[0,6],...DESC,...w2.map((t,i)=>[t+.05,i+1])]:T<r?[[0,0],...wq.map((t,i)=>[t+.05,[1,2,4,5,6][i]])]:[[0,6]];

  /* une grande carte avec une main ; dl = la lumière de chaque doigt levé */
  const WC=300, HC=430, carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34), BOUT=[[-72,-63],[-46,-121],[-16,-142]];
  function cartePS(c,x,y,coul,bord,n,z,dl=[],s=2.2){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const hx=x+42, hy=y+HC/2-78; dl.forEach((l,i)=>i<n&&lueurPS(c,hx+BOUT[i][0]*s,hy+BOUT[i][1]*s,58,58,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }
  /* une trace de pas (le jeu) */
  function pasPS(c,x,y,gauche,l,z){ if(z<=0) return; lueurPS(c,x,y,150,110,l); c.save(); c.globalAlpha=Math.min(1,z); c.translate(x,y); c.scale(gauche?-1.35:1.35,1.35); c.rotate(.1); c.fillStyle='#fff3bf'; c.strokeStyle='#c99a06'; c.lineWidth=5;
    c.beginPath(); c.ellipse(0,0,74,40,0,0,7); c.fill(); c.stroke(); for(const [dx,dy,rr] of [[78,-30,15],[90,-6,13],[90,18,12],[80,38,11]]){ c.beginPath(); c.arc(dx,dy,rr,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* le bonnet de nuit de Ti Margo, en 3D */
  const bon=new THREE.Group(); bon.position.set(0,.42,-.04); bon.rotation.set(-.15,0,-.35); tete.add(bon);
  const TRB=contour(.014,0x1c3d7a); piece(bon,new THREE.ConeGeometry(.46,1.0,28),toon(0x4dabf7),[0,.4,0],TRB);
  piece(bon,new THREE.TorusGeometry(.45,.08,12,32),toon(0xffffff),[0,-.06,0],TRB).rotation.x=Math.PI/2; piece(bon,new THREE.SphereGeometry(.14,16,12),toon(0xffe066),[0,.92,0],TRB);

  const al=(T,t,fin)=>T>=t-.05&&T<fin?douxE(entreE(T,t-.05,t+.25)):0;
  function dessiner(T){ K.debut();
    if(T>=jeu){ for(let i=0;i<6;i++){ const t=tSix-.9+i*.15; pasPS(fond,720+i*205,i%2?985:835,i%2===0,luPS(T,tCompt-.2+i*.25,tCompt+.4+i*.25),entreE(T,t,t+.3)); } }
    else { let L=[];
      if(T>=c1&&T<c2) L=w1.map(t=>al(T,t,c2));
      else if(T>=c2&&T<q) L=w2.map(t=>al(T,t,q));
      else if(T>=q&&T<r) L=[al(T,wq[0],r),al(T,wq[1],r),0,al(T,wq[2],r),al(T,wq[3],r),al(T,wq[4],r)];
      else if(T>=r){ const fin=wf[0]-.4; L=[0,1,2].map(i=>Math.max(al(T,wr[i],fin),i===2?luPS(T,tOubl-.1,tTD-.2):0)); if(T>=wf[0]-.4) L=wf.map(t=>al(T,t,jeu)); }
      escalierPS(fond,L);
      if(T>=q){ const enR=T>=r, zc=entreE(T,tMontre-.6,tMontre); const CJ=[700,280], CB=[1080,280];
        haloPS(fond,carteTrace(...CB),enR?luPS(T,tCarte-.1,wf[0]-.3):0,{ep:40}); haloPS(fond,carteTrace(...CJ),enR?luPS(T,tBleue+.3,wf[0]-.3):0,{pale:true});
        cartePS(fond,...CJ,'#ffe066','#e0a800',2,zc); cartePS(fond,...CB,'#74c0fc','#1864ab',3,zc,enR?[0,1,2].map(i=>luPS(T,tTD+i*.25,wf[0]-.3)):[]); } }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(c1+4,'La comptine :<br><span style="color:#d9480f">un, deux, trois…</span>',{y:22,fs:74,x:1040,w:840});
  const f=K.film({ titre:"L'escalier du soir", cuts:[c1,q,r,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.taille=.78;
      const [px,py]=T>=jeu?[300,940]:ouEst(T,CLES(T)); scene.x=X_PS(px); scene.y=scene.ySol=H_PS(940-py); scene.ry=T>=jeu?.2:(T>=c1&&T<r?.5:.25);
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<c1) T>=tCompte?g.montre():g.ouvre();
      else if(T<c2) T>=tHaut?g.fier():g.montre();
      else if(T<q) T<tDis?g.ouvre():g.montre();
      else if(T<r) T<tOh?g.montre():T<tMontre?g.oups?g.oups():g.ouvre():T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tCarte&&T<wf[0]?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
