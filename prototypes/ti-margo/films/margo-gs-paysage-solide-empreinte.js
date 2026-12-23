/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 62 : « Les tampons du décorateur de tissus » (micro gs_solide_empreinte), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 62. Voix : manim/voix/margo-gs-solide-empreinte-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans l'atelier de Jules, décorateur de tissus (il est derrière sa grande table, on le voit de la taille à la tête).
   La table est vue D'EN HAUT (on regarde le dessus de la table, un peu en plongée) : un tissu blanc posé à plat, un bac de peinture bleue.
   Les objets sont de vrais SOLIDES en volume : leur DESSUS est vu en vraie grandeur, leurs côtés descendent vers nous. Le dessous d'un objet a donc
   EXACTEMENT la forme et la taille de son dessus : la trace bleue laissée sur le tissu est cette forme-là, posée sous l'objet ; on la voit quand il se soulève.
   Jules tient l'objet par le bord de son dessus (sa main touche toujours l'objet) ; il le soulève par-dessus les autres objets, jamais devant eux.
   01 : le cube → un carré.  02 : la boîte de conserve → un disque.
   Q1 : la boîte à chaussures (Jules la trempe et la montre, sans la poser) ; A carré, B rectangle, C disque (cartes sur le tableau de liège) → B, tchac.
   Q2 : une trace en disque ; A bougie, B dé, C brique → A : le bout de la bougie se pose exactement sur le disque. Puis le tissu devient un rideau.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['solide-empreinte']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':14.46,'01-cube':11.955,'02-conserve':10.08,'03-question':18.25,'03b-reponse':18.22,'04-question':17.86,'04b-reponse':13.98,'05-appris':10.03,'06-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YF=640, JS=2, JY=YF+100*JS, KV=.45, KA=.15;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-cube':1.4,'02-conserve':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.2,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tJul0=m0('Jules'), tDec0=m0('décore'), tTis0=m0('tissus'), tPei0=m0('peinture'), tTissu0=m0('tissu'), tTra0=m0('trace'), tObj0=m0('objet');
  const m1=m('01-cube'), tBle1=m1('bleue'), tPos1=m1('pose'), tSou1=m1('soulève'), tTra1=m1('trace'), tCar1=m1('carré'), tFac1=m1('face'), tCub1=m1('cube',2), tCar1b=m1('carré',2);
  const m2=m('02-conserve'), tCon2=m2('conserve'), tTch2=m2('Tchac'), tTra2=m2('trace'), tDis2=m2('disque'), tBou2=m2('bout',2), tDis2b=m2('disque',2);
  const mq=m('03-question'), tBoiQ=mq('boîte'), tDesQ=mq('dessous',2), tBoiQ2=mq('boîte',2), cq1=[mq('carré'),mq('rectangle'),mq('disque')];
  const mr=m('03b-reponse'), tLonR=mr('longs'), tCouR=mr('courts'), tRecR=mr('rectangle'), tTchR=mr('Tchac'), tTraR=mr('trace'), tCarR=mr('carré'), tCubR=mr('cube'), tDisR=mr('disque'), tConR=mr('conserve');
  const mq2=m('04-question'), tTraQ2=mq2('trace'), tDisQ2=mq2('disque'), cq2=[mq2('bougie'),mq2('dé'),mq2('brique')];
  const ms=m('04b-reponse'), tBouS=ms('bougie'), tRonS=ms('rond'), tDisS=ms('disque'), tDeS=ms('dé',2), tCarS=ms('carré'), tBriS=ms('brique'), tRecS=ms('rectangle'), tTisS=ms('tissu'), tRidS=ms('rideau');
  const mA=m('05-appris'), tFacA=mA('face'), tTraA=mA('trace'), tCubA=mA('cube'), tCarA=mA('carré'), tCylA=mA('cylindre'), tDisA=mA('disque'), tPavA=mA('pavé'), tRecA=mA('rectangle');
  const finTitre=tJul0-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, CUT=tTisS-.35;

  /* ---------- les outils de dessin (suffixe SE) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const poly=P=>c=>{ P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); };
  /* une piste : [[t, v0, v1, …], …] ; entre deux clés, la valeur passe en douceur */
  const piste=(T,P)=>{ if(T<=P[0][0]) return P[0].slice(1); for(let i=1;i<P.length;i++) if(T<P[i][0]){ const u=douxE((T-P[i-1][0])/(P[i][0]-P[i-1][0])); return P[i].slice(1).map((v,k)=>mel(P[i-1][k+1],v,u)); } return P[P.length-1].slice(1); };
  /* une lueur d'or derrière un objet (petite : elle ne teinte pas les voisins) */
  function haloSE(c,x,y,rx,ry,l){ if(l<=.02) return; c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.3,0,0,1); g.addColorStop(0,`rgba(255,214,60,${.9*Math.min(1,l)})`); g.addColorStop(.62,`rgba(255,200,40,${.5*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
  /* une face qui s'allume : voile d'or et bord d'or */
  function allumeSE(c,chemin,l,ep=5,voile=1){ if(l<=.02) return; c.save(); c.lineJoin='miter'; c.fillStyle=`rgba(255,224,90,${.5*voile*Math.min(1,l)})`; c.beginPath(); chemin(c); c.fill(); c.shadowColor='rgba(255,136,0,.9)'; c.shadowBlur=22*l;
    c.strokeStyle='#e8590c'; c.lineWidth=ep*2.4*l; c.beginPath(); chemin(c); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffe34d'; c.lineWidth=ep*1.4*l; c.beginPath(); chemin(c); c.stroke(); c.restore(); }
  /* un bord d'or seul (le contour d'une trace) */
  function bordOr(c,chemin,l,w=12){ if(l<=.02) return; c.save(); c.lineJoin='miter'; c.shadowColor='rgba(255,136,0,.95)'; c.shadowBlur=26*l; c.strokeStyle='#e8590c'; c.lineWidth=w*l; c.beginPath(); chemin(c); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffe34d'; c.lineWidth=w*.55*l; c.beginPath(); chemin(c); c.stroke(); c.restore(); }
  function surFace(c,P0,P1,P3,fn){ c.save(); c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); fn(c); c.restore(); }
  const BLEU='#3b8ef0', BLEUF='#1c6fc4';

  /* ---------- LES SOLIDES, vus d'en haut ----------
     (gx, gy) = le milieu du DESSOUS posé sur la table ; z = la hauteur (en pixels d'écran) : soulever = monter (et un peu à droite, comme les arêtes).
     Le dessus est en vraie grandeur ; il est décalé de (a, -H) par rapport au dessous (H = KV × hauteur, a = KA × H). */
  const base=(gx,gy,z)=>[gx+KA*z,gy-z];
  /* LE PAVÉ (et le cube) : w × d = le dessus (et le dessous), ht = la hauteur. S = {t, f, s : couleurs du dessus, de devant, du côté ; b = le bord ; dt, df, ds = dessins}.
     fa = [dessus, devant, côté] allumés ; l = l'objet brille ; bleu = le bas trempé dans la peinture ; ombre = posé */
  function paveSE(c,bx,by,w,d,ht,S,{l=0,fa=[0,0,0],ep=5,bleu=0,ombre=true,bordHaut=0}={}){ const H=KV*ht, a=KA*H;
    const TBL=[bx+a-w/2,by-H-d/2], TBR=[bx+a+w/2,by-H-d/2], TFR=[bx+a+w/2,by-H+d/2], TFL=[bx+a-w/2,by-H+d/2], BFL=[bx-w/2,by+d/2], BFR=[bx+w/2,by+d/2], BBL=[bx-w/2,by-d/2];
    const TOP=[TBL,TBR,TFR,TFL], FR=[TFL,TFR,BFR,BFL], SI=[TBL,TFL,BFL,BBL];
    haloSE(c,bx+a/2,by-H/2,(w+a)*.78+26,(d+H)*.78+26,l);
    if(ombre) forme(c,'rgba(60,40,20,.2)',null,0,boite(bx-w/2-6,by-d/2-4,w+12,d+12,10));
    const face=(P,k,dess)=>{ forme(c,k,null,0,poly(P)); if(dess){ c.save(); forme(c,null,null,0,poly(P)); c.clip(); surFace(c,P[0],P[1],P[3],dess); c.restore(); } };
    face(SI,S.s,S.ds); face(FR,S.f,S.df); face(TOP,S.t,null); if(S.dt){ c.save(); forme(c,null,null,0,poly(TOP)); c.clip(); S.dt(c,bx+a,by-H,w,d); c.restore(); }
    if(bleu>.02){ c.save(); c.globalAlpha=Math.min(1,bleu); const e=Math.min(10,H*.22), q=(P,Q,u)=>[mel(P[0],Q[0],u),mel(P[1],Q[1],u)], u=1-e/H;
      forme(c,BLEU,null,0,poly([q(TFL,BFL,u),q(TFR,BFR,u),BFR,BFL])); forme(c,'#2f7fe0',null,0,poly([q(TBL,BBL,u),q(TFL,BFL,u),BFL,BBL])); c.restore(); }
    c.lineJoin='miter'; for(const P of [SI,FR,TOP]) forme(c,null,S.b,ep,poly(P));
    [TOP,FR,SI].forEach((P,i)=>allumeSE(c,poly(P),fa[i],ep));
    bordOr(c,poly(TOP),bordHaut); }
  /* LE CYLINDRE DEBOUT : r = le rayon du bout, ht = la hauteur. S = {cote(c, chemin, ...) , haut(c, x, y, r), b}. haut = le bout du dessus allumé */
  function cylSE(c,bx,by,r,ht,S,{l=0,haut=0,ep=5,bleu=0,ombre=true,bordBas=0}={}){ const H=KV*ht, a=KA*H, tx=bx+a, ty=by-H, L=Math.hypot(a,H), nx=H/L, ny=a/L, th=Math.atan2(ny,nx);
    const corps=d=>{ d.moveTo(tx+r*nx,ty+r*ny); d.lineTo(bx+r*nx,by+r*ny); d.arc(bx,by,r,th,th+PI,false); d.lineTo(tx-r*nx,ty-r*ny); d.arc(tx,ty,r,th+PI,th+2*PI,false); d.closePath(); };
    /* la bande entre les arcs de devant de deux disques (s0, s1 : 0 = le bout du haut, 1 = le dessous) */
    const bande=(s0,s1)=>d=>{ const c0=[tx-a*s0,ty+H*s0], c1=[tx-a*s1,ty+H*s1]; d.moveTo(c0[0]+r*nx,c0[1]+r*ny); d.arc(c0[0],c0[1],r,th,th+PI,false); d.lineTo(c1[0]-r*nx,c1[1]-r*ny); d.arc(c1[0],c1[1],r,th+PI,th,true); d.closePath(); };
    haloSE(c,bx+a/2,by-H/2,r*1.45+20,(H+2*r)*.62+20,l);
    if(ombre) forme(c,'rgba(60,40,20,.2)',null,0,ell(bx,by+3,r+6));
    c.save(); forme(c,null,null,0,corps); c.clip(); S.cote(c,{bx,by,tx,ty,r,H,a,nx,ny,bande}); c.restore();
    if(bleu>.02){ c.save(); c.globalAlpha=Math.min(1,bleu); forme(c,BLEU,null,0,bande(1-Math.min(10,H*.2)/H,1)); c.restore(); }
    forme(c,null,S.b,ep,corps);
    c.save(); forme(c,null,null,0,ell(tx,ty,r)); c.clip(); S.haut(c,tx,ty,r); c.restore(); forme(c,null,S.b,ep,ell(tx,ty,r));
    allumeSE(c,ell(tx,ty,r),haut,ep);
    if(bordBas>.02) bordOr(c,d=>d.arc(bx,by,r,th,th+PI,false),bordBas,12); }
  /* un dégradé de travers, pour le côté arrondi (clair à gauche… sombre à droite) */
  const cotePeint=(c,G,k0,k1,k2)=>{ const {tx,ty,r,nx,ny}=G, g=c.createLinearGradient(tx-r*nx,ty-r*ny,tx+r*nx,ty+r*ny); g.addColorStop(0,k0); g.addColorStop(.35,k1); g.addColorStop(1,k2); c.fillStyle=g; c.fillRect(tx-r-200,ty-r-60,2*r+400,G.H+2*r+120); };

  /* ---------- les habits des objets ---------- */
  const grain=(k)=>c=>{ c.strokeStyle=k; c.lineWidth=.022; for(const v of [.2,.42,.63,.84]){ c.beginPath(); c.moveTo(0,v); c.bezierCurveTo(.3,v-.05,.6,v+.06,1,v); c.stroke(); } };
  const CUBE={t:'#f6cd7a',f:'#e0a94f',s:'#c48a36',b:'#7a4a14',df:grain('rgba(122,74,20,.35)'),ds:grain('rgba(122,74,20,.3)'),
    dt:(c,x,y,w,d)=>{ c.strokeStyle='rgba(122,74,20,.3)'; c.lineWidth=3; for(const v of [-.3,-.05,.22]){ c.beginPath(); c.moveTo(x-w/2,y+v*d); c.bezierCurveTo(x-w/6,y+v*d-8,x+w/6,y+v*d+8,x+w/2,y+v*d); c.stroke(); } forme(c,'rgba(122,74,20,.35)',null,0,ell(x+w*.2,y-d*.18,9,5)); }};
  /* la boîte à chaussures : carton, le couvercle (une chaussure dessinée dessus) */
  const BOITE={t:'#eebf83',f:'#d99a55',s:'#bd7f3e',b:'#7a4a14',
    df:c=>{ c.fillStyle='rgba(122,74,20,.28)'; c.fillRect(0,0,1,.42); c.strokeStyle='#7a4a14'; c.lineWidth=.03; c.beginPath(); c.moveTo(0,.42); c.lineTo(1,.42); c.stroke(); },
    ds:c=>{ c.fillStyle='rgba(122,74,20,.28)'; c.fillRect(0,0,.42,1); c.strokeStyle='#7a4a14'; c.lineWidth=.03; c.beginPath(); c.moveTo(.42,0); c.lineTo(.42,1); c.stroke(); },
    dt:(c,x,y,w,d)=>{ forme(c,null,'rgba(122,74,20,.45)',3,boite(x-w/2+10,y-d/2+10,w-20,d-20,6)); const k=d/130;
      /* une basket rouge, de profil */ c.save(); c.translate(x,y+4*k); c.scale(k,k); forme(c,'#e03131','#7a1010',4,d=>{ d.moveTo(-70,18); d.lineTo(-70,-6); d.quadraticCurveTo(-66,-26,-44,-28); d.lineTo(-20,-30); d.quadraticCurveTo(0,-10,30,-6); d.quadraticCurveTo(66,-2,72,10); d.lineTo(72,18); d.closePath(); });
      forme(c,'#ffffff','#7a1010',3,boite(-72,14,146,12,5)); c.strokeStyle='#fff'; c.lineWidth=4; for(const u of [-12,0,12]){ c.beginPath(); c.moveTo(u-6,-20+u*.3); c.lineTo(u+6,-14+u*.3); c.stroke(); } c.restore(); }};
  const DE={t:'#ffffff',f:'#eceff2',s:'#d3d8de',b:'#343a40',
    dt:(c,x,y,w,d)=>{ for(const [u,v] of [[-.27,-.27],[0,0],[.27,.27]]) forme(c,'#212529',null,0,ell(x+u*w,y+v*d,w*.085)); },
    df:c=>{ c.fillStyle='#212529'; for(const [u,v] of [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]){ c.beginPath(); c.ellipse(u,v,.085,.085*2.2,0,0,7); c.fill(); } },
    ds:c=>{ c.fillStyle='#212529'; for(const [u,v] of [[.3,.3],[.7,.7]]){ c.beginPath(); c.ellipse(u,v,.085*2.2,.085,0,0,7); c.fill(); } }};
  const BRIQUE={t:'#e0764c',f:'#c4532e',s:'#a3401f',b:'#5c1f0c',
    dt:(c,x,y,w,d)=>{ c.fillStyle='rgba(92,31,12,.28)'; for(let i=0;i<26;i++){ c.beginPath(); c.arc(x-w/2+((i*37)%97)/97*w,y-d/2+((i*53)%89)/89*d,2.6,0,7); c.fill(); } },
    df:c=>{ c.fillStyle='rgba(92,31,12,.3)'; for(let i=0;i<16;i++){ c.beginPath(); c.ellipse(((i*41)%97)/97,((i*29)%89)/89,.012,.06,0,0,7); c.fill(); } }};
  /* la boîte de conserve : métal, l'étiquette rouge et sa tomate */
  const CONSERVE={b:'#5c1a1a',
    cote:(c,G)=>{ cotePeint(c,G,'#f1f3f5','#c5ccd2','#7d868e'); c.fillStyle='#e03131'; c.beginPath(); G.bande(.16,.84)(c); c.fill(); c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); G.bande(.16,.24)(c); c.fill();
      const {tx,ty,r,H,a}=G, X=tx-a*.5-r*.05, Y=ty+H*.5+r*.72; forme(c,'#fff3d6',null,0,ell(X,Y,r*.5,r*.24)); forme(c,'#e8291c','#8f1111',2.5,ell(X,Y+2,r*.22,r*.15)); forme(c,'#2f9e44',null,0,d=>{ d.moveTo(X-9,Y-r*.1); d.lineTo(X,Y-r*.2); d.lineTo(X+9,Y-r*.1); d.closePath(); });
      const g=c.createLinearGradient(tx-r*G.nx,0,tx+r*G.nx,0); g.addColorStop(0,'rgba(0,0,0,.18)'); g.addColorStop(.3,'rgba(255,255,255,.2)'); g.addColorStop(.6,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.26)'); c.fillStyle=g; c.fillRect(tx-r-200,ty-r-60,2*r+400,H+2*r+120); },
    haut:(c,x,y,r)=>{ forme(c,'#e3e8ec',null,0,ell(x,y,r)); forme(c,'#cfd6db','#8d979f',3,ell(x,y,r*.84)); forme(c,'#dfe5e9',null,0,ell(x,y,r*.7)); forme(c,'#8d979f','#5c656c',3,ell(x+r*.05,y-r*.22,r*.24,r*.2)); forme(c,'#dfe5e9',null,0,ell(x+r*.05,y-r*.22,r*.12,r*.1)); }};
  /* la bougie : cire jaune pâle, une mèche au milieu du bout du haut */
  const BOUGIE={b:'#8a5a00',
    cote:(c,G)=>{ cotePeint(c,G,'#fff9db','#ffe8a3','#e0b84a'); const {tx,ty,r,nx,ny}=G; c.fillStyle='#fff3bf'; for(const [u,h] of [[-.55,26],[.05,40],[.5,22]]){ const x=tx+u*r*nx*1.0, y=ty+u*r*ny+r*.75; c.beginPath(); c.roundRect(x-7,y-10,14,h,7); c.fill(); } },
    haut:(c,x,y,r)=>{ forme(c,'#fff3bf',null,0,ell(x,y,r)); forme(c,'#ffe8a3','rgba(138,90,0,.35)',2,ell(x,y,r*.72)); c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+2,y-12,x+9,y-20); c.stroke(); }};
  /* les objets par leur nom : dessin(c, gx, gy, z, o) ; geo = ce qu'il faut pour la main, les traces et les pastilles */
  const OB={
    cube:{w:140,d:140,ht:140,S:CUBE}, boite:{w:250,d:130,ht:110,S:BOITE}, de:{w:120,d:120,ht:120,S:DE}, brique:{w:230,d:110,ht:75,S:BRIQUE},
    conserve:{r:75,ht:170,S:CONSERVE}, bougie:{r:52,ht:230,S:BOUGIE}};
  function objet(c,nom,gx,gy,z=0,o={},k=1){ const D=OB[nom], [bx,by]=base(gx,gy,z);
    if(D.r) cylSE(c,bx,by,D.r*k,D.ht*k,D.S,{ombre:z<2,...o}); else paveSE(c,bx,by,D.w*k,D.d*k,D.ht*k,D.S,{ombre:z<2,...o}); }
  /* le point que la main tient : le milieu du bord du fond du dessus */
  function prise(nom,gx,gy,z=0,k=1){ const D=OB[nom], [bx,by]=base(gx,gy,z), H=KV*D.ht*k, a=KA*H; return [bx+a,by-H-(D.r?D.r:D.d/2)*k-2]; }
  /* l'encombrement à l'écran (pour les pastilles) */
  function encombre(nom,gx,gy,k=1){ const D=OB[nom], H=KV*D.ht*k, a=KA*H, hw=(D.r||D.w/2)*k, hd=(D.r||D.d/2)*k; const x0=gx-hw, x1=gx+a+hw, y0=gy-H-hd, y1=gy+hd; return {type:'rectangle',x:(x0+x1)/2,y:(y0+y1)/2,t:x1-x0,r:(x1-x0)/(y1-y0)}; }
  /* la trace laissée par un objet : le dessous, en bleu, à sa place (gx, gy) */
  const cheminTrace=(nom,gx,gy,k=1)=>{ const D=OB[nom]; return D.r?d=>d.arc(gx,gy,D.r*k,0,2*PI):d=>d.rect(gx-D.w*k/2,gy-D.d*k/2,D.w*k,D.d*k); };
  function traceSE(c,nom,gx,gy,{l=0,bord=0,k=1}={}){ const ch=cheminTrace(nom,gx,gy,k);
    if(l>.02){ c.save(); c.shadowColor=`rgba(255,180,0,${Math.min(1,l)})`; c.shadowBlur=34; c.fillStyle=BLEU; c.beginPath(); ch(c); c.fill(); c.restore(); }
    c.fillStyle=BLEU; c.beginPath(); ch(c); c.fill();
    c.save(); c.beginPath(); ch(c); c.clip(); c.fillStyle='rgba(255,255,255,.16)'; for(let i=0;i<22;i++){ const D=OB[nom], R=(D.r||D.w/2)*k, Rd=(D.r||D.d/2)*k; c.beginPath(); c.arc(gx+(((i*37)%97)/97-.5)*2*R,gy+(((i*53)%89)/89-.5)*2*Rd,3+((i*7)%5),0,7); c.fill(); } c.restore();
    c.strokeStyle=BLEUF; c.lineWidth=3; c.beginPath(); ch(c); c.stroke();
    bordOr(c,ch,bord,12); }

  /* ---------- le bac de peinture : (x, y) = le milieu de son fond ---------- */
  const BAC={x:650,y:737,w:300,d:170};
  function bacSE(c,l=0){ const {x,y,w,d}=BAC, H=KV*30, a=KA*H; haloSE(c,x+a/2,y-H/2,w*.7,d*.75,l);
    forme(c,'rgba(60,40,20,.2)',null,0,boite(x-w/2-6,y-d/2-4,w+12,d+12,12));
    paveSE(c,x,y,w,d,30,{t:'#adb5bd',f:'#868e96',s:'#6c757d',b:'#343a40'},{ombre:false});
    const X=x+a, Y=y-H; forme(c,'#495057',null,0,boite(X-w/2+12,Y-d/2+12,w-24,d-24,10)); const g=c.createLinearGradient(0,Y-d/2,0,Y+d/2); g.addColorStop(0,'#5ea8ff'); g.addColorStop(1,'#2f7fe0');
    forme(c,g,null,0,boite(X-w/2+16,Y-d/2+16,w-32,d-32,8)); forme(c,'rgba(255,255,255,.45)',null,0,ell(X-w*.22,Y-d*.18,w*.14,d*.07,-.2)); forme(c,'rgba(255,255,255,.3)',null,0,ell(X+w*.2,Y+d*.15,w*.08,d*.04,-.2)); }

  /* ---------- Jules, décorateur de tissus : x = son milieu ; p = il se penche (pixels) ; JY = ses pieds (cachés par la table) ---------- */
  const PEAU='#f6d2b5', PEAUB='#a0613c', CHEV='#b4531f', CHEVB='#6e2c0c', CHEM='#f08c00', CHEMB='#a35200';
  const visageSE=(x,p,T)=>[x,JY-336*JS+p+1.4*JS*Math.sin(T*2.2)];
  function corpsSE(c,x,T,p=0){ c.save(); c.translate(x,JY); c.scale(JS,JS); c.lineJoin='round'; const q=p/JS, h=1.4*Math.sin(T*2.2);
    /* la chemise orange, le tablier de toile avec des taches de peinture bleue, une poche et un pinceau */
    forme(c,CHEM,CHEMB,5,d=>{ d.moveTo(-50,-292+q); d.lineTo(50,-292+q); d.lineTo(68,-96); d.lineTo(-68,-96); d.closePath(); });
    forme(c,'#efe2c4','#8a6d3b',4,d=>{ d.moveTo(-34,-262+q*.9); d.lineTo(34,-262+q*.9); d.lineTo(56,-96); d.lineTo(-56,-96); d.closePath(); });
    c.strokeStyle='#8a6d3b'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*30,-262+q*.9); c.lineTo(g*22,-292+q); c.stroke(); }
    for(const [u,v,r] of [[-18,-226,7],[14,-200,5],[-4,-158,6],[24,-130,4],[-28,-120,5]]) forme(c,BLEU,null,0,ell(u,v+q*(-v-96)/170,r,r*.8));
    const yp=-178+q*.5; forme(c,'#e3d1a8','#8a6d3b',3,boite(-28,yp,56,40,6)); forme(c,'#a0673a','#5c3317',2.5,boite(10,yp-30,8,34,3)); forme(c,'#212529',null,0,boite(9,yp-40,10,12,3)); forme(c,BLEU,null,0,d=>{ d.moveTo(9,yp-40); d.quadraticCurveTo(14,yp-52,19,yp-40); d.closePath(); });
    /* la tête : cheveux roux courts avec une mèche, des taches de rousseur, grand sourire */
    c.translate(0,q+h); forme(c,PEAU,PEAUB,3,boite(-12,-306,24,22,4)); forme(c,CHEMB,null,0,d=>{ d.moveTo(-22,-292); d.lineTo(0,-276); d.lineTo(22,-292); d.closePath(); });
    for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*44,-334,8,11));
    forme(c,PEAU,PEAUB,3,ell(0,-336,42,44));
    forme(c,CHEV,CHEVB,3,d=>{ d.moveTo(-43,-344); d.quadraticCurveTo(-46,-384,-6,-388); d.quadraticCurveTo(26,-400,40,-380); d.quadraticCurveTo(48,-366,43,-344); d.quadraticCurveTo(30,-366,4,-364); d.quadraticCurveTo(-24,-362,-43,-344); d.closePath(); });
    forme(c,CHEV,CHEVB,3,d=>{ d.moveTo(-8,-386); d.quadraticCurveTo(10,-410,34,-398); d.quadraticCurveTo(18,-394,8,-380); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff','#3d2414',2,ell(g*15,-338,8.5,9.5)); forme(c,'#3b6e2b',null,0,ell(g*15+1,-337,5.5)); forme(c,'#111',null,0,ell(g*15+1,-337,2.6)); forme(c,'#fff',null,0,ell(g*15+3,-339.5,1.6));
      c.strokeStyle=CHEVB; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(g*7,-355); c.quadraticCurveTo(g*15,-361,g*24,-356); c.stroke();
      for(const [u,v] of [[22,-318],[28,-323],[30,-315]]) forme(c,'rgba(176,86,40,.55)',null,0,ell(g*u,v,2.2)); }
    forme(c,'#e0a37f',null,0,ell(0,-324,5,4)); forme(c,'#fff','#8a3020',3,d=>{ d.moveTo(-15,-311); d.quadraticCurveTo(0,-296,15,-311); d.closePath(); });
    c.restore(); }
  /* un bras : de l'épaule S à la main M (pixels). La longueur s'adapte (le bras vient vers nous quand il est court) ; le coude pend sous l'épaule, plutôt vers l'extérieur
     (g = +1 son bras droit, à droite de l'écran), jamais devant le visage V. */
  function brasSE(c,S,M,g,V){ const dx=M[0]-S[0], dy=M[1]-S[1], D=Math.max(1,Math.hypot(dx,dy)), L=Math.max(.56*D,52*JS), mx=(S[0]+M[0])/2, my=(S[1]+M[1])/2, e=Math.sqrt(Math.max(0,L*L-D*D/4)), px=-dy/D, py=dx/D;
    const Es=[[mx+px*e,my+py*e],[mx-px*e,my-py*e]], rV=50*JS+14;
    const note=E=>{ let n=(g*(E[0]-S[0])<-30?120:0)+(E[1]<S[1]+10?400:0); for(const [A,B] of [[S,E],[E,M]]) for(let k=0;k<=10;k++){ const x=mel(A[0],B[0],k/10), y=mel(A[1],B[1],k/10); if(Math.hypot(x-V[0],y-V[1])<rV) n+=1000; } return n-E[1]*.02; };
    const E=Es.sort((a,b)=>note(a)-note(b))[0];
    c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,w] of [[CHEMB,30*JS/2*1.07],[CHEM,23*JS/2*1.07]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...S); c.lineTo(...E); c.lineTo(...M); c.stroke(); }
    forme(c,PEAU,PEAUB,3.5,ell(M[0],M[1],15*JS,14*JS)); forme(c,'rgba(255,255,255,.3)',null,0,ell(M[0]-4*JS,M[1]-3*JS,7*JS,5*JS)); c.restore(); }
  const epauleSE=(x,g,p)=>[x+g*44*JS,JY-276*JS+p];
  const reposSE=(x,g)=>[x+g*66*JS,YF+26];   /* la main au repos : le long du corps, cachée par la table */
  const penche=M=>Math.max(0,Math.min(110,(M[1]-600)*.6));

  /* ---------- ce que fait Jules : une liste de gestes {nom, g, tg, tr, piste} (la main g tient l'objet de tg à tr) ----------
     Avant de prendre un objet, il marche jusqu'à lui (de la fin du geste d'avant jusqu'à tg - 0,4 s), puis tend la main (0,4 s) ; après, la main revient (0,4 s). */
  const ECART=130;
  function julesEtat(T,gestes,x0){ let x=x0, M=null, g=1, w=0, prev=null;
    for(const G of gestes){ const pr=piste(G.tg,G.piste), xs=prise(G.nom,...pr)[0]-G.g*ECART, d0=prev?prev.tr+.4:-1e9, a0=Math.max(d0,G.tg-2.6,G.dep??-1e9);
      const pE=piste(G.tr,G.piste), xe=prise(G.nom,...pE)[0]-G.g*ECART;
      if(T<a0) break;
      if(T<G.tg-.4){ x=mel(x,xs,passe(T,a0,G.tg-.4)); prev=G; break; }
      if(T<G.tr+.4){ const P=prise(G.nom,...piste(T,G.piste)); g=G.g; if(T<G.tg){ w=passe(T,G.tg-.4,G.tg); x=xs; } else if(T<=G.tr){ w=1; x=P[0]-G.g*ECART; } else { w=1-passe(T,G.tr,G.tr+.4); x=xe; }
        const R=reposSE(x,g); M=[mel(R[0],P[0],w),mel(R[1],P[1],w)]; prev=G; break; }
      x=xe; prev=G; }
    return {x,M,g,w,p:M?penche(M)*Math.min(1,w*1.5):0}; }
  /* Jules entier : le corps (bras au repos derrière la table) avant la table ; le bras qui travaille par-dessus tout */
  function julesDerriere(c,J,T,{coucou=null}={}){ corpsSE(c,J.x,T,J.p); const V=visageSE(J.x,J.p,T);
    for(const g of [-1,1]) if(!(J.M&&J.g===g)&&!(coucou&&coucou.g===g)) brasSE(c,epauleSE(J.x,g,J.p),reposSE(J.x,g),g,V); }
  function julesDevant(c,J,T,{coucou=null}={}){ const V=visageSE(J.x,J.p,T); if(J.M) brasSE(c,epauleSE(J.x,J.g,J.p),J.M,J.g,V);
    if(coucou){ const g=coucou.g, u=coucou.u, R=reposSE(J.x,g), W=[J.x+g*170*JS,JY-320*JS], v=12*Math.sin(T*9)*Math.min(1,u*2), Hh=[J.x+g*(132*JS)+v*JS,JY-372*JS];
      const k1=Math.min(1,u*2), k2=Math.max(0,u*2-1), M=u<.5?[mel(R[0],W[0],k1),mel(R[1],W[1],k1)]:[mel(W[0],Hh[0],k2),mel(W[1],Hh[1],k2)]; brasSE(c,epauleSE(J.x,g,J.p),M,g,V); } }

  /* ---------- le décor : le mur de l'atelier (rouleaux de tissu, fenêtre), la table vue d'en haut, le tissu ---------- */
  const FEN=[1330,70,490,490];
  const MUR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,YF); g.addColorStop(0,'#f8edd6'); g.addColorStop(1,'#ecdab6'); c.fillStyle=g; c.fillRect(0,0,1920,YF+20);
    c.fillStyle='rgba(190,150,90,.16)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,6,YF);
    /* l'étagère des rouleaux de tissu, à gauche */ for(const y of [236,452]){ forme(c,'#a0673a','#5c3317',5,boite(40,y,620,20,4)); for(const x of [80,640]) forme(c,'#8b5a2b','#5c3317',4,d=>{ d.moveTo(x-8,y+20); d.lineTo(x+8,y+20); d.lineTo(x,y+44); d.closePath(); }); }
    const rouleau=(x,y,r,k,k2)=>{ forme(c,k,'#343a40',4,ell(x,y-r,r)); c.strokeStyle=k2; c.lineWidth=5; c.beginPath(); for(let i=0;i<=40;i++){ const a=i*.5, q=r*.85*(1-i/44); c.lineTo(x+Math.cos(a)*q,y-r+Math.sin(a)*q); } c.stroke(); forme(c,'#c8924f','#5c3317',3,ell(x,y-r,r*.18)); };
    [[110,52,'#f03e3e','#ffc9c9'],[220,46,'#ffd43b','#fff3bf'],[322,50,'#40c057','#d3f9d8'],[430,48,'#9775fa','#e5dbff'],[540,54,'#ff922b','#ffe8cc']].forEach(([x,r,k,k2])=>rouleau(x,236,r,k,k2));
    [[120,48,'#ff8fc0','#ffdeeb'],[228,54,'#20c997','#c3fae8'],[340,46,'#f59f00','#fff3bf'],[446,52,'#e64980','#ffdeeb'],[556,46,'#74c0fc','#e7f5ff']].forEach(([x,r,k,k2])=>rouleau(x,452,r,k,k2));
    /* la fenêtre, à droite */ const [fx,fy,fw,fh]=FEN; forme(c,'#8b5a2b','#5c3317',6,boite(fx,fy,fw,fh,12)); g=c.createLinearGradient(0,fy,0,fy+fh); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); forme(c,g,null,0,boite(fx+18,fy+18,fw-36,fh-36,6));
    forme(c,'rgba(255,255,255,.95)',null,0,ell(fx+150,fy+110,52,24)); forme(c,'rgba(255,255,255,.95)',null,0,ell(fx+200,fy+96,44,26)); forme(c,'rgba(255,255,255,.9)',null,0,ell(fx+360,fy+150,40,18));
    forme(c,'#8ce99a',null,0,d=>{ d.moveTo(fx+18,fy+fh-18); d.quadraticCurveTo(fx+200,fy+fh-110,fx+fw-18,fy+fh-60); d.lineTo(fx+fw-18,fy+fh-18); d.closePath(); });
    c.fillStyle='#7a4a24'; c.fillRect(fx+370,fy+fh-170,18,130); forme(c,'#40c057','#2b8a3e',4,ell(fx+379,fy+fh-190,62,54));
    c.fillStyle='#8b5a2b'; c.fillRect(fx+fw/2-6,fy+18,12,fh-36); c.fillRect(fx+18,fy+fh/2-6,fw-36,12); forme(c,'#a0673a','#5c3317',5,boite(fx-14,fy+fh-6,fw+28,22,6)); },true);
  /* la table vue d'en haut : des planches qui vont de gauche à droite */
  const TABLE=decorGF(c=>{ const g=c.createLinearGradient(0,YF,0,1080); g.addColorStop(0,'#c8924f'); g.addColorStop(1,'#b07a3c'); c.fillStyle=g; c.fillRect(0,YF,1920,1080-YF);
    c.fillStyle='#6b4420'; c.fillRect(0,YF-4,1920,8); c.strokeStyle='rgba(107,68,32,.45)'; c.lineWidth=4; for(let y=YF+110;y<1080;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.strokeStyle='rgba(107,68,32,.22)'; c.lineWidth=3; for(let y=YF+40;y<1080;y+=55){ c.beginPath(); for(let x=0;x<=1920;x+=60) c.lineTo(x,y+6*Math.sin(x/140+y)); c.stroke(); } },true);
  /* le tissu blanc posé à plat, tendu par quatre pinces */
  function tissuSE(c,[x0,y0,x1,y1],l=0){ if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.strokeRect(x0,y0,x1-x0,y1-y0); c.restore(); }
    forme(c,'rgba(60,40,20,.18)',null,0,boite(x0+4,y0+6,x1-x0,y1-y0,4)); forme(c,'#fdfdfb','#ced4da',3,boite(x0,y0,x1-x0,y1-y0,4));
    c.strokeStyle='rgba(173,181,189,.18)'; c.lineWidth=2; for(let y=y0+12;y<y1;y+=12){ c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x1-4,y); c.stroke(); }
    for(const [x,y] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){ forme(c,'#495057','#212529',3,boite(x-14,y-10,28,20,5)); } }
  const TISSU1=[70,830,1262,1062], TISSU2=[40,872,1262,1062];

  /* ---------- le tableau de liège (scènes 01 → 03b) : trois échantillons de tissu, puis les trois cartes de la question 1 ---------- */
  const LIEGE=[720,36,540,294], CARTES=[820,990,1160].map(x=>({x,y:135})), CT=140;
  const FQ1=[{type:'carre',t:84},{type:'rectangle',t:122,r:250/130},{type:'disque',t:88}];
  function liegeSE(c,T,enQ){ const [x,y,w,h]=LIEGE; forme(c,'#8b5a2b','#5c3317',6,boite(x-12,y-12,w+24,h+24,14)); forme(c,'#d9a066',null,0,boite(x,y,w,h,8));
    c.fillStyle='rgba(122,74,20,.25)'; for(let i=0;i<90;i++){ c.beginPath(); c.arc(x+((i*37)%97)/97*w,y+((i*53)%89)/89*h,2.4,0,7); c.fill(); }
    CARTES.forEach((P,i)=>{ if(!enQ){ /* un échantillon de tissu à motif */ const k=['#f03e3e','#ffd43b','#40c057'][i]; forme(c,'#fff',k,4,boite(P.x-62,P.y-58,124,116,4)); c.save(); forme(c,null,null,0,boite(P.x-62,P.y-58,124,116,4)); c.clip();
        if(i===0){ c.fillStyle=k; for(let v=-50;v<60;v+=28) c.fillRect(P.x-62,P.y+v,124,12); } else if(i===1){ c.fillStyle='#f59f00'; for(let u=-46;u<60;u+=30) for(let v=-40;v<60;v+=30){ c.beginPath(); c.arc(P.x+u+(v%60?15:0),P.y+v,7,0,7); c.fill(); } }
        else { for(const [u,v] of [[-30,-28],[26,-20],[-18,26],[34,30]]){ for(let a=0;a<5;a++) forme(c,'#40c057',null,0,ell(P.x+u+Math.cos(a*1.26)*9,P.y+v+Math.sin(a*1.26)*9,6)); forme(c,'#ffd43b',null,0,ell(P.x+u,P.y+v,5)); } } c.restore();
        forme(c,'#e03131','#8f1111',2,ell(P.x,P.y-50,7)); return; }
      /* une carte blanche ; la forme bleue arrive avec sa lettre */
      forme(c,'rgba(60,30,10,.25)',null,0,boite(P.x-CT/2+4,P.y-CT/2+5,CT,CT,6)); forme(c,'#ffffff','#868e96',3,boite(P.x-CT/2,P.y-CT/2,CT,CT,6));
      const L=K.Qs[0][2][i]; if(T<L) { forme(c,'#e03131','#8f1111',2,ell(P.x,P.y-CT/2+10,7)); return; }
      const z=zoom(T,L,.3), cl=carteLum(T,i), F={...FQ1[i],x:P.x,y:P.y+6,t:FQ1[i].t*z};
      if(cl>.02){ c.save(); c.globalAlpha=Math.min(1,cl); c.shadowColor='#ffb700'; c.shadowBlur=24; c.strokeStyle='#ffd43b'; c.lineWidth=10; c.strokeRect(P.x-CT/2-3,P.y-CT/2-3,CT+6,CT+6); c.restore(); }
      formeGF(c,F,{coul:BLEU,bord:BLEUF,ep:5,cotes:i===1?carteCotes(T):[],tour:i===1?carteTour(T):0});
      forme(c,'#e03131','#8f1111',2,ell(P.x,P.y-CT/2+10,7)); }); }
  /* les lumières des cartes : au mot de la question, puis à la réponse (B, ses côtés longs puis courts ; A avec le carré ; C avec le disque) */
  const carteLum=(T,i)=>T<r1?lumGF(T,cq1[i]-.1,cq1[i]+1.05):i===0?lumGF(T,tCarR-.1,tCubR+1.1):i===2?lumGF(T,tDisR-.1,tConR+1.1):0;
  const carteCotes=T=>T<r1?[]:[0,1,2,3].map(k=>k%2===0?lumGF(T,tLonR-.08,tCouR-.1):lumGF(T,tCouR-.08,tRecR-.1));
  const carteTour=T=>T<r1?0:lumGF(T,tRecR-.08,tRecR+1.3);
  const FCARTES=CARTES.map(P=>({type:'carre',x:P.x,y:P.y,t:CT}));

  /* ---------- SCÈNES 01 → 03b : les places sur la table ----------
     Au fond (près de Jules) : la boîte (330), le bac (650), la boîte de conserve (935), le cube (1160). Devant, sur le tissu : la trace de chacun, juste devant sa place. */
  const PL={boite:[330,717],conserve:[935,752],cube:[1160,722]}, TR={boite:[330,907],conserve:[935,937],cube:[1160,922]};
  const BX=BAC.x, BY=BAC.y;
  /* les trajets [t, gx, gy, z] ; « haut » = assez haut pour passer au-dessus des autres objets (le bas de l'objet au-dessus de leur dessus) */
  const tCub=s1, tCon=s2;
  const P_CUBE=[[s1+.35,...PL.cube,0],[s1+.8,...PL.cube,240],[s1+1.85,BX,BY,240],[s1+2.35,BX,BY,6],[s1+2.75,BX,BY,6],[s1+3.1,BX,BY,240],[s1+3.6,TR.cube[0],BY,240],[tPos1,...TR.cube,0],
    [s1+5,...TR.cube,0],[s1+5.45,...TR.cube,240],[s1+11,...TR.cube,240],[s1+11.8,...PL.cube,0]];
  const P_CONS=[[s2-.5,...PL.conserve,0],[s2-.15,...PL.conserve,70],[s2+.65,BX,BY,70],[s2+1.05,BX,BY,6],[s2+1.55,BX,BY,6],[s2+1.95,BX,BY,90],[s2+3.25,...TR.conserve,25],[tTch2,...TR.conserve,0],
    [s2+4.2,...TR.conserve,0],[s2+4.6,...TR.conserve,220],[s2+9.2,...TR.conserve,220],[s2+10,...PL.conserve,0]];
  const P_BOITE=[[q1+1.3,...PL.boite,0],[q1+1.65,...PL.boite,45],[q1+2.35,BX,BY,45],[q1+2.75,BX,BY,6],[q1+3.25,BX,BY,6],[q1+3.75,BX,BY,90],[r1+1.5,BX,BY,90],[r1+3,...PL.boite,90],[r1+7.4,...PL.boite,90],
    [r1+7.9,...TR.boite,30],[tTchR,...TR.boite,0],[r1+8.6,...TR.boite,0],[r1+9,...TR.boite,200],[r1+10.4,...TR.boite,200],[r1+11.2,...PL.boite,0]];
  const GESTES1=[{nom:'cube',g:1,tg:s1+.35,tr:s1+11.8,piste:P_CUBE},{nom:'conserve',g:1,tg:s2-.5,tr:s2+10,piste:P_CONS},{nom:'boite',g:1,tg:q1+1.3,tr:r1+11.2,piste:P_BOITE}];
  const X01=prise('cube',...PL.cube)[0]-ECART;
  /* trempé : à partir du moment où il touche la peinture */
  const TREMPE={cube:s1+2.3,conserve:s2+1,boite:q1+2.7}, POSE={cube:tPos1,conserve:tTch2,boite:tTchR};
  function scene1(c,T){ MUR(c); const enQ=T>=q1; liegeSE(c,T,enQ); if(enQ) K.pastilles(c,T,0,FCARTES,{dirs:[PI/2,PI/2,PI/2]});
    const J=julesEtat(T,GESTES1,X01); julesDerriere(c,J,T); TABLE(c); tissuSE(c,TISSU1);
    /* les traces (elles existent dès que l'objet touche le tissu ; on les voit quand il se soulève) */
    if(T>=POSE.cube) traceSE(c,'cube',...TR.cube,{l:Math.max(lumGF(T,tTra1-.1,tCar1-.15),T>=r1?lumGF(T,tCarR-.1,tCarR+1.4):0),bord:Math.max(lumGF(T,tCar1-.08,tFac1-.2),lumGF(T,tCar1b-.08,tCar1b+1),T>=r1?lumGF(T,tCarR-.08,tCarR+1.4):0)});
    if(T>=POSE.conserve) traceSE(c,'conserve',...TR.conserve,{l:Math.max(lumGF(T,tTra2-.1,tDis2-.15),T>=r1?lumGF(T,tDisR-.1,tDisR+1.4):0),bord:Math.max(lumGF(T,tDis2-.08,tDis2+1.1),lumGF(T,tDis2b-.08,tDis2b+1),T>=r1?lumGF(T,tDisR-.08,tDisR+1.4):0)});
    if(T>=POSE.boite) traceSE(c,'boite',...TR.boite,{l:lumGF(T,tTraR-.6,tTraR+.9),bord:lumGF(T,tTraR-.08,tTraR+1.1)});
    bacSE(c,T<s1+1?0:0);
    /* les objets : ceux qui sont posés d'abord, celui que Jules tient par-dessus */
    const etat=n=>{ const G=GESTES1.find(g=>g.nom===n); return piste(T,G.piste); };
    const lum={cube:Math.max(lumGF(T,tFac1-.1,tCar1b+1),T>=r1?lumGF(T,tCubR-.1,tCubR+1.2):0),conserve:Math.max(lumGF(T,tBou2-.1,tDis2b+1),T>=r1?lumGF(T,tConR-.1,tConR+1.2):0),
      boite:T<r1?Math.max(lumGF(T,tBoiQ-.1,tBoiQ+1.1),lumGF(T,tDesQ-.1,tBoiQ2+1)):lumGF(T,r1+.5,tRecR+1)};
    const fa={cube:lumGF(T,tFac1-.08,tCar1b+1),conserve:lumGF(T,tBou2-.08,tDis2b+1)};
    const tenu=GESTES1.find(G=>T>=G.tg&&T<G.tr), ordre=['boite','conserve','cube'].filter(n=>!tenu||tenu.nom!==n).sort((a,b)=>etat(a)[1]-etat(b)[1]);
    const dess=n=>{ const [gx,gy,z]=etat(n); objet(c,n,gx,gy,z,{l:lum[n],bleu:T>=TREMPE[n]?1:0,...(n==='conserve'?{haut:fa.conserve}:n==='cube'?{fa:[fa.cube,0,0]}:{})}); };
    ordre.forEach(dess); if(tenu) dess(tenu.nom);
    julesDevant(c,J,T); }

  /* ---------- 00 : l'atelier en entier (un peu plus loin), Ti Margo à gauche ---------- */
  const KA0=.79, X0A=420;
  function accroche(c,T){ const yT=1080*(1-KA0)+YF*KA0; c.fillStyle='#f8edd6'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(190,150,90,.16)'; for(let x=X0A-120*KA0*4;x<1920;x+=120*KA0) c.fillRect(x,0,6*KA0,yT); c.fillStyle='#c08646'; c.fillRect(0,yT,X0A+2,1080-yT); c.fillStyle='#6b4420'; c.fillRect(0,yT-3,X0A+2,6); c.save(); c.translate(X0A,1080*(1-KA0)); c.scale(KA0,KA0);
    MUR(c); liegeSE(c,T,false); const J={x:760,M:null,g:1,w:0,p:0}, u0=lumGF(T,tJul0-.15,tDec0+.6,.45,.45), cc=u0>.001?{g:1,u:u0}:null;
    julesDerriere(c,J,T,{coucou:cc}); TABLE(c); tissuSE(c,TISSU1,Math.max(lumGF(T,tTis0-.1,tTis0+1),lumGF(T,tTissu0-.1,tTissu0+1.1)));
    const lb=lumGF(T,tPei0-.1,tPei0+1.3); haloSE(c,BAC.x,BAC.y-10,BAC.w*.66,BAC.d*.8,lb); bacSE(c);
    ['boite','conserve','cube'].forEach((n,i)=>objet(c,n,...PL[n],0,{l:lumGF(T,tObj0-.1+i*.3,tObj0+.9+i*.15)}));
    julesDevant(c,J,T,{coucou:cc}); c.restore(); }

  /* ---------- SCÈNES 04 et 04b : une autre partie du tissu ; la bougie, le dé, la brique ; une trace en disque ---------- */
  const PL2={bougie:[330,690],de:[640,696],brique:[960,692]}, DISQ=[125,966];
  const P_BOUG=[[r2+1.5,...PL2.bougie,0],[r2+1.9,...PL2.bougie,60],[r2+2.7,DISQ[0],PL2.bougie[1],60],[r2+3.35,...DISQ,22],[tRonS+.05,...DISQ,0]];
  const GESTES2=[{nom:'bougie',g:-1,tg:r2+1.5,tr:r2+4.6,dep:r2+.2,piste:P_BOUG}];
  const C2=['bougie','de','brique'], F2=C2.map(n=>encombre(n,...PL2[n]));
  function scene2(c,T){ MUR(c); const enR=T>=r2; const J0=julesEtat(T,GESTES2,640);
    /* après avoir posé la bougie, Jules revient un peu vers le milieu */
    const J=enR&&T>r2+5?{...J0,x:mel(J0.x,560,passe(T,r2+5,r2+6))}:J0;
    julesDerriere(c,J,T); TABLE(c); tissuSE(c,TISSU2);
    traceSE(c,'bougie',...DISQ,{l:enR?0:Math.max(lumGF(T,tTraQ2-.1,tTraQ2+1),lumGF(T,tDisQ2-.1,tDisQ2+1.2)),bord:enR?0:lumGF(T,tDisQ2-.08,tDisQ2+1.2)});
    const L=enR?[lumGF(T,tBouS-.1,tDisS+1.3),lumGF(T,tDeS-.1,tCarS+1.2),lumGF(T,tBriS-.1,tRecS+1.3)]:cq2.map(t=>lumGF(T,t-.1,t+1.05));
    const bD=enR?lumGF(T,tCarS-.08,tCarS+1.2):0, bB=enR?lumGF(T,tRecS-.08,tRecS+1.3):0;
    objet(c,'de',...PL2.de,0,{l:L[1],bordHaut:bD}); objet(c,'brique',...PL2.brique,0,{l:L[2],bordHaut:bB});
    const [gx,gy,z]=enR?piste(T,P_BOUG):[...PL2.bougie,0]; objet(c,'bougie',gx,gy,z,{l:L[0],bordBas:enR?lumGF(T,tDisS-.08,tDisS+1.3):0});
    K.pastilles(c,T,1,F2,{dirs:[PI/2,PI/2,PI/2]});
    julesDevant(c,J,T); }

  /* ---------- la fin : le tissu est devenu un rideau, accroché à la fenêtre ; Jules le tient par le bord ---------- */
  const RID={x0:1296,x1:1604,y0:66,y1:640};
  function rideauSE(c,l=0){ const {x0,x1,y0,y1}=RID, w=x1-x0;
    /* la tringle et ses anneaux */ forme(c,'#6b4420','#3d2210',4,boite(1276,y0-14,594,14,7)); for(const x of [1272,1874]) forme(c,'#a0673a','#3d2210',4,ell(x,y0-7,14));
    if(l>.02) haloSE(c,(x0+x1)/2,(y0+y1)/2,w*.75,(y1-y0)*.62,l);
    const bord=d=>{ d.moveTo(x0,y0+6); for(let i=0;i<=8;i++){ const x=x0+w*i/8; d.quadraticCurveTo(x-w/16,y0+(i%2?-2:14),x,y0+6); } d.lineTo(x1+6,y1-8); for(let i=8;i>=0;i--){ const x=x0+w*i/8; d.quadraticCurveTo(x+w/16,y1+(i%2?14:2),x,y1); } d.closePath(); };
    forme(c,'#fdfdfb','#adb5bd',3,bord);
    c.save(); forme(c,null,null,0,bord); c.clip(); for(let i=0;i<8;i++){ const x=x0+w*(i+.5)/8, g=c.createLinearGradient(x-w/16,0,x+w/16,0); g.addColorStop(0,'rgba(134,142,150,0)'); g.addColorStop(.5,'rgba(134,142,150,.16)'); g.addColorStop(1,'rgba(134,142,150,0)'); c.fillStyle=g; c.fillRect(x-w/16,y0,w/8,y1-y0+20); }
      /* les tampons : le motif du tissu */ const k=.52, P=[['cube',1385,190],['conserve',1522,192],['boite',1452,345],['bougie',1452,492]];
      for(const [n,x,y] of P){ const D=OB[n]; c.fillStyle=BLEU; c.beginPath(); cheminTrace(n,x,y,n==='bougie'?k*1.2:n==='de'?k:k)(c); c.fill(); c.strokeStyle=BLEUF; c.lineWidth=2; c.stroke(); }
      c.restore();
    for(let i=0;i<=8;i++){ const x=x0+w*i/8; forme(c,'#ced4da','#495057',3,ell(x,y0-4,9,11)); } }
  const JF={x:1105,p:0};
  function finale(c,T){ MUR(c); rideauSE(c,lumGF(T,tRidS-.15,tRidS+1.3));
    const J={x:JF.x,M:[RID.x0+8,452],g:1,w:1,p:0}, cc={g:-1,u:T>=f?Math.min(1,(T-f)*1.6+.001):0};
    julesDerriere(c,J,T,{coucou:cc.u>0?cc:null}); TABLE(c);
    objet(c,'cube',600,722); objet(c,'bougie',790,704); objet(c,'conserve',960,727);
    julesDevant(c,J,T,{coucou:cc.u>0?cc:null}); }

  /* ---------- 05 : un grand tissu au mur, les trois objets et leurs traces ; Ti Margo, pouce levé ---------- */
  const PAN=[60,96,1130,790], Z5=1.1, COL5=[['cube',265],['conserve',632],['boite',990]], YO5=402, YT5=712;
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#f8edd6'); g.addColorStop(1,'#ecdab6'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(190,150,90,.16)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,6,1080);
    const [x,y,w,h]=PAN; forme(c,'#8b5a2b','#5c3317',6,boite(x-14,y-14,w+28,h+28,22)); forme(c,'#fdfdfb','#ced4da',3,boite(x,y,w,h,10)); c.strokeStyle='rgba(173,181,189,.18)'; c.lineWidth=2; for(let v=y+12;v<y+h;v+=12){ c.beginPath(); c.moveTo(x+4,v); c.lineTo(x+w-4,v); c.stroke(); }
    g=c.createLinearGradient(0,940,0,1080); g.addColorStop(0,'#d9a77a'); g.addColorStop(1,'#c58a55'); c.fillStyle=g; c.fillRect(0,940,1920,140); c.fillStyle='#a0673a'; c.fillRect(0,932,1920,10); },true);
  const TM5={x:1590,sol:930,ech:160,ry:-.08}, MAINS5=[[1590-170,700],[1590+210,525]];
  function appris(c,T){ D05(c); const lf=lumGF(T,tFacA-.1,tTraA-.15), lt=lumGF(T,tTraA-.1,tCubA-.15);
    const L=[[tCubA,tCarA,tCylA],[tCylA,tDisA,tPavA],[tPavA,tRecA,1e9]];
    COL5.forEach(([n,x],i)=>{ const [a,b,e]=L[i], lo=lumGF(T,a-.1,e-.2), lb=Math.max(lt,lumGF(T,b-.08,e-.2));
      traceSE(c,n,x,YT5,{k:Z5,l:Math.max(lt,lumGF(T,a-.1,e-.2)*.7),bord:lb});
      objet(c,n,x,YO5,0,{l:lo,...(n==='conserve'?{haut:lf}:{fa:[lf,0,0]})},Z5); }); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:250,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const R1F=q2, R2F=CUT;
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T>=CUT) return TM.salle; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=ap&&T<f) appris(c,T); else if(T>=CUT) finale(c,T); else if(T>=q2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  function mainsVers(P,G,D,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry);
    const res=([px,py])=>{ let mx=px>LARGEUR/2?1:-1, k=1; for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } return [mx,(Y+(HAUTEUR/2-py)/ech*k)/tl]; };
    const [a,b]=res(D), [e,g]=res(G); P.md.set(a,b,mz); P.cd.set(.45+a*.45,(b+1.62)/2,.2); P.mg.set(e,g,mz); P.cg.set(-.45+e*.45,(g+1.62)/2,.2); }
  /* gestes LOCAUX : aucune main près du visage (ni « je réfléchis » au menton, ni main à l'oreille) */
  function geste(P,T,g){ g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; }; if(g.montre) g.ecoute=g.montre; if(T>=f) return false; if(T>=ap){ mainsVers(P,...MAINS5,TM5); P.gesteD='pouce'; P.tetZ=-.06; return true; } return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style'), [CW,CH]=CHOIX_GF.paysage;
  const traceSvg=F=>choixSvgGF({...F,x:0,y:0},{coul:BLEU,bord:BLEUF,ep:5},{w:CW,h:CH,k:1});
  const CARTE1=[{type:'carre',t:150},{type:'rectangle',t:250,r:250/130},{type:'disque',t:150}].map(traceSvg);
  const puce=(nom,id)=>{ const u=document.createElement('canvas'); u.width=CW*2; u.height=CH*2; const d=u.getContext('2d'), E=encombre(nom,0,0), hE=E.t/E.r, k=Math.min((CW-40)/E.t,(CH-30)/hE,1.15);
    d.scale(2,2); d.translate(CW/2-E.x*k,CH/2-E.y*k); objet(d,nom,0,0,0,{},k); css.textContent+=`.${id}{display:block;width:${CW}px;height:${CH}px;background:url(${u.toDataURL('image/png')}) center/${CW}px ${CH}px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE2=C2.map((n,i)=>puce(n,'seP2'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE2.join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:R1F,choix:CARTE1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:R2F,choix:CARTE2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : l'atelier après le cube et la boîte de conserve (leurs traces), la boîte à chaussures qui attend, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.scale(1000/1920,1000/1920); c.translate(0,-15);
    MUR(c); liegeSE(c,0,false); const J={x:700,M:null,g:1,w:0,p:0}; julesDerriere(c,J,0); TABLE(c); tissuSE(c,TISSU1); traceSE(c,'cube',...TR.cube); traceSE(c,'conserve',...TR.conserve); bacSE(c);
    ['boite','conserve','cube'].forEach(n=>objet(c,n,...PL[n],0,{bleu:n==='boite'?0:1})); julesDevant(c,J,0); c.restore(); demandeCT(c,905,118,66,1); }
  miniPaysageGS(outils,s1+.5,`Quelle trace${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
/* salut LOCAL : la main qui fait coucou reste loin de la tête (le salut commun la monte contre la joue) */
  const salutLoin=(P,T)=>{ if(!window.MINI&&(T>=f||T<acc+1.4)){ P.md.x+=.42; P.cd.x+=.22; } };
  /* la miniature : le pouce levé, bras écarté, loin de la joue */
  const pouceMini=P=>{ if(window.MINI){ P.md.x+=.2; P.md.y-=.04; P.cd.x+=.12; } };
  const joue=jouerGF(K,dessiner,{acc,qs:[[q1,r1,R1F],[q2,r2,R2F]],f,plein,geste});
  return { clips,FIN,titre:'Les tampons du décorateur de tissus',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,q1,r1,q2,r2,CUT,ap,f],question:questions[0],questions,jouer:(P,T,cam)=>{ joue(P,T,cam); salutLoin(P,T); pouceMini(P); } };
};
