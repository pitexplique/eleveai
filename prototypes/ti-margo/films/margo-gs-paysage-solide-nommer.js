/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 61 : « La cuisine de la cheffe » (micro gs_solide_nommer), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 61. Voix : manim/voix/margo-gs-solide-nommer-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans la cuisine d'un restaurant : Chloé, cheffe (toque blanche, veste blanche), derrière son plan de travail.
   Les objets sont de vrais SOLIDES dessinés en volume (perspective cavalière : la face de devant est vraie, le dessus et le côté fuient
   en haut à droite), POSÉS sur le plan de travail. Un objet dit grossit et brille ; ses faces plates s'allument au mot qui les dit.
   01 : l'orange (boule), le glaçon (cube), la boîte de conserve (cylindre).  02 : la boîte de sucre (pavé).
   Q1 : le cylindre ? A glaçon, B orange, C rouleau de papier → C (ses deux bouts brillent).
   Q2 : lequel n'est pas un cube ? A boîte de céréales, B glaçon, C morceau de sucre → A ; puis Chloé sert les assiettes (elle les tient).
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['solide-nommer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.315,'01-noms':16.22,'02-pave':5.82,'03-question':19.43,'03b-reponse':13.17,'04-question':20.91,'04b-reponse':15.385,'05-appris':14.41,'06-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YC=880;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-noms':1.4,'02-pave':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.2,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tChl0=m0('Chloé'), tChe0=m0('cheffe'), tObj0=m0('objets'), tForme0=m0('forme'), tNom0=m0('nom'), tFormes0=m0('formes');
  const m1=m('01-noms'), tOr1=m1("L'orange"), tPla1=m1('plate'), tBou1=m1('boule'), tGla1=m1('glaçon'), tFac1=m1('faces'), tTou1=m1('toutes'), tCub1=m1('cube'),
    tBoi1=m1('boîte'), tBts1=m1('bouts'), tCot1=m1('côté'), tCyl1=m1('cylindre');
  const m2=m('02-pave'), tBoi2=m2('boîte'), tFac2=m2('faces'), tRec2=m2('rectangles'), tPav2=m2('pavé');
  const mq=m('03-question'), cq1=[mq('glaçon'),mq("l'orange"),mq('papier')];
  const mr=m('03b-reponse'), tRouR=mr('rouleau'), tBtsR=mr('bouts'), tCotR=mr('côté'), tCylR=mr('cylindre'), tGlaR=mr('glaçon'), tCubR=mr('cube'), tOrR=mr("l'orange"), tBouR=mr('boule');
  const mq2=m('04-question'), tFacQ2=mq2('faces'), cq2=[mq2('céréales'),mq2('glaçon'),mq2('sucre')];
  const ms=m('04b-reponse'), tCerS=ms('céréales'), tFacS=ms('faces'), tPavS=ms('pavé'), tCubS=ms('cube'), tGlaS=ms('glaçon'), tSucS=ms('sucre'), tFac2S=ms('faces',2), tCubsS=ms('cubes'), tRepS=ms('repas'), tPretS=ms('prêt');
  const mA=m('05-appris'), tBouA=mA('boule'), tCubA=mA('cube'), tFacA=mA('faces'), tCylA=mA('cylindre'), tBtsA=mA('bouts'), tCotA=mA('côté'), tPavA=mA('pavé'), tFac2A=mA('faces',2);
  const finTitre=tChl0-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, CUT=tRepS-.35;

  /* ---------- les outils de dessin (suffixe SN) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const poly=P=>c=>{ P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); };
  /* une lueur d'or derrière un objet */
  function haloSN(c,x,y,rx,ry,l){ if(l<=.02) return; c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.3,0,0,1); g.addColorStop(0,`rgba(255,214,60,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
  /* une face qui s'allume : un voile d'or et un bord d'or, la face entière */
  function allumeSN(c,chemin,l,ep,voile=1){ if(l<=.02) return; c.save(); c.lineJoin='round'; c.fillStyle=`rgba(255,224,90,${.55*voile*Math.min(1,l)})`; chemin(c); c.fill(); c.shadowColor='rgba(255,136,0,.9)'; c.shadowBlur=24*l;
    c.strokeStyle='#e8590c'; c.lineWidth=ep*2.6*l; chemin(c); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffe34d'; c.lineWidth=ep*1.5*l; chemin(c); c.stroke(); c.restore(); }
  /* le dessin d'une face dans son propre repère : (u, v) de 0 à 1, de P0 vers P1 et de P0 vers P3 */
  function surFace(c,P0,P1,P3,fn){ c.save(); c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); fn(c); c.restore(); }
  const ombreSN=(c,x,y,rx)=>forme(c,'rgba(40,30,30,.22)',null,0,ell(x,y+2,rx,13));

  /* ---------- LE PAVÉ (et le cube) : (x, y) = le milieu du bas, posé sur la table ; w, h = la face de devant, d = la profondeur.
     S = {f, t, s : couleurs de devant, du dessus, du côté ; b = le bord ; df(c, x0, y0, w, h) = le dessin de devant, en pixels ; dt, ds = dessins du dessus et du côté (repère de la face)}.
     fa = [devant, dessus, côté] : l'intensité de chaque face allumée ; l = l'objet brille (halo, un peu plus grand). */
  function paveSN(c,x,y,w,h,d,S,{l=0,fa=[0,0,0],ep=6,z=1,voile=1}={}){ const k=z*(1+.08*l), DX=.42*d, DY=-.3*d, x0=-(w+DX)/2;
    haloSN(c,x,y-(h-DY)*k/2,(w+DX)*k*.82,(h-DY)*k*.8,l);
    c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='miter'; ombreSN(c,DX/2*.6,0,(w+DX)*.55);
    const F=[[x0,-h],[x0+w,-h],[x0+w,0],[x0,0]], TT=[[x0+DX,-h+DY],[x0+w+DX,-h+DY],[x0+w,-h],[x0,-h]], SS=[[x0+w,-h],[x0+w+DX,-h+DY],[x0+w+DX,DY],[x0+w,0]];
    const face=(P,k,dess,rep)=>{ forme(c,k,null,0,poly(P)); if(dess){ c.save(); forme(c,null,null,0,poly(P)); c.clip(); rep?surFace(c,P[rep[0]],P[rep[1]],P[rep[2]],dess):dess(c,x0,-h,w,h); c.restore(); } };
    face(F,S.f,S.df); face(TT,S.t,S.dt,[0,1,3]); face(SS,S.s,S.ds,[0,1,3]);
    for(const P of [F,TT,SS]) forme(c,null,S.b,ep,poly(P));
    [F,TT,SS].forEach((P,i)=>allumeSN(c,poly(P),fa[i],ep,voile)); c.restore(); }
  const cubeSN=(c,x,y,t,S,o={})=>paveSN(c,x,y,t,t,t,S,o);
  /* la hauteur et la largeur à l'écran d'un pavé (pour les halos, les pastilles) */
  const tailleP=(w,h,d)=>[w+.42*d,h+.3*d];

  /* ---------- LE CYLINDRE DEBOUT : (x, y) = le milieu du bas ; r = le rayon, h = la hauteur.
     S = {cote(c, r, y0, y1) = peindre le côté (déjà découpé) ; haut(c, r, ry) = le bout du haut ; b = le bord}. bouts, cote = les parties allumées. */
  function cylSN(c,x,y,r,h,S,{l=0,bouts=0,cote=0,ep=6,z=1}={}){ const k=z*(1+.08*l), ry=r*.3, yb=-ry, yt=-ry-h;
    haloSN(c,x,y-(h+2*ry)*k/2,r*k*1.5,(h+2*ry)*k*.78,l);
    c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; ombreSN(c,0,0,r*1.1);
    const corps=d=>{ d.moveTo(-r,yt); d.lineTo(-r,yb); d.ellipse(0,yb,r,ry,0,PI,0,true); d.lineTo(r,yt); d.ellipse(0,yt,r,ry,0,0,PI,false); d.closePath(); };
    c.save(); forme(c,null,null,0,corps); c.clip(); S.cote(c,r,yt,yb+ry); c.restore(); forme(c,null,S.b,ep,corps);
    const dessus=ell(0,yt,r,ry); c.save(); forme(c,null,null,0,dessus); c.clip(); c.translate(0,yt); S.haut(c,r,ry); c.restore(); forme(c,null,S.b,ep,dessus);
    allumeSN(c,corps,cote,ep);
    if(bouts>.02){ allumeSN(c,dessus,bouts,ep); c.save(); c.shadowColor='rgba(255,136,0,.9)'; c.shadowBlur=24*bouts; for(const [q,w] of [['#e8590c',2.6],['#ffe34d',1.5]]){ c.strokeStyle=q; c.lineWidth=ep*w*bouts; c.beginPath(); c.ellipse(0,yb,r,ry,0,PI,0,true); c.stroke(); c.shadowBlur=0; } c.restore(); }
    c.restore(); }

  /* ---------- LA BOULE : l'orange, (x, y) = le bas, posée ; r = le rayon ---------- */
  function orangeSN(c,x,y,r,{l=0,z=1,ep=6}={}){ const k=z*(1+.08*l); haloSN(c,x,y-r*k,r*k*1.5,r*k*1.45,l); c.save(); c.translate(x,y); c.scale(k,k); ombreSN(c,0,0,r*.85); c.translate(0,-r);
    const g=c.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r); g.addColorStop(0,'#ffc078'); g.addColorStop(.45,'#ff922b'); g.addColorStop(1,'#f06a00'); forme(c,g,'#a84300',ep,ell(0,0,r));
    c.fillStyle='rgba(190,70,0,.45)'; for(let i=0;i<30;i++){ const d=r*.86*Math.sqrt((i+.5)/30), t=i*2.4; c.beginPath(); c.arc(d*Math.cos(t),d*Math.sin(t),r*.026,0,7); c.fill(); }
    forme(c,'#40a047','#1b5e20',ep*.7,d=>{ d.moveTo(0,-r*.92); d.bezierCurveTo(r*.12,-r*1.3,r*.55,-r*1.2,r*.7,-r*.88); d.bezierCurveTo(r*.42,-r*.8,r*.15,-r*.8,0,-r*.92); d.closePath(); });
    forme(c,'#5c3a12',null,0,ell(-r*.02,-r*.94,r*.08,r*.06)); forme(c,'rgba(255,255,255,.42)',null,0,ell(-r*.45,-r*.45,r*.2,r*.12,-.7)); c.restore(); }

  /* ---------- les habits des objets ---------- */
  const GLACON={f:'#cfe8ff',t:'#eaf6ff',s:'#94c9f5',b:'#1c6fc4',df:(c,x0,y0,w,h)=>{ const g=c.createLinearGradient(x0,y0,x0+w,y0+h); g.addColorStop(0,'rgba(255,255,255,.75)'); g.addColorStop(.45,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(28,111,196,.18)'); c.fillStyle=g; c.fillRect(x0,y0,w,h);
      c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(x0+w*.12,y0+h*.12); c.lineTo(x0+w*.3,y0+h*.12); c.lineTo(x0+w*.12,y0+h*.42); c.closePath(); c.fill(); for(const [u,v,q] of [[.62,.55,.05],[.74,.7,.035],[.5,.78,.03]]){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=3; c.beginPath(); c.arc(x0+u*w,y0+v*h,q*w,0,7); c.stroke(); } },
    dt:c=>{ c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(.1,.3,.45,.18); }, ds:c=>{ c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(.15,.1,.2,.8); }};
  const SUCRE={f:'#ffffff',t:'#f8f9fa',s:'#dfe3e8',b:'#868e96',df:(c,x0,y0,w,h)=>{ c.fillStyle='rgba(134,142,150,.4)'; for(let i=0;i<70;i++){ c.beginPath(); c.arc(x0+((i*37)%97)/97*w,y0+((i*53)%89)/89*h,2.2,0,7); c.fill(); } },
    dt:c=>{ c.fillStyle='rgba(134,142,150,.35)'; for(let i=0;i<40;i++){ c.beginPath(); c.ellipse(((i*37)%97)/97,((i*53)%89)/89,.012,.022,0,0,7); c.fill(); } }, ds:c=>{ c.fillStyle='rgba(110,118,126,.35)'; for(let i=0;i<40;i++){ c.beginPath(); c.ellipse(((i*41)%97)/97,((i*29)%89)/89,.022,.012,0,0,7); c.fill(); } }};
  /* la boîte de sucre : bleue, un grand carré blanc avec trois morceaux de sucre dessinés */
  const BSUCRE={f:'#4dabf7',t:'#a5d8ff',s:'#1c7ed6',b:'#0b4a8f',df:(c,x0,y0,w,h)=>{ c.fillStyle='#1c7ed6'; c.fillRect(x0,y0,w,h*.18); c.fillRect(x0,y0+h*.86,w,h*.14);
      forme(c,'#fff','#0b4a8f',3,boite(x0+w*.14,y0+h*.28,w*.72,h*.5,10)); for(const [u,v] of [[.34,.62],[.53,.62],[.435,.42]]) { const s=h*.15, X=x0+u*w, Y=y0+v*h; forme(c,'#fff','#495057',2.5,poly([[X,Y-s],[X+s,Y-s],[X+s,Y],[X,Y]])); forme(c,'#e9ecef','#495057',2.5,poly([[X,Y-s],[X+s*.4,Y-s*1.3],[X+s*1.4,Y-s*1.3],[X+s,Y-s]])); forme(c,'#ced4da','#495057',2.5,poly([[X+s,Y-s],[X+s*1.4,Y-s*1.3],[X+s*1.4,Y-s*.3],[X+s,Y]])); } },
    dt:c=>{ c.fillStyle='rgba(11,74,143,.25)'; c.fillRect(0,.42,1,.16); }, ds:c=>{ c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(.25,.2,.5,.6); }};
  /* la boîte de céréales : orange, une bande jaune, un bol plein */
  const CEREALES={f:'#ff922b',t:'#ffd8a8',s:'#e8590c',b:'#a84300',df:(c,x0,y0,w,h)=>{ c.fillStyle='#ffd43b'; c.fillRect(x0,y0+h*.08,w,h*.16); c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(x0+w*.1,y0,w*.06,h);
      const X=x0+w/2, Y=y0+h*.64, R=w*.34; c.fillStyle='#ffe066'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(X-R*.8+i*R*.2,Y-R*.08-Math.sin(i*1.3)*R*.14,R*.17,0,7); c.fill(); c.strokeStyle='#c77700'; c.lineWidth=2; c.stroke(); }
      forme(c,'#fff','#495057',3,d=>{ d.moveTo(X-R,Y); d.lineTo(X+R,Y); d.quadraticCurveTo(X+R*.95,Y+R*.95,X,Y+R*.95); d.quadraticCurveTo(X-R*.95,Y+R*.95,X-R,Y); d.closePath(); }); forme(c,'#4dabf7',null,0,boite(X-R*.6,Y+R*.3,R*1.2,R*.16,4)); },
    dt:c=>{ c.fillStyle='rgba(168,67,0,.3)'; c.fillRect(0,.4,1,.2); }, ds:c=>{ c.fillStyle='#ffd43b'; c.fillRect(0,.08,1,.16); }};
  /* la boîte de conserve : bords de métal, l'étiquette rouge avec une tomate */
  const metal=(c,r,y0,y1,k0='#ced4da')=>{ const g=c.createLinearGradient(-r,0,r,0); g.addColorStop(0,'#8d979f'); g.addColorStop(.3,'#f1f3f5'); g.addColorStop(.7,k0); g.addColorStop(1,'#7d868e'); c.fillStyle=g; c.fillRect(-r-5,y0-r,2*r+10,y1-y0+2*r); };
  const ombreCyl=(c,r,y0,y1)=>{ const g=c.createLinearGradient(-r,0,r,0); g.addColorStop(0,'rgba(0,0,0,.22)'); g.addColorStop(.3,'rgba(255,255,255,.25)'); g.addColorStop(.55,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.28)'); c.fillStyle=g; c.fillRect(-r-5,y0-r,2*r+10,y1-y0+2*r); };
  const CONSERVE={b:'#5c1a1a',cote:(c,r,y0,y1)=>{ metal(c,r,y0,y1); const H=y1-y0, a=y0+H*.14, b=y1-H*.16, ry=r*.3; c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-r-5,a); c.ellipse(0,a,r+5,ry,0,PI,0,true); c.lineTo(r+5,b); c.ellipse(0,b,r+5,ry,0,0,PI,false); c.closePath(); c.fill();
      c.fillStyle='#fff3d6'; c.beginPath(); c.ellipse(0,(a+b)/2+ry*.5,r*.62,H*.22,0,0,7); c.fill(); const X=0, Y=(a+b)/2+ry*.5; forme(c,'#e8291c','#8f1111',2.5,ell(X,Y+4,r*.33,r*.28)); forme(c,'#2f9e44',null,0,d=>{ d.moveTo(X-12,Y-r*.2); d.lineTo(X,Y-r*.34); d.lineTo(X+12,Y-r*.2); d.closePath(); }); forme(c,'rgba(255,255,255,.5)',null,0,ell(X-r*.12,Y-2,r*.08,r*.05));
      ombreCyl(c,r,y0,y1); },
    haut:(c,r,ry)=>{ forme(c,'#e3e8ec',null,0,ell(0,0,r,ry)); forme(c,'#cfd6db','#8d979f',3,ell(0,0,r*.84,ry*.84)); forme(c,'#dfe5e9',null,0,ell(0,0,r*.72,ry*.72)); forme(c,'#8d979f','#5c656c',3,ell(r*.05,-ry*.2,r*.26,ry*.3)); forme(c,'#dfe5e9',null,0,ell(r*.05,-ry*.2,r*.13,ry*.15)); }};
  /* le rouleau de papier : blanc et doux, le tube de carton dans le bout du haut */
  const ROULEAU={b:'#6c757d',cote:(c,r,y0,y1)=>{ c.fillStyle='#fbfbf8'; c.fillRect(-r-5,y0-r,2*r+10,y1-y0+2*r); c.strokeStyle='rgba(134,142,150,.5)'; c.lineWidth=3; c.setLineDash([10,9]); for(const u of [-.55,.15,.7]){ c.beginPath(); c.moveTo(u*r,y0+6); c.lineTo(u*r,y1); c.stroke(); } c.setLineDash([]);
      c.fillStyle='rgba(116,192,252,.35)'; for(let v=y0+30;v<y1-20;v+=46){ c.beginPath(); c.arc(-r*.15,v,5,0,7); c.fill(); } ombreCyl(c,r,y0,y1); },
    haut:(c,r,ry)=>{ forme(c,'#ffffff',null,0,ell(0,0,r,ry)); c.strokeStyle='rgba(134,142,150,.5)'; c.lineWidth=2; for(const q of [.82,.66]){ c.beginPath(); c.ellipse(0,0,r*q,ry*q,0,0,7); c.stroke(); } forme(c,'#c8924f','#7a4a24',3,ell(0,0,r*.42,ry*.42)); forme(c,'#5c3317',null,0,ell(0,ry*.06,r*.33,ry*.3)); }};

  /* ---------- un objet par son nom, posé en (x, y) ; o = les lumières ---------- */
  const OBJ={
    orange:{d:(c,x,y,z,o)=>orangeSN(c,x,y,100*z,o),w:200,h:236},
    glacon:{d:(c,x,y,z,o)=>cubeSN(c,x,y,170*z,GLACON,o),w:241,h:221},
    sucre:{d:(c,x,y,z,o)=>cubeSN(c,x,y,170*z,SUCRE,o),w:241,h:221},
    conserve:{d:(c,x,y,z,o)=>cylSN(c,x,y,82*z,180*z,CONSERVE,o),w:164,h:229},
    rouleau:{d:(c,x,y,z,o)=>cylSN(c,x,y,80*z,205*z,ROULEAU,o),w:160,h:253},
    boiteSucre:{d:(c,x,y,z,o)=>paveSN(c,x,y,240*z,140*z,110*z,BSUCRE,o),w:286,h:173},
    cereales:{d:(c,x,y,z,o)=>paveSN(c,x,y,160*z,250*z,70*z,CEREALES,o),w:189,h:271}};
  const poser=(c,nom,x,y,z=1,o={})=>OBJ[nom].d(c,x,y,z,o);
  /* lumières d'un pavé : fa = [devant, dessus, côté] */
  const faces=(a,b=a,cc=b)=>[a,b,cc];

  /* ---------- Chloé, cheffe : pieds en (x, y) (cachés par le plan de travail) ; mg, md = ses mains (unités locales) ---------- */
  const PEAU='#f2c6a0', PEAUB='#a0613c', CHEV='#6b3e1f';
  function chloeSN(c,x,y,s,T,{mg=[-54,-150],md=[54,-150],coucou=0,corps=true,bras=true,coudeBas=false}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    if(corps){ /* la veste blanche croisée, deux rangées de boutons, le foulard rouge */
      forme(c,'#ffffff','#868e96',5,d=>{ d.moveTo(-52,-292); d.lineTo(52,-292); d.lineTo(76,-30); d.lineTo(-76,-30); d.closePath(); });
      c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(30,-288); c.quadraticCurveTo(34,-200,30,-100); c.stroke();
      for(const u of [-12,48]) for(const v of [-252,-214,-176]) forme(c,'#ced4da','#868e96',2.5,ell(u*.62+(u>0?0:4),v,6.5));
      forme(c,'#e03131','#a61e1e',3,d=>{ d.moveTo(-26,-292); d.lineTo(26,-292); d.lineTo(0,-258); d.closePath(); }); forme(c,'#e03131','#a61e1e',3,ell(0,-290,13,9)); }
    /* les bras : épaule → coude → main ; manches blanches cernées */
    const brasSN=(g,[hx,hy])=>{ const sx=g*44, sy=-276, L1=98, L2=92, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      const E=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]).sort((p,q)=>coudeBas?q[1]-p[1]:g*q[0]-g*p[0])[0]; hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      c.lineCap='round'; for(const [k,w] of [['#868e96',32],['#ffffff',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      c.lineCap='butt'; forme(c,PEAU,PEAUB,3.5,ell(hx,hy,15,14)); forme(c,'rgba(255,255,255,.3)',null,0,ell(hx-4,hy-3,7,5)); };
    if(bras===true||bras==='g') brasSN(-1,mg); if(bras===true||bras==='d'){ const v=coucou>0?14*Math.sin(T*9)*coucou:0; brasSN(1,coucou>0?[mel(md[0],120+v,coucou)+80*Math.sin(PI*Math.min(1,coucou)),mel(md[1],-436,coucou)]:md); }
    if(corps){ /* la tête : cheveux châtains en carré, la toque blanche plissée */
      c.save(); c.translate(0,h); forme(c,PEAU,PEAUB,3,boite(-12,-306,24,22,4));
      forme(c,CHEV,'#3d2210',3,d=>{ d.moveTo(-46,-372); d.quadraticCurveTo(-58,-330,-50,-298); d.quadraticCurveTo(-36,-292,-30,-310); d.lineTo(30,-310); d.quadraticCurveTo(36,-292,50,-298); d.quadraticCurveTo(58,-330,46,-372); d.closePath(); });
      for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*43,-334,7,10));
      forme(c,PEAU,PEAUB,3,ell(0,-336,40,43));
      forme(c,CHEV,null,0,d=>{ d.moveTo(-41,-346); d.quadraticCurveTo(-30,-372,0,-374); d.quadraticCurveTo(30,-372,41,-346); d.quadraticCurveTo(20,-362,-4,-356); d.quadraticCurveTo(-24,-352,-41,-346); d.closePath(); });
      for(const g of [-1,1]){ forme(c,'#fff','#3d2414',2,ell(g*15,-338,8.5,9.5)); forme(c,'#3b2414',null,0,ell(g*15+1,-337,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-339.5,1.8));
        c.strokeStyle=CHEV; c.lineWidth=3.5; c.lineCap='round'; c.beginPath(); c.moveTo(g*7,-354); c.quadraticCurveTo(g*15,-360,g*24,-355); c.stroke(); forme(c,'rgba(255,120,120,.35)',null,0,ell(g*25,-320,8,5)); }
      forme(c,'#d9906a',null,0,ell(0,-324,5,4)); forme(c,'#fff','#b5384a',3,d=>{ d.moveTo(-14,-311); d.quadraticCurveTo(0,-297,14,-311); d.closePath(); });
      /* la toque : le bandeau, puis le haut tout gonflé */
      forme(c,'#ffffff','#868e96',4,d=>{ d.moveTo(-36,-388); d.bezierCurveTo(-70,-410,-62,-470,-30,-468); d.bezierCurveTo(-22,-500,22,-500,30,-468); d.bezierCurveTo(62,-470,70,-410,36,-388); d.closePath(); });
      c.strokeStyle='#ced4da'; c.lineWidth=3.5; for(const u of [-24,0,24]){ c.beginPath(); c.moveTo(u,-394); c.quadraticCurveTo(u*1.25,-430,u*1.1,-468); c.stroke(); }
      forme(c,'#ffffff','#868e96',4,boite(-42,-396,84,28,8)); c.restore(); }
    c.restore(); }
  /* une assiette servie, tenue ou posée : (x, y) = son milieu ; une fumée chaude au-dessus */
  function assietteSN(c,x,y,T,{fume=1}={}){ c.save(); c.translate(x,y); forme(c,'rgba(40,30,30,.18)',null,0,ell(4,14,100,26)); forme(c,'#ffffff','#868e96',4,ell(0,0,104,30)); forme(c,'#f1f3f5','#ced4da',3,ell(0,-2,70,19));
    forme(c,'#ffe066','#c99a00',3,ell(-24,-12,34,14)); forme(c,'#e03131','#8f1111',3,ell(24,-12,16,11)); forme(c,'#40c057','#1b6e2d',3,ell(42,-6,16,8,.4)); forme(c,'#40c057','#1b6e2d',3,ell(4,-8,14,7,-.3));
    if(fume>.02){ c.globalAlpha=fume*.65; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.lineCap='round'; for(const u of [-30,4,38]){ c.beginPath(); for(let i=0;i<=12;i++){ const v=-30-i*8; c.lineTo(u+9*Math.sin(i*.7+T*3+u),v); } c.stroke(); } }
    c.restore(); }

  /* ---------- le décor : la cuisine (carrelage, barre des ustensiles, étagère des bocaux) et le plan de travail ---------- */
  /* ust=false (les questions) : pas de barre d'ustensiles, la toque de Chloé (à gauche) ne touche plus la casserole suspendue */
  const murSN=(c,ust)=>{ c.fillStyle='#e3fafc'; c.fillRect(0,0,1920,YC+40); c.strokeStyle='#99e9f2'; c.lineWidth=4; for(let x=0;x<=1920;x+=96){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,YC); c.stroke(); } for(let y=0;y<=YC;y+=96){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.5)'; for(let x=0;x<1920;x+=96) for(let y=0;y<YC;y+=96) c.fillRect(x+10,y+10,22,8);
    if(ust){ /* la barre des ustensiles, en haut à gauche */ forme(c,'#adb5bd','#495057',4,boite(110,120,420,16,8));
    const croc=x=>{ c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x,136); c.lineTo(x,160); c.arc(x+6,160,6,PI,0,true); c.stroke(); };
    croc(170); forme(c,'#e8590c','#7a2e0e',4,ell(176,250,50,50)); forme(c,'#212529',null,0,ell(176,250,38,38)); forme(c,'#e8590c','#7a2e0e',4,boite(170,168,14,40,4));
    croc(290); forme(c,'#ced4da','#495057',4,boite(284,168,12,150,6)); forme(c,'#ced4da','#495057',4,d=>{ d.ellipse(290,330,30,22,0,0,PI); d.closePath(); });
    croc(390); c.strokeStyle='#868e96'; c.lineWidth=4; for(const a of [-.7,-.35,0,.35,.7]){ c.beginPath(); c.moveTo(396,190); c.quadraticCurveTo(396+Math.sin(a)*60,280,396,320); c.stroke(); } forme(c,'#8b5a2b','#4d2c10',3,boite(388,166,16,30,4));
    croc(480); forme(c,'#b98250','#5c3317',4,d=>{ d.ellipse(486,290,26,40,0,0,2*PI); }); forme(c,'#b98250','#5c3317',4,boite(480,168,12,90,6)); }
    /* l'étagère des bocaux */ forme(c,'#a0673a','#5c3317',5,boite(640,300,620,22,4));
    for(const [x,k,w,hh] of [[700,'#ffd43b',70,90],[800,'#f03e3e',60,70],[900,'#40c057',76,100],[1010,'#ff922b',64,80],[1110,'#9775fa',70,92],[1200,'#e9ecef',60,74]]){ forme(c,'rgba(231,245,255,.9)','#495057',4,boite(x-w/2,300-hh,w,hh,12)); forme(c,k,null,0,boite(x-w/2+8,300-hh*.7,w-16,hh*.7-6,8)); forme(c,'#8b5a2b','#4d2c10',3,boite(x-w/2+4,300-hh-14,w-8,16,4)); } };
  const MUR=decorGF(c=>murSN(c,true),true), MURQ=decorGF(c=>murSN(c,false),true);
  const TABLE=decorGF(c=>{ forme(c,'#dee2e6','#495057',5,boite(-10,YC,1940,34,6)); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(0,YC+6,1920,6);
    const g=c.createLinearGradient(0,YC+34,0,1080); g.addColorStop(0,'#adb5bd'); g.addColorStop(1,'#868e96'); c.fillStyle=g; c.fillRect(0,YC+34,1920,1080-YC-34); c.fillStyle='#495057'; c.fillRect(0,YC+34,1920,6);
    for(let x=0;x<1920;x+=240){ c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(x+14,YC+54,212,240); forme(c,'#e9ecef','#495057',3,boite(x+100,YC+70,40,12,6)); } },true);

  /* ---------- 00 et la fin : la cuisine, Ti Margo à gauche, Chloé à droite ---------- */
  const CH0={x:1530,y:1140,s:1.85}, CHF={x:1500,y:1140,s:1.85}, OBJ0=[['orange',690],['glacon',885],['conserve',1075],['boiteSucre',1265]], OBJF=[['orange',690],['glacon',870],['conserve',1040]], Z0=.7;
  function accroche(c,T){ MUR(c); chloeSN(c,CH0.x,CH0.y,CH0.s,T,{coucou:lumGF(T,tChl0-.15,tChe0+.5,.4,.4)}); TABLE(c);
    const tous=Math.max(lumGF(T,tFormes0-.15,tFormes0+1.2),lumGF(T,tNom0-.15,tFormes0+1.2));
    OBJ0.forEach(([n,x],i)=>poser(c,n,x,YC+8,Z0,{l:Math.max(tous,lumGF(T,tObj0-.05+i*.3,tForme0+.6+i*.1))})); }
  /* la fin : Chloé soulève les deux assiettes ; elle les tient jusqu'au bout */
  const PL=[[-140,-139],[140,-139]], PLH=[[-148,-232],[148,-232]];
  function finale(c,T){ MUR(c); const u=passe(T,tPretS-.45,tPretS+.35), loc=PL.map((p,i)=>[mel(p[0],PLH[i][0],u),mel(p[1],PLH[i][1],u)]);
    chloeSN(c,CHF.x,CHF.y,CHF.s,T,{mg:loc[0],md:loc[1],coudeBas:true}); TABLE(c);
    OBJF.forEach(([n,x])=>poser(c,n,x,YC+8,Z0));
    loc.forEach(([lx,ly])=>assietteSN(c,CHF.x+lx*CHF.s,CHF.y+(ly-15)*CHF.s,T,{fume:u})); }

  /* ---------- 01 et 02 : Chloé à droite, les quatre objets en grand ---------- */
  const CH1={x:1620,y:1140,s:1.85}, OB1=[['orange',270],['glacon',615],['conserve',955],['boiteSucre',1320]], Z1=1.25;
  function noms(c,T){ MUR(c); chloeSN(c,CH1.x,CH1.y,CH1.s,T); TABLE(c);
    const lO=lumGF(T,tOr1-.1,tBou1+1), lG=lumGF(T,tGla1-.1,tCub1+1), fG=lumGF(T,tFac1-.08,tCub1+1), lC=lumGF(T,tBoi1-.1,tCyl1+1.3), bC=lumGF(T,tBts1-.08,tCot1-.15), cC=lumGF(T,tCot1-.08,tCyl1+1.3);
    const lB=lumGF(T,tBoi2-.1,1e9), fB=[lumGF(T,tFac2-.08),lumGF(T,tRec2-.08),lumGF(T,tRec2+.2)];
    const RO=100*Z1*(1+.08*lO); poser(c,'orange',OB1[0][1],YC+8,Z1,{l:lO}); lumiereTourGF(c,{type:'disque',x:OB1[0][1],y:YC+8-RO,t:2*RO+12},entreE(T,tPla1-.6,tPla1+.9),20);
    poser(c,'glacon',OB1[1][1],YC+8,Z1,{l:lG,fa:[fG,lumGF(T,tFac1+.22,tCub1+1),lumGF(T,tFac1+.44,tCub1+1)]});
    poser(c,'conserve',OB1[2][1],YC+8,Z1,{l:lC,bouts:bC,cote:cC});
    poser(c,'boiteSucre',OB1[3][1],YC+8,Z1,{l:lB,fa:fB}); }

  /* ---------- les questions : les trois objets sur le plan de travail (la carte est à droite, x > 1280) ---------- */
  /* Chloé est à gauche, derrière le plan de travail, visage entier ; les trois objets à sa droite (la carte est à droite, x > 1280) */
  const XQ=[470,780,1110], ZQ=1.1, C1=['glacon','orange','rouleau'], C2=['cereales','glacon','sucre'];
  /* Chloé à gauche, derrière le plan de travail, les mains posées dessus ; son menton est plus haut que la boîte de céréales */
  const CHQ={x:175,y:995,s:1.45}, MAINY=(YC-2-995)/1.45, REPOS=[[-62,MAINY],[62,MAINY]];
  /* Q1 : « Chloé dit : donne-moi… » : elle lève la main droite sur le côté, au-dessus du glaçon, loin de son visage */
  const tDit=mq('dit');
  function chloeQ1(c,T){ const u=lumGF(T,tDit,tDit+2.2,.35,.45); chloeSN(c,CHQ.x,CHQ.y,CHQ.s,T,{mg:REPOS[0],md:[mel(62,140,u),mel(MAINY,-420,u)]}); }
  /* Q2 : « Chloé pose trois objets sur la table » : elle va derrière chaque place, sort l'objet de sous le plan de travail
     en le tenant des deux mains, par les coins du bas, et le pose devant elle */
  const tPose=mq2('pose'), DP=1.15, tRet=tPose-.2+3*DP;
  const place=i=>i<0?CHQ.x:XQ[i];
  function q2etat(T){ const t0=tPose-.2; if(T<t0) return {x:CHQ.x,posés:0};
    if(T<tRet){ const i=Math.floor((T-t0)/DP), u=(T-t0)/DP-i, x=mel(place(i-1),place(i),passe(u,0,.3)), nom=C2[i], {w,h}=OBJ[nom];
      if(u<.3) return {x,posés:i};
      if(u>.88) return {x,posés:i+1};
      const haut=Math.max(YC-22,645+h*ZQ);  /* le haut de l'objet levé reste bien sous son menton */
      const P=u<.62?[XQ[i],mel(YC+8+h*ZQ+30,haut,passe(u,.3,.62))]:[XQ[i],mel(haut,YC+8,passe(u,.62,.88))];
      return {x,posés:i,porte:{nom,P,mains:[[P[0]-w*ZQ/2+10,P[1]-12],[P[0]+w*ZQ/2-10,P[1]-12]]}}; }
    return {x:mel(place(2),CHQ.x,passe(T,tRet,tRet+.9)),posés:3}; }
  const mainLoc=(x,y,[hx,hy])=>[(hx-x)/CHQ.s,(hy-y)/CHQ.s];
  /* dy : Q1, l'ancre 20 px plus haut, la pastille reste loin du contour de l'objet allumé (grossi de 1,08) */
  const ancre=(nom,x,dy=0)=>{ const {w,h}=OBJ[nom]; return {type:'disque',x,y:YC+8-h*ZQ/2-dy,t:Math.max(w,h)*ZQ*.92}; };
  const DIRS={dirs:[-PI/2,-PI/2,-PI/2]};
  function question1(c,T,enR){ MURQ(c); chloeQ1(c,T); TABLE(c);
    const l=enR?[lumGF(T,tGlaR-.1,tCubR+1.3),lumGF(T,tOrR-.1,tBouR+1.6),lumGF(T,tRouR-.1,tCylR+1.3)]:cq1.map(t=>lumGF(T,t-.1,t+1.05));
    poser(c,'glacon',XQ[0],YC+8,ZQ,{l:l[0]}); poser(c,'orange',XQ[1],YC+8,ZQ,{l:l[1]});
    poser(c,'rouleau',XQ[2],YC+8,ZQ,{l:l[2],bouts:enR?lumGF(T,tBtsR-.08,tCylR+1.3):0,cote:enR?lumGF(T,tCotR-.08,tCylR+1.3):0});
    K.pastilles(c,T,0,C1.map((n,i)=>ancre(n,XQ[i],20)),DIRS); }
  function question2(c,T,enR){ MURQ(c); const E=enR?{x:CHQ.x,posés:3}:q2etat(T), y=CHQ.y-5*Math.abs(Math.sin((E.x-CHQ.x)/45)), Pt=E.porte, sous=Pt&&Pt.P[1]>YC+8;
    const [mg,md]=Pt?Pt.mains.map(q=>mainLoc(E.x,y,q)):REPOS;
    chloeSN(c,E.x,y,CHQ.s,T,{mg,md,bras:!Pt}); if(sous){ poser(c,Pt.nom,...Pt.P,ZQ); chloeSN(c,E.x,y,CHQ.s,T,{corps:false,mg,md}); }
    TABLE(c);
    const lf=enR?0:lumGF(T,tFacQ2-.1,tFacQ2+1.3);
    const l=enR?[lumGF(T,tCerS-.1,tCubS+1.2),lumGF(T,tGlaS-.1,tCubsS+1.3),lumGF(T,tSucS-.1,tCubsS+1.3)]:cq2.map(t=>lumGF(T,t-.1,t+1.05));
    const fA=enR?lumGF(T,tFacS-.08,tCubS+1.2):lf, fC=enR?lumGF(T,tFac2S-.08,tCubsS+1.3):lf;
    const v=enR?1:0; if(E.posés>0) poser(c,'cereales',XQ[0],YC+8,ZQ,{l:l[0],voile:v,fa:enR?[fA,lumGF(T,tFacS+.25,tCubS+1.2),lumGF(T,tFacS+.5,tCubS+1.2)]:faces(lf)});
    if(E.posés>1) poser(c,'glacon',XQ[1],YC+8,ZQ,{l:l[1],voile:v,fa:faces(fC)}); if(E.posés>2) poser(c,'sucre',XQ[2],YC+8,ZQ,{l:l[2],voile:v,fa:faces(fC)});
    if(Pt&&!sous){ poser(c,Pt.nom,...Pt.P,ZQ); chloeSN(c,E.x,y,CHQ.s,T,{corps:false,mg,md}); }
    K.pastilles(c,T,1,C2.map((n,i)=>ancre(n,XQ[i])),DIRS); }

  /* ---------- 05 : le tableau des quatre solides, posés sur une planche ; Ti Margo, pouce levé ---------- */
  const PAN=[60,110,1190,740], YA=[470,820], XA=[357,953], ZA=1.3;
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#e3fafc'); g.addColorStop(1,'#c5f6fa'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(255,255,255,.35)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,60,1080);
    const [x,y,w,h]=PAN; forme(c,'#8b5a2b','#5c3317',6,boite(x-14,y-14,w+28,h+28,22)); forme(c,'#fff9f0','#5c3317',4,boite(x,y,w,h,14));
    for(const v of YA){ forme(c,'#c8924f','#6b4420',4,boite(x+30,v,w-60,24,6)); c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(x+40,v+5,w-80,5); }
    g=c.createLinearGradient(0,940,0,1080); g.addColorStop(0,'#ced4da'); g.addColorStop(1,'#adb5bd'); c.fillStyle=g; c.fillRect(0,940,1920,140); c.fillStyle='#868e96'; c.fillRect(0,932,1920,10); },true);
  const TM5={x:1590,sol:930,ech:160,ry:-.08}, MAINS5=[[1590-170,700],[1590+225,550]];   /* le pouce levé plus écarté et plus bas : à plus de 40 px de l'œil */
  function appris(c,T){ D05(c); const lO=lumGF(T,tBouA-.1,tCubA-.4), lG=lumGF(T,tCubA-.1,tCylA-.4), fG=lumGF(T,tFacA-.08,tCylA-.4), lC=lumGF(T,tCylA-.1,tPavA-.4), bC=lumGF(T,tBtsA-.08,tPavA-.4), cC=lumGF(T,tCotA-.08,tPavA-.4), lB=lumGF(T,tPavA-.1), fB=lumGF(T,tFac2A-.08);
    poser(c,'orange',XA[0],YA[0],ZA,{l:lO}); poser(c,'glacon',XA[1],YA[0],ZA,{l:lG,fa:faces(fG)}); poser(c,'conserve',XA[0],YA[1],ZA,{l:lC,bouts:bC,cote:cC}); poser(c,'boiteSucre',XA[1],YA[1],ZA,{l:lB,fa:faces(fB)}); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:250,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const R1F=q2, R2F=CUT;
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T>=CUT) return TM.salle; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=ap&&T<f) appris(c,T); else if(T>=CUT) finale(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false); else if(T>=s1) noms(c,T); else accroche(c,T); }
  /* ses deux mains au pixel voulu (même calcul que mainVersGF, pour les deux bras) */
  function mainsVers(P,G,D,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry);
    const res=([px,py])=>{ let mx=px>LARGEUR/2?1:-1, k=1; for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } return [mx,(Y+(HAUTEUR/2-py)/ech*k)/tl]; };
    const [a,b]=res(D), [e,g]=res(G); P.md.set(a,b,mz); P.cd.set(.45+a*.45,(b+1.62)/2,.2); P.mg.set(e,g,mz); P.cg.set(-.45+e*.45,(g+1.62)/2,.2); }
  function geste(P,T,g){ if(T>=f) return false; if(T>=ap){ mainsVers(P,...MAINS5,TM5); P.gesteD='pouce'; P.tetZ=-.06; return true; } return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(nom,id)=>{ const u=document.createElement('canvas'), [W,H]=CHOIX_GF.paysage; u.width=W*2; u.height=H*2; const d=u.getContext('2d'), {w,h}=OBJ[nom], k=Math.min((W-30)/w,(H-24)/h,1);
    d.scale(2,2); poser(d,nom,W/2,H/2+h*k/2,k); css.textContent+=`.${id}{display:block;width:${W}px;height:${H}px;background:url(${u.toDataURL('image/png')}) center/${W}px ${H}px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE1=C1.map((n,i)=>puce(n,'snP1'+i)), CARTE2=C2.map((n,i)=>puce(n,'snP2'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE1.join('')+CARTE2.join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:R1F,choix:CARTE1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:R2F,choix:CARTE2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : les quatre objets sur le plan de travail, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.scale(.7,.7); c.translate(-110,-358); MUR(c); TABLE(c);
    OB1.forEach(([n,x])=>poser(c,n,x,YC+8,Z1)); c.restore(); demandeCT(c,500,74,60,1); }   /* le « ? » loin du couvercle de la boîte de conserve */
  miniPaysageGS(outils,s1+.5,`Quelle forme${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  /* salut LOCAL de Ti Margo (le salut commun monte la paume à hauteur de l'œil, contre la tête) : bras plus écarté, main moins haute, paume à plus de 40 px de la tête */
  const salutL=(P,T,t,d=1.4)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; };
  const joue0=jouerGF(K,dessiner,{acc,qs:[[q1,r1,R1F],[q2,r2,R2F]],f,plein,geste});
  /* miniature : pouce levé LOCAL, bras écarté (le fier commun approche le pouce de la mâchoire) */
  const joue=(P,T,cam)=>{ joue0(P,T,cam); if(window.MINI){ P.gesteD='pouce'; P.md.set(1.3,2.2,.45); P.cd.set(.95,1.68,.14); return; } if(T>=f) salutL(P,T,T-f,K.FIN-f+1); else if(T<acc+1.4) salutL(P,T,T-acc,1.4); };
  return { clips,FIN,titre:'La cuisine de la cheffe',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,q1,r1,q2,r2,CUT,ap,f],question:questions[0],questions,jouer:joue };
};
