/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 49 : « Ma semaine de sport » (notion « Le temps », micro gs_temps_jours), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 49). Voix : manim/voix/margo-gs-jours-short.json.
   Tout le film en PLEIN ÉCRAN. Un stade : la piste, l'herbe ; Ti Margo SEUL, en tenue de sport (maillot bleu, sans son sac).
   Derrière lui, posées sur la piste, quatre GRANDES cases de couleur qui se touchent (un ruban) : lundi rouge (la nage), mardi orange (la danse),
   mercredi jaune (le judo), jeudi vert (l'escalade). Aucun mot, aucun chiffre. Chaque case s'allume au mot qui dit son jour.
   Question : Ti Margo saute de case en case (il nage, il danse, il fait du judo, il grimpe), puis s'arrête sur le mercredi. Hier ?
   A le judo ; B la danse ; C l'escalade → B. Réponse : il recule d'une case, mardi s'allume, un pas de danse.
   Ceinture jaune. Compte à rebours 10 s.
   ============================================================ */
FILMS['jours']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':7.6,'01-question':26.885,'01b-reponse':16.17,'02-fin':3.14};
  /* constantes lues par le décor : AVANT le kit */
  const BX0=30, BW=230, BT=500, BF=525, BB=865, PI_Y=916, JOURS=['rouge','orange','jaune','vert'];
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tAdore=m0("J'adore"), tSport0=m0('sport',1), tSem0=m0('semaine'), tChaque=m0('chaque'), tJour0=m0('jour');
  const mq=m('01-question'), tLun=mq('Lundi'), tNage=mq('nage'), tMar=mq('Mardi'), tDanse=mq('danse',1), tMer=mq('Mercredi',1), tJudo=mq('judo',1), tJeu=mq('Jeudi'), tGrimpe=mq('grimpe'), tAuj=mq("Aujourd'hui"), tMer2=mq('mercredi',2), tHier=mq('hier');
  const noms=[mq('judo',2),mq('danse',2),mq("l'escalade")];
  const mr=m('01b-reponse'), tAvantR=mr('avant',2), tMarR=mr('mardi'), tDanseR=mr('dansé'), tJudoR=mr('judo'), tEscR=mr("l'escalade"), tHop=mr('hop'), tDanse2=mr('danse');
  const finTitre=tAdore-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=K.fin('01b-reponse')+.8;

  /* ---------- outils (suffixe SP) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  const xS=i=>BX0+(i+.5)*BW;

  /* ---------- Ti Margo en tenue de sport : pas de sac, un maillot bleu à deux bandes blanches ---------- */
  sac.visible=false; for(const o of tronc.children) if(o.material===C.sac) o.visible=false;
  { const mat=toon(0x1c7ed6,{side:THREE.DoubleSide}), g=new THREE.Mesh(new THREE.SphereGeometry(1,40,30,0,PI*2,.42,PI-1.05).scale(.445,.735,.375),mat); g.position.set(0,.56,0); tronc.add(g);
    const c2=new THREE.Mesh(new THREE.SphereGeometry(1,40,30,0,PI*2,.4,PI-1.01).scale(.435,.73,.365),new THREE.MeshBasicMaterial({color:0x0b3a73,side:THREE.BackSide})); c2.position.copy(g.position); tronc.add(c2);
    for(const y of [-.16,.08]){ const k=Math.sqrt(1-(y/.72)**2), b=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.07,40,1,true),toon(0xffffff,{side:THREE.DoubleSide})); b.scale.set(.457*k,1,.386*k); b.position.set(0,.56+y,0); tronc.add(b); } }

  /* ---------- les dessins des sports : centrés en (0, 0), dans ± 100 × ± 110 ---------- */
  const SPORT=[
    /* la nage : l'eau de la piscine, la ligne de bouchons, une bouée, des éclaboussures */
    (c,T)=>{ let g=c.createLinearGradient(0,-110,0,110); g.addColorStop(0,'#d0ebff'); g.addColorStop(.35,'#74c0fc'); g.addColorStop(1,'#1c7ed6'); c.fillStyle=g; c.fillRect(-120,-130,240,260);
      c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; c.lineCap='round'; for(const y of [-28,30,80]){ c.beginPath(); for(let x=-110;x<=110;x+=4){ const yy=y+7*Math.sin(x*.06+T*4+y); x>-110?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke(); }
      for(let k=0;k<9;k++){ const x=-104+k*26; forme(c,k%2?'#ffffff':'#e03131',k%2?'#868e96':'#7a1111',3,ell(x,-62,12,9)); }
      c.save(); c.translate(0,20+4*Math.sin(T*3)); c.lineWidth=4; for(let i=0;i<8;i++){ c.fillStyle=i%2?'#fff':'#f76707'; c.beginPath(); c.arc(0,0,54,i*PI/4,(i+1)*PI/4); c.arc(0,0,24,(i+1)*PI/4,i*PI/4,true); c.closePath(); c.fill(); } c.strokeStyle='#a84300'; c.beginPath(); c.arc(0,0,54,0,7); c.stroke(); c.beginPath(); c.arc(0,0,24,0,7); c.stroke(); c.restore();
      c.fillStyle='#ffffff'; for(const [u,v,rr] of [[-62,-14,8],[-74,-30,6],[64,-10,8],[78,-28,6],[-50,-36,5],[52,-38,5]]){ c.beginPath(); c.arc(u,v+3*Math.sin(T*5+u),rr,0,7); c.fill(); } },
    /* la danse : deux chaussons roses à rubans, deux notes de musique */
    (c,T)=>{ forme(c,'#fff0f6',null,0,boite(-120,-130,240,260,0));
      for(const [x,y,a] of [[-52,-58,-.2],[44,-70,.25]]){ c.save(); c.translate(x,y+6*Math.sin(T*4+x)); c.rotate(a); c.lineCap='round'; c.lineJoin='round'; forme(c,'#212529',null,0,ell(16,26,13,10)); c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(27,24); c.lineTo(27,-36); c.lineTo(-10,-28); c.stroke(); forme(c,'#212529',null,0,ell(-21,-2,13,10)); c.beginPath(); c.moveTo(-10,-28); c.lineTo(-10,-4); c.stroke(); c.restore(); }
      for(const g of [-1,1]){ c.save(); c.translate(g*48,48); c.rotate(g*.25); c.strokeStyle='#e64980'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-10,-30); c.quadraticCurveTo(-34,-70,-6,-92); c.moveTo(10,-30); c.quadraticCurveTo(34,-66,10,-90); c.stroke();
        forme(c,'#fcc2d7','#c2255c',5,d=>{ d.moveTo(-30,-14); d.quadraticCurveTo(-32,40,0,50); d.quadraticCurveTo(32,40,30,-14); d.quadraticCurveTo(0,-34,-30,-14); d.closePath(); }); forme(c,'#ffdeeb','#c2255c',3,ell(0,-8,18,12)); forme(c,'#e64980','#a61e4d',2,ell(0,-24,8,6)); c.restore(); } },
    /* le judo : le kimono blanc et sa ceinture nouée, posé sur le tapis */
    (c,T)=>{ forme(c,'#fff9db',null,0,boite(-120,-130,240,260,0)); forme(c,'#94d82d','#5c940d',4,boite(-120,74,240,60,0)); c.strokeStyle='#5c940d'; c.lineWidth=3; c.beginPath(); c.moveTo(0,74); c.lineTo(0,140); c.stroke();
      c.lineJoin='round'; const B='#868e96';
      for(const g of [-1,1]) forme(c,'#ffffff',B,5,d=>{ d.moveTo(g*42,-80); d.lineTo(g*100,-30); d.lineTo(g*80,0); d.lineTo(g*50,-28); d.closePath(); });
      forme(c,'#ffffff',B,5,d=>{ d.moveTo(-46,-86); d.lineTo(46,-86); d.lineTo(56,70); d.lineTo(-56,70); d.closePath(); });
      forme(c,'#f1f3f5',B,4,d=>{ d.moveTo(-26,-86); d.lineTo(26,-86); d.lineTo(-4,6); d.closePath(); }); forme(c,null,B,4,d=>{ d.moveTo(26,-86); d.lineTo(-40,40); d.moveTo(-26,-86); d.lineTo(8,-20); });
      forme(c,'#ffd43b','#a86f00',4,boite(-56,16,112,20,4)); forme(c,'#ffd43b','#a86f00',4,ell(0,26,14,13)); for(const g of [-1,1]) forme(c,'#ffd43b','#a86f00',4,d=>{ d.moveTo(g*4,34); d.lineTo(g*26,70); d.lineTo(g*14,74); d.lineTo(-g*4,38); d.closePath(); }); },
    /* l'escalade : le mur, ses prises de couleur, la corde */
    (c,T)=>{ forme(c,'#ced4da',null,0,boite(-120,-130,240,260,0)); c.strokeStyle='#adb5bd'; c.lineWidth=4; for(const x of [-60,0,60]){ c.beginPath(); c.moveTo(x,-130); c.lineTo(x,130); c.stroke(); } for(const y of [-60,0,60]){ c.beginPath(); c.moveTo(-120,y); c.lineTo(120,y); c.stroke(); }
      for(const [u,v,k,rr] of [[-70,-86,'#e03131',16],[30,-96,'#ffd43b',14],[-20,-40,'#40c057',18],[66,-30,'#7950f2',15],[-78,14,'#f76707',14],[20,24,'#e64980',17],[-36,78,'#1c7ed6',15],[70,72,'#40c057',14]]) forme(c,k,'#343a40',3,d=>{ d.moveTo(u-rr,v+rr*.3); d.quadraticCurveTo(u-rr*.6,v-rr,u+rr*.2,v-rr*.9); d.quadraticCurveTo(u+rr*1.1,v-rr*.4,u+rr*.8,v+rr*.5); d.quadraticCurveTo(u,v+rr*.9,u-rr,v+rr*.3); d.closePath(); });
      c.strokeStyle='#e8590c'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-4,-130); c.quadraticCurveTo(14,-10,-8,130); c.stroke(); forme(c,null,'#495057',5,ell(-4,-104,9,13)); }
  ];

  /* ---------- le stade : le ciel, la piste rouge, l'herbe ---------- */
  function decorSP(c){ let g=c.createLinearGradient(0,0,0,820); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,830);
    c.fillStyle='#fff'; for(const [x,y,s] of [[170,70,.6],[900,60,.5]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    c.fillStyle="#a9d77f"; c.beginPath(); c.moveTo(0,830); c.quadraticCurveTo(300,720,620,800); c.quadraticCurveTo(860,850,1080,770); c.lineTo(1080,870); c.lineTo(0,870); c.closePath(); c.fill();
    g=c.createLinearGradient(0,830,0,1020); g.addColorStop(0,"#e8673a"); g.addColorStop(1,"#c94a1f"); c.fillStyle=g; c.fillRect(0,830,1080,190); c.strokeStyle="rgba(255,255,255,.85)"; c.lineWidth=5; for(const y of [960,995]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    g=c.createLinearGradient(0,1020,0,1920); g.addColorStop(0,'#8cc56a'); g.addColorStop(1,'#5fa83d'); c.fillStyle=g; c.fillRect(0,1016,1080,904); c.fillStyle='#f8f9fa'; c.fillRect(0,1012,1080,8);
    c.lineCap='round'; for(let k=0;k<60;k++){ const x=(k*157+30)%1080, y=1060+(k*83)%840, s=.6+(y-1040)/900; c.strokeStyle=k%2?'#4c9a2a':'#3d8b1f'; c.lineWidth=5*s; for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(x+d*.4*s,y); c.lineTo(x+d*s,y-24*s); c.stroke(); } }
    /* le banc du stade, posé sur l'herbe : une serviette, une gourde ; un ballon par terre */
    c.lineJoin='round'; forme(c,'rgba(40,70,20,.3)',null,0,ell(220,1572,200,18)); for(const x of [70,350]) forme(c,'#495057','#212529',4,boite(x,1470,22,100,4));
    forme(c,'#c47a3a','#6b3d14',5,boite(30,1440,380,34,8)); forme(c,'#d9904e','#6b3d14',4,boite(30,1380,380,26,8)); for(const x of [80,340]) forme(c,'#495057','#212529',4,boite(x,1404,16,38,3));
    forme(c,'#f03e3e','#8f1111',4,d=>{ d.moveTo(60,1436); d.lineTo(170,1436); d.lineTo(176,1520); d.lineTo(150,1528); d.lineTo(150,1476); d.lineTo(84,1476); d.lineTo(84,1514); d.lineTo(58,1508); d.closePath(); });
    c.strokeStyle='#ffffff'; c.lineWidth=7; for(const x of [92,122]){ c.beginPath(); c.moveTo(x,1438); c.lineTo(x,1474); c.stroke(); }
    forme(c,'#4dabf7','#1864ab',4,boite(300,1352,48,88,14)); forme(c,'#ffffff','#1864ab',3,boite(304,1382,40,26,4)); forme(c,'#212529','#000',3,boite(310,1334,28,20,5));
    forme(c,'rgba(40,70,20,.3)',null,0,ell(250,1760,66,12)); forme(c,'#ffffff','#212529',5,ell(250,1704,58)); c.fillStyle='#212529'; for(const [u,v,r] of [[0,0,17],[-34,-26,11],[34,-26,11],[-38,22,11],[38,22,11],[0,44,10]]){ c.beginPath(); for(let k=0;k<5;k++){ const a=-PI/2+k*2*PI/5; c.lineTo(250+u+r*Math.cos(a),1704+v+r*Math.sin(a)); } c.closePath(); c.fill(); } }
  const DECOR=decorGF(decorSP,true);

  /* ---------- une case : un bloc de couleur posé sur la piste ; le dessin du sport sur sa face ; l = sa lumière ---------- */
  function caseSP(c,i,T,{l=0,pic=1}={}){ const [fo,bo]=COUL_GF[JOURS[i]], x=BX0+i*BW, w=BW, lu=Math.min(1,l);
    if(i===0) forme(c,'rgba(70,20,0,.3)',null,0,boite(BX0-6,BB-6,4*BW+12,20,8));
    if(lu>.01){ c.save(); c.globalAlpha*=lu; c.shadowColor='#ffb700'; c.shadowBlur=50; forme(c,null,'#ffd43b',24,boite(x+4,BT+4,w-8,BB-BT-8,14)); c.restore(); }
    forme(c,mix(fo,'#ffffff',.35),bo,5,d=>{ d.moveTo(x,BF); d.lineTo(x+14,BT); d.lineTo(x+w-14,BT); d.lineTo(x+w,BF); d.closePath(); });
    forme(c,lu>.01?mix(fo,'#fff3bf',.25*lu):fo,bo,6,boite(x,BF,w,BB-BF,10));
    if(pic){ const wx=x+18, wy=BF+16, ww=w-36, wh=BB-BF-32; forme(c,'#ffffff',bo,5,boite(wx,wy,ww,wh,14)); c.save(); c.beginPath(); c.roundRect(wx,wy,ww,wh,14); c.clip(); c.translate(wx+ww/2,wy+wh/2); c.scale(.98,.98); SPORT[i](c,T); c.restore(); forme(c,null,bo,5,boite(wx,wy,ww,wh,14)); }
    if(lu>.01){ c.save(); c.globalAlpha*=lu; forme(c,null,'#ffd43b',10,boite(x+5,BF+5,w-10,BB-BF-10,10)); c.restore(); } }
  /* la flèche orange dans le ciel : d'une case à l'autre, au-dessus de la tête de Ti Margo */
  function flecheSP(c,a,b,u,y=40){ if(u<=.01) return; const x1=xS(a)+(b>a?20:-20), x2=xS(b)+(b>a?-20:20); c.save(); c.globalAlpha*=Math.min(1,u*1.5); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=16; c.lineCap='round';
    const v=Math.min(1,u), xe=x1+(x2-x1)*v, xm=(x1+xe)/2; c.beginPath(); c.moveTo(x1,y+30); c.quadraticCurveTo(xm,y-50*v,xe,y+30); c.stroke(); const an=Math.atan2(y+30-(y-50*v),xe-xm); c.translate(xe,y+30); c.rotate(an); c.beginPath(); c.moveTo(34,0); c.lineTo(-14,-24); c.lineTo(-14,24); c.closePath(); c.fill(); c.restore(); }

  /* ---------- où est Ti Margo ---------- */
  const GRAND={x:540,sol:1770,ech:205,ry:-.12}, ECH=105, sur=i=>({x:xS(i),sol:(BT+BF)/2-2,ech:ECH,ry:-.12});
  /* les sauts : [instant, de, vers] */
  const SAUTS=[[tMar-.15,0,1],[tMer-.15,1,2],[tJeu-.15,2,3],[tMer2-.55,3,2],[tAvantR+.1,2,1]], DS=.55;
  function place(T){ let i=0; for(const [t0,a,b] of SAUTS){ if(T<t0) return sur(a); if(T<t0+DS){ const v=passe(T,t0,t0+DS), A=sur(a), B=sur(b); return {...A,x:mel(A.x,B.x,v)}; } i=b; } return sur(i); }
  const plein=T=>T<q||T>=finR?GRAND:place(T);
  const sautY=T=>{ for(const [t0,a,b] of SAUTS) if(T>=t0&&T<t0+DS) return (b<a?.45:.8)*Math.sin(PI*(T-t0)/DS); return 0; };

  /* ---------- le film ---------- */
  const lum=(T,t,d=1)=>lumGF(T,t-.05,t+d,.2,.3);
  const PS=[2,1,3].map(i=>({type:'disque',x:xS(i),y:PI_Y-63.7,t:0})), O={dirs:[PI/2,PI/2,PI/2],r:40,ep:14};
  function dessiner(T){ const c=K.fond; DECOR(c);
    if(T<q){ const L=[0,1,2,3].map(i=>lum(T,tChaque-.1+i*.22,.7)); [0,1,2,3].forEach(i=>caseSP(c,i,T,{l:L[i]})); return; }
    if(T>=finR){ [0,1,2,3].forEach(i=>caseSP(c,i,T,{l:i===1?1-passe(T,finR,finR+.6):0})); return; }
    let L;
    if(T<r){ const tl=K.Qs[0][2]; L=[lumGF(T,tLun-.05,tMar-.05,.25),lumGF(T,tMar-.05,tMer-.05,.25),Math.max(lumGF(T,tMer-.05,tJeu-.05,.25),lumGF(T,tMer2-.05,1e9,.25)),lumGF(T,tJeu-.05,tMer2-.4,.25)];
      const lc=[lum(T,noms[0],1.05),lum(T,noms[1],1.05),lum(T,noms[2],1.05)]; L[2]=Math.max(L[2],lc[0]); L[1]=Math.max(L[1],lc[1]); L[3]=Math.max(L[3],lc[2]); }
    else L=[0,lumGF(T,tMarR-.05,1e9,.25),Math.max(lumGF(T,r,tAvantR+.2,.25),lum(T,tJudoR,1.5)),lum(T,tEscR,1.6)];
    [0,1,2,3].forEach(i=>caseSP(c,i,T,{l:L[i]}));
    if(T>=r) flecheSP(c,2,1,passe(T,tAvantR-.1,tAvantR+.45)*(1-passe(T,tMarR+1.2,tMarR+1.6)));
    K.pastilles(c,T,0,PS,O); }

  /* les gestes des sports (doigts, mains, coudes) ; w = la force du geste (0 → 1) */
  function sportGeste(P,T,k,w=1){ const s=Math.sin(T*7), c=Math.cos(T*7);
    if(k==='nage'){ P.gesteD='ouverte'; P.gesteG='ouverte'; P.md.set(.85+.15*c,2.45+.75*s,.55+.25*c); P.cd.set(.9,1.9+.25*s,.2); P.mg.set(-.85+.15*c,2.45-.75*s,.55-.25*c); P.cg.set(-.9,1.9-.25*s,.2); P.tetZ=.12*s; P.tetX=.08; }
    if(k==='danse'){ const b=Math.sin(T*6); P.gesteD='ouverte'; P.gesteG='ouverte'; P.md.set(.95,3.0+.15*b,.3); P.cd.set(.9,2.1,.1); P.mg.set(-1.0,2.2-.15*b,.45); P.cg.set(-.86,1.75,.15); P.tetZ=.14*b; P.qSway=.5*b; P.sautY=Math.max(P.sautY,.12*Math.abs(b)); }
    if(k==='judo'){ P.gesteD='poing'; P.gesteG='poing'; P.md.set(.48,2.0,.85); P.cd.set(.78,1.62,.35); P.mg.set(-.48,2.2,.85); P.cg.set(-.78,1.7,.35); P.tetX=-.05; P.paupiere=-1.05; }
    if(k==='grimpe'){ const b=Math.sin(T*5); P.gesteD='ouverte'; P.gesteG='ouverte'; P.md.set(.62,2.9+.35*b,.45); P.cd.set(.82,2.0,.2); P.mg.set(-.62,2.9-.35*b,.45); P.cg.set(-.82,2.0,.2); P.tetX=-.18; } }
  const GESTES_Q=[[tNage-.45,tMar-.2,'nage'],[tDanse-.45,tMer-.2,'danse'],[tJudo-.45,tJeu-.2,'judo'],[tGrimpe-.45,tAuj-.35,'grimpe'],[tDanseR-.25,tDanseR+1.2,'danse'],[tHop-.1,tDanse2+.9,'danse']];
  function geste(P,T,g){ P.sautY=sautY(T);
    if(T<q){ if(T>=tAdore-.1&&T<tSem0-.2){ const b=Math.abs(Math.sin((T-tAdore)*PI*2.4)); P.sautY=.55*b; P.gesteD='ouverte'; P.gesteG='ouverte'; P.md.set(.95,3.0,.3); P.cd.set(.88,2.05,.1); P.mg.set(-.95,3.0,.3); P.cg.set(-.88,2.05,.1); P.jaw=.6; return true; } return false; }
    for(const [a,b,k] of GESTES_Q) if(T>=a&&T<b){ sportGeste(P,T,k); return true; } return false; }

  /* la carte : les mêmes dessins, dans une case de leur couleur */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CH=[2,1,3].map((i,k)=>puce('spA'+k,d=>{ const [fo,bo]=COUL_GF[JOURS[i]], w=214, h=182, x=165-w/2, y=2; forme(d,fo,bo,4,boite(x,y,w,h,10)); forme(d,'#ffffff',bo,4,boite(x+10,y+10,w-20,h-20,10)); d.save(); d.beginPath(); d.roundRect(x+10,y+10,w-20,h-20,10); d.clip(); d.translate(165,y+h/2); d.scale(.8,.8); SPORT[i](d,0); d.restore(); forme(d,null,bo,4,boite(x+10,y+10,w-20,h-20,10)); }));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CH.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR,choix:CH.map((s,i)=>[s,noms[i]])});
  /* la miniature : les quatre cases et leurs sports, et « hier ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(0,-400); decorSP(c); c.restore();
    c.save(); c.translate(500-540*.96,300-(BT+BB)/2*.96); c.scale(.96,.96); [0,1,2,3].forEach(i=>caseSP(c,i,0,{})); c.restore(); demandeCT(c,500,70,56,1); }
  miniShortGS(outils,q-.3,`Et hier${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,geste});
  return { clips,FIN,titre:'Ma semaine de sport',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
