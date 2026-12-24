/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 61 : « La bûche de l'écureuil » (micro gs_solide_nommer), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 61. Voix : manim/voix/margo-gs-solide-nommer-short.json.
   Tout le film en PLEIN ÉCRAN, dans une forêt : une grosse bûche couchée (un CYLINDRE en volume : un bout rond vers nous, l'autre derrière),
   un grand arbre à droite ; mon sac est posé dans l'herbe, en bas. L'écureuil descend de l'arbre et s'assoit sur la bûche.
   Question : lequel est un cylindre ? A le dé, B la boîte de conserve, C la balle → B ; l'écureuil saute de la bûche sur la boîte,
   puis remonte dans l'arbre (le feuillage passe devant lui).
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['solide-nommer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':12.04,'01-question':16.095,'01b-reponse':15.58,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tBu0=m0('bûche'), tBts0=m0('bouts'), tCot0=m0('côté'), tCyl0=m0('cylindre'), tEcu0=m0('écureuil'), tAss0=m0("s'assoit");
  const mq=m('01-question'), tSac=mq('sac'), tBuQ=mq('bûche'), noms=[mq('dé'),mq('conserve'),mq('balle')];
  const mr=m('01b-reponse'), tConR=mr('conserve'), tBtsR=mr('bouts'), tCotR=mr('côté'), tBuR=mr('bûche'), tCylR=mr('cylindre'), tDeR=mr('dé',2), tCubR=mr('cube'), tBalR=mr('balle'), tBouR=mr('boule'), tHop=mr('Hop'), tGri=mr('grimpe'), tArb=mr("l'arbre");
  const finTitre=tBu0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe SN) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const poly=P=>c=>{ P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); };
  function haloSN(c,x,y,rx,ry,l){ if(l<=.02) return; c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.3,0,0,1); g.addColorStop(0,`rgba(255,214,60,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
  function allumeSN(c,chemin,l,ep){ if(l<=.02) return; c.save(); c.lineJoin='round'; c.fillStyle=`rgba(255,224,90,${.55*Math.min(1,l)})`; chemin(c); c.fill(); c.shadowColor='rgba(255,136,0,.9)'; c.shadowBlur=24*l;
    c.strokeStyle='#e8590c'; c.lineWidth=ep*2.6*l; chemin(c); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffe34d'; c.lineWidth=ep*1.5*l; chemin(c); c.stroke(); c.restore(); }
  const arcOr=(c,fn,l,ep)=>{ if(l<=.02) return; c.save(); c.shadowColor='rgba(255,136,0,.9)'; c.shadowBlur=24*l; for(const [q,w] of [['#e8590c',2.6],['#ffe34d',1.5]]){ c.strokeStyle=q; c.lineWidth=ep*w*l; c.beginPath(); fn(c); c.stroke(); c.shadowBlur=0; } c.restore(); };
  function surFace(c,P0,P1,P3,fn){ c.save(); c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); fn(c); c.restore(); }
  const ombreSN=(c,x,y,rx)=>forme(c,'rgba(40,40,20,.25)',null,0,ell(x,y+2,rx,13));

  /* ---------- le cube (le dé) : (x, y) = le milieu du bas, posé ; perspective cavalière, comme dans le paysage ---------- */
  function cubeSN(c,x,y,t,S,{l=0,fa=[0,0,0],ep=6}={}){ const w=t, h=t, d=t, k=1+.08*l, DX=.42*d, DY=-.3*d, x0=-(w+DX)/2;
    haloSN(c,x,y-(h-DY)*k/2,(w+DX)*k*.82,(h-DY)*k*.8,l);
    c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='miter'; ombreSN(c,DX/2*.6,0,(w+DX)*.55);
    const F=[[x0,-h],[x0+w,-h],[x0+w,0],[x0,0]], TT=[[x0+DX,-h+DY],[x0+w+DX,-h+DY],[x0+w,-h],[x0,-h]], SS=[[x0+w,-h],[x0+w+DX,-h+DY],[x0+w+DX,DY],[x0+w,0]];
    const face=(P,q,dess)=>{ forme(c,q,null,0,poly(P)); if(dess){ c.save(); forme(c,null,null,0,poly(P)); c.clip(); surFace(c,P[0],P[1],P[3],dess); c.restore(); } };
    face(F,S.f,S.df); face(TT,S.t,S.dt); face(SS,S.s,S.ds);
    for(const P of [F,TT,SS]) forme(c,null,S.b,ep,poly(P));
    [F,TT,SS].forEach((P,i)=>allumeSN(c,poly(P),fa[i],ep)); c.restore(); }
  const points=(L,r=.1)=>c=>{ c.fillStyle='#212529'; for(const [u,v] of L){ c.beginPath(); c.ellipse(u,v,r,r,0,0,7); c.fill(); } };
  const DE={f:'#ffffff',t:'#f1f3f5',s:'#d5dadf',b:'#343a40',df:points([[.24,.24],[.76,.24],[.5,.5],[.24,.76],[.76,.76]]),dt:points([[.5,.5]],.12),ds:points([[.25,.25],[.5,.5],[.75,.75]])};

  /* ---------- le cylindre debout (la boîte de conserve) : (x, y) = le milieu du bas ---------- */
  function cylSN(c,x,y,r,h,S,{l=0,bouts=0,cote=0,ep=6}={}){ const k=1+.08*l, ry=r*.3, yb=-ry, yt=-ry-h;
    haloSN(c,x,y-(h+2*ry)*k/2,r*k*1.5,(h+2*ry)*k*.78,l);
    c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; ombreSN(c,0,0,r*1.1);
    const corps=d=>{ d.moveTo(-r,yt); d.lineTo(-r,yb); d.ellipse(0,yb,r,ry,0,PI,0,true); d.lineTo(r,yt); d.ellipse(0,yt,r,ry,0,0,PI,false); d.closePath(); };
    c.save(); forme(c,null,null,0,corps); c.clip(); S.cote(c,r,yt,yb+ry); c.restore(); forme(c,null,S.b,ep,corps);
    const dessus=ell(0,yt,r,ry); c.save(); forme(c,null,null,0,dessus); c.clip(); c.translate(0,yt); S.haut(c,r,ry); c.restore(); forme(c,null,S.b,ep,dessus);
    allumeSN(c,corps,cote,ep);
    if(bouts>.02){ allumeSN(c,dessus,bouts,ep); arcOr(c,d=>d.ellipse(0,yb,r,ry,0,PI,0,true),bouts,ep); }
    c.restore(); }
  const metal=(c,r,y0,y1)=>{ const g=c.createLinearGradient(-r,0,r,0); g.addColorStop(0,'#8d979f'); g.addColorStop(.3,'#f1f3f5'); g.addColorStop(.7,'#ced4da'); g.addColorStop(1,'#7d868e'); c.fillStyle=g; c.fillRect(-r-5,y0-r,2*r+10,y1-y0+2*r); };
  const ombreCyl=(c,r,y0,y1)=>{ const g=c.createLinearGradient(-r,0,r,0); g.addColorStop(0,'rgba(0,0,0,.22)'); g.addColorStop(.3,'rgba(255,255,255,.25)'); g.addColorStop(.55,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.28)'); c.fillStyle=g; c.fillRect(-r-5,y0-r,2*r+10,y1-y0+2*r); };
  const CONSERVE={b:'#5c1a1a',cote:(c,r,y0,y1)=>{ metal(c,r,y0,y1); const H=y1-y0, a=y0+H*.14, b=y1-H*.16, ry=r*.3; c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-r-5,a); c.ellipse(0,a,r+5,ry,0,PI,0,true); c.lineTo(r+5,b); c.ellipse(0,b,r+5,ry,0,0,PI,false); c.closePath(); c.fill();
      c.fillStyle='#fff3d6'; c.beginPath(); c.ellipse(0,(a+b)/2+ry*.5,r*.62,H*.22,0,0,7); c.fill(); const X=0, Y=(a+b)/2+ry*.5; forme(c,'#e8291c','#8f1111',2.5,ell(X,Y+4,r*.33,r*.28)); forme(c,'#2f9e44',null,0,d=>{ d.moveTo(X-11,Y-r*.2); d.lineTo(X,Y-r*.34); d.lineTo(X+11,Y-r*.2); d.closePath(); }); forme(c,'rgba(255,255,255,.5)',null,0,ell(X-r*.12,Y-2,r*.08,r*.05));
      ombreCyl(c,r,y0,y1); },
    haut:(c,r,ry)=>{ forme(c,'#e3e8ec',null,0,ell(0,0,r,ry)); forme(c,'#cfd6db','#8d979f',3,ell(0,0,r*.84,ry*.84)); forme(c,'#dfe5e9',null,0,ell(0,0,r*.72,ry*.72)); forme(c,'#8d979f','#5c656c',3,ell(r*.05,-ry*.2,r*.26,ry*.3)); forme(c,'#dfe5e9',null,0,ell(r*.05,-ry*.2,r*.13,ry*.15)); }};

  /* ---------- la balle (une balle de tennis) : (x, y) = le bas, posée ---------- */
  function balleSN(c,x,y,R,{l=0,ep=6}={}){ const k=1+.08*l; haloSN(c,x,y-R*k,R*k*1.5,R*k*1.45,l); c.save(); c.translate(x,y); c.scale(k,k); ombreSN(c,0,0,R*.85); c.translate(0,-R);
    const g=c.createRadialGradient(-R*.35,-R*.4,R*.1,0,0,R); g.addColorStop(0,'#f4fc9a'); g.addColorStop(.5,'#c0eb34'); g.addColorStop(1,'#8fbf12'); forme(c,g,'#5c7a08',ep,ell(0,0,R));
    c.save(); forme(c,null,null,0,ell(0,0,R)); c.clip(); c.strokeStyle='#ffffff'; c.lineWidth=R*.11; c.lineCap='round';
    c.beginPath(); c.arc(-R*1.35,0,R*.95,-.95,.95); c.stroke(); c.beginPath(); c.arc(R*1.35,0,R*.95,PI-.95,PI+.95); c.stroke(); c.restore();
    forme(c,'rgba(255,255,255,.4)',null,0,ell(-R*.4,-R*.45,R*.2,R*.12,-.7)); c.restore(); }

  /* ---------- la bûche couchée : (x, y) = le milieu de son axe ; L = la demi-longueur, R = le rayon ; le bout rond vers nous à droite ---------- */
  const BU={x:380,y:470,L:210,R:96}, RX=BU.R*.36;
  const kBu=l=>1+.08*l, hautBu=l=>BU.y+BU.R-2*BU.R*kBu(l);   /* le dessus de la bûche (elle grandit depuis son pied) */
  function bucheSN(c,{l=0,bouts=0,cote=0,ep=6}={}){ const {x,y,L,R}=BU, k=kBu(l);
    haloSN(c,x+RX/2,y-R*(k-1),(L+RX)*k*1.12,R*k*1.7,l);
    c.save(); c.translate(x,y+R); c.scale(k,k); c.translate(0,-R); c.lineJoin='round'; forme(c,'rgba(40,40,20,.28)',null,0,ell(10,R+2,L+RX+20,16));
    const corps=d=>{ d.moveTo(-L,-R); d.lineTo(L,-R); d.ellipse(L,0,RX,R,0,-PI/2,PI/2,false); d.lineTo(-L,R); d.ellipse(-L,0,RX,R,0,PI/2,3*PI/2,false); d.closePath(); };
    const cote0=d=>{ d.moveTo(-L,-R); d.lineTo(L,-R); d.ellipse(L,0,RX,R,0,-PI/2,PI/2,true); d.lineTo(-L,R); d.ellipse(-L,0,RX,R,0,PI/2,3*PI/2,false); d.closePath(); };
    c.save(); forme(c,null,null,0,corps); c.clip(); let g=c.createLinearGradient(0,-R,0,R); g.addColorStop(0,'#a9744f'); g.addColorStop(.45,'#8b5a2b'); g.addColorStop(1,'#5c3317'); c.fillStyle=g; c.fillRect(-L-RX-10,-R-10,2*L+2*RX+20,2*R+20);
      c.strokeStyle='rgba(60,30,10,.55)'; c.lineWidth=5; c.lineCap='round'; for(const v of [-.7,-.38,-.05,.3,.62]){ c.beginPath(); for(let u=-L-RX;u<=L;u+=20) c.lineTo(u,v*R+5*Math.sin(u/38+v*7)); c.stroke(); }
      forme(c,'#5c3317','#3d2210',4,ell(-90,-18,26,15)); forme(c,'#8b5a2b',null,0,ell(-90,-18,13,7)); forme(c,'#3f8a2c',null,0,ell(-170,-R+6,26,10)); forme(c,'#57a83c',null,0,ell(-150,-R+2,18,8)); c.restore();
    forme(c,null,'#3d2210',ep,corps);
    /* le bout rond, vers nous : les cernes du bois */
    forme(c,'#e8c07a','#3d2210',ep,ell(L,0,RX,R)); c.strokeStyle='#c08a4e'; c.lineWidth=4; for(const q of [.8,.6,.4,.2]){ c.beginPath(); c.ellipse(L+RX*.04,0,RX*q,R*q,0,0,7); c.stroke(); } forme(c,'#a0673a',null,0,ell(L+1,0,RX*.08,R*.08));
    c.strokeStyle='#8b5a2b'; c.lineWidth=3; c.beginPath(); c.moveTo(L+RX*.05,R*.05); c.lineTo(L+RX*.5,R*.62); c.stroke();
    allumeSN(c,cote0,cote,ep); allumeSN(c,ell(L,0,RX,R),bouts,ep); arcOr(c,d=>d.ellipse(-L,0,RX,R,0,PI/2,3*PI/2,false),bouts,ep);
    c.restore(); }

  /* ---------- l'écureuil : (x, y) = ses pattes ; sens = 1 il regarde à droite ; pose 'assis' ou 'court' (à quatre pattes, le nez devant) ; a = l'angle ---------- */
  const ROUX='#d9622b', ROUXB='#7a2e0e', CLAIR='#ffe8cc';
  function ecureuilSN(c,x,y,s,{sens=1,pose='assis',a=0,T=0,bas=false,ex=1}={}){ c.save(); c.translate(x,y); c.lineJoin='round'; c.lineCap='round';
    if(pose==='grimpe'){ /* accroché au tronc, qui est à sa droite (x > 0) ; bas = il descend, la tête en bas */ c.scale(s*ex,bas?-s:s); const p=Math.sin(T*14)*4;
      forme(c,ROUX,ROUXB,4,d=>{ d.moveTo(-40,30); d.bezierCurveTo(-70,70,-120,70,-118,20); d.bezierCurveTo(-116,-20,-90,-30,-82,-8); d.bezierCurveTo(-96,-4,-100,30,-84,40); d.bezierCurveTo(-70,48,-56,30,-46,10); d.closePath(); });
      for(const [v,dp] of [[-30,p],[34,-p]]) forme(c,ROUX,ROUXB,3,ell(-6,v+dp,10,8));
      forme(c,ROUX,ROUXB,4,ell(-30,4,27,50,.08)); forme(c,CLAIR,null,0,ell(-14,8,9,32,.08));
      for(const u of [-38,-22]) forme(c,ROUX,ROUXB,3,d=>{ d.moveTo(u-7,-74); d.lineTo(u,-100); d.lineTo(u+7,-74); d.closePath(); });
      forme(c,ROUX,ROUXB,4,ell(-28,-62,24,23)); forme(c,'#111',null,0,ell(-17,-68,4.6)); forme(c,'#fff',null,0,ell(-15.5,-69.5,1.6)); forme(c,'#3b1a08',null,0,ell(-6,-56,4,3)); c.restore(); return; }
    c.rotate(a); c.scale(-sens*s,s);
    if(pose==='assis'){ /* (dessiné regardant à gauche, puis retourné) */
      forme(c,ROUX,ROUXB,4,d=>{ d.moveTo(10,-10); d.bezierCurveTo(78,-8,88,-96,54,-126); d.bezierCurveTo(32,-146,62,-170,86,-148); d.bezierCurveTo(118,-96,98,12,20,0); d.closePath(); });
      c.strokeStyle='rgba(122,46,14,.5)'; c.lineWidth=3; c.beginPath(); c.moveTo(30,-12); c.bezierCurveTo(70,-20,76,-80,60,-112); c.stroke();
      forme(c,ROUX,ROUXB,4,ell(-6,-40,30,40)); forme(c,CLAIR,null,0,ell(-16,-34,14,26)); forme(c,ROUX,ROUXB,4,ell(-14,-92,26,23));
      for(const g of [-1,1]) forme(c,ROUX,ROUXB,3,d=>{ d.moveTo(-14+g*10,-108); d.lineTo(-14+g*15,-132); d.lineTo(-14+g*20,-106); d.closePath(); });
      forme(c,'#111',null,0,ell(-27,-96,4.8)); forme(c,'#fff',null,0,ell(-25.5,-97.5,1.7)); forme(c,'#3b1a08',null,0,ell(-40,-88,4,3)); forme(c,CLAIR,null,0,ell(-28,-82,8,5));
      forme(c,ROUX,ROUXB,3,ell(-30,-56,9,7)); forme(c,ROUX,ROUXB,3,ell(-4,-4,17,7)); forme(c,ROUX,ROUXB,3,ell(-26,-3,9,5)); }
    else { const p=Math.sin(T*16)*5;
      forme(c,ROUX,ROUXB,4,d=>{ d.moveTo(40,-40); d.bezierCurveTo(96,-46,118,-108,88,-140); d.bezierCurveTo(70,-158,104,-178,124,-150); d.bezierCurveTo(148,-100,110,-24,46,-24); d.closePath(); });
      for(const [u,dp] of [[-30,p],[32,-p]]) forme(c,ROUX,ROUXB,3,ell(u+dp,-8,10,9));
      forme(c,ROUX,ROUXB,4,ell(0,-34,52,25)); forme(c,CLAIR,null,0,ell(-6,-20,30,9)); forme(c,ROUX,ROUXB,4,ell(-52,-52,25,21));
      forme(c,ROUX,ROUXB,3,d=>{ d.moveTo(-46,-68); d.lineTo(-40,-92); d.lineTo(-34,-66); d.closePath(); });
      forme(c,'#111',null,0,ell(-62,-58,4.6)); forme(c,'#fff',null,0,ell(-60.5,-59.5,1.6)); forme(c,'#3b1a08',null,0,ell(-77,-50,4,3)); }
    c.restore(); }

  /* ---------- mon sac à dos : (x, y) = le bas ; ouvert = le rabat replié derrière, on voit le dedans ---------- */
  function sacSN(c,x,y,ouvert){ c.save(); c.translate(x,y); c.lineJoin='round'; forme(c,'rgba(40,40,20,.25)',null,0,ell(0,2,80,12));
    forme(c,'#3b5bdb','#1c2f8f',5,d=>{ d.moveTo(-64,0); d.lineTo(-70,-110); d.quadraticCurveTo(-70,-140,-40,-142); d.lineTo(40,-142); d.quadraticCurveTo(70,-140,70,-110); d.lineTo(64,0); d.closePath(); });
    forme(c,'#4c6ef5','#1c2f8f',4,boite(-44,-64,88,52,12)); c.strokeStyle='#1c2f8f'; c.lineWidth=4; c.beginPath(); c.moveTo(-44,-50); c.lineTo(44,-50); c.stroke();
    if(ouvert){ forme(c,'#2b3a8f','#1c2f8f',4,d=>{ d.moveTo(-58,-138); d.quadraticCurveTo(-60,-196,0,-200); d.quadraticCurveTo(60,-196,58,-138); d.closePath(); }); forme(c,'#16204f',null,0,ell(0,-140,56,14)); forme(c,'#3b5bdb','#1c2f8f',4,ell(0,-142,60,16)); forme(c,'#16204f',null,0,ell(0,-142,48,10)); }
    else { forme(c,'#364fc7','#1c2f8f',5,d=>{ d.moveTo(-66,-120); d.quadraticCurveTo(-68,-150,-36,-150); d.lineTo(36,-150); d.quadraticCurveTo(68,-150,66,-120); d.lineTo(54,-76); d.lineTo(-54,-76); d.closePath(); }); forme(c,'#ffd43b','#a86f00',3,boite(-10,-88,20,22,4)); }
    c.restore(); }

  /* ---------- la forêt ---------- */
  const TR={x:935,y:650,w:112};
  const FORET=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,420);
    c.fillStyle='#fff'; for(const [x,y,s] of [[230,110,.7]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    /* les arbres du fond */ for(const [x,y,rr,k] of [[60,330,110,'#69a85a'],[220,350,90,'#5f9e50'],[380,320,120,'#73b062'],[560,345,100,'#62a353'],[700,330,110,'#6aa95b']]){ c.fillStyle='#7a5a3a'; c.fillRect(x-12,y,24,90); forme(c,k,null,0,ell(x,y,rr,rr*.85)); }
    g=c.createLinearGradient(0,400,0,1920); g.addColorStop(0,'#8fc46b'); g.addColorStop(.3,'#74b052'); g.addColorStop(1,'#5a9440'); c.fillStyle=g; c.fillRect(0,400,1080,1520);
    c.fillStyle='rgba(40,90,30,.3)'; for(let i=0;i<220;i++){ const x=(i*397)%1080, y=420+(i*263)%1500; c.beginPath(); c.moveTo(x,y); c.lineTo(x+5,y-16); c.lineTo(x+10,y); c.closePath(); c.fill(); }
    /* des feuilles mortes, des champignons */ for(const [x,y,k] of [[120,760,'#e8590c'],[300,700,'#f59f00'],[700,1020,'#e8590c'],[980,990,'#f59f00']]) forme(c,k,null,0,ell(x,y,16,9,.5));
    for(const [x,y] of [[90,640],[1010,760]]){ forme(c,'#fff8e6','#868e96',3,boite(x-7,y-26,14,26,4)); forme(c,'#e03131','#8f1111',3,d=>{ d.ellipse(x,y-26,26,18,0,PI,0); d.closePath(); }); forme(c,'#fff',null,0,ell(x-8,y-34,4)); forme(c,'#fff',null,0,ell(x+8,y-31,3)); }
    /* le tronc du grand arbre */ const {x,y,w}=TR; forme(c,'#8b5a2b','#4d2c10',6,d=>{ d.moveTo(x-w/2,-20); d.lineTo(x-w/2,y-40); d.quadraticCurveTo(x-w/2-16,y-6,x-w/2-46,y+6); d.lineTo(x+w/2+46,y+6); d.quadraticCurveTo(x+w/2+16,y-6,x+w/2,y-40); d.lineTo(x+w/2,-20); d.closePath(); });
    c.strokeStyle='rgba(60,30,10,.5)'; c.lineWidth=5; for(const u of [-.3,.05,.32]){ c.beginPath(); for(let v=0;v<y-30;v+=24) c.lineTo(x+u*w+5*Math.sin(v/40+u*9),v); c.stroke(); } },true);
  /* le feuillage : il passe devant l'écureuil qui grimpe */
  /* (24/12) les touffes du bas à gauche sont remontées et plus petites : sous elles, l'écureuil passe de la bûche à la boîte loin des feuilles */
  const FEUILLES=decorGF(c=>{ for(const [x,y,rr,k] of [[785,62,125,'#2f9e44'],[1060,130,170,'#37a24b'],[930,80,190,'#2b8a3e'],[900,200,80,'#40a94f'],[1030,260,120,'#2f9e44'],[700,62,110,'#37a24b']]){ forme(c,k,'#1b5e20',5,ell(x,y,rr,rr*.86)); }
    c.fillStyle='rgba(255,255,255,.18)'; for(const [x,y,rr] of [[730,95,40],[900,40,50],[1010,90,40],[890,178,28]]){ c.beginPath(); c.ellipse(x,y,rr,rr*.6,-.4,0,7); c.fill(); } },true);

  /* ---------- les places ---------- */
  const GRAND={x:360,sol:1760,ech:205,ry:.05}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const YB=930, XC=[280,625,935], TC=165, RC=[84,185], RB=100;
  const ANCRES=[{type:'disque',x:XC[0],y:YB-(TC+.3*TC)/2,t:TC*1.42},{type:'disque',x:XC[1],y:YB-(RC[1]+.6*RC[0])/2,t:(RC[1]+.6*RC[0])*.96},{type:'disque',x:XC[2],y:YB-RB,t:2*RB+12}];
  const SAC={x:820,y:1880};
  /* les trois au choix */
  const choixSN=[(c,x,y,o)=>cubeSN(c,x,y,TC,DE,o),(c,x,y,o)=>cylSN(c,x,y,RC[0],RC[1],CONSERVE,o),(c,x,y,o)=>balleSN(c,x,y,RB,o)];
  const HAUTB=YB-RC[1]-.3*RC[0];   /* le dessus de la boîte de conserve */
  const TRONC=[TR.x-TR.w/2-4,430], SE=1.1;  /* là où l'écureuil s'accroche au tronc */
  /* l'écureuil : où il est à l'instant T (null = caché dans l'arbre) */
  const saut=(A,B,u,h)=>[mel(A[0],B[0],u),mel(A[1],B[1],u)-h*Math.sin(PI*u)];
  const bez2=(A,C,B,v)=>[0,1].map(i=>(1-v)**2*A[i]+2*(1-v)*v*C[i]+v*v*B[i]), bez3=(A,C,D,B,v)=>[0,1].map(i=>(1-v)**3*A[i]+3*(1-v)**2*v*C[i]+3*(1-v)*v*v*D[i]+v**3*B[i]);
  function ecu(T,lBu){ const surBu=[BU.x+40,hautBu(lBu)], surB=[XC[1]+15,HAUTB+16], aB=.06;   /* sur le couvercle, à ≥ 30 px du bout de la bûche et des pastilles B et C */
    /* 00 : il descend du feuillage à reculons (la tête en haut), puis saute sur la bûche */
    if(T<r){ const t0=tEcu0-.2, t1=t0+.7, t2=tAss0+.35; if(T<t0) return null;
      if(T<t1){ const u=passe(T,t0,t1); return {x:TRONC[0]+2,y:mel(80,TRONC[1],u),pose:'grimpe'}; }   /* il part de tout en haut, caché par le feuillage */
      if(T<t2){ const u=passe(T,t1,t2), [x,y]=saut(TRONC,surBu,u,140); return {x,y,pose:'court',sens:-1,a:mel(-.7,-.1,Math.min(1,u*3))+.25*Math.sin(PI*u)}; }
      return {x:surBu[0],y:surBu[1],pose:'assis',sens:1}; }
    /* 01b : sur la boîte au mot « cylindre », puis « Hop » vers l'arbre, et il grimpe */
    const j0=tCylR-.35, j1=tCylR+.35, h0=tHop-.1, h1=tHop+.55, g0=tGri-.5, g1=tArb+1.2;
    if(T<j0) return {x:surBu[0],y:surBu[1],pose:'assis',sens:1};
    if(T<j1){ const u=passe(T,j0,j1), M=[711,417];   /* trajet calculé (24/12) : il court sur la bûche, bondit au-dessus du bout (sous le feuillage), se retourne et descend assis sur la boîte ; tout le saut à ~30 px du bout, des feuilles, du tronc et des pastilles */
      const p1=v=>[...bez2(surBu,[792,220],M,v),-.7*Math.sin(PI*v)+.45*v], p2=v=>[...bez3(M,[716,503],[772,469],surB,v),aB-.22*(1-v)**2+.09*Math.sin(PI*v)];
      const [x,y,a0]=u<.72?p1(u/.72):p2((u-.72)/.28), U0=.58, U1=.86;
      if(u<U0) return {x,y,pose:'court',sens:1,a:a0};
      if(u>=U1) return {x,y,pose:'assis',sens:-1,a:a0};
      /* (24/12) le demi-tour en l'air, en ~0,15 s : il se retourne (échelle horizontale 1 → 0 → -1), la pose change au passage par 0, l'angle glisse doucement */
      const w=(u-U0)/(U1-U0), aA=p1(U0/.72)[2], aZ=p2((U1-.72)/.28)[2];
      return {x,y,pose:w<.5?'court':'assis',sens:Math.cos(PI*w),a:mel(aA,aZ,douxE(w))}; }
    if(T<h0) return {x:surB[0],y:surB[1],pose:'assis',sens:-1,a:aB};   /* à peine penché en arrière : la tête loin du bout de la bûche */
    if(T<h1){ const u=passe(T,h0,h1);
      /* il bondit d'abord tout droit, encore tourné vers la gauche (sa queue reste loin de la pastille B), puis file vers l'arbre */
      /* (24/12) il se retourne en ~0,15 s autour de u = 0,3 (échelle horizontale 1 → 0 → -1) : assis tourné à gauche → grimpeur tourné vers le tronc, la pose change au passage par 0 ; sa queue reste loin du tronc */
      const w=Math.min(1,Math.max(0,(u-.14)/.32)), k=Math.cos(PI*w);
      if(u<.3){ const v=Math.sin(u/.3*PI/2); return {x:surB[0]+120*v*v,y:surB[1]-150*v,pose:'assis',sens:-k,a:aB*(1-v)}; }  /* en biais vers la droite : loin du bout de la bûche */
      const v=(u-.3)/.7, haut=[surB[0]+120,surB[1]-150], [x,y]=saut(haut,TRONC,v,20); return {x:x+2*v,y,pose:'grimpe',ex:-k}; }  /* un bond vers le tronc, déjà en position de grimpeur : sa queue, courte, reste sous la bûche */
    if(T<g1){ const u=passe(T,g0,g1); return {x:TRONC[0]+2,y:mel(TRONC[1],80,u),pose:'grimpe'}; }   /* il finit caché par le feuillage */
    return null; }

  function dessiner(T){ const c=K.fond; FORET(c); const enQ=T>=q, enR=T>=r;
    const lBu=T<q?Math.max(lumGF(T,tBu0-.1,tBts0-.3),lumGF(T,tCyl0-.1,tCyl0+1.3)):enR?lumGF(T,tBuR-.1,tBuR+1.1):lumGF(T,tBuQ-.1,tBuQ+1.1);
    const bBu=T<q?lumGF(T,tBts0-.08,tCyl0+1.3):0, cBu=T<q?lumGF(T,tCot0-.08,tCyl0+1.3):0;
    bucheSN(c,{l:lBu,bouts:bBu,cote:cBu}); sacSN(c,SAC.x,SAC.y,enQ);
    if(enQ){ const L=enR?[lumGF(T,tDeR-.1,tCubR+1.3),Math.max(lumGF(T,tConR-.1,tCylR+1.4)),lumGF(T,tBalR-.1,tBouR+1.6)]:noms.map(t=>lumGF(T,t-.1,t+1.05));
      choixSN[0](c,XC[0],YB,{l:L[0]}); choixSN[1](c,XC[1],YB,{l:L[1],bouts:enR?lumGF(T,tBtsR-.08,tCylR+1.4):0,cote:enR?lumGF(T,tCotR-.08,tCylR+1.4):0}); choixSN[2](c,XC[2],YB,{l:L[2]}); }
    const e=ecu(T,lBu); if(e) ecureuilSN(c,e.x,e.y,SE,{...e,T});
    FEUILLES(c);
    if(enQ&&T<f) K.pastilles(c,T,0,ANCRES,{dirs:[-2.2,-2.2,-2.2]}); }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const HC=[TC*1.3,RC[1]+.6*RC[0],2*RB], WC=[TC*1.42,2*RC[0],2*RB];
  const puce=(i,id)=>{ const u=document.createElement('canvas'); u.width=660; u.height=372; const d=u.getContext('2d'), k=Math.min(300/WC[i],168/HC[i],1); d.scale(2,2); d.translate(165,93+HC[i]*k/2); d.scale(k,k); choixSN[i](d,0,0,{}); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE=[0,1,2].map(i=>puce(i,'snQ'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:f,choix:CARTE.map((s,i)=>[s,noms[i]])});
  /* la miniature : la bûche, l'écureuil assis dessus, le grand arbre, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.scale(.93,.93); c.translate(-2,-165); FORET(c); bucheSN(c); sacSN(c,SAC.x,SAC.y,false); ecureuilSN(c,BU.x+40,hautBu(0),SE); FEUILLES(c); c.restore(); demandeCT(c,150,110,66,1); }
  miniShortGS(outils,q-.3,`Quelle forme${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  /* gestes LOCAUX de Ti Margo (les gestes communs approchent la main du visage) : la main toujours à plus de 40 px de la tête
     salut : bras plus écarté, main moins haute ; je réfléchis : le poing posé sur le ventre, loin du collier et de la bouche ; fier : pouce levé, bras écarté */
  const salutL=(P,T,t,d=1.4)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; };
  const reflechitL=(P,T)=>{ P.md.set(.38,1.78,.82); P.cd.set(.82,1.42,.36); P.mg.set(-.42,1.52,.36); P.cg.set(-.64,1.78,.06); P.gesteD='poing'; P.tetZ=.12; P.tetX=-.12; P.regX=-.28; P.regY=.35; P.qSway=Math.sin(T*3)*.3; };
  const fierL=(P,T)=>{ P.gesteD='pouce'; P.md.set(1.3,2.35+Math.sin(T*4)*.05,.45); P.cd.set(.95,1.75,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; };
  const joue0=jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein});
  return { clips,FIN,titre:"La bûche de l'écureuil",ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue0(P,T,cam); if(window.MINI){ P.gesteD='pouce'; P.md.set(1.3,2.2,.45); P.cd.set(.95,1.68,.14); return; }   /* miniature : pouce LOCAL, bras écarté */ if(T>=f) salutL(P,T,T-f,K.FIN-f+1); else if(T<acc+1.4) salutL(P,T,T-acc,1.4); else if(T>=q&&T<r) reflechitL(P,T); else if(T>=r) fierL(P,T); } };
};
