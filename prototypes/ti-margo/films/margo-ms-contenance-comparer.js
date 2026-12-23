/* MOYENNE SECTION, SHORT 46 « Les seaux des chèvres » (ms_contenance_comparer), 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §46.
   Dans des seaux pareils, là où l'eau monte le plus haut, il y a le plus d'eau. Un pré au soleil ; trois chèvres naturelles, debout, de profil
   (elles regardent à droite), chacune derrière SON seau ; trois GROS seaux transparents strictement pareils, pieds alignés (on voit l'eau :
   contour, surface claire). Ti Margo seul, en bas, tient une lance d'arrosage (le tuyau part vers la droite, jamais sur lui).
   Accroche : il remplit les seaux un par un ; le jet monte ENTRE deux seaux et entre par le bord droit de chacun (il ne passe ni devant un seau,
   ni devant une chèvre) : à gauche presque plein, au milieu à moitié, à droite un peu.
   Question : même lumière pâle sur les trois seaux, 12 s de silence, rien ne s'allume.
   Réponse : le seau de GAUCHE s'allume, sa surface brille ; Ti Margo remet de l'eau dans les deux autres (l'eau monte), puis les trois chèvres
   baissent la tête et boivent dans LEUR seau. Gestes LOCAUX (leçon 9) : aucune main près du visage. Fin « C'est fini. À bientôt ! ». */
