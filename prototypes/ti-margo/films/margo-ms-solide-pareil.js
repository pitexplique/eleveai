/* MOYENNE SECTION, SHORT 45 « La balle du chien » (ms_solide_pareil), 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §45.
   Un jardin : un petit plateau d'herbe en haut, une pente, la pelouse en bas. Un chien joyeux (de profil, debout sur ses pattes) pousse sa balle
   avec son museau le long du plateau, puis la laisse et cherche une autre boule.
   Question : dé à gauche, ORANGE au milieu, boîte à chaussures à droite, dans l'herbe → l'orange. 12 s de silence.
   Réponse : l'orange s'allume ; le chien descend, la pousse du museau, puis la croque (un morceau en moins, de petites gouttes) : surpris !
   Ti Margo seul. Fin « C'est fini. À bientôt ! » qui s'assombrit. */
FILMS['solide-pareil']=function(outils){
  const PI=Math.PI, Y_FOND=500, Y_CRETE=690, Y_BAS=780;   /* la haie ; le bord du plateau ; le bas de la pente */
  const Y_P=650, Y_L=850, S=.9;                            /* le chien et sa balle sur le plateau ; le chemin du chien en bas ; sa taille */
  const RB=80, BX0=580, BX1=300;                           /* la balle : son rayon, d'où elle part, où elle s'arrête */
  const XO=540, YO=905, RO=100, XD=185, YD=1040, TD=170, XX=885, YX=1040;   /* l'orange (plus loin), le dé et la boîte (devant) */
  const DUR={'00-accroche':10.617,'01-question':7.468,'01b-reponse':11.953,'02-fin':3.484};
  const K=kitMSv(outils,DUR,{decor}), {fond,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tBalle0=m0('balle'), tRonde0=m0('ronde'), tBoule0=m0('boule',1), tCherche=m0('cherche'), tJouer=m0('jouer');
  const mq=m('01-question'), tObjet=mq('objet'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tOrangeR=mr('lorange'), tComme=mr('comme'), tBalleR=mr('balle',1), tMeme=mr('meme'), tOh=mr('oh'), tCroque=mr('croque'), tCe=mr('ce'), tBalle2=mr('balle',2);
  const tBye=m('02-fin')('bientot');
  const lerp=(a,b,u)=>a+(b-a)*u, passe=(T,a,b)=>douxE(entreE(T,a,b));

  /* ---------- le jardin ---------- */
  function decor(c){ const g=c.createLinearGradient(0,0,0,Y_FOND); g.addColorStop(0,'#8fd0ff'); g.addColorStop(1,'#e3f4ff'); c.fillStyle=g; c.fillRect(0,0,1080,Y_FOND);
    nuageMS(c,230,250,.5); nuageMS(c,900,190,.42);
    for(const [x,s] of [[60,1],[1020,.9]]){ c.fillStyle='#7a4e2a'; c.fillRect(x-18*s,330,36*s,180); c.fillStyle='#3f8f33'; for(const [dx,dy,rr] of [[0,-40,110],[-70,20,80],[70,20,80],[0,60,90]]){ c.beginPath(); c.arc(x+dx*s,340+dy*s,rr*s,0,7); c.fill(); } }
    c.fillStyle='#4f9a3a'; for(let x=-20;x<1120;x+=70){ c.beginPath(); c.arc(x,Y_FOND-4,44,PI,0); c.fill(); } c.fillRect(0,Y_FOND-8,1080,14);
    const p=c.createLinearGradient(0,Y_FOND,0,Y_CRETE); p.addColorStop(0,'#b5e27e'); p.addColorStop(1,'#a3d867'); c.fillStyle=p; c.fillRect(0,Y_FOND,1080,Y_CRETE-Y_FOND);
    const s=c.createLinearGradient(0,Y_CRETE,0,Y_BAS); s.addColorStop(0,'#7cc243'); s.addColorStop(1,'#64a832'); c.fillStyle=s; c.fillRect(0,Y_CRETE,1080,Y_BAS-Y_CRETE);
    c.strokeStyle='#4f8f2a'; c.lineWidth=6; c.beginPath(); c.moveTo(0,Y_CRETE); c.lineTo(1080,Y_CRETE); c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; c.beginPath(); c.moveTo(0,Y_CRETE-6); c.lineTo(1080,Y_CRETE-6); c.stroke();
    const b=c.createLinearGradient(0,Y_BAS,0,1920); b.addColorStop(0,'#9bd46c'); b.addColorStop(1,'#7fbf52'); c.fillStyle=b; c.fillRect(0,Y_BAS,1080,1920-Y_BAS);
    c.strokeStyle='#5c9a34'; c.lineWidth=5; c.beginPath(); c.moveTo(0,Y_BAS); c.lineTo(1080,Y_BAS); c.stroke();
    /* touffes et fleurs, loin des dessins */
    c.lineCap='round'; for(const [x,y] of [[60,1220],[1010,1180],[110,1500],[970,1480],[40,1770],[1040,1800],[880,560],[1000,620],[150,820],[960,800]]){ c.strokeStyle='#5c9a34'; c.lineWidth=5; for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(a)*22,y-26); c.stroke(); } }
    for(const [x,y,k] of [[150,1320,'#fff'],[930,1330,'#ffd43b'],[90,1640,'#ffd43b'],[990,1650,'#fff']]){ c.fillStyle=k; for(let i=0;i<5;i++){ const a=i*2*PI/5; c.beginPath(); c.arc(x+Math.cos(a)*11,y+Math.sin(a)*11,9,0,7); c.fill(); } c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); } }

  /* ---------- les dessins (suffixe 45) ---------- */
  /* le chien, de profil, debout sur ses quatre pattes : (X, Y) = le sol sous le milieu du corps ; dir = 1 regarde à droite, −1 à gauche ;
     a = la tête baissée (0 : droite ; 0,6 : le museau près du sol) ; pas = il marche ; surpris (0 → 1) ; bouche ouverte ; langue ; queue = l'entrain */
  const NEZ=[143,-27], PIV=[105,-165];
  function chien45(c,X,Y,dir,T,{a=0,pas=0,surpris=0,bouche=0,langue=0,queue=1}={}){
    const PO='#e0a96d', OM='#b87a3d', TR='#6b4423', CL='#fff4e6', OR='#8b5a2b', ph=Math.sin(T*10)*pas, saut=Math.abs(Math.sin(T*10))*4*pas;
    ombreMS(c,X,Y+2,150*S,14,.22);
    c.save(); c.translate(X,Y-saut); c.scale(S*dir,S); c.lineJoin='round'; c.lineCap='round';
    const E=(x,y,rx,ry,f,t=TR,w=5,rot=0)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,7); c.fill(); if(t){ c.strokeStyle=t; c.lineWidth=w; c.stroke(); } };
    /* la queue, derrière le corps */
    c.save(); c.translate(-108,-150); c.rotate(-.35+Math.sin(T*(surpris>.5?2:9))*.28*queue*(1-.8*surpris));
    for(const [k,w] of [[TR,26],[PO,17]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-38,-18,-48,-78); c.stroke(); } c.restore();
    /* une patte : (x, haut) tourne de sw ; le pied vers l'avant */
    const patte=(x,sw,col)=>{ c.save(); c.translate(x,-96); c.rotate(sw); c.fillStyle=col; c.strokeStyle=TR; c.lineWidth=5; c.beginPath(); c.roundRect(-13,0,26,92,12); c.fill(); c.stroke(); E(7,94,18,9,col); c.restore(); };
    patte(100,-ph*.35,OM); patte(-70,ph*.35,OM);
    /* le cou, le corps, le ventre clair, le poitrail */
    E(92,-160,40,32,PO,TR,5,-.7);
    E(0,-128,122,54,PO);
    c.save(); c.beginPath(); c.ellipse(0,-128,119,51,0,0,7); c.clip(); E(10,-86,90,24,CL,null); E(92,-120,34,40,CL,null); c.restore();
    patte(78,ph*.35,PO); patte(-92,-ph*.35,PO);
    /* le collier rouge et sa médaille */
    c.save(); c.translate(102,-158); c.rotate(-.75); c.fillStyle='#e03131'; c.strokeStyle='#8f1111'; c.lineWidth=4; c.beginPath(); c.roundRect(-9,-32,18,64,7); c.fill(); c.stroke(); c.restore();
    E(118,-134,8,8,'#fcc419','#b08900',3);
    /* la tête : elle tourne autour du cou */
    c.save(); c.translate(...PIV); c.rotate(a);
    E(50,-35,50,48,PO);
    E(98,-22,48,29,PO); E(102,-15,38,17,CL,null);
    if(bouche>0){ E(108,-4,24,12*bouche,'#7a1f1f','#4a1010',3); }
    else { c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.moveTo(126,-7); c.quadraticCurveTo(108,4,86,-6); c.stroke(); }
    if(langue>0){ E(112,4+6*langue,11,15*langue,'#ff8fab','#c2255c',3); }
    E(NEZ[0],NEZ[1],13,11,'#2b1a10',null); E(NEZ[0]-3,NEZ[1]-4,4,3,'rgba(255,255,255,.7)',null);
    /* l'œil : calme, ou tout rond quand il est surpris ; le sourcil monte */
    if(surpris>.5){ E(64,-52,14,15,'#fff','#2b1a10',3); E(67,-52,6.5,7,'#2b1a10',null); E(69,-55,2.2,2.2,'#fff',null); c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.arc(64,-60,20,PI*1.2,PI*1.8); c.stroke(); }
    else { E(64,-50,8,9,'#2b1a10',null); E(66,-53,2.6,2.6,'#fff',null); c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.arc(62,-56,15,PI*1.25,PI*1.75); c.stroke(); }
    /* l'oreille qui pend (elle se dresse un peu quand il est surpris) */
    { const ro=lerp(.28,-.55,surpris), oy=lerp(-44,-62,surpris); E(20,oy,22,42,OR,TR,5,ro); }
    c.restore(); c.restore(); }
  /* où est le bout du nez du chien (pour qu'il touche juste le bord) */
  const nez=(X,Y,dir,a)=>[X+dir*S*(PIV[0]+NEZ[0]*Math.cos(a)-NEZ[1]*Math.sin(a)),Y+S*(PIV[1]+NEZ[0]*Math.sin(a)+NEZ[1]*Math.cos(a))];
  /* le chien qui regarde à gauche, le nez contre une boule (centre bx, by ; rayon R) : son X */
  const contre=(bx,by,R,Y,a)=>{ const [nx,ny]=nez(0,Y,-1,a), d=R+11*S, dy=ny-by, dx=Math.sqrt(Math.max(0,d*d-dy*dy)); return bx+dx-nx; };

  /* la balle du chien (rouge, jaune, bleu, comme au film « Le hérisson en boule ») et l'orange ; bite = l'angle du morceau croqué (ou null) */
  function boule45(c,x,y,R,th,type,{l=0,z=1,bite=null}={}){ if(z<=0) return; const k=Math.min(1.12,z); R*=k; if(R<8) return; if(l>0) lueurMS(c,x,y,R*1.55,R*1.55,l);
    c.save(); c.globalAlpha*=Math.min(1,z); c.lineJoin='round';
    if(type==='balle'){ c.save(); c.translate(x,y); c.rotate(th); c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,R,0,7); c.fill();
      ['#e03131','#fcc419','#1c7ed6'].forEach((col,i)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,i*2*PI/3,i*2*PI/3+PI/3); c.closePath(); c.fill(); });
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,0,R*.16,0,7); c.fill(); c.stroke(); c.restore();
      c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.restore(); return; }
    /* l'orange, avec peut-être un morceau en moins : un creux festonné, la chair claire au bord */
    const creux=bite===null?null:(()=>{ const cx=x+Math.cos(bite)*(R+6), cy=y+Math.sin(bite)*(R+6), p=new Path2D(); for(let i=0;i<=48;i++){ const t=i/48*2*PI, rr=R*.36+R*.05*Math.cos(t*7); i?p.lineTo(cx+Math.cos(t)*rr,cy+Math.sin(t)*rr):p.moveTo(cx+Math.cos(t)*rr,cy+Math.sin(t)*rr); } p.closePath(); return p; })();
    if(creux){ const hors=new Path2D(); hors.rect(-50,-50,1200,2100); hors.addPath(creux); c.clip(hors,'evenodd'); }
    const g=c.createRadialGradient(x-R*.35,y-R*.4,R*.1,x,y,R); g.addColorStop(0,'#ffc078'); g.addColorStop(.45,'#ff922b'); g.addColorStop(1,'#f06a00');
    c.fillStyle=g; c.strokeStyle='#a84300'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    c.save(); c.translate(x,y); c.rotate(th); c.fillStyle='rgba(190,70,0,.45)'; for(let i=0;i<26;i++){ const d=R*.84*Math.sqrt((i+.5)/26), t=i*2.4; c.beginPath(); c.arc(d*Math.cos(t),d*Math.sin(t),R*.03,0,7); c.fill(); }
    c.fillStyle='#5c3a12'; c.beginPath(); c.ellipse(0,-R*.9,R*.09,R*.07,0,0,7); c.fill();
    c.fillStyle='#40a047'; c.strokeStyle='#1b5e20'; c.lineWidth=3.5; c.beginPath(); c.moveTo(0,-R*.9); c.bezierCurveTo(R*.12,-R*1.24,R*.5,-R*1.15,R*.62,-R*.86); c.bezierCurveTo(R*.4,-R*.78,R*.15,-R*.8,0,-R*.9); c.closePath(); c.fill(); c.stroke(); c.restore();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-R*.42,y-R*.42,R*.2,R*.12,-.7,0,7); c.fill();
    if(creux){ /* la chair : une bande claire le long du creux, dans l'orange seulement */ c.save(); c.beginPath(); c.arc(x,y,R-2,0,7); c.clip();
      c.strokeStyle='#ffe8c2'; c.lineWidth=22; c.stroke(creux); c.strokeStyle='#ffc078'; c.lineWidth=4; c.setLineDash([6,8]); c.stroke(creux); c.setLineDash([]); c.strokeStyle='#e8590c'; c.lineWidth=3; c.stroke(creux); c.restore(); }
    c.restore(); }
  /* un pavé vu de face et un peu de dessus : (x, y) = le milieu du bas ; w × h = la face de devant, p = la profondeur ; 'de' ou 'boite' ; fa = faces allumées */
  function pave45(c,x,y,w,h,p,sorte,{l=0,fa=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z)*(1+.05*Math.min(1,l)), D=[.42*p,-.3*p], x0=-(w+D[0])/2;
    if(l>0) lueurMS(c,x,y-(h-D[1])*k*.5,(w+D[0])*k*.72,(h-D[1])*k*.8,l);
    const [cf,ct,cs,tr]=sorte==='de'?['#ffffff','#f1f3f5','#d5dadf','#343a40']:['#ff922b','#ffa94d','#e8590c','#8a3a06'];
    c.save(); c.globalAlpha*=Math.min(1,z); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; ombreMS(c,D[0]*.3,2,(w+D[0])*.62,14,.22);
    const F=[[x0,-h],[x0+w,-h],[x0+w,0],[x0,0]], TT=[[x0+D[0],-h+D[1]],[x0+w+D[0],-h+D[1]],[x0+w,-h],[x0,-h]], SS=[[x0+w,-h],[x0+w+D[0],-h+D[1]],[x0+w+D[0],D[1]],[x0+w,0]];
    const quad=(P,col)=>{ c.fillStyle=col; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill(); c.stroke(); };
    const sur=(P,L,rr)=>{ c.save(); const [P0,P1,,P3]=P; c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); c.fillStyle='#212529'; for(const [u,v] of L){ c.beginPath(); c.ellipse(u,v,rr,rr,0,0,7); c.fill(); } c.restore(); };
    quad(TT,ct); quad(SS,cs); quad(F,cf);
    if(sorte==='de'){ sur([TT[3],TT[2],TT[1],TT[0]],[[.5,.5]],.12); sur(SS,[[.25,.25],[.5,.5],[.75,.75]],.09);
      c.fillStyle='#212529'; for(const [u,v] of [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]){ c.beginPath(); c.arc(x0+u*w,-h+v*h,w*.085,0,7); c.fill(); } }
    else { /* le couvercle (le haut de la face, plus foncé) et une petite basket dessinée */ c.fillStyle=cs; c.fillRect(x0+3,-h+3,w-6,h*.3-3); c.strokeStyle=tr; c.lineWidth=4; c.beginPath(); c.moveTo(x0,-h+h*.3); c.lineTo(x0+w,-h+h*.3); c.stroke();
      c.save(); c.translate(x0,-h); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(w*.3,h*.86); c.lineTo(w*.3,h*.5); c.quadraticCurveTo(w*.42,h*.46,w*.48,h*.6); c.quadraticCurveTo(w*.66,h*.62,w*.7,h*.86); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    if(fa>0){ c.save(); c.globalAlpha*=Math.min(1,fa); c.shadowColor='#ff9f1a'; c.shadowBlur=22; c.strokeStyle='#ffd43b'; c.lineWidth=11; c.fillStyle='rgba(255,224,90,.32)';
      for(const P of [F,TT,SS]){ c.beginPath(); P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
    c.restore(); }

  /* ---------- les mouvements ---------- */
  const A_P=.55, A_C=.6;                                     /* la tête baissée : pour pousser la balle, pour pousser l'orange */
  const T_PUSH=[acc+.15,tRonde0+.2], T_LEVE=[T_PUSH[1]+.1,T_PUSH[1]+.6];
  const W1=[tOrangeR+.2,tOrangeR+.85], HOP=[W1[1],W1[1]+.55], VIRE=HOP[1]+.1, BAS_T=[VIRE+.1,VIRE+.6];   /* il va à droite, saute en bas, se tourne, baisse la tête */
  const PUSH=[BAS_T[1]+.15,BAS_T[1]+1.1], XO2=XO-36;        /* il pousse l'orange un peu vers la gauche */
  const BITE=tOh-.45, RECUL=[BITE+.22,BITE+.55];             /* il croque juste avant « Oh » ; il recule, surpris */
  const XC0=contre(XO,YO-RO,RO,Y_L,A_C);                     /* le chien contre l'orange, en bas */
  const XP1=contre(BX1,Y_P-RB,RB,Y_P,A_P);                   /* le chien sur le plateau, après avoir poussé sa balle */
  const X_HAUT=XP1+40;                                       /* au bord du plateau, avant de sauter */
  /* l'état du chien et des boules à l'instant T */
  function etat(T){
    const roule=passe(T,...T_PUSH), bx=lerp(BX0,BX1,roule), thB=-(BX0-bx)/RB;
    if(T<W1[0]){ /* sur le plateau : il pousse sa balle, lève la tête, regarde autour */
      const a=T<T_LEVE[0]?A_P:lerp(A_P,0,passe(T,...T_LEVE)), cherche=T>=tCherche-.2&&T<q?Math.sin((T-tCherche)*2.6)*.12*passe(T,tCherche-.2,tCherche+.3):0;
      const X=T<T_LEVE[0]?contre(bx,Y_P-RB,RB,Y_P,A_P):XP1;
      return {X,Y:Y_P,dir:-1,a:a+cherche,pas:T>T_PUSH[0]+.05&&T<T_PUSH[1]-.1?1:0,bx,thB,xo:XO,thO:0,bite:null,surpris:0,bouche:0,langue:0}; }
    const base={bx:BX1,thB:(BX1-BX0)/RB,xo:XO,thO:0,bite:null,surpris:0,bouche:0,langue:0,queue:1.4};
    if(T<HOP[0]) return {...base,X:lerp(XP1,X_HAUT,passe(T,...W1)),Y:Y_P,dir:1,a:0,pas:1};
    if(T<VIRE){ const u=entreE(T,...HOP), [x,y]=volMA([X_HAUT,Y_P],[XC0,Y_L],u,60); return {...base,X:x,Y:y,dir:1,a:-.1*Math.sin(PI*u),pas:0}; }
    if(T<VIRE+.1){ const u=entreE(T,HOP[1],VIRE+.1), d=Math.cos(PI*u); /* il se retourne en 0,2 s */
      return {...base,X:XC0,Y:Y_L,dir:(d>=0?1:-1)*Math.max(.2,Math.abs(d)),a:0,pas:0}; }
    if(T<PUSH[0]) return {...base,X:XC0,Y:Y_L,dir:-1,a:lerp(0,A_C,passe(T,...BAS_T)),pas:0};
    const u=passe(T,...PUSH), xo=lerp(XO,XO2,u), thO=-(XO-xo)/RO, Xc=XC0+(xo-XO);
    if(T<BITE-.25) return {...base,X:Xc,Y:Y_L,dir:-1,a:A_C,pas:T<PUSH[1]-.1?1:0,xo,thO};
    /* la croque : le museau avance d'un coup (la bouche s'ouvre), puis il recule, surpris */
    const av=Math.sin(PI*entreE(T,BITE-.25,BITE+.15)), rec=passe(T,...RECUL), sp=passe(T,BITE+.15,BITE+.4);
    const bite=T>=BITE?PI*.0+Math.atan2(nez(Xc,Y_L,-1,A_C)[1]-(YO-RO),nez(Xc,Y_L,-1,A_C)[0]-xo):null;
    return {...base,X:Xc-14*av+46*rec,Y:Y_L,dir:-1,a:A_C+.06*av-.35*rec,pas:0,xo,thO,bite,surpris:sp,bouche:Math.max(av,T>=tCroque-.1&&T<tCroque+.6?.6:0),
      langue:passe(T,tCe-.5,tCe)*(1-passe(T,tBalle2+.6,tBalle2+1.1)),queue:.4}; }
  /* les gouttes de jus, juste après la croque */
  function gouttes(c,T,x,y,ang){ const u=T-BITE; if(u<0||u>1) return; c.save(); c.globalAlpha=1-douxE(entreE(u,.5,1));
    for(let i=0;i<6;i++){ const a=-PI*.95+i*.07,   /* vers le haut et la gauche : jamais sur le chien */ v=170+40*(i%3), px=x+Math.cos(a)*v*u, py=y+Math.sin(a)*v*u-160*u+300*u*u, rr=7-(i%2)*2;
      c.fillStyle=i%2?'#ffd43b':'#ffa94d'; c.strokeStyle='#e8590c'; c.lineWidth=2; c.beginPath(); c.arc(px,py,rr,0,7); c.fill(); c.stroke(); } c.restore(); }

  function dessiner(T){ K.debut(); const R=T>=r, Q=T>=q, e=etat(T);
    if(T<acc+3.2) ceintureMS(fond,860,300,.7);
    /* la balle du chien, sur le plateau */
    { const lb=!Q?luMS(T,tRonde0-.3,tBoule0+1.0)*.8:(R?luMS(T,tComme-.25,tBalleR+.9)*.6:0);
      ombreMS(fond,e.bx,Y_P+2,RB*.85,12,.22); boule45(fond,e.bx,Y_P-RB,RB,e.thB,'balle',{l:lb}); }
    if(!Q){ chien45(fond,e.X,e.Y,e.dir,T,{a:e.a,pas:e.pas,queue:1.3}); K.nuit(T); return; }
    /* la question et la réponse : le dé, l'orange, la boîte à chaussures */
    const ap=i=>passe(T,tObjet-.3+i*.2,tObjet+.2+i*.2), pa=R?(1-passe(T,r,r+.5))*luMS(T,tMontre-.3):luMS(T,tMontre-.3);
    pave45(fond,XD,YD,TD,TD,TD,'de',{z:ap(0),l:pa*.3});
    pave45(fond,XX,YX,210,105,70,'boite',{z:ap(2),l:pa*.3});
    /* le halo de l'orange d'abord, puis le chien, puis l'orange : le halo ne teinte pas le chien */
    const lO=Math.max(pa*.3,R?luMS(T,tOrangeR-.3)*.9:0);
    if(ap(1)>0&&lO>0) lueurMS(fond,e.xo,YO-RO,RO*1.5,RO*1.5,lO);
    if(ap(1)>.99) ombreMS(fond,e.xo,YO+2,RO*.85,13,.22);
    chien45(fond,e.X,e.Y,e.dir,T,{a:e.a,pas:e.pas,surpris:e.surpris,bouche:e.bouche,langue:e.langue,queue:e.queue});
    boule45(fond,e.xo,YO-RO,RO,e.thO,'orange',{z:ap(1),bite:e.bite});
    if(e.bite!==null) gouttes(fond,T,e.xo+Math.cos(e.bite)*RO,YO-RO+Math.sin(e.bite)*RO,e.bite);
    K.nuit(T); }

  miniMSv(q+9.2,'La même forme <span style="color:#e8590c">que sa balle</span> ?',{y:215,fs:62,x:130,w:820});
  const f=K.film({ titre:'La balle du chien', cuts:[q],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* gestes LOCAUX : aucune main près du visage (ni « je réfléchis » au menton, ni main à l'oreille pendant le silence) */
      g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; };
      g.montre=()=>{ P.gesteD='index'; P.md.set(1.32,2.62+Math.sin(T*3)*.04,.42); P.cd.set(1.0,1.9,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; };
      g.fier=()=>{ P.gesteD='pouce'; P.md.set(1.3,2.35+Math.sin(T*4)*.05,.45); P.cd.set(.95,1.75,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; };
      g.salut=(t,d=1.4)=>{ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.3,2.15+.6*e,.3); P.cd.set(1.0,1.85,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; };
      g.oups=()=>{ P.gesteD='ouverte'; P.md.set(1.3,2.2,.5); P.mg.set(-1.3,2.2,.5); P.cd.set(.95,1.6,.2); P.cg.set(-.95,1.6,.2); P.tetZ=.16+Math.sin(T*2)*.03; P.tetX=-.06; P.paupiere=-1.25; };
      g.ecoute=g.montre; camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tBoule0+.6?g.montre():g.regarde();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<fin) T<tOrangeR-.3?g.regarde():T<BITE?g.montre():T<tBalle2+.8?g.oups():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.reflechit(); } });
  f.question.rebours=12; return f;
};
