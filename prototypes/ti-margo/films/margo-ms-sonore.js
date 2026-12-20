/* MOYENNE SECTION, SHORT 37 « La cuisine en musique » (ms_motif_sonore), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §4.
   Dans la cuisine, une cuillère en bois : sur la boîte retournée, toc ; sur la casserole retournée, bing. Toc, bing (× 2).
   Question : toc, toc, bing ; cartes rouge (boîte, casserole) en haut, JAUNE (boîte, boîte, casserole) au milieu, bleue (casserole, casserole, boîte)
   en bas → la jaune. 12 s de silence. Aucun bruitage ajouté (la voix dit « toc », « bing »). */
FILMS['sonore']=function(outils){
  const SOLK=1500, BX=200, PX=862, YO=1330, CW=900, CH=224, CY=[345,605,865], CARTES=[['rouge',['B','P']],['jaune',['B','B','P']],['bleu',['P','P','B']]];
  const DUR={'00-accroche':16.714,'01-question':15.54,'01b-reponse':12.642,'02-jeu':14.927};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCuisine=m0('cuisine'), tToc0=m0('toc',1), tBing0=m0('bing',1), tEcoute=m0('ecoute'), c0=[m0('toc',2),m0('bing',2),m0('toc',3),m0('bing',3)];
  const mq=m('01-question'), cq=[mq('toc',1),mq('toc',2),mq('bing',1),mq('toc',3),mq('toc',4),mq('bing',2)], tQuelle=mq('quelle'), tCarte=mq('carte');
  const mr=m('01b-reponse'), cr=[mr('toc',1),mr('toc',2),mr('bing')], tJaune=mr('jaune');
  const mj=m('02-jeu'), tCuil=mj('cuillere'), tBoiteJ=mj('boite'), tCassJ=mj('casserole'), cj=[mj('toc',1),mj('toc',2),mj('bing')], tBye=mj('bientot');
  /* les coups de cuillère : [instant, 'B' = la boîte | 'P' = la casserole] */
  const COUPS=[[tToc0,'B'],[tBing0,'P'],[c0[0],'B'],[c0[1],'P'],[c0[2],'B'],[c0[3],'P'],...cq.map((t,k)=>[t,k%3===2?'P':'B']),[cr[0],'B'],[cr[1],'B'],[cr[2],'P']];

  function decor(c){ c.fillStyle='#fff4e0'; c.fillRect(0,0,1080,SOLK); c.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=140) c.fillRect(x,0,64,SOLK);
    /* la crédence carrelée */
    c.fillStyle='#e3f2ea'; c.fillRect(0,1080,1080,SOLK-1080); c.strokeStyle='rgba(80,140,110,.25)'; c.lineWidth=3; for(let y=1080;y<SOLK;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } for(let x=0;x<1080;x+=70){ c.beginPath(); c.moveTo(x,1080); c.lineTo(x,SOLK); c.stroke(); }
    const g=c.createLinearGradient(0,SOLK,0,1920); g.addColorStop(0,'#f1d3a8'); g.addColorStop(1,'#dcae78'); c.fillStyle=g; c.fillRect(0,SOLK,1080,420); c.fillStyle='#fff'; c.fillRect(0,SOLK-14,1080,16);
    c.strokeStyle='rgba(138,90,43,.22)'; c.lineWidth=4; for(const y of [1560,1640,1740,1860]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }
  /* la boîte en carton retournée : (x, yBas), w = sa largeur */
  function boite(c,x,yB,w,l=0){ const h=w*.78; if(l>0) lueurMS(c,x,yB-h/2,w*.85,h*.9,l); c.save(); c.lineJoin='round'; c.fillStyle='#d9a066'; c.strokeStyle='#7a4f24'; c.lineWidth=Math.max(3,w*.025);
    c.beginPath(); c.roundRect(x-w/2,yB-h,w,h,w*.04); c.fill(); c.stroke(); c.fillStyle='#c48a4f'; c.beginPath(); c.moveTo(x+w/2,yB-h); c.lineTo(x+w/2+w*.12,yB-h-w*.1); c.lineTo(x+w/2+w*.12,yB-w*.1); c.lineTo(x+w/2,yB); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e8b97f'; c.beginPath(); c.moveTo(x-w/2,yB-h); c.lineTo(x-w/2+w*.12,yB-h-w*.1); c.lineTo(x+w/2+w*.12,yB-h-w*.1); c.lineTo(x+w/2,yB-h); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,236,190,.85)'; c.fillRect(x-w*.07,yB-h,w*.14,h); c.restore(); }
  /* la casserole retournée : (x, yBas), w = la largeur du bord */
  function casserole(c,x,yB,w,l=0){ const h=w*.5; if(l>0) lueurMS(c,x,yB-h/2,w*.8,h*1.2,l); c.save(); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#343a40'; c.lineWidth=w*.075; c.beginPath(); c.moveTo(x+w*.42,yB-h*.18); c.lineTo(x+w*.62,yB-h*.62); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=Math.max(3,w*.022); c.beginPath(); c.moveTo(x-w/2,yB); c.lineTo(x-w*.44,yB-h); c.lineTo(x+w*.44,yB-h); c.lineTo(x+w/2,yB); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(x-w*.32,yB-h*.86,w*.08,h*.7); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-w*.54,yB-w*.05,w*1.08,w*.07,w*.03); c.fill(); c.stroke(); c.restore(); }
  /* le dessin d'un bruit : B = la boîte (toc), P = la casserole (bing), centré en (x, y) */
  const dessin=(c,k,x,y,sz,l=0)=>k==='B'?boite(c,x-sz*.05,y+sz*.36,sz*.82,l):casserole(c,x-sz*.06,y+sz*.24,sz*.88,l);
  function tuile(c,k,x,y,sz,{l=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.translate(-x,-y); if(l>0) lueurMS(c,x,y,sz*.8,sz*.8,l);
    c.fillStyle='#fff'; c.strokeStyle=k==='B'?'#a0682e':'#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-sz/2,y-sz/2,sz,sz,sz*.16); c.fill(); c.stroke(); dessin(c,k,x,y,sz*.8); c.restore(); }
  function carte(c,i,{lueur=0,pale=0,L=()=>0}={}){ const [co,M]=CARTES[i], [cl,cf]=DE_MS[co], y=CY[i], f=cc=>cc.roundRect(540-CW/2,y-CH/2,CW,CH,34);
    haloMS(c,f,lueur); haloMS(c,f,pale,{pale:true}); c.save(); c.fillStyle='#fff'; c.strokeStyle=co==='jaune'?'#f5b800':cf; c.lineWidth=14; c.beginPath(); f(c); c.fill(); c.stroke();
    c.globalAlpha=.25; c.fillStyle=cl; c.beginPath(); c.roundRect(540-CW/2+10,y-CH/2+10,CW-20,CH-20,26); c.fill(); c.restore();
    M.forEach((k,n)=>dessin(c,k,540+(n-(M.length-1)/2)*270,y,190,L(n))); }
  /* la cuillère en bois : du manche (x0, y0) à la palette (x1, y1) */
  function cuillere(c,x0,y0,x1,y1,s=1){ const a=Math.atan2(y1-y0,x1-x0), L=Math.hypot(x1-x0,y1-y0); c.save(); c.translate(x0,y0); c.rotate(a); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#8a5a2b'; c.lineWidth=24*s; c.beginPath(); c.moveTo(-40*s,0); c.lineTo(L-50*s,0); c.stroke(); c.strokeStyle='#d9a066'; c.lineWidth=16*s; c.stroke();
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5*s; c.beginPath(); c.ellipse(L-10*s,0,48*s,30*s,0,0,7); c.fill(); c.stroke(); c.restore(); }
  /* où est la palette de la cuillère, et où va la main : au repos, ou levée puis posée sur l'objet frappé */
  const CIBLE={B:[BX+50,YO-196],P:[PX-40,YO-150]}, MAIN={B:[430,1330],P:[690,1310]};
  const mainPxV=()=>{ const v=mainD.g.getWorldPosition(new THREE.Vector3()).project(camera); return [(v.x+1)*540,(1-v.y)*960]; };
  /* un tabouret : le dessus en (x, yHaut) ; les pieds jusqu'au sol */
  function tabouret(c,x,yH){ c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; for(const d of [-1,1]){ c.beginPath(); c.moveTo(x+d*90,yH+20); c.lineTo(x+d*120,1640); c.lineTo(x+d*92,1640); c.lineTo(x+d*66,yH+20); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(x-110,yH+130,220,22,8); c.fill(); c.stroke(); c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(x-150,yH,300,34,12); c.fill(); c.stroke(); c.restore(); }
  function etagere(c){ c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=6;
    for(const x of [250,830]){ c.beginPath(); c.moveTo(x-16,490); c.lineTo(x+16,490); c.lineTo(x+16,540); c.lineTo(x-16,580); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(160,466,760,26,8); c.fill(); c.stroke(); c.restore(); }
  function tableJeu(c){ c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7;
    for(const x of [130,906]){ c.beginPath(); c.roundRect(x,936,44,SOLK-936+10,8); c.fill(); c.stroke(); }
    c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(80,898,920,44,12); c.fill(); c.stroke(); c.restore(); }
  function coup(T){ let best=null; for(const [t,k] of COUPS){ const d=T-t; if(d>-.55&&d<.35&&(!best||Math.abs(d)<Math.abs(best[0]))) best=[d,k]; } return best; }
  const lueurCoup=(T,k)=>Math.max(0,...COUPS.filter(x=>x[1]===k).map(([t])=>lueurMA(T,t-.05,t+.45,.12)));

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* la cuillère, la boîte, la casserole, en grand */
      const z1=zoom(T,tCuil-.2,.4), z2=zoom(T,tBoiteJ-.2,.4), z3=zoom(T,tCassJ-.2,.4), lb=Math.max(lueurMA(T,cj[0]-.1,cj[0]+.5),lueurMA(T,cj[1]-.1,cj[1]+.5)), lp=lueurMA(T,cj[2]-.1,cj[2]+.9);
      /* relecture 4 : la cuillère est posée sur une étagère, la boîte et la casserole sur la table de la cuisine */
      etagere(fond); tableJeu(fond);
      if(z1>0){ fond.save(); fond.translate(540,466); fond.scale(z1,z1); cuillere(fond,-300,-20,300,-45,1.5); fond.restore(); }
      if(z2>0){ fond.save(); fond.translate(290,900); fond.scale(z2,z2); boite(fond,0,0,330,lb); fond.restore(); }
      if(z3>0){ fond.save(); fond.translate(780,900); fond.scale(z3,z3); casserole(fond,0,0,360,lp); fond.restore(); }
      K.nuit(T); return; }
    /* la boîte et la casserole retournées, chacune sur un tabouret, de chaque côté de Ti Margo */
    tabouret(fond,BX,YO); tabouret(fond,PX,YO); boite(fond,BX,YO,250,lueurCoup(T,'B')*.9); casserole(fond,PX,YO,290,lueurCoup(T,'P')*.9);  /* relecture 4 : le manche dans l'image */
    /* la cuillère, dans la main de Ti Margo */
    { const [hx,hy]=mainPxV(), c=coup(T); let tx=hx+70, ty=hy-190;
      if(c){ const [d,k]=c, [cx,cy]=CIBLE[k], lev=d<0?Math.sin(Math.PI*Math.min(1,-d/.55))*90:Math.min(1,d/.35)*70; tx=cx; ty=cy-lev; }
      cuillere(dev,hx,hy,tx,ty); }
    if(T<q){ const zb=zoom(T,tToc0-.2,.4), zp=zoom(T,tBing0-.2,.4);
      tuile(fond,'B',310,600,320,{z:zb,l:Math.max(lueurMA(T,tToc0-.1,tToc0+1.2),lueurMA(T,c0[0]-.1,c0[0]+.5),lueurMA(T,c0[2]-.1,c0[2]+.5))});
      tuile(fond,'P',770,600,320,{z:zp,l:Math.max(lueurMA(T,tBing0-.1,tBing0+1.2),lueurMA(T,c0[1]-.1,c0[1]+.5),lueurMA(T,c0[3]-.1,c0[3]+.8))});
      if(T<tToc0-.3) ceintureMS(fond,540,330,.8);
      K.nuit(T); return; }
    const R=T>=r;
    CARTES.forEach((_,i)=>{ const pa=!R?luMS(T,tCarte-.4)*.7:0, lu=R&&i===1?luMS(T,tJaune-.3):0;
      carte(fond,i,{pale:pa,lueur:lu,L:R&&i===1?(n=>lueurMA(T,cr[n]-.1,cr[n]+1.3)):(()=>0)}); });
    K.nuit(T); }

  function versV(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry), cy=(SOL_V-960)/PPU_V; let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_V-z)/D_V; mx=((X_V(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((cy+(960-py)/PPU_V*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD='poing'; P.tetY=.3; P.regY=.3; }
  /* la main qui tient la cuillère : au repos devant lui, ou au-dessus de l'objet frappé */
  function tient(P,T){ const c=coup(T); if(c){ const [d,k]=c, [mx,my]=MAIN[k]; versV(P,mx,my-(d<0?Math.sin(Math.PI*Math.min(1,-d/.55))*50:0)); P.regX=k==='B'?.3:-.3; P.tetX=k==='B'?.15:-.15; } else versV(P,650,1330); }

  miniMSv(c0[0]+.3,'Toc, <span style="color:#e67700">bing</span> :<br>un motif qui s’entend !',{y:215,fs:72,x:60,w:960});
  const f=K.film({ titre:'La cuisine en musique', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85;
      if(T>=jeu){ if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6); }
      else if(T<acc+1.4) g.salut(T-acc,1.4);
      else { tient(P,T); if(T>=K.fin('01-question')&&T<r){ P.tetZ=-.13; P.tetY=.1; P.paupiere=-1.1; P.jaw=.09; P.mg.set(-.84,2.95,.3); P.cg.set(-1.12,2.12,.12); } else if(T>=tJaune-.3&&T<jeu){ P.jaw=.4; } }
      dessiner(T); if(window.MINI) P.jaw=.5; } });
  f.question.rebours=12; return f;
};