FILMS['contenance-comparer']=function(outils){
  /* constantes lues par le décor : AVANT kitMSv */
  const SC=[230,560,890], RIM=820, YS=1040, TW=110, BWs=85;       /* les seaux : milieux ; le bord ; le pied ; demi-largeur en haut, en bas */
  const NIV0=[.85,.5,.2], NIV1=.85;                                 /* presque plein ; à moitié ; un peu ; après la réponse */
  const YH=770;                                                      /* les sabots des chèvres (au-dessus du jet, qui passe vers 800) */
  const DUR={'00-accroche':9.455,'01-question':6.875,'01b-reponse':10.863,'02-fin':3.484};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tChaud=m0('chaud'), tChevres0=m0('chevres'), tSoif=m0('soif'), tRemplis=m0('remplis'), tPareils=m0('pareils');
  const mq=m('01-question'), tChevreQ=mq('chevre'), tDeauQ=mq('deau'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tSeau=mr('seau'), tMonte=mr('monte'), tDeauR=mr('deau'), tAutres=mr('autres'), tRemets=mr('remets');
  const tBye=m('02-fin')('bientot');

  /* ---------- le pré ---------- */
  function decor(c){ const g=c.createLinearGradient(0,0,0,660); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,660);
    nuageMS(c,560,250,.45);
    c.fillStyle='#b2f2bb'; for(const [x,rr] of [[120,170],[480,230],[900,190]]){ c.beginPath(); c.arc(x,660,rr,Math.PI,0); c.fill(); }
    const h=c.createLinearGradient(0,640,0,1920); h.addColorStop(0,'#a9e34b'); h.addColorStop(1,'#74b816'); c.fillStyle=h; c.fillRect(0,640,1080,1280);
    c.strokeStyle='rgba(43,138,62,.35)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<46;k++){ const x=20+(k*233)%1040, y=700+(k*157)%1150; if(y>1060&&y<1700&&x>120&&x<960) continue; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-16); c.moveTo(x,y); c.lineTo(x+7,y-15); c.stroke(); }
    /* des fleurs dans les coins du bas */
    for(const [x,y,co] of [[70,1640,'#ffd43b'],[130,1690,'#ffffff'],[990,1650,'#ffffff'],[1040,1600,'#ffd43b']]){ c.fillStyle=co; for(let k=0;k<5;k++){ const a=k*Math.PI*2/5; c.beginPath(); c.arc(x+Math.cos(a)*12,y+Math.sin(a)*12,10,0,7); c.fill(); } c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); }
    /* les ombres des seaux */
    for(const x of SC) ombreMS(c,x,YS+4,140,20,.3); }
  /* le soleil (il brille à « chaud ») */
  function soleil(c,T){ if(window.MINI) return;   /* miniature : ses rayons dépasseraient sous le titre */
    const l=luMS(T,tChaud-.3,tChaud+1.4), x=880, y=330; if(l>0) lueurMS(c,x,y,150,150,l*.8);
    c.save(); c.strokeStyle='#fcc419'; c.lineWidth=9; c.lineCap='round'; for(let k=0;k<10;k++){ const a=k*Math.PI/5+T*.15; c.beginPath(); c.moveTo(x+Math.cos(a)*72,y+Math.sin(a)*72); c.lineTo(x+Math.cos(a)*(96+10*l),y+Math.sin(a)*(96+10*l)); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#f59f00'; c.lineWidth=5; c.beginPath(); c.arc(x,y,58,0,7); c.fill(); c.stroke(); c.restore(); }

  /* ---------- une chèvre debout, de profil (elle regarde à droite) : (x, yH) = le milieu du corps, au sol ; tete 0 levée → 1 baissée (elle boit) ;
     bouche 0 → 1 (elle bêle) ---------- */
  function chevre(c,x,yH,{tete=0,bouche=0,T=0,k=0}={}){ c.save(); c.translate(x,yH); c.lineJoin='round'; c.lineCap='round';
    const B='#f8f9fa', TR='#868e96', OMB='#dee2e6';
    const patte=(px,co)=>{ c.strokeStyle=TR; c.lineWidth=24; c.beginPath(); c.moveTo(px,-100); c.lineTo(px,-10); c.stroke(); c.strokeStyle=co; c.lineWidth=17; c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(px-12,-14,24,14,4); c.fill(); };
    patte(-60,OMB); patte(55,OMB);                                                           /* les pattes de l'autre côté */
    /* la queue, relevée */
    c.fillStyle=B; c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.moveTo(-100,-160); c.quadraticCurveTo(-130,-196,-118,-206); c.quadraticCurveTo(-100,-190,-88,-168); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=5; c.beginPath(); c.ellipse(0,-135,110,50,0,0,7); c.fill(); c.stroke();          /* le corps */
    c.fillStyle='rgba(134,142,150,.12)'; c.beginPath(); c.ellipse(-4,-112,92,24,0,0,7); c.fill();
    patte(-82,B); patte(74,B);                                                                /* les pattes de devant (de notre côté) */
    /* le cou et la tête : la tête pivote vers le seau */
    const u=douxE(Math.max(0,Math.min(1,tete))), S=[72,-150], H=[105+(112-105)*u,-215+(-22+215)*u], a=.15+(.85-.15)*u+Math.sin(T*2+k)*.03*(1-u);
    for(const [co,w] of [[TR,52],[B,44]]){ c.strokeStyle=co; c.lineWidth=w; c.beginPath(); c.moveTo(...S); c.quadraticCurveTo(S[0]+30,S[1]-20+60*u,H[0]-6,H[1]+10); c.stroke(); }
    c.translate(...H); c.rotate(a);
    /* les cornes (vers l'arrière), l'oreille, le crâne, le museau, l'œil, la barbiche */
    c.strokeStyle='#a68a64'; c.lineWidth=10; c.beginPath(); c.moveTo(-10,-24); c.quadraticCurveTo(-26,-50,-46,-52); c.stroke(); c.beginPath(); c.moveTo(4,-28); c.quadraticCurveTo(-8,-56,-30,-62); c.stroke();
    c.fillStyle=B; c.strokeStyle=TR; c.lineWidth=4; c.save(); c.translate(-28,-4); c.rotate(.55); c.beginPath(); c.ellipse(0,0,28,11,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(2,0,18,5,0,0,7); c.fill(); c.restore();
    c.fillStyle=B; c.beginPath(); c.ellipse(0,0,44,32,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(36,12,28,21,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(56,6,7,5,0,0,7); c.fill();
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(6,-8,6,7,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(8,-10,2,0,7); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); if(bouche>0){ c.fillStyle='#c2255c'; c.ellipse(46,26,10,6*bouche+2,0,0,7); c.fill(); } else { c.moveTo(38,26); c.quadraticCurveTo(48,30,58,24); c.stroke(); }
    c.fillStyle=OMB; c.strokeStyle=TR; c.lineWidth=3; c.beginPath(); c.moveTo(24,30); c.lineTo(30,56); c.lineTo(40,30); c.closePath(); c.fill(); c.stroke();
    c.restore(); }

  /* ---------- un éclat doré, juste au-dessus de l'eau (dans le vide du seau : il ne teinte pas l'eau) ---------- */
  function eclat(c,x,y,R,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath();
    for(let k=0;k<8;k++){ const a=-Math.PI/2+k*Math.PI/4, rr=k%2?R*.36:R; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

  /* ---------- un gros seau transparent, vu de côté : L = la part d'eau ; l halo doré (sous l'eau) ; br la surface brille ; flot(c, ys) le jet ---------- */
  const corpsS=(cc,x,d=0)=>{ const w=TW-d, b=BWs-d, y0=RIM+d*.5, y1=YS-d, rr=18; cc.moveTo(x-w,y0); cc.lineTo(x-b,y1-rr); cc.quadraticCurveTo(x-b,y1,x-b+rr,y1); cc.lineTo(x+b-rr,y1); cc.quadraticCurveTo(x+b,y1,x+b,y1-rr); cc.lineTo(x+w,y0); cc.closePath(); };
  const ysDe=L=>YS-10-(YS-10-(RIM+16))*L, hwS=y=>BWs-8+(TW-BWs)*((YS-y)/(YS-RIM));
  /* les lumières d'un seau : peintes AVANT les chèvres (elles ne teintent ni les pattes ni les sabots) */
  function lumiereSeau(c,x,{l=0,pa=0}={}){ if(pa>0) lueurMS(c,x,(RIM+YS)/2+10,165,140,pa);
    if(l>0) haloMS(c,cc=>{ corpsS(cc,x); cc.moveTo(x+TW,RIM); cc.ellipse(x,RIM,TW,22,0,0,Math.PI*2); },l,{ep:26}); }
  function seau(c,x,L,{br=0,flot=null}={}){ c.save(); c.lineJoin='round';
    c.fillStyle='rgba(248,252,255,.88)'; c.beginPath(); corpsS(c,x); c.fill();   /* plastique clair : l'herbe ne verdit pas le seau */
    c.fillStyle='rgba(206,212,218,.55)'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.ellipse(x,RIM,TW,22,0,Math.PI,0); c.fill(); c.stroke();   /* le bord du fond de l'ouverture */
    const ys=ysDe(L);
    if(L>0){ c.save(); c.beginPath(); corpsS(c,x,8); c.clip(); c.fillStyle='#74c0fc'; c.fillRect(x-TW,ys,TW*2,YS-ys); c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(x+30,ys,26,YS-ys);
      c.beginPath(); c.rect(x-TW,ys,TW*2,YS); c.clip(); c.strokeStyle='#1971c2'; c.lineWidth=7; c.beginPath(); corpsS(c,x,8); c.stroke(); c.restore();
      const rx=hwS(ys); c.fillStyle='#e7f5ff'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.ellipse(x,ys,rx,Math.max(6,rx*.19),0,0,7); c.fill(); c.stroke();
      if(br>0){ const k=Math.min(1,br); c.save(); c.globalAlpha=k; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.ellipse(x,ys,rx,Math.max(6,rx*.19),0,0,7); c.stroke(); c.restore();
        eclat(c,x-rx*.55,ys-24,16,k); eclat(c,x+rx*.55,ys-24,16,k); } }
    if(flot) flot(c,L>0?ys:YS-10);
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineCap='round'; c.lineWidth=9; c.beginPath(); c.moveTo(x-TW+24,RIM+34); c.lineTo(x-BWs+18,YS-30); c.stroke();
    c.strokeStyle='#2f4858'; c.lineWidth=6; c.beginPath(); corpsS(c,x); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=12; c.beginPath(); c.ellipse(x,RIM,TW,22,0,0,Math.PI); c.stroke();                 /* le bord, devant */
    c.strokeStyle='#2f4858'; c.lineWidth=4; c.beginPath(); c.ellipse(x,RIM,TW+6,26,0,0,Math.PI); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*(TW-6),RIM+30,9,0,7); c.fill(); c.stroke(); }   /* les oreilles de l'anse */
    c.restore(); }

  /* ---------- la lance d'arrosage et son tuyau ; le jet ---------- */
  const NOZ=[8,-46];   /* le bout de la lance, depuis le poing */
  function lance(c,fx,fy){ c.save(); c.lineCap='round'; c.lineJoin='round';
    /* le tuyau vert : du poing vers la droite, puis par terre jusqu'au bord (il ne passe jamais sur Ti Margo) */
    for(const [co,w] of [['#2b8a3e',22],['#51cf66',15]]){ c.strokeStyle=co; c.lineWidth=w; c.beginPath(); c.moveTo(fx+4,fy+20); c.bezierCurveTo(fx+150,fy+40,fx+200,1630,fx+320,1660); c.lineTo(1200,1665); c.stroke(); }
    c.fillStyle='#fab005'; c.strokeStyle='#a87900'; c.lineWidth=4; c.translate(fx,fy); c.rotate(.2); c.beginPath(); c.roundRect(-11,-52,22,72,8); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(-13,-58,26,12,4); c.fill(); c.restore(); }
  /* le jet : une courbe du bout de la lance jusqu'à l'eau du seau k, entrée par le bord DROIT ; u0 → u1 = la partie visible */
  /* (la courbe a la même forme quel que soit le niveau : sommet ≈ 800 : juste au-dessus du bord droit (820), sous les sabots (770), jamais devant une patte ; puis l'eau tombe droit) */
  function jet(c,[x0,y0],k,ys,u0,u1){ if(u1<=u0) return; const x=SC[k], P=[[x0,y0],[x+155,900],[x+142,715],[x+72,RIM+16]];
    const pt=t=>{ const s=1-t; return [0,1].map(i=>s*s*s*P[0][i]+3*s*s*t*P[1][i]+3*s*t*t*P[2][i]+t*t*t*P[3][i]); };
    const L=[]; for(let i=0;i<=36;i++) L.push(pt(i/36)); for(let i=1;i<=8;i++) L.push([x+72,RIM+16+(ys-RIM-16)*i/8]);
    const n=L.length-1, i0=Math.floor(u0*n), i1=Math.ceil(u1*n);
    c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [co,w] of [['#1c7ed6',16],['#a5d8ff',9]]){ c.strokeStyle=co; c.lineWidth=w; c.beginPath(); for(let i=i0;i<=i1;i++) i>i0?c.lineTo(...L[i]):c.moveTo(...L[i]); c.stroke(); }
    c.fillStyle='#e7f5ff'; for(const d of [.3,.55,.8]){ const p=L[Math.round(i0+(i1-i0)*d)]; c.beginPath(); c.arc(p[0]+5,p[1],3,0,7); c.fill(); } c.restore(); }

  /* ---------- les instants : où est Ti Margo, les jets, les niveaux ---------- */
  const XR=SC.map((x,k)=>x-(k===2?80:55)), XQ=540, OFF=205, FY=1300;   /* Ti Margo quand il remplit le seau k (au seau 3, 25 px plus à gauche : la queue reste dans l'écran) ; pendant la question ; son poing */
  const PAS=[[acc+7.1,acc+7.7,XR[1]],[acc+8.85,acc+9.45,XR[2]],[acc+10.45,acc+11.15,XQ],[r+6.55,r+6.95,XR[1]],[r+8.35,r+9.05,XR[2]],[r+10.4,r+11.1,XQ]];
  const ouEst=T=>{ let x=XR[0], va=false, gauche=false; for(const [a,b,w] of PAS){ if(T>a+.06&&T<b-.06){ va=true; gauche=w<x; } x+=(w-x)*douxE(entreE(T,a,b)); } return [x,va,gauche]; };
  /* les jets : [seau, début, fin, niveau de départ, niveau d'arrivée] */
  const JETS=[[0,acc+5.85,acc+7.0,0,NIV0[0]],[1,acc+7.85,acc+8.75,0,NIV0[1]],[2,acc+9.6,acc+10.3,0,NIV0[2]],[1,r+7.15,r+8.2,NIV0[1],NIV1],[2,r+9.15,r+10.2,NIV0[2],NIV1]];
  function niveau(k,T){ let v=0; for(const [s,a,b,n0,n1] of JETS) if(s===k&&T>=a) v=n0+(n1-n0)*douxE(entreE(T,a+.3,b-.05)); return v; }
  const jetDe=(k,T)=>{ for(const [s,a,b] of JETS) if(s===k&&T>=a&&T<b+.35) return [Math.max(0,entreE(T,b,b+.3)),Math.min(1,entreE(T,a,a+.3))]; return null; };
  const boire=T=>douxE(entreE(T,r+10.55,r+11.35));

  function dessiner(T){ K.debut(); const R=T>=r, Q=T>=q;
    soleil(fond,T); if(T<acc+3.2) ceintureMS(fond,280,300,.7);
    /* les chèvres : lueur pâle à leur nom ; elles bêlent à « soif » ; elles boivent à la fin */
    const lC=k=>Math.max(luMS(T,tChevres0-.3+k*.2,tSoif+.8)*.6,R?(k>0?luMS(T,tAutres-.3,tRemets+.6)*.55:0):0);
    SC.forEach((x,k)=>{ const l=lC(k); if(l>0) lueurMS(fond,x-90,YH-150,150,120,l); });
    /* les seaux : lumière pâle à « pareils » et pendant toute la question ; le seau de gauche s'allume à « ce seau » (lumières AVANT les chèvres) */
    const pa=R?(1-douxE(entreE(T,r,r+.6)))*.55:Q?luMS(T,tMontre-.3)*.55:luMS(T,tPareils-.35,tPareils+1.4)*.5;
    SC.forEach((sx,k)=>lumiereSeau(fond,sx,{pa,l:k===0&&R?luMS(T,tSeau-.35,r+7.0)*.95:0}));
    const bou=luMS(T,tSoif-.15,tSoif+.6,.25);
    SC.forEach((x,k)=>chevre(fond,x-90,YH,{tete:boire(T)+.04*Math.sin(T*3+k)*boire(T),bouche:bou,T,k}));
    const [x]=ouEst(T), F=[x+OFF,FY], N=[F[0]+NOZ[0],F[1]+NOZ[1]];
    SC.forEach((sx,k)=>{ const br=k===0&&R?luMS(T,tMonte-.3,r+7.0):0, J=jetDe(k,T), L=niveau(k,T);
      seau(fond,sx,L,{br,flot:J?(cc,ys)=>jet(cc,N,k,ys,J[0],J[1]):null}); });
    lance(fond,...F);
    K.nuit(T); }

  /* la main droite 3D au pixel (px, py) du short */
  function versV(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry), cy=(SOL_V-960)/PPU_V; let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_V-z)/D_V; mx=((X_V(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((cy+(960-py)/PPU_V*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD='poing'; }

  miniMSv(q+9.5,'Quelle chèvre a <span style="color:#1c7ed6">le plus</span> d\'eau ?',{y:215,fs:60,x:100,w:880});
  const f=K.film({ titre:'Les seaux des chèvres', cuts:[q],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* gestes LOCAUX (leçon 9) : ni « je réfléchis », ni main à l'oreille, ni pouce, ni « coucou » commun */
      g.reflechit=g.regarde; g.ecoute=g.regarde; g.fier=g.ouvre; g.oups=g.ouvre;
      camMSv(cam); mainD.g.scale.setScalar(1); scene.taille=.85; scene.y=0;
      const [x,va,gauche]=ouEst(T); placerV(x,va?(gauche?-.15:.3):.15); dessiner(T);   /* vers la gauche : le visage reste vers nous */
      if(!va){ P.qSway=-.6; P.qEnroule=1.25; }   /* debout : la queue serrée */
      if(va) marcher(T,P); else g.ouvre();
      if(T>=q&&T<r) { P.tetY=.05; P.regY=0; }
      /* le poing tient la lance, loin de la tête ; « coucou » : il la lève un peu, toujours loin de la tête */
      const salut=(t,d)=>douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4)));
      const e=Math.max(T<acc+1.6?salut(T-acc,1.6):0,T>=tBye-.2?salut(T-tBye+.2,3.4):0);
      versV(P,x+OFF+10*e,FY-60*e); P.tourneD=Math.sin(T*11)*.3*e;
      if(window.MINI) g.ouvre(),versV(P,x+OFF,FY); } });
  f.question.rebours=12; return f;
};
