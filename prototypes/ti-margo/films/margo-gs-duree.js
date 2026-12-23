/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 52 : « L'orage d'été » (notion « Le temps », micro gs_temps_duree), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 52). Voix : manim/voix/margo-gs-duree-short.json.
   Tout le film en PLEIN ÉCRAN. Ti Margo, SEUL, une couverture sur les épaules, bien à l'abri dans sa maison.
   Accroche et fin : la maison vue du dehors ; il est derrière la fenêtre (le mur, la vitre et ses gouttes passent DEVANT lui) ; la pluie, un éclair au loin.
   La couverture est dessinée sur une toile PAR-DESSUS Ti Margo, juste après le rendu 3D : elle suit ses épaules ; ses poings la tiennent (trous).
   Question : dans la maison, trois grands tableaux de ciel : A la pluie, B l'arc-en-ciel, C l'éclair → C. Rien ne trahit l'éclair pendant la question.
   Réponse : l'éclair, flash, puis il n'est plus là ; la pluie tombe (plic, ploc) puis s'arrête ; l'arc-en-ciel reste, et brille.
   Fin : le ciel s'éclaircit, l'arc-en-ciel au-dessus de la maison. Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['duree']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.22,'01-question':15.945,'01b-reponse':16.77,'02-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const FEN=[150,760,780,640], TOIT=560;                 /* la fenêtre [x, y, l, h], le bas du toit */
  const PW=320, PH=640, PY=150, SX=[30,380,730];         /* les trois tableaux de ciel */
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tOh=m0('Oh'), tOrage=m0('orage'), tAbri=m0("l'abri"), tRegarde=m0('regarde'), tFen=m0('fenêtre');
  const mq=m('01-question'), tCiel=mq('ciel'), tFerme=mq('Ferme'), tImag=mq('imagine'), noms=['pluie',"l'arc-en-ciel","l'éclair"].map(w=>mq(w));
  const mr=m('01b-reponse'), tEclR=mr("L'éclair"), tFlash=mr('flash'), tFiniR=mr('fini'), tPluieR=mr('pluie'), tPlocs=[mr('plic'),mr('ploc'),mr('plic',2),mr('ploc',2)], tArcR=mr("l'arc-en-ciel"), tReg=mr('regarder'), tOhR=mr('Oh'), tBeau=mr('beau');
  const finTitre=tOh-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=K.fin('01b-reponse')+.8;
  const tStopPluie=tPlocs[3]+.55;

  /* ---------- outils (suffixe OE) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const halo=(c,l,dessin)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=44; dessin(); c.restore(); };
  const ARC=['#ff4d4d','#ff9f1c','#ffe14d','#51cf66','#339af0','#5c7cfa','#b26bf0'];

  /* un nuage : (x, y) le milieu, k la taille, coul */
  function nuageOE(c,x,y,k,coul='#ffffff',bord=null){ c.save(); c.translate(x,y); c.scale(k,k); const B=[[-70,10,42],[-24,-18,58],[36,-8,50],[82,14,34],[0,18,46]];
    if(bord){ c.fillStyle=bord; for(const [u,v,rr] of B){ c.beginPath(); c.arc(u,v,rr+5,0,7); c.fill(); } c.beginPath(); c.roundRect(-117,10,240,54,27); c.fill(); }
    c.fillStyle=coul; for(const [u,v,rr] of B){ c.beginPath(); c.arc(u,v,rr,0,7); c.fill(); } c.beginPath(); c.roundRect(-112,14,230,46,23); c.fill(); c.restore(); }
  /* l'éclair : un zigzag jaune, du point (x, y), hauteur h ; v = son éclat */
  function eclairOE(c,x,y,h,v=1){ if(v<=.01) return; const k=h/300; c.save(); c.translate(x,y); c.scale(k,k); c.globalAlpha*=Math.min(1,v); c.lineJoin='miter';
    c.shadowColor='#fff3bf'; c.shadowBlur=30*v; forme(c,'#ffe066','#e67700',7,d=>{ d.moveTo(-10,0); d.lineTo(46,0); d.lineTo(14,110); d.lineTo(58,110); d.lineTo(-20,300); d.lineTo(4,150); d.lineTo(-40,150); d.closePath(); }); c.restore(); }
  /* l'arc-en-ciel : centre (x, y), rayon extérieur R, largeur d'une bande b */
  function arcOE(c,x,y,R,b,{alpha=1,brille=0}={}){ if(alpha<=.01) return; c.save(); c.globalAlpha*=alpha; c.lineCap='butt'; if(brille>.01){ c.shadowColor='rgba(255,255,255,.9)'; c.shadowBlur=30*brille; }
    ARC.forEach((k,i)=>{ c.strokeStyle=k; c.lineWidth=b+1; c.beginPath(); c.arc(x,y,R-b/2-i*b,PI,2*PI); c.stroke(); }); c.restore(); }
  /* la pluie : des gouttes qui tombent dans la boîte [x, y, w, h] ; dens = la quantité (0 → 1), fin = l'instant où on n'en lance plus */
  function pluieOE(c,x,y,w,h,T,{dens=1,fin=1e9,v=900,n=26,k=1}={}){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.strokeStyle='#4dabf7'; c.lineCap='round'; c.lineWidth=7*k;
    const per=(h+80*k)/v, fr=z=>{ const s=Math.sin(z)*43758.5453; return s-Math.floor(s); }; for(let i=0;i<n;i++){ const ph=fr(i*12.9898+.7)*per, nT=Math.floor((T+ph)/per), t0=nT*per-ph; if(t0>fin) continue; const u=(T-t0)/per; if(i/n>dens) continue;
      const xx=x+fr(i*12.9898+nT*78.233)*w, yy=y-60*k+u*(h+80*k); c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx-6*k,yy+30*k); c.stroke(); } c.restore(); }

  /* ---------- les trois tableaux : le même dessin dans la scène et dans la carte ----------
     ciel(c, i, w, h, T, o) : le ciel du tableau i dans la boîte (0, 0, w, h). o : pluie (0 → 1), stop (fin de la pluie), flash, eclat (l'éclair), brille (l'arc-en-ciel), plocs. */
  function cielOE(c,i,w,h,T,{stop=1e9,flash=0,eclat=1,brille=0,plocs=[],eclaircie=0}={}){ c.save(); c.beginPath(); c.roundRect(0,0,w,h,18); c.clip(); const k=Math.min(w/320,h/300), sol=h*.84;
    let g=c.createLinearGradient(0,0,0,h);
    if(i===0){ g.addColorStop(0,mix('#7d8a99','#74c0fc',eclaircie)); g.addColorStop(1,mix('#c3ccd6','#d0ebff',eclaircie)); }
    if(i===1){ g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); }
    if(i===2){ g.addColorStop(0,'#2b2f4a'); g.addColorStop(1,'#4c5370'); }
    c.fillStyle=g; c.fillRect(0,0,w,h);
    /* le sol : l'herbe (une flaque sous la pluie) */
    c.fillStyle=i===2?'#3b5d33':'#69b34c'; c.fillRect(0,sol,w,h-sol); c.fillStyle=i===2?'#2f4a29':'#58a03d'; c.fillRect(0,sol,w,8*k);
    if(i===0){ const fx=w/2, fy=sol+(h-sol)*.5; forme(c,'#74c0fc','#1c7ed6',3*k,ell(fx,fy,w*.32,(h-sol)*.26));
      pluieOE(c,0,h*.22,w,sol-h*.22+6,T,{fin:stop,k:k*.95,n:Math.round(34*w/320)});
      for(const tp of plocs){ const u=entreE(T,tp,tp+.7); if(u>0&&u<1){ c.save(); c.globalAlpha=1-u; c.strokeStyle='#e7f5ff'; c.lineWidth=5*k; c.beginPath(); c.ellipse(fx,fy,w*.08+w*.2*u,(h-sol)*.06+(h-sol)*.15*u,0,0,7); c.stroke(); c.restore(); } }
      const nx=w/2, ny=h*.16; nuageOE(c,nx-w*.18+eclaircie*-w*.4,ny,k*1.05,mix('#868e96','#f1f3f5',eclaircie),mix('#495057','#ced4da',eclaircie)); nuageOE(c,nx+w*.2+eclaircie*w*.45,ny+h*.04,k*.95,mix('#adb5bd','#ffffff',eclaircie),mix('#495057','#ced4da',eclaircie)); }
    if(i===1){ nuageOE(c,w*.16,sol-6*k,k*.55,'#ffffff'); nuageOE(c,w*.84,sol-6*k,k*.55,'#ffffff');
      arcOE(c,w/2,sol-4*k,Math.min(w*.47,(sol-12*k)),Math.min(w,h)*.045,{brille}); nuageOE(c,w*.13,sol-2*k,k*.5,'#ffffff'); nuageOE(c,w*.87,sol-2*k,k*.5,'#ffffff');
      c.fillStyle='rgba(255,255,255,.9)'; if(brille>.01){ c.save(); c.globalAlpha=brille; for(let j=0;j<5;j++){ const a=PI+(j+.5)/5*PI, rr=Math.min(w*.47,sol-12*k)*.78; const s=(7+4*Math.sin(T*6+j))*k; const x=w/2+Math.cos(a)*rr, y=sol-4*k+Math.sin(a)*rr; c.beginPath(); for(let e=0;e<8;e++){ const rrr=e%2?s*.35:s, t=e*PI/4; e?c.lineTo(x+Math.cos(t)*rrr,y+Math.sin(t)*rrr):c.moveTo(x+rrr,y); } c.closePath(); c.fill(); } c.restore(); } }
    if(i===2){ const nx=w/2, ny=h*.16; eclairOE(c,nx-6*k,ny+30*k,(sol-ny-30*k)*.98,eclat); nuageOE(c,nx,ny,k*1.15,'#495057','#212529');
      if(flash>.01){ c.fillStyle=`rgba(255,255,240,${.85*flash})`; c.fillRect(0,0,w,h); } }
    c.restore(); }
  function mix(a,b,t){ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; }
  /* un tableau à sa place, avec son cadre de bois */
  function tableauOE(c,i,T,o={},{lueur=0}={}){ const x=SX[i], y=PY; halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-14,y-14,PW+28,PH+28,30)));
    forme(c,'#8a5530','#4d2c12',6,boite(x-12,y-12,PW+24,PH+24,26)); c.save(); c.translate(x,y); cielOE(c,i,PW,PH,T,o); c.restore();
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); forme(c,null,'#ffd43b',10,boite(x,y,PW,PH,18)); c.restore(); } }

  /* ---------- la toile PAR-DESSUS Ti Margo, dessinée juste après le rendu 3D ---------- */
  const AVc=document.createElement('canvas'); AVc.pleinGF=true; AVc.width=LARGEUR; AVc.height=HAUTEUR; AVc.style.cssText='position:fixed;left:0;top:0;z-index:2;pointer-events:none;'; document.body.append(AVc); const av=AVc.getContext('2d');
  let devant=null; const rendu0=renderer.render.bind(renderer);
  renderer.render=function(s,cm){ rendu0(s,cm); av.clearRect(0,0,LARGEUR,HAUTEUR); if(!window.MINI&&devant) devant(av); };
  const ecran=(o,v)=>{ const p=(v?o.localToWorld(new THREE.Vector3(...v)):o.getWorldPosition(new THREE.Vector3())).project(camera); return [(p.x+1)*LARGEUR/2,(1-p.y)*HAUTEUR/2]; };

  /* la couverture : sur les épaules, deux pans qui descendent ; un poing près de la poitrine tient le bord (il passe devant) */
  function couvertureOE(d,cfg,bas){ const u=.9*cfg.ech, P=v=>ecran(tronc,v), [nx,ny]=P([0,1.08,.14]), [,sy]=P([.36,.98,.05]), M=[ecran(mainG.g),ecran(mainD.g)], R=.16*u, mid=(sy+bas)/2;
    /* une seule cape : le haut sur les épaules, juste sous le menton ; une fente devant, étroite, où l'on voit son ventre */
    const cape=dd=>{ dd.moveTo(nx-.2*u,ny-.02*u); dd.quadraticCurveTo(nx-.48*u,ny-.06*u,nx-.56*u,sy+.06*u); dd.quadraticCurveTo(nx-.66*u,mid,nx-.74*u,bas); dd.lineTo(nx+.74*u,bas);
      dd.quadraticCurveTo(nx+.66*u,mid,nx+.56*u,sy+.06*u); dd.quadraticCurveTo(nx+.48*u,ny-.06*u,nx+.2*u,ny-.02*u); dd.quadraticCurveTo(nx,ny+.06*u,nx-.2*u,ny-.02*u); dd.closePath();
      dd.moveTo(nx-.07*u,ny+.1*u); dd.lineTo(nx-.2*u,bas+2); dd.lineTo(nx+.2*u,bas+2); dd.lineTo(nx+.07*u,ny+.1*u); dd.closePath(); };
    d.save(); d.lineJoin='round'; d.beginPath(); d.rect(-5000,-5000,10000,10000); for(const [x,y] of M){ d.moveTo(x+R,y); d.arc(x,y,R,0,2*PI,true); } d.clip('evenodd');
    d.beginPath(); cape(d); d.fillStyle='#ff6b6b'; d.fill('evenodd');
    d.save(); d.beginPath(); cape(d); d.clip('evenodd'); d.strokeStyle='rgba(255,255,255,.55)'; d.lineWidth=.07*u; d.beginPath(); for(let k=-6;k<=6;k++){ d.moveTo(nx+k*.22*u,ny-u); d.lineTo(nx+k*.22*u,bas+u); } d.stroke();
      d.strokeStyle='rgba(166,30,30,.35)'; d.lineWidth=.06*u; d.beginPath(); for(let k=0;k<14;k++){ d.moveTo(nx-2*u,ny+k*.22*u); d.lineTo(nx+2*u,ny+k*.22*u); } d.stroke(); d.restore();
    d.beginPath(); cape(d); d.strokeStyle='#a61e1e'; d.lineWidth=6; d.stroke(); d.restore(); }

  /* ---------- dehors : la maison, la fenêtre ---------- */
  /* derrière Ti Margo : le ciel (orageux → clair), l'éclair au loin, l'intérieur vu par la fenêtre */
  function cielDehors(c,T,clair){ let g=c.createLinearGradient(0,0,0,TOIT); g.addColorStop(0,mix('#3d4663','#4dabf7',clair)); g.addColorStop(1,mix('#6b7690','#d0ebff',clair)); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    const fl=T<q?Math.max(lumGF(T,.7,.95,.05,.25),lumGF(T,tOrage-.05,tOrage+.25,.05,.3)):0; if(fl>.01){ c.fillStyle=`rgba(255,255,235,${.45*fl})`; c.fillRect(0,0,1080,TOIT); eclairOE(c,800,70,280,fl); }
    if(clair>.01) arcOE(c,540,TOIT+40,520,30,{alpha:clair});
    const nc=mix('#5c6582','#ffffff',clair), nb=mix('#3d4663','#e9ecef',clair); nuageOE(c,180,120,1.2,nc,nb); nuageOE(c,620,80,1.0,nc,nb); nuageOE(c,960,170,1.1,nc,nb);
    /* l'intérieur : un mur chaud, un cadre, une lampe allumée */
    const [x,y,w,h]=FEN; g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#ffe8cc'); g.addColorStop(1,'#ffd8a8'); c.fillStyle=g; c.fillRect(x,y,w,h);
    c.save(); c.shadowColor='rgba(255,212,59,.9)'; c.shadowBlur=60; forme(c,'#fff3bf','#e67700',4,d=>{ d.moveTo(x+w-150,y+90); d.lineTo(x+w-70,y+90); d.lineTo(x+w-40,y+170); d.lineTo(x+w-180,y+170); d.closePath(); }); c.restore();
    forme(c,'#a9744f','#5c3317',4,boite(x+w-118,y+170,16,140,4)); forme(c,'#fff','#8a5530',8,boite(x+60,y+80,150,110,8)); nuageOE(c,x+135,y+140,.45,'#74c0fc'); }
  /* devant Ti Margo : la couverture, la vitre et ses gouttes, le mur, le toit, la pluie dehors */
  function maisonDevant(d,T,clair){ const [x,y,w,h]=FEN; couvertureOE(d,GRAND,y+h+60);
    d.save(); d.fillStyle='rgba(210,235,255,.12)'; d.fillRect(x,y,w,h); d.strokeStyle='rgba(255,255,255,.5)'; d.lineWidth=14; d.beginPath(); d.moveTo(x+30,y+h-40); d.lineTo(x+130,y+h-160); d.moveTo(x+w-40,y+60); d.lineTo(x+w-110,y+150); d.stroke();
    if(clair<.99){ d.globalAlpha=1-clair; GOUTTES.forEach(([u,v,s],i)=>{ const yy=y+((v*h+T*(10+i%3*6))%(h-40))+20, xx=x+u*w; forme(d,'rgba(208,235,255,.75)','#74c0fc',3,dd=>{ dd.moveTo(xx,yy-14*s); dd.quadraticCurveTo(xx+9*s,yy,xx,yy+8*s); dd.quadraticCurveTo(xx-9*s,yy,xx,yy-14*s); dd.closePath(); }); }); } d.restore();
    /* le mur jaune, percé de la fenêtre */
    d.save(); d.beginPath(); d.rect(0,TOIT,1080,1920-TOIT); d.rect(x+w,y,-w,h); d.fillStyle='#ffe3a3'; d.fill('evenodd'); d.restore();
    d.strokeStyle='rgba(201,150,60,.35)'; d.lineWidth=4; d.beginPath(); for(let yy=TOIT+60;yy<1700;yy+=60){ d.moveTo(0,yy); d.lineTo(x-10,yy); d.moveTo(x+w+10,yy); d.lineTo(1080,yy); } for(let yy=y+h+80;yy<1700;yy+=60){ d.moveTo(x-10,yy); d.lineTo(x+w+10,yy); } d.stroke();
    forme(d,null,'#ffffff',30,boite(x-15,y-15,w+30,h+30,8)); forme(d,null,'#868e96',4,boite(x-30,y-30,w+60,h+60,12)); forme(d,'#ffffff','#868e96',4,boite(x-50,y+h+10,w+100,40,10));
    /* le toit et l'herbe */ forme(d,'#c0504d','#7a1f1c',6,dd=>{ dd.moveTo(-60,TOIT+10); dd.lineTo(540,300); dd.lineTo(1140,TOIT+10); dd.closePath(); }); d.strokeStyle='rgba(122,31,28,.4)'; d.lineWidth=5; d.beginPath(); for(let k=1;k<6;k++){ const yy=300+k*(TOIT-300)/6; d.moveTo(540-(yy-300)*2.3,yy); d.lineTo(540+(yy-300)*2.3,yy); } d.stroke();
    let g=d.createLinearGradient(0,1700,0,1920); g.addColorStop(0,'#69b34c'); g.addColorStop(1,'#4c8f33'); d.fillStyle=g; d.fillRect(0,1700,1080,220); for(const [bx,k] of [[90,1],[990,1.1]]) nuageOE(d,bx,1690,.7*k,'#40c057','#2b8a3e');
    /* la pluie dehors : jamais sur la vitre */
    if(clair<.99){ d.save(); d.globalAlpha=1-clair; d.beginPath(); d.rect(0,0,1080,1920); d.rect(x+w+16,y-16,-w-32,h+32); d.clip('evenodd'); d.strokeStyle='rgba(165,216,255,.85)'; d.lineWidth=5; d.lineCap='round';
      for(let k=0;k<90;k++){ const hh=Math.sin(k*12.9898)*43758.5453, xx=(hh-Math.floor(hh))*1100-10, yy=((k*251.7+T*1100)%2040)-80; d.beginPath(); d.moveTo(xx,yy); d.lineTo(xx-10,yy+44); d.stroke(); } d.restore(); } }
  /* les gouttes sur la vitre : [u, v, taille], jamais devant son visage (le milieu de la fenêtre) */
  const GOUTTES=[[.07,.1,1],[.13,.55,.8],[.06,.8,1.1],[.22,.3,.7],[.9,.15,1],[.85,.45,.8],[.93,.7,1.1],[.78,.85,.9],[.18,.92,.8],[.82,.05,.7],[.3,.05,.8],[.7,.95,.9]];

  /* ---------- dedans : la question et la réponse ---------- */
  const DEDANS=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1180); g.addColorStop(0,'#fff0d9'); g.addColorStop(1,'#ffe0b8'); c.fillStyle=g; c.fillRect(0,0,1080,1180);
    c.fillStyle='#e8b98a'; c.fillRect(0,1060,1080,120); c.fillStyle='#c98f5c'; c.fillRect(0,1052,1080,10);
    g=c.createLinearGradient(0,1180,0,1920); g.addColorStop(0,'#c98f5c'); g.addColorStop(1,'#e0ae7d'); c.fillStyle=g; c.fillRect(0,1180,1080,740); c.strokeStyle='rgba(120,70,30,.3)'; c.lineWidth=4; c.beginPath(); for(const yy of [1260,1380,1540,1740]){ c.moveTo(0,yy); c.lineTo(1080,yy); } c.stroke();
    forme(c,'#ffc078','#d9480f',5,ell(330,1600,260,70)); forme(c,null,'rgba(255,255,255,.6)',6,ell(330,1600,220,52)); },true);
  const GRAND={x:540,sol:1600,ech:230,ry:-.1}, PETIT={x:180,sol:1650,ech:150,ry:.14};
  const PT=[0,1,2].map(i=>({type:'disque',x:SX[i]+48,y:PY+48+53.2,t:0})), OP={dirs:[-PI/2,-PI/2,-PI/2],r:40,ep:4};
  /* l'état des tableaux pendant la réponse */
  function etats(T,enR){ if(!enR) return [{},{},{}];
    const fl=lumGF(T,tFlash-.08,tFlash+.12,.06,.3), eclat=1+.6*fl-passe(T,tFlash+.35,tFlash+.6);
    return [{stop:tStopPluie,plocs:tPlocs,eclaircie:passe(T,tStopPluie+.5,tStopPluie+1.6)},{brille:lumGF(T,tArcR-.1,1e9,.5)},{flash:fl,eclat:Math.max(0,eclat)}]; }
  function dedans(c,T){ DEDANS(c); const enR=T>=r, E=etats(T,enR);
    const L=enR?[lumGF(T,tPluieR-.1,tArcR-.4),lumGF(T,tArcR-.1,1e9),lumGF(T,tEclR-.1,tPluieR-.6)]:noms.map(t=>lumGF(T,t,t+1.05));
    [0,1,2].forEach(i=>tableauOE(c,i,T,E[i],{lueur:L[i]})); K.pastilles(c,T,0,PT,OP); }

  /* ---------- le film ---------- */
  const clair=T=>T>=finR?1:0;
  function dessiner(T){ const c=K.fond;
    if(T<q||T>=finR){ const k=clair(T); cielDehors(c,T,k); devant=d=>maisonDevant(d,T,k); }
    else { dedans(c,T); devant=d=>couvertureOE(d,PETIT,PETIT.sol+30); } }

  /* la carte : les mêmes dessins */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=[0,1,2].map(i=>puce('oeA'+i,d=>{ d.save(); d.translate(12,4); cielOE(d,i,306,178,.37,{}); d.restore(); forme(d,null,'#8a5530',5,boite(12,4,306,178,18)); }));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : les trois ciels, sans rien allumer */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.fillStyle='#ffe8cc'; c.fillRect(0,0,1000,560);
    [0,1,2].forEach(i=>{ const x=24+i*328; forme(c,'#8a5530','#4d2c12',6,boite(x-8,32,304,496,24)); c.save(); c.translate(x,40); cielOE(c,i,288,480,.37,{}); c.restore(); }); }
  miniShortGS(outils,q-.3,`Le plus court${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const plein=T=>T>=finR||T<q?GRAND:PETIT;
  /* ses mains tiennent la couverture devant la poitrine (sauf la main qui salue ou qui réfléchit) */
  const poing=(P,s)=>{ const M=s<0?P.mg:P.md, Cc=s<0?P.cg:P.cd; M.set(s*.24,2.0,.55); Cc.set(s*.5,1.7,.3); if(s>0) P.gesteD='poing'; };
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
    geste:(P,T,g)=>{ if(T<acc+1.4){ g.salut(T-acc,1.4); return true; }
      if(T<q){ poing(P,1); if(T>=tRegarde-.2){ P.regX=-.32; P.regY=.1; P.tetX=-.08; } if(T>=tOh-.1&&T<tOrage+.6){ P.paupiere=-1.25; P.jaw=Math.max(P.jaw,.5); } return true; }
      if(T<r&&T>=tFerme-.1&&T<tImag+.9){ g.reflechit(); P.cd.set(.55,1.75,.4); P.paupiere=1.5; return true; }
      if(T<r){ g.reflechit(); P.cd.set(.55,1.75,.4); return true; }
      if(T>=finR&&T<f){ poing(P,1); P.regX=-.3; return true; } return false; }});
  return { clips,FIN,titre:"L'orage d'été",ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(!window.MINI) poing(P,-1); if(window.MINI) scene.taille=.485; } };
};
