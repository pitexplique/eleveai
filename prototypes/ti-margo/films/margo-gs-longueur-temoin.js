/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 44 : « Les troncs du castor » (notion « Grandeurs », micro gs_longueur_temoin), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 44). Voix : manim/voix/margo-gs-longueur-temoin-short.json.
   Tout le film en PLEIN ÉCRAN : une forêt ; en haut, le pré où sont couchés les trois troncs coupés par le castor ; en dessous, le ruisseau (vu de côté :
   deux berges, l'eau entre les deux). Deux piquets marquent les bords (x = X0 et x = X0 + W) ; la ficelle rouge est tendue de l'un à l'autre.
   Les troncs : A clair (plus court), B gris (beaucoup plus court), C brun (juste pareil) → C. Leur bout gauche est au même départ (x = X0),
   la ficelle posée dessus ; ce qui dépasse retombe dans l'herbe. À la réponse, le tronc brun descend se poser d'une berge à l'autre, et après la carte
   le castor (grandes dents) traverse dessus. Ti Margo seul, bottes jaunes. Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['longueur-temoin']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.01,'01-question':19.09,'01b-reponse':15.89,'02-fin':3.14};
  /* constantes lues par le décor : AVANT le kit */
  const X0=120, W=540, YB=850, D=96, YR=[270,460,650], TRO=[['clair',420],['gris',240],['brun',540]], XA=X0+40, XE=X0+W-40, YE=YB+46, TX=1040;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tSalut=m0('Salut'), tCastor=m0('castor'), tDents=m0('dents'), tCoupe=m0('coupe'), tTronc0=m0('tronc'), tRuis0=m0('ruisseau'), tBord0=m0('bord'), tAutre0=m0("l'autre");
  const mq=m('01-question'), tFic=mq('ficelle'), tLarge=mq('large'), tTroncQ=mq('tronc'), tBouts=mq('bouts'), noms=['clair','gris','brun'].map(w=>mq(w));
  const mr=m('01b-reponse'), tBrun=mr('brun'), tFicR=mr('ficelle'), tVa=mr('va'), tBordR=mr('bord'), tAutreR=mr("l'autre"), tClair=mr('clair'), tGris=mr('gris'), tDep=mr('dépasse'), tPlouf=mr('Plouf'), tEau=mr("l'eau");
  const finTitre=tSalut+.6, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=K.fin('01b-reponse')+.8;

  /* ---------- outils (suffixe CT4) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ov=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const kf=(T,L)=>{ if(T<=L[0][0]) return L[0].slice(1); for(let i=1;i<L.length;i++) if(T<L[i][0]){ const u=douxE(entreE(T,L[i-1][0],L[i][0])); return L[i].slice(1).map((v,j)=>L[i-1][j+1]+(v-L[i-1][j+1])*u); } return L[L.length-1].slice(1); };
  const BOIS={clair:['#efd5a8','#9a7442','#f8ead0'],gris:['#a9adb2','#4f555c','#d5d8db'],brun:['#8a5426','#3d220c','#d9a86c']};

  /* un tronc couché : bout gauche en x0, milieu en yc, longueur L (bouts compris), épaisseur d */
  function troncCT4(c,x0,yc,L,coul,{d=D,lueur=0,ombre=true}={}){ const [f,b,cl]=BOIS[coul], rx=d*.2, y0=yc-d/2; c.save(); c.lineJoin='round';
    if(ombre){ c.fillStyle='rgba(40,60,20,.25)'; c.beginPath(); c.ellipse(x0+L/2,yc+d/2+2,L*.5,d*.14,0,0,7); c.fill(); }
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.roundRect(x0-10,y0-10,L+20,d+20,d*.3); c.stroke(); c.stroke(); c.restore(); }
    const g=c.createLinearGradient(0,y0,0,y0+d); g.addColorStop(0,cl); g.addColorStop(.3,f); g.addColorStop(1,b); forme(c,g,b,4,d2=>{ d2.moveTo(x0+rx,y0); d2.lineTo(x0+L-rx,y0); d2.ellipse(x0+L-rx,yc,rx,d/2,0,-PI/2,PI/2); d2.lineTo(x0+rx,y0+d); d2.ellipse(x0+rx,yc,rx,d/2,0,PI/2,PI*1.5); d2.closePath(); });
    c.save(); c.beginPath(); c.rect(x0+rx,y0,L-2*rx,d); c.clip(); c.strokeStyle=b; c.globalAlpha=.4; c.lineWidth=3; for(let x=x0+20;x<x0+L;x+=46){ c.beginPath(); c.moveTo(x,y0+d*.2); c.quadraticCurveTo(x+14,yc,x+4,y0+d*.85); c.stroke(); } c.restore();
    /* le bout droit : la coupe, avec ses cernes */ forme(c,cl,b,4,ov(x0+L-rx,yc,rx,d/2)); c.strokeStyle=b; c.globalAlpha=.55; c.lineWidth=2.5; for(const k of [.35,.65]){ c.beginPath(); c.ellipse(x0+L-rx,yc,rx*k,d/2*k,0,0,7); c.stroke(); } c.globalAlpha=1;
    c.restore(); }
  /* la ficelle rouge posée sur un tronc de longueur L : de x0 à x0 + W ; si le tronc est plus court, le bout retombe dans l'herbe */
  function ficelleCT4(c,x0,yc,L,{d=D,ep=9,alpha=1,lb=0}={}){ if(alpha<=0) return; const yt=yc-d/2-ep*.4, ys=yc+d/2-ep*.6; c.save(); c.globalAlpha*=alpha; c.lineCap='round'; c.lineJoin='round';
    const ch=()=>{ c.beginPath(); c.moveTo(x0,yt); if(L>=W-1) c.lineTo(x0+W,yt); else { c.lineTo(x0+L-4,yt); c.bezierCurveTo(x0+L+18,yt,x0+L+14,ys,x0+L+44,ys); c.lineTo(x0+W,ys); } };
    c.strokeStyle='#7a1111'; c.lineWidth=ep+5; ch(); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=ep; ch(); c.stroke();
    for(const [x,y] of [[x0,yt],[x0+W,L>=W-1?yt:ys]]){ if(lb>.01){ c.save(); c.globalAlpha*=Math.min(1,lb); c.shadowColor='#ff9d00'; c.shadowBlur=22; forme(c,'#ffd43b',null,0,ov(x,y,ep*2)); c.restore(); } forme(c,'#e03131','#7a1111',3,ov(x,y,ep*.9)); } c.restore(); }
  /* ce qui dépasse (la ficelle au-delà du tronc) : il brille */
  function depasseCT4(c,xa,xb,yc,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.fillStyle='rgba(255,230,90,.45)'; c.shadowColor='#ff9d00'; c.shadowBlur=22; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.beginPath(); c.roundRect(xa+4,yc-D/2-22,xb-xa+16,D+40,14); c.fill(); c.stroke(); c.restore(); }
  function boutCT4(c,x,ya,yb,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=20; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,ya); c.lineTo(x,yb); c.stroke(); c.restore(); }
  /* un piquet planté sur la berge, en x ; la ficelle s'y noue en haut */
  const YN=YB-92;
  function piquetCT4(c,x,l=0){ if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.roundRect(x-20,YB-124,40,130,10); c.stroke(); c.restore(); }
    forme(c,'#a8692f','#4a2810',4,d=>{ d.moveTo(x-10,YB-112); d.lineTo(x,YB-122); d.lineTo(x+10,YB-112); d.lineTo(x+10,YB+6); d.lineTo(x-10,YB+6); d.closePath(); }); }

  /* ---------- le castor : ses pieds en (x, y) ; dir = 1 il regarde à droite, -1 à gauche ; ronge (0 → 1) fait bouger sa tête ---------- */
  function castorCT4(c,x,y,s,dir,T,{ronge=0,marche=0,lueur=0,dents=1}={}){ const hb=ronge*4*Math.sin(T*28), pas=marche?Math.sin(T*11):0; c.save(); c.translate(x,y); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
    forme(c,'rgba(40,30,10,.22)',null,0,ov(-10,2,120,12));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.ellipse(0,-90,150,110,0,0,7); c.stroke(); c.restore(); }
    /* la queue plate, quadrillée */ c.save(); c.translate(-92,-26); c.rotate(.25); forme(c,'#4a3424','#22160c',4,ov(-60,0,72,24)); c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=2; for(let u=-120;u<0;u+=14){ c.beginPath(); c.moveTo(u,-22); c.lineTo(u+14,22); c.moveTo(u+14,-22); c.lineTo(u,22); c.stroke(); } c.restore();
    /* les pattes arrière, le corps, le ventre */ forme(c,'#6b4220','#2e1a08',4,ov(-40+8*pas,-8,40,13)); forme(c,'#9c6233','#4a2810',5,ov(0,-82,96,76)); forme(c,'#c48c58',null,0,ov(28,-70,56,46));
    forme(c,'#6b4220','#2e1a08',4,ov(50-8*pas,-8,30,11)); c.strokeStyle='rgba(74,40,16,.4)'; c.lineWidth=3; for(const [u,v] of [[-50,-120],[-30,-138],[-62,-96]]){ c.beginPath(); c.moveTo(u,v); c.quadraticCurveTo(u+10,v-8,u+20,v); c.stroke(); }
    /* la tête */ c.save(); c.translate(86,-136+hb); forme(c,'#9c6233','#4a2810',4,ov(-28,-40,15)); forme(c,'#6b4220',null,0,ov(-28,-40,7));
    forme(c,'#9c6233','#4a2810',5,ov(0,0,60,52)); forme(c,'#c48c58','#4a2810',3,ov(34,12,34,26));
    forme(c,'#fff','#212529',3,ov(10,-18,11,12)); forme(c,'#212529',null,0,ov(13,-17,7)); forme(c,'#fff',null,0,ov(15,-20,2.4)); c.strokeStyle='#4a2810'; c.lineWidth=4; c.beginPath(); c.arc(10,-30,14,PI*1.15,PI*1.75); c.stroke();
    forme(c,'#212529',null,0,ov(60,0,12,9)); forme(c,'#fff',null,0,ov(57,-3,3,2));
    c.strokeStyle='#3b2412'; c.lineWidth=2.5; for(const v of [-4,6,14]){ c.beginPath(); c.moveTo(48,v+6); c.lineTo(86,v+v*.4); c.stroke(); }
    /* les GRANDES dents */ c.save(); c.translate(44,30); c.scale(dents,dents); for(const u of [-13,1]) forme(c,'#fff6dc','#8a6d3b',3,boite(u,0,13,30,3)); c.restore(); c.restore();
    /* les pattes avant (elles tiennent l'arbre quand il ronge) */ for(const k of [0,1]) forme(c,'#6b4220','#2e1a08',4,ov(ronge>.3?112:70+k*14,ronge>.3?-96+k*24:-28+k*4,15,10)); c.restore(); }

  /* ---------- le décor : le ciel, la forêt, le pré, le ruisseau vu de côté, l'herbe devant ---------- */
  function arbreCT4(c,x,y,h,s=1){ forme(c,'#7a4a22','#3d220c',4,boite(x-18*s,y-h,36*s,h,6)); for(const [dx,dy,r] of [[0,-h-40,90],[-62,-h+10,64],[64,-h+6,68],[0,-h+40,70]]) forme(c,'#2f9e44','#1b6e2d',4,ov(x+dx*s,y+dy*s,r*s)); }
  const YW=YB+160, YG=YB+190;   /* le fond de l'eau ; le haut de l'herbe de devant */
  function decorCT4(c){ let g=c.createLinearGradient(0,0,0,240); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,240);
    for(let k=0;k<9;k++) arbreCT4(c,40+k*120,170,110,.72);
    g=c.createLinearGradient(0,130,0,YB); g.addColorStop(0,'#a9e07a'); g.addColorStop(1,'#8fd060'); c.fillStyle=g; c.fillRect(0,130,1080,YB-130);
    c.strokeStyle='rgba(60,120,30,.35)'; c.lineWidth=3; c.lineCap='round'; for(let k=0;k<60;k++){ const x=(k*173+40)%1080, y=160+(k*97)%(YB-190); for(const dd of [-6,0,6]){ c.beginPath(); c.moveTo(x+dd*.4,y); c.lineTo(x+dd,y-14); c.stroke(); } }
    /* la terre des berges, l'eau entre les deux */ g=c.createLinearGradient(0,YB,0,YG+40); g.addColorStop(0,'#8a5a2b'); g.addColorStop(1,'#6b4220'); c.fillStyle=g; c.fillRect(0,YB,1080,YG+40-YB);
    c.fillStyle='#5aa83a'; c.fillRect(0,YB-8,XA,16); c.fillRect(XE,YB-8,1080-XE,16);
    const creux=d=>{ d.moveTo(XA,YB); d.lineTo(XA,YE); d.quadraticCurveTo(XA+10,YW-6,XA+90,YW); d.lineTo(XE-90,YW); d.quadraticCurveTo(XE-10,YW-6,XE,YE); d.lineTo(XE,YB); };
    g=c.createLinearGradient(0,YE,0,YW); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#1864ab'); c.fillStyle=g; c.beginPath(); creux(c); c.closePath(); c.fill();
    c.fillStyle='#8a5a2b'; c.fillRect(XA-4,YB,XE-XA+8,YE-YB);
    c.strokeStyle='#3d220c'; c.lineWidth=5; c.beginPath(); c.moveTo(0,YB); creux(c); c.lineTo(1080,YB); c.stroke(); c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(XA,YE); c.lineTo(XE,YE); c.stroke();
    c.fillStyle='rgba(60,30,10,.35)'; for(const [x,y,r] of [[60,YB+50,14],[960,YB+60,18],[860,YB+110,10],[90,YB+115,12],[1040,YB+30,9]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    /* l'herbe devant */ g=c.createLinearGradient(0,YG,0,1920); g.addColorStop(0,'#7ccf52'); g.addColorStop(1,'#4c9a2a'); c.fillStyle=g; c.beginPath(); c.moveTo(0,YG+20); c.quadraticCurveTo(540,YG-16,1080,YG+20); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    c.lineCap='round'; for(let k=0;k<50;k++){ const x=(k*157+30)%1080, y=YG+60+(k*83)%(1880-YG-60), s=.6+(y-YG)/1000; c.strokeStyle=k%2?'#3d8b1f':'#4c9a2a'; c.lineWidth=5*s; for(const dd of [-8,0,8]){ c.beginPath(); c.moveTo(x+dd*.4*s,y); c.lineTo(x+dd*s,y-24*s); c.stroke(); } }
    for(const [x,y,k] of [[90,1130,'#ff8fc0'],[980,1100,'#ffd43b'],[930,1500,'#ffffff'],[150,1880,'#ffd43b'],[560,1860,'#ff8fc0']]){ for(let j=0;j<5;j++) forme(c,k,'rgba(0,0,0,.25)',2,ov(x+15*Math.cos(j*2*PI/5),y+15*Math.sin(j*2*PI/5),11)); forme(c,'#f59f00',null,0,ov(x,y,9)); } }
  const DECOR=decorGF(decorCT4,true);
  /* l'arbre que ronge le castor, sur la berge de droite : sa taille en sablier, les copeaux */
  function arbreRonge(c,T,lc){ const x=TX, w=64; forme(c,'#7a4a22','#3d220c',5,d=>{ d.moveTo(x-w/2,YB+4); d.lineTo(x-w/2,YB-40); d.quadraticCurveTo(x-6,YB-66,x-w/2,YB-96); d.lineTo(x-w/2,-10); d.lineTo(x+w/2,-10); d.lineTo(x+w/2,YB-96); d.quadraticCurveTo(x+6,YB-66,x+w/2,YB-40); d.lineTo(x+w/2,YB+4); d.closePath(); });
    forme(c,'#e8c99b',null,0,ov(x,YB-68,8,20)); for(const [dx,dy,r] of [[-40,40,110],[60,-10,90],[-30,-40,80]]) forme(c,'#2f9e44','#1b6e2d',5,ov(x+dx,140+dy,r));
    if(lc>.01) for(let k=0;k<6;k++){ const u=(T*1.6+k/6)%1, a=-PI*.9+k*.22; forme(c,'#f3d9a6','#9a7442',2,ov(x-36-Math.cos(a)*80*u,YB-70-180*u*(1-u)*2+70*u,8,5,k)); } }
  /* l'eau qui bouge ; le plouf */
  function eauCT4(c,T){ c.save(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<5;k++){ const x=XA+40+((k*97+T*60)%(XE-XA-100)), y=YE+30+(k%3)*30; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-8,x+36,y); c.stroke(); } c.restore(); }
  function ploufCT4(c,T,t0){ const u=entreE(T,t0-.15,t0+.9); if(u<=0||u>=1) return; const x=(XA+XE)/2; for(let k=0;k<9;k++){ const a=-PI/2+(k-4)*.3, v=160+(k%3)*40; forme(c,'#74c0fc','#1864ab',3,ov(x+Math.cos(a)*v*u*.9,YE+Math.sin(a)*v*u+260*u*u,9,12)); }
    c.save(); c.strokeStyle=`rgba(255,255,255,${1-u})`; c.lineWidth=6; c.beginPath(); c.ellipse(x,YE+6,40+150*u,8+16*u,0,0,7); c.stroke(); c.restore(); }

  /* ---------- les bottes jaunes de Ti Margo (3D : elles remplacent les orteils) ---------- */
  { const jau=toon(0xffd43b), clair=toon(0xfff3bf), semelle=toon(0x7a4300), TR=contour(.014,0xa86f00);
    const E=(a,b2,c2)=>new THREE.SphereGeometry(1,24,16).scale(a,b2,c2);
    for(const p of [piedG,piedD]){ const nu=[...p.children], g=new THREE.Group(); p.add(g); piece(g,E(.24,.17,.38),jau,[0,.17,.14],TR); piece(g,E(.25,.05,.39),semelle,[0,.04,.14],null); piece(g,new THREE.CylinderGeometry(.25,.2,.5,24),jau,[0,.42,.03],TR); piece(g,new THREE.CylinderGeometry(.28,.28,.12,24),clair,[0,.68,.04],TR); for(const n of nu) n.visible=false; } }

  /* ---------- le film ---------- */
  const F=YR.map(y=>({type:'disque',x:X0,y,t:0})), O={dirs:[PI,PI,PI],r:40,ep:4};
  const ficTendue=(T)=>{ const u=passe(T,tFic-.15,tFic+.75); return u; };
  /* le tronc brun : il descend de sa rangée sur les deux berges */
  const tm0=tVa-.25, tm1=tVa+.65, YP=YB-D/2;
  const yBrun=T=>mel(YR[2],YP,passe(T,tm0,tm1));
  /* le castor : il ronge (accroche), il attend (question), il traverse sur le tronc (fin) */
  const CAS=[[finR,872,YB,-1],[finR+.9,730,YB,-1],[finR+1.25,640,YB-D,-1],[finR+3.4,190,YB-D,-1],[finR+4.4,-260,YB-D,-1]];
  function castor(c,T){ if(T<q){ castorCT4(c,872,YB,.85,1,T,{ronge:T>=tCoupe-.2?1:0,lueur:lumGF(T,tCastor-.1,tCastor+1.1),dents:1+.35*Math.sin(PI*passe(T,tDents-.15,tDents+.55))}); return; }
    if(T<finR){ castorCT4(c,872,YB,.85,1,T); return; } const [x,y]=kf(T,CAS); castorCT4(c,x,y,.85,-1,T,{marche:T<finR+4.4?1:0}); }
  function rangees(c,T,{lum=[0,0,0],fic=0,lb=0,yC=YR[2],sansC=false}={}){ TRO.forEach(([k,L],i)=>{ if(i===2&&sansC) return; const y=i===2?yC:YR[i]; troncCT4(c,X0,y,L,k,{lueur:lum[i]}); ficelleCT4(c,X0,y,L,{alpha:fic,lb}); }); }
  function dessiner(T){ const c=K.fond; DECOR(c); eauCT4(c,T);
    const lp0=Math.max(lumGF(T,tBord0-.1,tBord0+1),lumGF(T,tLarge-.1,tLarge+1.2)), lp1=Math.max(lumGF(T,tAutre0-.1,tAutre0+1),lumGF(T,tLarge-.1,tLarge+1.2));
    if(T<q){ arbreRonge(c,T,T>=tCoupe-.2?1:0); piquetCT4(c,X0,lp0); piquetCT4(c,X0+W,lp1); const lt=lumGF(T,tTronc0-.1,tTronc0+1.1); rangees(c,T,{lum:[lt,lt,lt]});
      if(T>=tRuis0-.1&&T<tRuis0+1.1){ c.save(); c.globalAlpha=lumGF(T,tRuis0-.1,tRuis0+.9); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=10; c.beginPath(); c.roundRect(XA,YB+4,XE-XA,YW-YB-2,20); c.stroke(); c.restore(); }
      castor(c,T); return; }
    arbreRonge(c,T,0);
    if(T<r){ piquetCT4(c,X0,lp0); piquetCT4(c,X0+W,lp1); const u=ficTendue(T); if(u>0){ c.save(); c.lineCap='round'; c.strokeStyle='#7a1111'; c.lineWidth=14; c.beginPath(); c.moveTo(X0,YN); c.lineTo(X0+W*u,YN); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=9; c.stroke(); c.restore();
        for(const x of [X0,X0+W*u]) forme(c,'#e03131','#7a1111',3,ov(x,YN,8)); }
      rangees(c,T,{lum:noms.map(t=>lumGF(T,t,t+1.05)),fic:passe(T,tTroncQ-.2,tTroncQ+.4),lb:lumGF(T,tBouts-.1,tBouts+1.3)}); castor(c,T); K.pastilles(c,T,0,F,O); return; }
    /* la réponse */ const yC=yBrun(T), pose=T>=tm1, lc=lumGF(T,tBrun-.1,tVa-.3), lf=lumGF(T,tFicR-.15,tm0-.05), lb=lumGF(T,tBordR-.15,tClair-.4), la=lumGF(T,tAutreR-.15,tClair-.4);
    piquetCT4(c,X0,lb); piquetCT4(c,X0+W,la); const fo=1-passe(T,tm1-.35,tm1); if(fo>0){ c.save(); c.globalAlpha=fo; c.lineCap='round'; c.strokeStyle='#7a1111'; c.lineWidth=14; c.beginPath(); c.moveTo(X0,YN); c.lineTo(X0+W,YN); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=9; c.stroke(); c.restore(); }
    const dp=lumGF(T,tDep-.1,1e9,.3); rangees(c,T,{lum:[lumGF(T,tClair-.1,finR),lumGF(T,tGris-.1,finR),Math.max(lc,lumGF(T,tm1,tm1+.8))],fic:1,yC});
    for(const i of [0,1]) depasseCT4(c,X0+TRO[i][1],X0+W,YR[i],dp);
    boutCT4(c,X0,yC-D/2-30,yC+D/2+14,Math.max(lf,lb)); boutCT4(c,X0+W,yC-D/2-30,yC+D/2+14,Math.max(lf,la));
    ploufCT4(c,T,tPlouf); castor(c,T); if(T<finR) K.pastilles(c,T,0,[F[0],F[1],{...F[2],y:yC}],O); }

  /* la carte : les mêmes troncs, à la même échelle, avec la ficelle */
  const css=document.createElement('style'), kc=.555;
  function ficelleSur(d,L){ const yt=-D/2-4, ys=D/2-5, ep=13; d.lineCap='round'; d.lineJoin='round'; const ch=()=>{ d.beginPath(); d.moveTo(0,yt); if(L>=W-1) d.lineTo(W,yt); else { d.lineTo(L-4,yt); d.bezierCurveTo(L+18,yt,L+14,ys,L+44,ys); d.lineTo(W,ys); } };
    d.strokeStyle='#7a1111'; d.lineWidth=ep+6; ch(); d.stroke(); d.strokeStyle='#e03131'; d.lineWidth=ep; ch(); d.stroke(); for(const [x,y] of [[0,yt],[W,L>=W-1?yt:ys]]){ d.fillStyle='#e03131'; d.strokeStyle='#7a1111'; d.lineWidth=3; d.beginPath(); d.arc(x,y,ep*.9,0,7); d.fill(); d.stroke(); } }
  const puce=(i,id)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); d.fillStyle='#a9e07a'; d.beginPath(); d.roundRect(4,4,322,178,14); d.fill();
    d.save(); d.translate(15,100); d.scale(kc,kc); const [k,L]=TRO[i]; troncCT4(d,0,0,L,k); ficelleSur(d,L); d.restore();
    css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE=[0,1,2].map(i=>puce(i,'ctA'+i));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR,choix:CARTE.map((s,i)=>[s,noms[i]])});
  /* la miniature : le ruisseau, le castor, les trois troncs ; la ficelle tendue */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.66; c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.fillStyle='#8fd060'; c.fillRect(0,0,1000,560); c.translate(500-540*s,-205*s); c.scale(s,s); DECOR(c); arbreRonge(c,0,0); piquetCT4(c,X0); piquetCT4(c,X0+W);
    c.lineCap='round'; c.strokeStyle='#7a1111'; c.lineWidth=14; c.beginPath(); c.moveTo(X0,YN); c.lineTo(X0+W,YN); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=9; c.stroke(); rangees(c,0); castorCT4(c,872,YB,.85,1,0); }
  miniShortGS(outils,q-.3,`Quel tronc${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const GRAND={x:560,sol:1790,ech:200,ry:-.12}, PETIT={x:176,sol:1650,ech:150,ry:.14}, PELOTE=[760,1400];
  const plein=T=>T>=finR||T<q?GRAND:PETIT;
  function peloteCT4(c){ const [x,y]=PELOTE; forme(c,'#e03131','#7a1111',4,ov(x,y,40)); c.strokeStyle='#ff8787'; c.lineWidth=3; for(const a of [-.6,0,.6,1.2]){ c.beginPath(); c.ellipse(x,y,36,14,a,0,7); c.stroke(); } }
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
    geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=acc+1.4&&T<q){ mainVersGF(P,PELOTE[0],PELOTE[1],GRAND,'poing'); P.regY=.3; P.tetX=-.12; return true; }
      if(T>=finR&&T<f){ g.ouvre(); P.tetX=-.18; P.regY=.4; return true; } return false; }});
  return { clips,FIN,titre:'Les troncs du castor',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(!window.MINI&&T>=acc+1.4&&T<q){ const c=K.fond; peloteCT4(c); } if(window.MINI) scene.taille=.485; } };
};
