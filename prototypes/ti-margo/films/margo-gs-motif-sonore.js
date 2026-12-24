/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 58 : « La musique de la forêt » (notion « Les motifs », micro gs_motif_sonore), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 58). Voix : manim/voix/margo-gs-motif-sonore-short.json.
   Tout le film en PLEIN ÉCRAN : une forêt au matin ; un grand arbre à gauche, une longue branche qui part vers la droite ; un tronc couché au sol.
   Le pic-vert (vert, calotte rouge) est agrippé au tronc : à chaque « toc », il se penche et son bec touche l'écorce (des copeaux sautent, le tronc s'allume).
   Le coucou (gris, ventre rayé) est posé sur la branche : à chaque « coucou » chanté, il lève la tête et ouvre le bec ; il s'allume.
   Ti Margo est seul avec les oiseaux : « Chut… » le doigt sur la bouche, puis « Écoute » la main à l'oreille.
   Question : trois cartes posées debout sur le tronc couché : A jaune (pic-vert, pic-vert, coucou), B rose (pic-vert, coucou, coucou), C bleue (pic-vert, coucou) → A.
   Les vrais bruits seront ajoutés au montage : rien côté son. Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['motif-sonore']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.665,'01-question':22.455,'01b-reponse':20.505,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tChut=m0('Chut'), tEcoute=m0('Écoute'), tForet=m0('forêt'), tPic0=m0('pic-vert'), tTronc0=m0('tronc'), tToc0=m0('toc'), tCouN0=m0('coucou'), tCou0=m0('coucou',2);
  const mq=m('01-question'), QS=[mq('Toc'),mq('toc',2),mq('coucou'),mq('Toc',3),mq('toc',4),mq('coucou',2)], tCarte=mq('carte'), noms=[mq('jaune'),mq('rose'),mq('bleue')];
  const mr=m('01b-reponse'), RT=[mr('Toc'),mr('Toc',2)], tPicR=mr('pic-vert'), tPicR2=mr('pic-vert',2), tCouR=mr('Coucou'), tCouNR=mr('coucou',2), tJauneR=mr('jaune'), tRoseR=mr('rose'), tCouB=mr('coucou',3), tDeuxF=mr('fois'),
    tBleueR=mr('bleue'), tPicC=mr('pic-vert',3), tSeule=mr('seule'), tFoisC=mr('fois',2), tMerci=mr('Merci');
  const finTitre=tChut-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=tMerci-.25;
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const arrive=(T,t)=>{ if(T<t) return 0; const u=Math.min(1,(T-t)/.3); return u<1?douxE(u)*(1+.2*Math.sin(PI*u)):1; };

  /* ---------- les sons : chaque « toc » = le pic-vert tape ; chaque « coucou » chanté = le coucou chante ---------- */
  const TOCS=[tToc0,...QS.filter((_,i)=>i!==2&&i!==5),...RT], CHANTS=[tCou0,QS[2],QS[5],tCouR];
  /* le pic-vert : 0 = au repos, -1 = penché en arrière (il prend son élan), 1 = le bec touche l'écorce */
  const coupPV=T=>{ let b=null; for(const t of TOCS){ const d=T-t; if(d>-.42&&d<.3&&(b===null||Math.abs(d)<Math.abs(b))) b=d; } if(b===null) return 0;
    if(b<-.2) return -douxE((b+.42)/.22); if(b<0){ const v=(b+.2)/.2; return -1+2*v*v; } return mel(1,0,douxE(b/.3)); };
  const chant=T=>{ let v=0; for(const t of CHANTS){ const d=T-t; if(d>-.25&&d<.75) v=Math.max(v,d<0?douxE((d+.25)/.25):1-douxE(Math.max(0,d-.35)/.4)); } return v; };
  const vibre=(T,L,d=.5)=>{ let v=0; for(const t of L){ const e=T-t; if(e>=0&&e<d) v=Math.max(v,1-e/d); } return v; };
  const allume=(T,L)=>{ let v=0; for(const t of L) v=Math.max(v,lumGF(T,t,t+.45,.12,.25)); return v; };

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe SF) ---------- */
  function toileSvgSF(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
    const pt=(x,y)=>`${n(x)} ${n(y)}`, mul=(a,b,e,g,h,i)=>{ const [A,B,C,D,E,F]=M; M=[A*a+C*b,B*a+D*b,A*e+C*g,B*e+D*g,A*h+C*i+E,B*h+D*i+F]; };
    const o={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',globalAlpha:1,
      save(){ S.push([M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]); }, restore(){ [M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]=S.pop(); },
      translate(x,y){ mul(1,0,0,1,x,y); }, scale(x,y){ mul(x,0,0,y,0,0); }, rotate(a){ const c=Math.cos(a), s=Math.sin(a); mul(c,s,-s,c,0,0); }, setLineDash(v){ tiret=v.join(' '); },
      beginPath(){ d=''; }, closePath(){ d+='Z'; }, moveTo(x,y){ d+='M'+pt(x,y); }, lineTo(x,y){ d+=(d?'L':'M')+pt(x,y); }, quadraticCurveTo(a,b,x,y){ d+=`Q${pt(a,b)} ${pt(x,y)}`; }, bezierCurveTo(a,b,e,g,x,y){ d+=`C${pt(a,b)} ${pt(e,g)} ${pt(x,y)}`; },
      ellipse(x,y,a,b,r,t0,t1){ const q=t=>[x+a*Math.cos(t)*Math.cos(r)-b*Math.sin(t)*Math.sin(r),y+a*Math.cos(t)*Math.sin(r)+b*Math.sin(t)*Math.cos(r)], D=Math.min(2*PI,t1-t0), k=Math.max(1,Math.ceil(D/2)); d+=(d?'L':'M')+pt(...q(t0)); for(let i=1;i<=k;i++) d+=`A${n(a)} ${n(b)} ${n(r*180/PI)} 0 1 ${pt(...q(t0+D*i/k))}`; if(D>=2*PI-.001) d+='Z'; },
      arc(x,y,r,t0,t1){ o.ellipse(x,y,r,r,0,t0,t1); }, rect(x,y,w,h){ d+=`M${pt(x,y)}h${n(w)}v${n(h)}h${n(-w)}Z`; },
      roundRect(x,y,w,h,r){ const [a,b,e,g]=(Array.isArray(r)?r:[r,r,r,r]).map(v=>Math.min(v,w/2,h/2)), A=(q,x,y)=>`A${n(q)} ${n(q)} 0 0 1 ${pt(x,y)}`; d+=`M${pt(x+a,y)}L${pt(x+w-b,y)}${A(b,x+w,y+b)}L${pt(x+w,y+h-e)}${A(e,x+w-e,y+h)}L${pt(x+g,y+h)}${A(g,x,y+h-g)}L${pt(x,y+a)}${A(a,x+a,y)}Z`; },
      att(){ return `transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"${o.globalAlpha<1?` opacity="${n(o.globalAlpha)}"`:''}`; },
      fill(){ P.push(`<path d="${d}" fill="${o.fillStyle}" ${o.att()}/>`); }, stroke(){ P.push(`<path d="${d}" fill="none" stroke="${o.strokeStyle}" stroke-width="${n(o.lineWidth)}" stroke-linecap="${o.lineCap}" stroke-linejoin="${o.lineJoin}"${tiret?` stroke-dasharray="${tiret}"`:''} ${o.att()}/>`); },
      fillRect(x,y,w,h){ const g=d; d=''; o.rect(x,y,w,h); o.fill(); d=g; }, svg:()=>P.join('') }; return o; }

  function lueurSF(c,x,y,rx,ry,l){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.3,0,0,1); g.addColorStop(0,'rgba(255,224,102,.95)'); g.addColorStop(.6,'rgba(255,190,40,.55)'); g.addColorStop(1,'rgba(255,170,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,2*PI); c.fill(); c.restore(); }
  function paleSF(c,x,y,w,h,l,r=26){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l)*.95; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.95)'; c.lineWidth=12; c.beginPath(); c.roundRect(x-w/2-8,y-h/2-8,w+16,h+16,r); c.stroke(); c.restore(); }

  /* ---------- LE PIC-VERT, de profil, tourné vers la gauche, agrippé à l'écorce ----------
     (x, y) = ses pattes, contre l'écorce (l'écorce est la verticale x) ; p = son coup (-1 en arrière, 0 repos, 1 le bec touche l'écorce) ; salut = il fait une petite révérence */
  const PV_REPOS=.08, PV_TOUCHE=-.34;
  function picvertSF(c,x,y,s,{p=0,l=0,salut=0}={}){ const a=p>=0?mel(PV_REPOS,PV_TOUCHE,p):mel(PV_REPOS,.3,-p);
    if(l>.02) lueurSF(c,x+44*s,y-70*s,95*s,130*s,l);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    /* la queue raide, appuyée sur l'écorce */ c.fillStyle='#2b5d0e'; c.strokeStyle='#1a3a08'; c.lineWidth=4; c.beginPath(); c.moveTo(4,4); c.lineTo(22,0); c.lineTo(14,70); c.lineTo(2,66); c.closePath(); c.fill(); c.stroke();
    /* les pattes qui serrent l'écorce */ c.strokeStyle='#868e96'; c.lineWidth=5; for(const dy of [-6,6]){ c.beginPath(); c.moveTo(16,dy-6); c.lineTo(2,dy); c.lineTo(-2,dy+6); c.stroke(); }
    c.save(); c.translate(8,-2); c.rotate(a+salut*.35);
    /* le corps : dos vert, ventre vert pâle, croupion jaune */ c.fillStyle='#6a9b2a'; c.strokeStyle='#2b5d0e'; c.lineWidth=5; c.beginPath(); c.ellipse(26,-46,30,54,.18,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#d8e8a8'; c.beginPath(); c.ellipse(14,-40,14,40,.18,0,2*PI); c.fill(); c.fillStyle='#d4e157'; c.beginPath(); c.ellipse(34,-8,14,12,0,0,2*PI); c.fill();
    c.fillStyle='#4e7d1c'; c.beginPath(); c.ellipse(36,-48,17,40,.22,0,2*PI); c.fill(); c.strokeStyle='#2b5d0e'; c.lineWidth=3; for(const v of [-62,-46,-30]){ c.beginPath(); c.moveTo(30,v); c.lineTo(46,v+8); c.stroke(); }
    /* la tête : calotte rouge, masque noir, œil clair, long bec gris */ const hx=26, hy=-106;
    c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(hx-20,hy-6); c.lineTo(hx-58,hy+4); c.lineTo(hx-20,hy+8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#6a9b2a'; c.strokeStyle='#2b5d0e'; c.lineWidth=5; c.beginPath(); c.arc(hx,hy,26,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(hx,hy,26,PI*1.02,PI*2.15); c.quadraticCurveTo(hx+4,hy-8,hx-25,hy-4); c.closePath(); c.fill(); c.strokeStyle='#2b5d0e'; c.lineWidth=5; c.beginPath(); c.arc(hx,hy,26,0,2*PI); c.stroke();
    c.fillStyle='#1b1b1b'; c.beginPath(); c.ellipse(hx-8,hy+2,15,9,-.2,0,2*PI); c.fill(); c.beginPath(); c.moveTo(hx-20,hy+10); c.lineTo(hx-2,hy+18); c.lineTo(hx-16,hy+20); c.closePath(); c.fill();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(hx-8,hy+1,7,0,2*PI); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(hx-10,hy+1,3.5,0,2*PI); c.fill();
    c.restore(); c.restore(); }
  /* où est la pointe du bec, pour un coup p (à l'écorce quand p = 1) */
  const becPV=(x,y,s,p)=>{ const a=p>=0?mel(PV_REPOS,PV_TOUCHE,p):mel(PV_REPOS,.3,-p), bx=26-58, by=-106+4, co=Math.cos(a), si=Math.sin(a); return [x+s*(8+bx*co-by*si),y+s*(-2+bx*si+by*co)]; };
  /* ---------- LE COUCOU, de profil, tourné vers la gauche, posé sur la branche ----------
     (x, y) = ses pattes sur la branche ; ch = il chante (0 → 1 : tête levée, bec ouvert) ; salut = il se penche en avant */
  function coucouSF(c,x,y,s,{ch=0,l=0,salut=0}={}){ if(l>.02) lueurSF(c,x+6*s,y-58*s,140*s,95*s,l);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.rotate(-salut*.3+ch*.06);
    /* la longue queue, avec des points blancs */ c.save(); c.translate(36,-30); c.rotate(.95-ch*.12); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-9); c.lineTo(96,-13); c.quadraticCurveTo(106,0,96,13); c.lineTo(0,9); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#fff'; for(const u of [30,54,78]){ c.beginPath(); c.arc(u,-5,3.5,0,2*PI); c.arc(u,5,3.5,0,2*PI); c.fill(); } c.restore();
    /* les pattes jaunes qui serrent la branche */ c.strokeStyle='#f59f00'; c.lineWidth=5; for(const dx of [-8,8]){ c.beginPath(); c.moveTo(dx,-18); c.lineTo(dx,0); c.moveTo(dx-8,2); c.lineTo(dx+8,2); c.stroke(); }
    /* le corps : dos gris, ventre blanc rayé de gris */ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.ellipse(6,-44,50,30,-.18,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-4,-34,34,18,-.18,0,2*PI); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=3; for(const u of [-26,-14,-2,10,22]){ c.beginPath(); c.moveTo(u-4,-46+Math.abs(u)*.1); c.lineTo(u+4,-26+Math.abs(u)*.1); c.stroke(); }
    c.fillStyle='#5c636a'; c.beginPath(); c.ellipse(20,-52,34,16,-.18,0,2*PI); c.fill();
    /* la tête : elle se lève quand il chante ; le bec s'ouvre */ c.save(); c.translate(-30,-62); c.rotate(-ch*.4);
    const ob=ch*.42; c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-26,-8); c.lineTo(-52,-8-ob*20); c.lineTo(-26,0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-26,0); c.lineTo(-50,4+ob*20); c.lineTo(-26,6); c.closePath(); c.fill();
    c.fillStyle='#f59f00'; c.beginPath(); c.arc(-26,-1,5,0,2*PI); c.fill();
    c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(-4,-6,24,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.strokeStyle='#b07c00'; c.lineWidth=2; c.beginPath(); c.arc(-12,-10,8,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#111'; c.beginPath(); c.arc(-13,-10,4,0,2*PI); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-11.5,-11.5,1.5,0,2*PI); c.fill();
    c.restore(); c.restore(); }
  /* les dessins des cartes : le même oiseau, sur un morceau d'écorce (pic-vert) ou de branche (coucou) ; (x, y) = le milieu, sz = la place */
  function dessinSF(c,k,x,y,sz,{l=0}={}){ const s=sz/230;
    if(k==='P'){ if(l>.02) lueurSF(c,x,y,sz*.48,sz*.56,l); c.save(); c.fillStyle='#8b5a2b'; c.strokeStyle='#4a2c14'; c.lineWidth=Math.max(2,4*s*1.6); c.beginPath(); c.roundRect(x-sz*.36,y-sz*.46,sz*.2,sz*.92,sz*.04); c.fill(); c.stroke(); c.restore(); picvertSF(c,x-sz*.16,y+sz*.18,s*1.55); }
    else { if(l>.02) lueurSF(c,x,y,sz*.56,sz*.46,l); c.save(); c.fillStyle='#8b5a2b'; c.strokeStyle='#4a2c14'; c.lineWidth=Math.max(2,4*s*1.6); c.beginPath(); c.roundRect(x-sz*.48,y+sz*.2,sz*.96,sz*.12,sz*.05); c.fill(); c.stroke(); c.restore(); coucouSF(c,x-sz*.07,y+sz*.2,s*1.25); } }
  /* une carte de couleur : les dessins en ligne, à leur place (la bleue n'en a que deux) */
  const CARTES=[['jaune',['P','P','C']],['rose',['P','C','C']],['bleue',['P','C']]];
  const COUL_C={jaune:['#fff9db','#f5b400'],rose:['#fff0f6','#e64980'],bleue:['#e7f5ff','#1c7ed6']};
  function carteSF(c,i,x,y,w,h,{l=0,pale=0,sec=0,L=()=>0,Lp=()=>0,z=1}={}){ if(z<=0) return; const [co,D]=CARTES[i], [fo,bo]=COUL_C[co]; c.save(); c.translate(x+sec,y); c.scale(z,z);
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=18; c.beginPath(); c.roundRect(-w/2-8,-h/2-8,w+16,h+16,32); c.stroke(); c.restore(); }
    paleSF(c,0,0,w,h,pale,30);
    c.fillStyle=fo; c.strokeStyle=bo; c.lineWidth=13; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,26); c.fill(); c.stroke();
    const p=w/3; D.forEach((k,n)=>{ const xx=(n-1)*p, lp=Lp(n); if(lp>.02){ c.save(); c.globalAlpha*=Math.min(1,lp)*.9; c.fillStyle='rgba(116,143,252,.4)'; c.strokeStyle='rgba(76,110,245,.95)'; c.lineWidth=6; c.beginPath(); c.roundRect(xx-p*.47,-h*.44,p*.94,h*.88,18); c.fill(); c.stroke(); c.restore(); }
      dessinSF(c,k,xx,0,Math.min(p*.98,h*.86),{l:L(n)}); });
    c.restore(); }

  /* ---------- LA FORÊT au matin ---------- */
  const TX=[160,300], PV=[300,560,1.35], CO=[700,302,1.35], SOLF=900, LOG=[884,58];
  const FORET=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,SOLF); g.addColorStop(0,'#a5d8ff'); g.addColorStop(.7,'#e3f6ff'); g.addColorStop(1,'#fff4d6'); c.fillStyle=g; c.fillRect(0,0,1080,SOLF+20);
    /* des arbres au loin, pâles */ for(const [x,w] of [[470,60],[620,44],[860,70],[1010,50]]){ c.fillStyle='#b5c9a8'; c.fillRect(x-w/2,120,w,SOLF-110); c.fillStyle='#9fbf8a'; c.beginPath(); c.ellipse(x,110,w*2.6,120,0,0,2*PI); c.fill(); }
    /* le feuillage, tout en haut */ c.fillStyle='#4f9a3a'; for(let x=-40;x<1120;x+=110){ c.beginPath(); c.ellipse(x,10+((x/110)%2?18:0),110,90,0,0,2*PI); c.fill(); } c.fillStyle='#6cbf4f'; for(let x=10;x<1120;x+=130){ c.beginPath(); c.ellipse(x,-6,80,64,0,0,2*PI); c.fill(); }
    /* les rayons du matin */ c.fillStyle='rgba(255,255,220,.25)'; for(const x of [560,760,940]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+60,0); c.lineTo(x-120,SOLF); c.lineTo(x-230,SOLF); c.closePath(); c.fill(); }
    /* le sol de la forêt */ g=c.createLinearGradient(0,SOLF,0,1920); g.addColorStop(0,'#8cc265'); g.addColorStop(.25,'#6fa84a'); g.addColorStop(1,'#4f8a33'); c.fillStyle=g; c.fillRect(0,SOLF,1080,1020);
    c.strokeStyle='rgba(40,90,30,.35)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<70;k++){ const x=(k*157)%1080, y=SOLF+60+((k*97)%960); c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-22); c.moveTo(x,y); c.lineTo(x+7,y-20); c.stroke(); }
    /* quelques fleurs et une fougère, loin du milieu */ for(const [x,y,k] of [[80,1500,'#fff'],[980,1320,'#ffd43b'],[930,1780,'#ff8fab'],[60,1830,'#ffd43b'],[1010,1580,'#fff']]){ c.fillStyle=k; for(let a=0;a<5;a++){ c.beginPath(); c.arc(x+12*Math.cos(a*1.26),y+12*Math.sin(a*1.26),9,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); }
    /* le grand arbre : le tronc, ses racines, l'écorce */ c.fillStyle='#6b4226'; c.strokeStyle='#3b2312'; c.lineWidth=6; c.beginPath(); c.moveTo(TX[0],-20); c.lineTo(TX[0],SOLF-10); c.quadraticCurveTo(TX[0]-40,SOLF+16,TX[0]-70,SOLF+26); c.lineTo(TX[1]+70,SOLF+26); c.quadraticCurveTo(TX[1]+40,SOLF+16,TX[1],SOLF-10); c.lineTo(TX[1],-20); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(40,20,8,.45)'; c.lineWidth=5; for(const u of [.2,.42,.66,.84]){ const x=TX[0]+(TX[1]-TX[0])*u; c.beginPath(); for(let y=0;y<SOLF;y+=40) c.lineTo(x+6*Math.sin(y*.05+u*9),y); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.12)'; c.fillRect(TX[0]+14,0,22,SOLF);
    /* la longue branche, vers la droite, qui sort du cadre */ c.fillStyle='#6b4226'; c.strokeStyle='#3b2312'; c.lineWidth=6; c.beginPath(); c.moveTo(TX[1]-4,318); c.quadraticCurveTo(700,300,1100,286); c.lineTo(1100,312); c.quadraticCurveTo(700,334,TX[1]-4,372); c.closePath(); c.fill(); c.stroke();
    /* des feuilles sur la branche, loin du coucou */ for(const [x,y,a] of [[420,300,-.6],[470,322,.5],[930,282,-.5],[990,306,.6],[1050,276,-.4]]){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#51a83a'; c.strokeStyle='#2b6b1f'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-26,14,28,0,0,2*PI); c.fill(); c.stroke(); c.restore(); }
    /* le tronc couché, au fond, sur le sol */ const [ly,lh]=LOG; c.fillStyle='rgba(40,60,20,.3)'; c.beginPath(); c.ellipse(540,ly+lh+6,560,14,0,0,2*PI); c.fill();
    c.fillStyle='#8b5a2b'; c.strokeStyle='#4a2c14'; c.lineWidth=6; c.beginPath(); c.roundRect(-30,ly,1080,lh,lh/2); c.fill(); c.stroke();
    c.strokeStyle='rgba(60,30,10,.4)'; c.lineWidth=4; for(const v of [.35,.65]){ c.beginPath(); c.moveTo(0,ly+lh*v); for(let x=0;x<1040;x+=60) c.lineTo(x+30,ly+lh*v+4*Math.sin(x*.04)); c.stroke(); }
    c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(1050,ly+lh/2,16,lh/2-3,0,0,2*PI); c.fill(); c.stroke(); c.strokeStyle='#a0612b'; c.lineWidth=3; c.beginPath(); c.ellipse(1050,ly+lh/2,8,lh/4,0,0,2*PI); c.stroke(); },true);
  /* les copeaux d'écorce qui sautent quand le bec touche le tronc */
  function copeauxSF(c,T){ for(const t of TOCS){ const d=T-t; if(d<0||d>.45) continue; const [bx,by]=becPV(...PV,1); c.save(); c.globalAlpha=1-d/.45; c.fillStyle='#c08552'; c.strokeStyle='#5c3317'; c.lineWidth=2;
      for(const [vx,vy] of [[160,-260],[230,-80],[200,120]]){ const x=bx+vx*d*.9, y=by+vy*d*.9+500*d*d; c.save(); c.translate(x,y); c.rotate(d*14); c.beginPath(); c.rect(-7,-4,14,8); c.fill(); c.stroke(); c.restore(); } c.restore(); } }
  /* le bruit qui part : deux petits arcs (le tronc qui tape, le coucou qui chante) */
  function arcsSF(c,x,y,v,d=1){ if(v<=.02) return; c.save(); c.globalAlpha=v; c.strokeStyle='#e8590c'; c.lineWidth=7; c.lineCap='round'; for(const k of [0,1]){ c.beginPath(); c.arc(x,y,40+k*30+(1-v)*20,d>0?-.6:PI-.6,d>0?.6:PI+.6); c.stroke(); } c.restore(); }

  /* ---------- les cartes, debout sur le tronc couché ---------- */
  const XK=[185,540,895], KW=330, KH=176, YK=LOG[0]-KH/2-2;
  const FORMES=XK.map(x=>({type:'rectangle',x,y:YK,t:KW,r:KW/KH,a:0})), DIRS={dirs:[-PI/2,-PI/2,-PI/2],ep:6};
  function dessiner(T){ const c=K.fond; FORET(c);
    const pv=coupPV(T), ch=chant(T), enQ=T>=q&&T<finR, enR=T>=r, fin=T>=f;
    const salut=Math.max(T>=tMerci-.1&&T<f?Math.sin(PI*Math.min(1,(T-tMerci+.1)/1.4)):0,fin?passe(T,f+.1,f+.5)*.6:0);
    /* le tronc s'allume là où le bec tape */ { const [bx,by]=becPV(...PV,1), v=vibre(T,TOCS); if(v>0) lueurSF(c,bx,by,70,90,v); arcsSF(c,bx-18,by,v,-1); }
    picvertSF(c,PV[0],PV[1],PV[2],{p:pv,l:Math.max(allume(T,TOCS),lumGF(T,tPic0-.1,tTronc0+.4),enR?Math.max(lumGF(T,tPicR-.1,tPicR+.9),lumGF(T,tPicR2-.1,tPicR2+.9)):0),salut});
    copeauxSF(c,T);
    coucouSF(c,CO[0],CO[1],CO[2],{ch,l:Math.max(allume(T,CHANTS),lumGF(T,tCouN0-.1,tCouN0+.9),enR?lumGF(T,tCouNR-.1,tCouNR+.9):0),salut});
    arcsSF(c,CO[0]-100,CO[1]-120,vibre(T,CHANTS,.7),-1);
    if(enQ){ const tl=K.Qs[0][2], tA=K.Qs[0][3], z=arrive(T,tCarte-.3), al=enR?1-passe(T,finR-.1,finR+.3):1;
      c.save(); c.globalAlpha=al;
      if(!enR) XK.forEach((x,i)=>carteSF(c,i,x,YK,KW,KH,{z,l:lumGF(T,noms[i]-.1,noms[i]+1.1)}));
      else { carteSF(c,0,XK[0],YK,KW,KH,{l:Math.max(lumGF(T,tA,tA+1.3),lumGF(T,tJauneR-.1,tJauneR+1.4)),L:n=>n===0?lumGF(T,RT[0]-.1,tPicR+1):n===1?lumGF(T,RT[1]-.1,tPicR2+1):lumGF(T,tCouR-.1,tCouNR+1)});
        carteSF(c,1,XK[1],YK,KW,KH,{pale:lumGF(T,tRoseR-.1,tDeuxF+1),Lp:n=>n>0?lumGF(T,tCouB-.1,tDeuxF+1):0});
        carteSF(c,2,XK[2],YK,KW,KH,{pale:lumGF(T,tBleueR-.1,tFoisC+1),Lp:n=>n===0?lumGF(T,tPicC-.1,tFoisC+1):0,sec:secoue(T,tSeule)}); }
      c.restore(); K.pastilles(c,T,0,FORMES,DIRS); } }

  /* ---------- Ti Margo ---------- */
  const GRAND={x:600,sol:1720,ech:205,ry:-.1}, PETIT={x:170,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=q&&T<finR?PETIT:GRAND;
  const POING=GESTES.poing, MAIN_PLATE={d:[.05,.03,.03,.05],pz:-1.0,px:0,ppos:[-.13,-.01,.03]};
  /* la main gauche, ouverte, derrière l'oreille : « écoute » */
  function oreilleTM(P){ GESTES.poing=MAIN_PLATE; P.mg.set(-.95,2.6,.0); P.cg.set(-1.04,2.36,.05); P.tetZ=-.12; P.regX=.1; }
  /* pendant la question : il attend, les deux poings joints devant le ventre, loin du visage (bouche ouverte comprise) — plus de poing au menton */
  function attendTM(P,T){ P.gesteD='poing'; P.md.set(.17,1.62,.8); P.mg.set(-.17,1.62,.8); P.cd.set(.62,1.86,.34); P.cg.set(-.62,1.86,.34); P.tetZ=.06; P.tetY=Math.sin(T*1.3)*.06; P.qSway=Math.sin(T*2.4)*.25; }
  /* « Merci pour le concert ! » : il applaudit */
  function applaudit(P,T){ const u=Math.abs(Math.sin((T-tMerci)*7)), x=.13+.4*u; GESTES.poing=MAIN_PLATE; P.gesteD='ouverte'; P.md.set(x,1.72,.9); P.mg.set(-x,1.72,.9); P.cd.set(.74,1.66,.36); P.cg.set(-.74,1.66,.36); P.jaw=.6; P.paupiere=-1.15; }

  const svg=i=>{ const c=toileSvgSF(); carteSF(c,i,0,0,436,178); return `<svg width="450" height="186" viewBox="-225 -93 450 186" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR,choix:[0,1,2].map(i=>[svg(i),noms[i]])});
  /* la miniature : le grand arbre et son pic-vert, la branche et son coucou ; rien ne donne la réponse */
  const cm=toileSvgSF(); cm.fillStyle='#6b4226'; cm.strokeStyle='#3b2312'; cm.lineWidth=6; cm.beginPath(); cm.rect(150,-20,120,600); cm.fill(); cm.stroke();
  cm.beginPath(); cm.moveTo(266,220); cm.quadraticCurveTo(620,206,1020,196); cm.lineTo(1020,226); cm.quadraticCurveTo(620,236,266,270); cm.closePath(); cm.fill(); cm.stroke();
  picvertSF(cm,270,450,1.4); coucouSF(cm,640,216,1.55);
  miniShortGS(outils,q-.3,`Chut, écoute${NBSP}!`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="cielSF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d8ff"/><stop offset="1" stop-color="#fff4d6"/></linearGradient><clipPath id="cadreSF"><rect width="1000" height="560" rx="40"/></clipPath></defs><g clip-path="url(#cadreSF)"><rect width="1000" height="560" fill="url(#cielSF)"/>${cm.svg()}</g></svg>`);
  const J=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
    geste:(P,T,g)=>{ GESTES.poing=POING; if(window.MINI) return false; if(T>=f) return false;
      if(T>=tMerci-.1){ applaudit(P,T); return true; }
      if(T<q){ if(T<tChut-.25) return false;
        if(T<tEcoute-.2){ P.gesteD='index'; P.md.set(.04,2.55,1.0); P.cd.set(.42,1.98,.55); P.jaw=.06; return true; }
        oreilleTM(P); if(T>=tPic0-.2&&T<tToc0+.6){ g.montre(); } else { g.ouvre(); } P.paupiere=-1.15; return true; }
      if(T<r){ attendTM(P,T); return true; }
      return false; }});
  return { clips,FIN,titre:'La musique de la forêt',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ GESTES.poing=POING; J(P,T,cam); } };
};
