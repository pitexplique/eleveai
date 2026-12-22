/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 43 : « La flûte du fabricant d'instruments » (notion « Grandeurs », micro gs_longueur_ranger), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 43). Voix : manim/voix/margo-gs-longueur-ranger-paysage.json.
   Tout le film en PLEIN ÉCRAN. L'atelier (00, 01, fin de 04b, 06) : Paolo, fabricant d'instruments, tablier de cuir, coupé net par son établi.
   01 : il souffle dans un tube court (petites notes), puis dans un tube long (grosses notes) ; le tube TOUCHE sa bouche, ses deux mains le tiennent.
   L'établi de près (02 → 04b) : les tubes sont DEBOUT, tous posés sur la table (même départ = la ligne YB). Les places rangées à gauche (SX),
   le tas en désordre à droite (DX). Un tube qu'on range glisse vers l'avant (YF), passe devant, puis recule à sa place : il ne quitte jamais la table.
   Longueurs : rose 187, orange 314, vert 440, bleu 572, jaune 704.
   Q1 : il reste trois tubes ; A jaune (le plus long), B vert (le plus court des trois), C bleu (entre les deux) → B.
   Q2 : trois flûtes de cinq tubes ; A rouge (deux tubes échangés au milieu : une marche qui redescend), B orange (en désordre), C violette (escalier) → C.
   À la réponse, le doigt vert monte les marches de la violette ; la marche qui redescend clignote sur la rouge.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['longueur-ranger']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.165,'01-son':11.465,'02-ranger':14.075,'03-question':17.235,'03b-reponse':14.795,'04-question':18.76,'04b-reponse':16.87,'05-appris':8.995,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const W=82, YB=900, YF=975, SX=[110,225,340,455,570], LT={rose:187,orange:314,vert:440,bleu:572,jaune:704}, DX={jaune:735,rose:850,vert:965,orange:1080,bleu:1195};
  const PX=720, PY=930, PS=1.35, W1=70, MY=PY-PS*336;   /* Paolo de près : son milieu, le dessus de l'établi, l'échelle ; MY = le haut du tube contre sa bouche */
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-son':1.4,'02-ranger':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tPao=m0('Paolo'), tCinq=m0('cinq'), tTubes0=m0('tubes'), tRang0=m0('ranger'), tEsc0=m0('escalier');
  const m1=m('01-son'), tSo1=m1('souffle'), tFin1=m1('fin'), tSo2=m1('souffle',2), tLong1=m1('long'), tGros1=m1('gros'), tAlors=m1('Alors');
  const m2=m('02-ranger'), tDeb=m2('debout'), tTab=m2('table'), tCourt2=m2('court'), tPrem=m2('premier'), tRest2=m2('restent'), tCourt2b=m2('court',2), tJuste=m2('juste');
  const mq=m('03-question'), cq1=['jaune','vert','bleu'].map(w=>mq(w)), tCourtQ=mq('court');
  const mr=m('03b-reponse'), tVertR=mr('vert'), tTour=mr('tour'), tMets=mr('mets'), tJauR=mr('jaune'), tLongR=mr('long'), tRegR=mr('Regarde'), tEscR=mr('escalier');
  const mq2=m('04-question'), cq2=['rouge','orange','violette'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tVio4=ms('violette'), tDoigt4=ms('doigt'), tMo=[1,2,3].map(k=>ms('monte',k)), tChaq=ms('chaque'), tRou4=ms('rouge'), tDoigt4b=ms('doigt',2), tRedesc=ms('redescend'), tMil=ms('milieu'), tOr4=ms("l'orange"), tMel=ms('mélangée'), tEcoute=ms('Écoute'), tJoue=ms('joue');
  const mA=m('05-appris'), tPourA=mA('Pour'), tPrendsA=mA('prends'), tCourtA=mA('court'), tCourtA2=mA('court',2), tFaitA=mA('fait'), tEscA=mA('escalier');
  const finTitre=tPao-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR2=tEcoute-.25;

  /* ---------- outils (suffixe FL) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  const kf=(T,L)=>{ if(T<=L[0][0]) return L[0].slice(1); for(let i=1;i<L.length;i++) if(T<L[i][0]){ const u=douxE(entreE(T,L[i-1][0],L[i][0])); return L[i].slice(1).map((v,j)=>L[i-1][j+1]+(v-L[i-1][j+1])*u); } return L[L.length-1].slice(1); };
  const loin=(x,y,a)=>[x+Math.cos(a)*1500,y+Math.sin(a)*1500,a];

  /* un tube de bambou : (cx, yh) = le milieu de son OUVERTURE (en haut), L = sa longueur ; il descend de yh à yh + L. Des nœuds, une ombre sous le pied. */
  function tubeFL(c,cx,yh,L,coul,{w=W,lueur=0,alpha=1,ombre=true}={}){ if(alpha<=0) return; const [f,b]=COUL_GF[coul], x0=cx-w/2, yb=yh+L, ry=w*.2; c.save(); c.globalAlpha*=alpha; c.lineJoin='round';
    if(ombre){ c.fillStyle='rgba(70,45,20,.25)'; c.beginPath(); c.ellipse(cx+w*.22,yb+3,w*.78,w*.17,0,0,7); c.fill(); }
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(6,w*.17); c.beginPath(); c.roundRect(x0-w*.17,yh-ry-w*.17,w*1.34,L+2*ry+w*.34,w*.25); c.stroke(); c.stroke(); c.restore(); }
    const g=c.createLinearGradient(x0,0,x0+w,0); g.addColorStop(0,mix(f,b,.35)); g.addColorStop(.3,mix(f,'#ffffff',.45)); g.addColorStop(.6,f); g.addColorStop(1,mix(f,b,.6));
    const ep=Math.max(2.5,w*.055); forme(c,g,b,ep,d=>{ d.moveTo(x0,yh); d.lineTo(x0,yb); d.ellipse(cx,yb,w/2,ry,0,PI,0,true); d.lineTo(x0+w,yh); d.closePath(); });
    /* les nœuds du bambou */ c.strokeStyle=b; c.lineWidth=ep; for(let y=yb-w*1.55;y>yh+w*.55;y-=w*1.7){ c.beginPath(); c.ellipse(cx,y,w/2,ry*.8,0,0,PI); c.stroke(); c.save(); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=ep*.8; c.beginPath(); c.ellipse(cx,y-ep*1.6,w/2-ep,ry*.7,0,.2,PI-.2); c.stroke(); c.restore(); }
    /* l'ouverture */ forme(c,mix(f,'#ffffff',.25),b,ep,ell(cx,yh,w/2,ry)); forme(c,'#3b2412',null,0,ell(cx,yh+ry*.1,w/2-ep*2.2,ry-ep*1.2)); c.restore(); }
  /* debout sur la table : par son pied (yb) */
  const tubeB=(c,cx,yb,L,coul,o)=>tubeFL(c,cx,yb-L,L,coul,o);
  /* couché : (xc, yc) son milieu, l'ouverture à droite */
  function coucheFL(c,xc,yc,L,coul,o={}){ c.save(); c.translate(xc,yc); c.rotate(-PI/2); tubeFL(c,0,-L/2,L,coul,{...o,ombre:false}); c.restore(); }
  /* le pied commun : une barre d'or sur la table, sous les tubes (le même départ) */
  function departFL(c,xa,xb,y,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=26; c.fillStyle='#ffe34d'; c.strokeStyle='#e8590c'; c.lineWidth=4; c.beginPath(); c.roundRect(xa,y-7,xb-xa,14,7); c.fill(); c.stroke(); c.restore(); }
  /* le trait de repère, à la hauteur du haut du plus court : tous les autres le dépassent */
  function repereFL(c,xa,xb,y,l,ep=8){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.strokeStyle='#343a40'; c.lineWidth=ep; c.setLineDash([ep*2.6,ep*2]); c.beginPath(); c.moveTo(xa,y); c.lineTo(xb,y); c.stroke(); c.restore(); }
  /* l'escalier : une ligne d'or en marches, sur le haut des tubes rangés (xs = leurs milieux, ls = leurs longueurs) */
  function escalierFL(c,xs,ls,yb,l,w=W,ep=12){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.lineJoin='miter'; c.lineCap='round'; const P=[[xs[0]-w/2-ep,yb]];
    xs.forEach((x,i)=>{ const y=yb-ls[i]-w*.2-ep*.8; P.push([x-w/2-ep,y],[x+w/2+ep*.3,y]); }); c.shadowColor='#ff9d00'; c.shadowBlur=24;
    for(const [k,e] of [['#e8590c',ep*1.6],['#ffe34d',ep]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); } c.restore(); }
  /* une flûte de cinq tubes : debout (pied en yb, ls dans l'ordre de gauche à droite) ou tenue (haut = yh, les tubes pendent) ; lien de bois près du bout commun */
  function fluteFL(c,cx,ls,coul,{yb=null,yh=null,w=52,pas=58,lum=[],lueur=0}={}){ const xs=ls.map((_,i)=>cx+(i-2)*pas), deb=yb!==null;
    if(lueur>.01){ const hm=Math.max(...ls), y0=deb?yb-hm:yh; c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.roundRect(cx-2*pas-w/2-16,y0-w*.2-16,4*pas+w+32,hm+w*.4+32,22); c.stroke(); c.stroke(); c.restore(); }
    xs.forEach((x,i)=>tubeFL(c,x,deb?yb-ls[i]:yh,ls[i],coul,{w,lueur:lum[i]||0,ombre:deb}));
    const yl=deb?yb-Math.min(62,.4*Math.min(...ls)):yh+46; forme(c,'#c08a50','#6b4220',4,boite(cx-2*pas-w/2-8,yl-11,4*pas+w+16,22,6)); c.strokeStyle='#6b4220'; c.lineWidth=3; for(const x of xs){ c.beginPath(); c.moveTo(x-6,yl-11); c.lineTo(x+6,yl+11); c.stroke(); } return xs; }
  /* une note de musique : petite et claire (son fin) ou grosse et foncée (gros son) */
  function noteFL(c,x,y,s,coul,a){ if(a<=0) return; c.save(); c.globalAlpha*=Math.min(1,a); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round';
    c.beginPath(); c.ellipse(0,0,17,12,-.4,0,7); c.fill(); c.beginPath(); c.moveTo(14,-4); c.lineTo(14,-66); c.quadraticCurveTo(30,-50,40,-34); c.stroke(); c.restore(); }
  /* des notes qui sortent à droite de la bouche et s'envolent vers la droite (jamais devant un visage) */
  function notesFL(c,T,t0,t1,x,y,{s=1,coul='#5f3dc4',pas=.45,vie=1.7,dx=330,dy=-180}={}){ for(let k=0;;k++){ const te=t0+k*pas; if(te>t1||te>T) break; const u=(T-te)/vie; if(u>=1) continue;
      noteFL(c,x+dx*u,y+dy*u+18*Math.sin(u*9+k),s*(.85+.15*(k%2)),coul,Math.min(1,u*6,(1-u)*3)); } }
  /* le doigt vert de Ti Margo : L = [[t, x, y, a], …] ; invisible avant la première clé et après la dernière */
  function doigtFL(c,T,L,s=1){ if(T<L[0][0]||T>L[L.length-1][0]) return; const [x,y,a]=kf(T,L); doigtGF(c,x,y,s,a,{qui:'margo'}); }

  /* ---------- l'atelier : le mur de planches, des instruments, l'établi (dessus en yb, de x0 à x1) ---------- */
  function guitareFL(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round';
    forme(c,'#7a4a22','#3d230d',5,boite(-13,-330,26,250,6)); forme(c,'#5c3317','#3d230d',5,boite(-20,-380,40,58,8)); for(const v of [-366,-346,-330]) for(const g of [-1,1]) forme(c,'#e9ecef','#495057',2,ell(g*26,v+6,6));
    forme(c,'#e8a54b','#8a4b12',6,d=>{ d.moveTo(0,-110); d.bezierCurveTo(70,-112,74,-50,46,-22); d.bezierCurveTo(98,0,104,92,0,98); d.bezierCurveTo(-104,92,-98,0,-46,-22); d.bezierCurveTo(-74,-50,-70,-112,0,-110); d.closePath(); });
    forme(c,'#3d230d',null,0,ell(0,-6,26)); forme(c,'#5c3317','#3d230d',3,boite(-30,52,60,14,4)); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1.6; for(const u of [-7.5,-2.5,2.5,7.5]){ c.beginPath(); c.moveTo(u,-322); c.lineTo(u,58); c.stroke(); } c.restore(); }
  function tambourFL(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); forme(c,'#e03131','#7a1111',6,d=>{ d.moveTo(-90,-110); d.lineTo(-90,0); d.ellipse(0,0,90,24,0,PI,0,true); d.lineTo(90,-110); d.closePath(); });
    c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); for(let k=0;k<6;k++){ const u=-90+k*36; c.moveTo(u,-104); c.lineTo(u+36,-4); c.moveTo(u+36,-104); c.lineTo(u,-4); } c.stroke();
    forme(c,'#fff4e0','#8a6d3b',6,ell(0,-110,90,24)); c.restore(); }
  function maracaFL(c,x,y,a,coul){ c.save(); c.translate(x,y); c.rotate(a); forme(c,'#8a5530','#4d2c12',4,boite(-7,0,14,70,6)); forme(c,coul,'#4d2c12',5,ell(0,-34,30,40)); c.fillStyle='rgba(255,255,255,.7)'; for(const [u,v] of [[-10,-50],[8,-30],[-4,-16]]){ c.beginPath(); c.arc(u,v,5,0,7); c.fill(); } c.restore(); }
  function atelierFL(c,{yb,instr=true}){ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#f3dcb6'); g.addColorStop(1,'#e2c08f'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    c.strokeStyle='rgba(150,100,50,.35)'; c.lineWidth=4; for(let x=60;x<1920;x+=150){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,1080); c.stroke(); } c.fillStyle='rgba(150,100,50,.25)'; for(let x=60;x<1920;x+=150) for(const y of [80,560]){ c.beginPath(); c.arc(x-10,y,5,0,7); c.arc(x+10,y,5,0,7); c.fill(); }
    /* le sol */ const ys=Math.min(yb+120,900); g=c.createLinearGradient(0,ys,0,1080); g.addColorStop(0,'#b5834f'); g.addColorStop(1,'#cf9f68'); c.fillStyle=g; c.fillRect(0,ys,1920,1080-ys); c.strokeStyle='rgba(90,55,20,.3)'; c.lineWidth=4; for(const y of [ys+40,ys+100,ys+170]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } c.fillStyle='#8a5a2b'; c.fillRect(0,ys-12,1920,14);
    if(instr){ guitareFL(c,1270,300,.12,.9); /* l'étagère, le tambour, les maracas */ forme(c,'#a0662f','#5c3317',5,boite(1440,330,420,22,5)); for(const x of [1480,1820]) forme(c,'#8a5530','#5c3317',4,d=>{ d.moveTo(x-10,352); d.lineTo(x+10,352); d.lineTo(x,392); d.closePath(); });
      tambourFL(c,1560,306,.8); maracaFL(c,1730,290,-.35,'#40c057'); maracaFL(c,1790,292,.3,'#ff922b');
      /* le ukulélé, à gauche */ guitareFL(c,250,260,-.18,.62); } }
  /* l'établi, devant Paolo : dessus en yb, de x0 à x1 */
  function bancFL(c,{yb,x0,x1,face=110,pieds=true}){ let g; g=c.createLinearGradient(0,yb,0,yb+30); g.addColorStop(0,'#e0b07a'); g.addColorStop(1,'#c58f55'); forme(c,g,'#6b4220',5,boite(x0,yb-6,x1-x0,32,6));
    if(pieds){ forme(c,'#a8733f','#5c3a1a',5,boite(x0+10,yb+26,x1-x0-20,face,4)); c.strokeStyle='rgba(92,58,26,.45)'; c.lineWidth=4; for(let y=yb+60;y<yb+26+face;y+=36){ c.beginPath(); c.moveTo(x0+14,y); c.lineTo(x1-14,y); c.stroke(); }
      if(yb+26+face<1080) for(const x of [x0+30,x1-70]) forme(c,'#8a5a2b','#5c3a1a',5,boite(x,yb+26+face,40,1100-(yb+26+face),4)); } }
  const AT0=decorGF(c=>atelierFL(c,{yb:720}),true), AT1=decorGF(c=>atelierFL(c,{yb:PY}),true), BANC0=decorGF(c=>bancFL(c,{yb:720,x0:110,x1:1330,face:100}),true), BANC1=decorGF(c=>bancFL(c,{yb:PY,x0:150,x1:1330,face:200}),true);

  /* ---------- Paolo, fabricant d'instruments : (x, y) = le milieu de ses hanches, au ras du dessus de l'établi ; s = son échelle.
     mains = [[x, y], [x, y]] (pixels) ; souffle = les lèvres en rond contre le tube ; entre() = ce qui passe entre lui et ses mains (l'établi, les tubes). ---------- */
  const PEAU='#c98b5a', BPE='#6b3a18', CHEM='#74c0fc', CHB='#1c5d99', CUIR='#9c6233', CUIB='#4a2810';
  function paoloFL(c,x,y,s,T,{mains=null,souffle=0,entre=null}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.4*Math.sin(T*2.1);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    /* la chemise */ forme(c,CHEM,CHB,5,d=>{ d.moveTo(-80,-300); d.quadraticCurveTo(-104,-294,-106,-250); d.lineTo(-98,60); d.lineTo(98,60); d.lineTo(106,-250); d.quadraticCurveTo(104,-294,80,-300); d.closePath(); });
    forme(c,PEAU,BPE,4,boite(-24,-336,48,46,10)); forme(c,PEAU,null,0,d=>{ d.moveTo(-26,-300); d.lineTo(26,-300); d.lineTo(0,-262); d.closePath(); });
    forme(c,'#d0ebff',CHB,4,d=>{ d.moveTo(-26,-304); d.lineTo(-46,-290); d.lineTo(-10,-262); d.closePath(); }); forme(c,'#d0ebff',CHB,4,d=>{ d.moveTo(26,-304); d.lineTo(46,-290); d.lineTo(10,-262); d.closePath(); });
    /* le tablier de cuir : la bavette, les bretelles, la poche et son crayon */ for(const g of [-1,1]) forme(c,null,CUIB,14,d=>{ d.moveTo(g*50,-236); d.lineTo(g*28,-304); });
    for(const g of [-1,1]) forme(c,null,CUIR,8,d=>{ d.moveTo(g*50,-236); d.lineTo(g*28,-304); });
    const cuir=c.createLinearGradient(-100,0,100,0); cuir.addColorStop(0,'#86522a'); cuir.addColorStop(.4,'#b0743f'); cuir.addColorStop(1,'#7a4520');
    forme(c,cuir,CUIB,5,d=>{ d.moveTo(-60,-240); d.lineTo(60,-240); d.lineTo(64,-130); d.lineTo(96,-110); d.lineTo(100,60); d.lineTo(-100,60); d.lineTo(-96,-110); d.lineTo(-64,-130); d.closePath(); });
    c.save(); c.strokeStyle='#e0b07a'; c.lineWidth=3; c.setLineDash([9,7]); c.beginPath(); c.moveTo(-50,-228); c.lineTo(50,-228); c.lineTo(54,-136); c.moveTo(-50,-228); c.lineTo(-54,-136); c.stroke(); c.restore();
    forme(c,'#ffd43b','#7a4300',3,d=>{ d.moveTo(20,-214); d.lineTo(30,-214); d.lineTo(30,-160); d.lineTo(20,-160); d.closePath(); }); forme(c,'#495057',null,0,d=>{ d.moveTo(20,-214); d.lineTo(30,-214); d.lineTo(25,-228); d.closePath(); });
    forme(c,'#8a5530',CUIB,4,boite(-44,-196,88,60,8)); c.save(); c.strokeStyle='#e0b07a'; c.lineWidth=3; c.setLineDash([8,6]); c.beginPath(); c.roundRect(-36,-188,72,44,6); c.stroke(); c.restore();
    /* les bras : épaule → main ; manche relevée au coude */
    const S=[[-86,-276],[86,-276]], H=mains?mains.map(loc):[[-120,-8],[120,-8]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*46, cy=Math.max(sy,hy)+40; c.lineCap='round'; for(const [k,w] of [[BPE,32],[PEAU,23]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); }
      const u=.5, mx=(1-u)*(1-u)*sx+2*u*(1-u)*cx+u*u*hx, my=(1-u)*(1-u)*sy+2*u*(1-u)*cy+u*u*hy, qx=(1-u)*sx+u*cx, qy=(1-u)*sy+u*cy;
      for(const [k,w] of [[CHB,44],[CHEM,36]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(qx,qy,mx,my); c.stroke(); } c.lineCap='butt'; });
    /* la tête : cheveux courts, moustache */ c.save(); c.translate(0,b*.5); for(const g of [-1,1]) forme(c,PEAU,BPE,4,ell(g*58,-384,12,16)); forme(c,PEAU,BPE,5,ell(0,-385,58,66));
    forme(c,'#3b2314',null,0,d=>{ d.moveTo(-60,-380); d.quadraticCurveTo(-66,-452,-6,-458); d.quadraticCurveTo(58,-460,62,-384); d.quadraticCurveTo(52,-420,30,-430); d.quadraticCurveTo(-10,-414,-48,-426); d.quadraticCurveTo(-56,-410,-60,-380); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff',BPE,2.5,ell(g*22,-396,12,13)); forme(c,'#212529',null,0,ell(g*22+1,-394,7)); forme(c,'#fff',null,0,ell(g*22+3.5,-397,2.4)); c.strokeStyle='#3b2314'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(g*9,-421); c.quadraticCurveTo(g*22,-436,g*36,-425); c.stroke(); }
    forme(c,'rgba(255,110,100,.32)',null,0,ell(-36,-360,11+6*souffle,8+5*souffle)); forme(c,'rgba(255,110,100,.32)',null,0,ell(36,-360,11+6*souffle,8+5*souffle));
    forme(c,'#b5764a',BPE,3,ell(0,-372,10,9));
    if(souffle>.5){ forme(c,'#9c3b2e','#5c1f14',3,ell(0,-350,10,9)); forme(c,'#3b1209',null,0,ell(0,-350,4.5,4)); }
    else { forme(c,'#ffffff',BPE,3.5,d=>{ d.arc(0,-352,17,.2,PI-.2); d.closePath(); }); }
    forme(c,'#3b2314',null,0,d=>{ d.moveTo(0,-362); d.quadraticCurveTo(-22,-366,-30,-352); d.quadraticCurveTo(-14,-356,0,-357); d.quadraticCurveTo(14,-356,30,-352); d.quadraticCurveTo(22,-366,0,-362); d.closePath(); }); c.restore();
    if(entre){ c.save(); c.scale(1/s,1/s); c.translate(-x,-y); entre(); c.restore(); }
    H.forEach(([hx,hy],i)=>{ const g=i?1:-1; forme(c,PEAU,BPE,4,ell(hx,hy,21,19)); forme(c,PEAU,BPE,3.5,boite(hx-g*24-7,hy-16,14,28,7)); }); c.restore(); }
  /* les deux mains sur un tube tenu (haut en (tx, ty), longueur L, largeur w) */
  const prise=(tx,ty,L,w=W1)=>L<220?[[tx-w/2-18,ty+L*.55],[tx+w/2+18,ty+L*.55]]:[[tx-w/2-18,ty+100],[tx+w/2+18,ty+190]];
  const melP=(A,B,u)=>A.map((p,i)=>[mel(p[0],B[i][0],u),mel(p[1],B[i][1],u)]);

  /* ---------- 00 : l'atelier, le tas de tubes sur l'établi ---------- */
  const TAS=[['jaune',1010,688,512],['bleu',920,632,416],['rose',1205,632,136],['vert',900,576,320],['orange',1190,576,228]];
  function accroche(c,T){ AT0(c); paoloFL(c,560,775,1,T,{entre:()=>{ BANC0(c); TAS.forEach(([k,x,y,L],i)=>coucheFL(c,x,y,L,k,{w:62,lueur:lumGF(T,tCinq-.15+i*.14,tTubes0+1.1+i*.14)})); }}); }
  /* ---------- 01 : Paolo souffle dans un tube court, puis dans un tube long ---------- */
  const LC1=150, LL1=400, XC1=PX-250, XL1=PX+250, a01=tFin1+.3, b01=tFin1+.75, c01=tFin1+1.2, d01=tFin1+1.8;
  const CO=[[s1,PX,MY],[a01,PX,MY],[b01,XC1,PY-LC1]], LO=[[s1,XL1,PY-LL1],[c01,XL1,PY-LL1],[d01,PX,MY]];
  function son(c,T){ AT1(c); const [cx,cy]=kf(T,CO), [lx,ly]=kf(T,LO);
    const H=T<b01?prise(cx,cy,LC1):T<c01?melP(prise(XC1,PY-LC1,LC1),prise(XL1,PY-LL1,LL1),passe(T,b01,c01)):prise(lx,ly,LL1);
    const sf=Math.max(lumGF(T,tSo1-.1,tFin1+.2),lumGF(T,tSo2+.45,tAlors-.1));
    paoloFL(c,PX,PY,PS,T,{mains:H,souffle:sf,entre:()=>{ BANC1(c); tubeFL(c,cx,cy,LC1,'marron',{w:W1,ombre:cy>=PY-LC1-1}); tubeFL(c,lx,ly,LL1,'marron',{w:W1,ombre:ly>=PY-LL1-1}); }});
    notesFL(c,T,tSo1+.1,tFin1,PX+110,MY-30,{s:.5,coul:'#4dabf7',pas:.3,vie:1.4,dx:300,dy:-150}); notesFL(c,T,tSo2+.6,tAlors-.6,PX+120,MY-20,{s:1.5,coul:'#5f3dc4',pas:.55,vie:2,dx:420,dy:-170}); }

  /* ---------- l'établi de près ---------- */
  function etabliFL(c){ let g=c.createLinearGradient(0,0,0,820); g.addColorStop(0,'#f3dcb6'); g.addColorStop(1,'#e8c99b'); c.fillStyle=g; c.fillRect(0,0,1920,820);
    c.strokeStyle='rgba(150,100,50,.3)'; c.lineWidth=4; for(let x=40;x<1920;x+=170){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,820); c.stroke(); }
    g=c.createLinearGradient(0,800,0,1012); g.addColorStop(0,'#d9a56c'); g.addColorStop(1,'#ecc394'); c.fillStyle=g; c.fillRect(0,800,1920,212);
    c.strokeStyle='rgba(120,75,30,.22)'; c.lineWidth=3; for(const [y,a] of [[836,.6],[872,1.1],[930,.4],[988,.9]]){ c.beginPath(); c.moveTo(0,y); for(let x=0;x<=1920;x+=60) c.lineTo(x,y+5*Math.sin(x*.01+a)); c.stroke(); }
    c.fillStyle='#8a5a2b'; c.fillRect(0,796,1920,8); g=c.createLinearGradient(0,1012,0,1080); g.addColorStop(0,'#a8733f'); g.addColorStop(1,'#8a5a2b'); c.fillStyle=g; c.fillRect(0,1012,1920,68); c.strokeStyle='#5c3a1a'; c.lineWidth=5; c.beginPath(); c.moveTo(0,1012); c.lineTo(1920,1012); c.stroke(); }
  const ETABLI=decorGF(etabliFL,true);
  /* un tube qu'on range : il avance (YF), glisse, recule à sa place ; le doigt le pousse par le bas, à droite */
  const AD=PI/2-.35, chemin=(t0,x0,x1)=>[[t0,x0,YB],[t0+.35,x0,YF],[t0+1.15,x1,YF],[t0+1.5,x1,YB]];
  const doigtDe=(P)=>{ const Q=P.map(([t,x,y])=>[t,x+W/2-10,y-30,AD]); return [[Q[0][0]-.45,...loin(Q[0][1],Q[0][2],AD)],...Q,[Q[Q.length-1][0]+.45,...loin(Q[Q.length-1][1],Q[Q.length-1][2],AD)]]; };
  /* les tubes : {coul: [x, y]} à l'instant T, selon les chemins */
  const ORDRE=['rose','orange','vert','bleu','jaune'], NUM=Object.fromEntries(ORDRE.map((k,i)=>[k,i]));
  function etat(T,ch){ const E={}; for(const k of ORDRE){ E[k]=ch[k]?kf(T,ch[k]):[DX[k],YB]; } return E; }
  function dessineTubes(c,E,lum={}){ const dev=ORDRE.filter(k=>E[k][1]<=YB+.5).sort((a,b)=>DX[a]-DX[b]), avant=ORDRE.filter(k=>E[k][1]>YB+.5);
    for(const k of [...dev,...avant]) tubeB(c,E[k][0],E[k][1],LT[k],k,{lueur:lum[k]||0}); }
  /* ---------- 02 : debout, même départ ; le plus court en premier ; le plus court de ceux qui restent ---------- */
  const t02a=tPrem-.25, t02b=tJuste-.45, CH2={rose:chemin(t02a,DX.rose,SX[0]),orange:chemin(t02b,DX.orange,SX[1])}, DG2a=doigtDe(CH2.rose), DG2b=doigtDe(CH2.orange);
  function ranger(c,T){ ETABLI(c); const E=etat(T,CH2), ld=lumGF(T,tTab-.3,tCourt2-.9), restent=['jaune','vert','orange','bleu'];
    departFL(c,DX.jaune-W/2-14,DX.bleu+W/2+14,YB+2,ld);
    const lr=lumGF(T,tCourt2-.1,t02a+.2), lo=lumGF(T,tCourt2b-.1,t02b+.2), lrest=lumGF(T,tRest2-.35,tCourt2b-.4);
    repereFL(c,DX.jaune-W/2-30,DX.bleu+W/2+30,YB-LT.rose-W*.2,lr); repereFL(c,DX.jaune-W/2-30,DX.bleu+W/2+30,YB-LT.orange-W*.2,lo);
    dessineTubes(c,E,{rose:Math.max(lr,lumGF(T,t02a+1.5,t02a+2.3)),orange:Math.max(lo,lrest*.9,lumGF(T,t02b+1.5,t02b+2.3)),...Object.fromEntries(restent.filter(k=>k!=='orange').map(k=>[k,lrest*.9]))});
    doigtFL(c,T,DG2a); doigtFL(c,T,DG2b); }
  /* ---------- Q1 : deux tubes rangés ; il en reste trois ---------- */
  const FQ=k=>({type:'rectangle',x:DX[k],y:YB-LT[k]/2,t:LT[k],r:LT[k]/W,a:PI/2}), P1=cq1.map((_,i)=>FQ(['jaune','vert','bleu'][i])), OP1={dirs:[-PI/2,-PI/2,-PI/2]};
  const ETQ={rose:[[0,SX[0],YB]],orange:[[0,SX[1],YB]]};
  function question1(c,T){ ETABLI(c); dessineTubes(c,etat(T,ETQ),{jaune:lumGF(T,cq1[0],cq1[0]+1.05),vert:lumGF(T,cq1[1],cq1[1]+1.05),bleu:lumGF(T,cq1[2],cq1[2]+1.05)}); K.pastilles(c,T,0,P1,OP1); }
  const t3a=tTour-.35, t3b=tMets-.25, t3c=tJauR-.55, CH3={...ETQ,vert:chemin(t3a,DX.vert,SX[2]),bleu:chemin(t3b,DX.bleu,SX[3]),jaune:chemin(t3c,DX.jaune,SX[4])};
  const DG3=[doigtDe(CH3.vert),doigtDe(CH3.bleu),doigtDe(CH3.jaune)];
  function reponse1(c,T){ ETABLI(c); const E=etat(T,CH3), lv=lumGF(T,tVertR-.1,t3a+.2), le=lumGF(T,tEscR-.25);
    repereFL(c,DX.jaune-W/2-30,DX.bleu+W/2+30,YB-LT.vert-W*.2,lv);
    dessineTubes(c,E,{vert:Math.max(lv,lumGF(T,t3a+1.5,t3a+2.2)),bleu:lumGF(T,t3b+1.5,t3b+2.2),jaune:lumGF(T,tLongR-.15,tRegR-.2)});
    escalierFL(c,SX,ORDRE.map(k=>LT[k]),YB,le); DG3.forEach(L=>doigtFL(c,T,L));
    c.save(); c.globalAlpha*=1-passe(T,t3a-.55,t3a-.1); if(c.globalAlpha>.01) K.pastilles(c,T,0,P1,OP1); c.restore(); }

  /* ---------- Q2 : trois flûtes ---------- */
  const LF=[150,235,320,405,490], FL2=[['rouge',[0,1,3,2,4]],['orange',[2,4,0,3,1]],['violet',[0,1,2,3,4]]], CXF=[235,640,1045], PASF=58;
  const lsF=i=>FL2[i][1].map(j=>LF[j]), FB=CXF.map(x=>({type:'rectangle',x,y:YB-245,t:4*PASF+52,r:(4*PASF+52)/490,a:0})), OP2={dirs:[PI/2,PI/2,PI/2]};
  function flutes(c,T,{lum=[0,0,0],tubes=[[],[],[]]}={}){ FL2.forEach(([k],i)=>fluteFL(c,CXF[i],lsF(i),k,{yb:YB,pas:PASF,lueur:lum[i],lum:tubes[i]})); }
  function question2(c,T){ ETABLI(c); flutes(c,T,{lum:cq2.map(t=>lumGF(T,t,t+1.05))}); K.pastilles(c,T,1,FB,OP2); }
  /* le doigt monte les marches : en haut de chaque tube, puis il monte, puis il avance */
  const haut=(i,j)=>[CXF[i]+(j-2)*PASF-6,YB-lsF(i)[j]-10];
  const marches=(i,ts,arr)=>{ const L=[]; ts.forEach((t,j)=>{ const [x,y]=haut(i,j); if(j===0){ L.push([t,x,y,-PI/2]); return; } const [xp]=haut(i,j-1); L.push([t-.28,xp,Math.min(y,haut(i,j-1)[1]),-PI/2],[t,x,y,-PI/2]); }); return L; };
  const DGV=[[tDoigt4-.6,...loin(...haut(2,0),-PI/2)],...marches(2,[tDoigt4,tMo[0],tMo[1],tMo[2],tChaq],null),[tChaq+1.1,...haut(2,4),-PI/2],[tRou4-.5,...loin(...haut(2,4),-PI/2)]];
  const tR=[tDoigt4b-.2,tDoigt4b+.15,tRedesc-.05,tRedesc+.35], DGR=[[tRou4-.15,...loin(...haut(0,0),-PI/2)],[tR[0],...haut(0,0),-PI/2],[tR[1]-.18,haut(0,0)[0],haut(0,1)[1],-PI/2],[tR[1],...haut(0,1),-PI/2],[tR[2]-.22,haut(0,1)[0],haut(0,2)[1],-PI/2],[tR[2],...haut(0,2),-PI/2],[tR[2]+.18,haut(0,3)[0],haut(0,2)[1],-PI/2],[tR[3],...haut(0,3),-PI/2],[tMil+.9,...haut(0,3),-PI/2],[tOr4-.3,...loin(...haut(0,3),-PI/2)]];
  function reponse2(c,T){ ETABLI(c); const lv=Math.max(lumGF(T,tVio4-.1,tDoigt4-.2),lumGF(T,tChaq+.3,tRou4-.6)), bl=T>=tRedesc&&T<tOr4-.25?.5+.5*Math.cos((T-tRedesc)*9):0, lo=lumGF(T,tOr4-.1,finR2-.2);
    flutes(c,T,{lum:[0,lo,lv],tubes:[[0,0,0,bl,0],[],[]]}); K.pastilles(c,T,1,FB,OP2);
    doigtFL(c,T,DGV,.75); doigtFL(c,T,DGR,.75); }

  /* ---------- la fin de 04b et 06 : Paolo joue de la flûte violette ---------- */
  const LFJ=[140,205,270,335,400];
  function joue(c,T){ AT1(c); const pas=50, xs=LFJ.map((_,i)=>PX+(i-2)*pas), H=[[xs[0]-23-18,MY+70],[xs[4]+23+18,MY+150]], on=T>=tEcoute-.1;
    paoloFL(c,PX,PY,PS,T,{mains:H,souffle:on?1:0,entre:()=>{ BANC1(c); fluteFL(c,PX,LFJ,'violet',{yh:MY,w:46,pas}); }});
    if(on){ const t0=tEcoute; notesFL(c,T,t0,1e9,PX+150,MY-40,{s:1,coul:'#9775fa',pas:.4,vie:2,dx:420,dy:-200}); notesFL(c,T,t0+.2,1e9,PX+150,MY-10,{s:.75,coul:'#e64980',pas:.6,vie:2.2,dx:360,dy:-90}); } }

  /* ---------- 05 : trois petites images ---------- */
  const PB=[520,150,1360,760], CEL=[0,1,2].map(i=>[PB[0]+20+i*445,PB[1]+20,430,720]), wA=38, kA=.52, LA=ORDRE.map(k=>LT[k]*kA);
  const D05=decorGF(c=>{ atelierFL(c,{yb:1200,instr:false}); forme(c,'#8a5530','#4d2c12',8,boite(...PB,26)); CEL.forEach(([x,y,w,h])=>{ c.save(); c.beginPath(); c.roundRect(x,y,w,h,18); c.clip(); c.fillStyle='#f6ead6'; c.fillRect(x,y,w,h);
      c.fillStyle='#d9a56c'; c.fillRect(x,y+h-150,w,150); c.fillStyle='#8a5a2b'; c.fillRect(x,y+h-154,w,6); c.restore(); c.strokeStyle='#4d2c12'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); }); },true);
  function appris(c,T){ D05(c); const L=[lumGF(T,tPourA-.1,tPrendsA-.3),lumGF(T,tPrendsA-.2,tFaitA-.3),lumGF(T,tFaitA-.1)];
    CEL.forEach(([x,y,wc,h],i)=>{ const l=L[i], yb=y+h-80; if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=16*l; c.beginPath(); c.roundRect(x,y,wc,h,18); c.stroke(); c.restore(); }
      if(i===0){ const ks=['jaune','rose','vert','orange','bleu']; departFL(c,x+50,x+wc-50,yb+2,lumGF(T,tPourA+.3)); ks.forEach((k,j)=>tubeB(c,x+85+j*65,yb,LT[k]*kA,k,{w:wA})); }
      if(i===1){ /* le plus court sort du groupe, vers la gauche ; puis le plus court de ceux qui restent s'allume */ const ks=['rose','vert','bleu','orange'], u=passe(T,tCourtA-.15,tCourtA+.6);
        ks.forEach((k,j)=>{ const x0=x+168+j*70; tubeB(c,k==='rose'?mel(x0,x+56,u):x0,yb,LT[k]*kA,k,{w:wA,lueur:k==='rose'?lumGF(T,tCourtA-.2,tCourtA2-.4):k==='orange'?lumGF(T,tCourtA2-.2,tFaitA-.4):0}); }); }
      if(i===2){ const xs=ORDRE.map((_,j)=>x+85+j*65); ORDRE.forEach((k,j)=>tubeB(c,xs[j],yb,LT[k]*kA,k,{w:wA})); escalierFL(c,xs,LA,yb,lumGF(T,tEscA-.4),wA,8); } }); }

  /* ---------- Ti Margo ---------- */
  const TM={atelier:{x:1580,sol:1046,ech:180,ry:-.14},appris:{x:252,sol:1000,ech:178,ry:.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.atelier; if(T>=ap) return TM.appris; if(T>=finR2) return TM.atelier; if(T>=s2) return TM.cache; if(T>=s1) return TM.atelier;
    return {...TM.atelier,x:mel(1820,1580,passe(T,0,1.15)),ry:mel(-.9,-.14,passe(T,.85,1.2))}; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) joue(c,T); else if(T>=ap) appris(c,T); else if(T>=finR2) joue(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) ranger(c,T); else if(T>=s1) son(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  function geste(P,T,g){ if(T<1.05){ pasMarche(P,T); return true; } if(T>=ap&&T<f){ g.pouce(); return true; } return false; }

  /* ---------- la carte : les mêmes dessins, à la même échelle ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); d.fillStyle='#d9a56c'; d.fillRect(10,204,310,14); d.strokeStyle='#8a5a2b'; d.lineWidth=3; d.beginPath(); d.moveTo(10,204); d.lineTo(320,204); d.stroke(); dessin(d);
    css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const k1=190/704, k2=190/490;
  const C1=['jaune','vert','bleu'].map((k,i)=>puce('flA'+i,d=>tubeB(d,165,206,LT[k]*k1,k,{w:42}))), C2=FL2.map(([k],i)=>puce('flB'+i,d=>fluteFL(d,165,lsF(i).map(v=>v*k2),k,{yb:206,w:30,pas:34}))); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : cinq tubes debout, en désordre, et une question */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(0,-108); c.scale(.62,.62); etabliFL(c); c.restore(); c.lineJoin='round';
    [['bleu',140],['rose',265],['jaune',390],['vert',515],['orange',640]].forEach(([k,x])=>tubeB(c,x,452,LT[k]*.52,k,{w:66})); demandeCT(c,850,200,96,1); }
  miniPaysageGS(outils,s1+.5,`Du court au long${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:"La flûte du fabricant d'instruments",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste}) };
};
