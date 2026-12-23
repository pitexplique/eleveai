/* MOYENNE SECTION, SHORT 44 « Le hérisson en boule » (ms_solide_roule), 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §44.
   Un jardin : un petit plateau d'herbe en haut, une pente qui descend vers nous, la pelouse en bas. Un grand hérisson marche sur le plateau ;
   une feuille tombe derrière lui, il a peur, se met en boule et, « hop », roule en bas de la pente.
   Question : balle à gauche, orange au milieu, DÉ à droite, sur le plateau → lequel ne roule pas ? le dé. 12 s de silence.
   Réponse : la balle et l'orange roulent en bas, à côté du hérisson ; le dé reste. Ti Margo seul. Fin « C'est fini. À bientôt ! ». */
FILMS['solide-roule']=function(outils){
  const PI=Math.PI, Y_HAUT=700, Y_CRETE=720, Y_BAS=960, Y_FOND=540;   /* le plateau (où l'on pose), son bord, la pelouse du bas */
  const SH=1.3, RB=110, RO=105, TD=190;                            /* le hérisson ; la balle, l'orange, le dé */
  const XQ=[265,560,900];                                          /* les trois places de la question */
  const DUR={'00-accroche':10.355,'01-question':10.101,'01b-reponse':10.288,'02-fin':3.484};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tHer=m0('herisson'), tPeur=m0('peur'), tBoule=m0('boule'), tHop=m0('hop'), tRoule0=m0('roule'), tHerbe=m0('lherbe');
  const mq=m('01-question'), tObjets=mq('objets'), tRoulent=mq('roulent'), tHerQ=mq('herisson'), tPas=mq('pas'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tBalleR=mr('balle'), tOrangeR=mr('lorange'), tRondes=mr('rondes'), tRoulentR=mr('roulent'), tDe=mr('de'), tFaces=mr('faces'), tPlates=mr('plates'), tPasR=mr('pas');
  const tBye=m('02-fin')('bientot');
  const lerp=(a,b,u)=>a+(b-a)*u, passe=(T,a,b)=>douxE(entreE(T,a,b));

  /* ---------- le jardin ---------- */
  function decor(c){ const g=c.createLinearGradient(0,0,0,Y_FOND); g.addColorStop(0,'#8fd0ff'); g.addColorStop(1,'#e3f4ff'); c.fillStyle=g; c.fillRect(0,0,1080,Y_FOND);
    nuageMS(c,240,300,.55); nuageMS(c,900,250,.45);
    /* la haie au fond, deux arbres ronds aux bords */
    for(const [x,s] of [[70,1],[1010,.9]]){ c.fillStyle='#7a4e2a'; c.fillRect(x-18*s,380,36*s,170); c.fillStyle='#3f8f33'; for(const [dx,dy,rr] of [[0,-40,110],[-70,20,80],[70,20,80],[0,60,90]]){ c.beginPath(); c.arc(x+dx*s,390+dy*s,rr*s,0,7); c.fill(); } }
    c.fillStyle='#4f9a3a'; for(let x=-20;x<1120;x+=70){ c.beginPath(); c.arc(x,Y_FOND-4,44,PI,0); c.fill(); } c.fillRect(0,Y_FOND-8,1080,14);
    /* le plateau */
    const p=c.createLinearGradient(0,Y_FOND,0,Y_CRETE); p.addColorStop(0,'#b5e27e'); p.addColorStop(1,'#a3d867'); c.fillStyle=p; c.fillRect(0,Y_FOND,1080,Y_CRETE-Y_FOND);
    /* la pente, plus foncée, qui descend vers nous ; bandes de tonte */
    const s=c.createLinearGradient(0,Y_CRETE,0,Y_BAS); s.addColorStop(0,'#7cc243'); s.addColorStop(1,'#64a832'); c.fillStyle=s; c.fillRect(0,Y_CRETE,1080,Y_BAS-Y_CRETE);
    c.fillStyle='rgba(255,255,255,.07)'; for(let k=0;k<6;k++){ const x0=k*200-40; c.beginPath(); c.moveTo(x0,Y_CRETE); c.lineTo(x0+100,Y_CRETE); c.lineTo(x0+100+(x0+50-540)*.12,Y_BAS); c.lineTo(x0+(x0+50-540)*.12,Y_BAS); c.closePath(); c.fill(); }
    c.strokeStyle='#4f8f2a'; c.lineWidth=6; c.beginPath(); c.moveTo(0,Y_CRETE); c.lineTo(1080,Y_CRETE); c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; c.beginPath(); c.moveTo(0,Y_CRETE-6); c.lineTo(1080,Y_CRETE-6); c.stroke();
    /* la pelouse du bas */
    const b=c.createLinearGradient(0,Y_BAS,0,1920); b.addColorStop(0,'#9bd46c'); b.addColorStop(1,'#7fbf52'); c.fillStyle=b; c.fillRect(0,Y_BAS,1080,1920-Y_BAS);
    c.strokeStyle='#5c9a34'; c.lineWidth=5; c.beginPath(); c.moveTo(0,Y_BAS); c.lineTo(1080,Y_BAS); c.stroke();
    /* touffes et fleurs */
    c.lineCap='round'; for(const [x,y] of [[60,1200],[1000,1150],[120,1500],[960,1480],[40,1760],[1040,1800],[300,600],[760,580],[960,640],[90,660]]){ c.strokeStyle='#5c9a34'; c.lineWidth=5; for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(a)*22,y-26); c.stroke(); } }
    for(const [x,y,k] of [[150,1300,'#fff'],[930,1320,'#ffd43b'],[90,1640,'#ffd43b'],[990,1650,'#fff']]){ c.fillStyle=k; for(let i=0;i<5;i++){ const a=i*2*PI/5; c.beginPath(); c.arc(x+Math.cos(a)*11,y+Math.sin(a)*11,9,0,7); c.fill(); } c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); } }

  /* ---------- les outils de dessin (suffixe 44) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI);

  /* le hérisson, de côté, le nez vers la droite (sens = −1 : vers la gauche) ; boule = 0 → 1 (il se roule en boule) ;
     rot = l'angle de la boule qui roule ; visage = 0 : la boule bien fermée (le petit visage caché pendant qu'il roule) */
  function herisson44(c,x,y,s,T,{sens=1,boule=0,lum=0,renifle=0,pas=0,rot=0,visage=1}={}){ c.save(); c.translate(x,y); c.scale(s*sens,s); c.lineJoin='round';
    const b=Math.min(1,Math.max(0,boule)), h=renifle*2.5*Math.sin(T*17), RB2=lerp(40,62,b);
    if(lum>0) lueurMS(c,10*(1-b),-RB2-28*b-34*(1-b),170*(1-b)+110*b,120*(1-b)+110*b,lum);
    const manteau=(cx,cy,rx,ry,a0,a1,n,L)=>{ c.beginPath(); for(let i=0;i<=n;i++){ const u=a0+(a1-a0)*i/n, um=a0+(a1-a0)*(i+.5)/n, bx=cx+rx*Math.cos(u), by=cy+ry*Math.sin(u); i?c.lineTo(bx,by):c.moveTo(bx,by); if(i<n){ const tx=cx+(rx+L)*Math.cos(um), ty=cy+(ry+L)*Math.sin(um); c.lineTo(tx,ty); } } };
    if(b<1){ c.save(); c.globalAlpha*=1-b;
      for(const [u,k] of [[-58,0],[-22,1],[34,0],[66,1]]){ const v=pas*7*Math.sin(T*12+k*PI); forme(c,'#6b4423','#3b2310',3,ell(u+v,-6,14,8)); }
      forme(c,'#d9b48a','#5c3a1e',4,ell(4,-46,98,42));
      manteau(-6,-52,90,50,PI*.92,PI*1.86,17,40); c.lineTo(58,-30); c.quadraticCurveTo(0,-16,-92,-38); c.closePath(); c.fillStyle='#6b4423'; c.fill(); c.strokeStyle='#3b2310'; c.lineWidth=4; c.stroke();
      manteau(-8,-50,66,32,PI*1.0,PI*1.8,12,26); c.strokeStyle='#a0703f'; c.lineWidth=4; c.stroke();
      forme(c,'#e8c9a0','#7a5230',4,d=>{ d.moveTo(42,-100); d.bezierCurveTo(82,-96,118,-66,140+h,-46); d.quadraticCurveTo(120,-26,72,-22); d.quadraticCurveTo(38,-24,30,-50); d.quadraticCurveTo(28,-86,42,-100); d.closePath(); });
      forme(c,'#e8c9a0','#7a5230',3.5,ell(52,-96,12,11)); forme(c,'#d9a3a3',null,0,ell(52,-96,6,5.5)); forme(c,'#1b120b',null,0,ell(142+h,-46,10,9)); forme(c,'#fff',null,0,ell(139+h,-50,3));
      forme(c,'#1b120b',null,0,ell(88,-66,7,8)); forme(c,'#fff',null,0,ell(90,-69,2.4)); forme(c,'rgba(255,130,130,.35)',null,0,ell(98,-42,9,6)); c.strokeStyle='#7a5230'; c.lineWidth=3; c.beginPath(); c.moveTo(118,-34); c.quadraticCurveTo(110,-28,100,-30); c.stroke();
      c.restore(); }
    if(b>0){ c.save(); c.globalAlpha*=b; const R=RB2; c.translate(0,-R-28); c.rotate(rot);
      manteau(0,0,R,R,0,2*PI,22,30); c.closePath(); c.fillStyle='#6b4423'; c.fill(); c.strokeStyle='#3b2310'; c.lineWidth=4; c.stroke(); manteau(0,0,R*.7,R*.7,0,2*PI,16,18); c.strokeStyle='#a0703f'; c.lineWidth=3.5; c.stroke();
      /* trois piquants clairs : on voit la boule tourner */
      c.strokeStyle='#f1d3a6'; c.lineWidth=7; c.lineCap='round'; for(const a of [.3,2.4,4.3]){ c.beginPath(); c.moveTo(Math.cos(a)*R*.55,Math.sin(a)*R*.55); c.lineTo(Math.cos(a)*(R+18),Math.sin(a)*(R+18)); c.stroke(); }
      c.rotate(-rot);
      if(visage>0){ c.globalAlpha*=visage; forme(c,'#e8c9a0','#7a5230',3.5,ell(R*.42,R*.38,R*.42,R*.32,-.3)); c.strokeStyle='#1b120b'; c.lineWidth=3.5; c.beginPath(); c.arc(R*.36,R*.3,7,.2,PI-.2); c.stroke(); forme(c,'#1b120b',null,0,ell(R*.78,R*.5,6,5)); }
      c.restore(); }
    c.restore(); }
  /* une boule qui tourne : (x, y) = le centre ; th = l'angle */
  function boule44(c,x,y,R,th,type,{l=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); R*=k; if(R<8) return; if(l>0) lueurMS(c,x,y,R*1.55,R*1.55,l);
    c.save(); c.globalAlpha*=Math.min(1,z);
    if(type==='balle'){ c.save(); c.translate(x,y); c.rotate(th); c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,R,0,7); c.fill();
      ['#e03131','#fcc419','#1c7ed6'].forEach((col,i)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,i*2*PI/3,i*2*PI/3+PI/3); c.closePath(); c.fill(); });
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,0,R*.16,0,7); c.fill(); c.stroke(); c.restore();
      c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); }
    else { const g=c.createRadialGradient(x-R*.35,y-R*.4,R*.1,x,y,R); g.addColorStop(0,'#ffc078'); g.addColorStop(.45,'#ff922b'); g.addColorStop(1,'#f06a00');
      c.fillStyle=g; c.strokeStyle='#a84300'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
      c.save(); c.translate(x,y); c.rotate(th); c.fillStyle='rgba(190,70,0,.45)'; for(let i=0;i<26;i++){ const d=R*.84*Math.sqrt((i+.5)/26), t=i*2.4; c.beginPath(); c.arc(d*Math.cos(t),d*Math.sin(t),R*.03,0,7); c.fill(); }
      c.fillStyle='#5c3a12'; c.beginPath(); c.ellipse(0,-R*.9,R*.09,R*.07,0,0,7); c.fill();
      c.fillStyle='#40a047'; c.strokeStyle='#1b5e20'; c.lineWidth=3.5; c.beginPath(); c.moveTo(0,-R*.9); c.bezierCurveTo(R*.12,-R*1.24,R*.5,-R*1.15,R*.62,-R*.86); c.bezierCurveTo(R*.4,-R*.78,R*.15,-R*.8,0,-R*.9); c.closePath(); c.fill(); c.stroke(); c.restore();
      c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-R*.42,y-R*.42,R*.2,R*.12,-.7,0,7); c.fill(); }
    c.restore(); }
  /* le dé, vu de face et un peu de dessus : (x, y) = le milieu du bas de devant ; fa = les faces plates allumées */
  function de44(c,x,y,t,{l=0,fa=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z)*(1+.06*l), D=[.42*t,-.3*t], x0=-(t+D[0])/2;
    if(l>0) lueurMS(c,x,y-t*k*.62,t*k*1.05,t*k*.95,l);
    c.save(); c.globalAlpha*=Math.min(1,z); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; ombreMS(c,D[0]*.3,2,(t+D[0])*.6,14,.22);
    const F=[[x0,-t],[x0+t,-t],[x0+t,0],[x0,0]], TT=[[x0+D[0],-t+D[1]],[x0+t+D[0],-t+D[1]],[x0+t,-t],[x0,-t]], SS=[[x0+t,-t],[x0+t+D[0],-t+D[1]],[x0+t+D[0],D[1]],[x0+t,0]];
    const quad=(P,col)=>{ c.fillStyle=col; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill(); c.stroke(); };
    const sur=(P,L,rr)=>{ c.save(); const [P0,P1,,P3]=P; c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); c.fillStyle='#212529'; for(const [u,v] of L){ c.beginPath(); c.ellipse(u,v,rr,rr,0,0,7); c.fill(); } c.restore(); };
    quad(TT,'#f1f3f5'); sur([TT[3],TT[2],TT[1],TT[0]],[[.5,.5]],.12); quad(SS,'#d5dadf'); sur(SS,[[.25,.25],[.75,.75]],.1); quad(F,'#ffffff');
    c.fillStyle='#212529'; for(const [u,v] of [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]){ c.beginPath(); c.arc(x0+u*t,-t+v*t,t*.085,0,7); c.fill(); }
    if(fa>0){ c.globalAlpha=Math.min(1,fa); c.shadowColor='#ff9f1a'; c.shadowBlur=22; c.strokeStyle='#ffd43b'; c.lineWidth=11; c.fillStyle='rgba(255,224,90,.32)';
      for(const P of [F,TT,SS]){ c.beginPath(); P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill(); c.stroke(); } }
    c.restore(); }
  /* la feuille qui tombe : (x, y) = son milieu ; a = l'inclinaison */
  function feuille44(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round';
    forme(c,'#e8890c','#9c4a05',4,d=>{ d.moveTo(-60,0); d.bezierCurveTo(-30,-38,30,-38,60,0); d.bezierCurveTo(30,38,-30,38,-60,0); d.closePath(); });
    c.strokeStyle='#9c4a05'; c.lineWidth=3; c.beginPath(); c.moveTo(-70,4); c.lineTo(52,0); c.stroke(); for(const u of [-30,-5,20]){ c.beginPath(); c.moveTo(u,0); c.lineTo(u+16,-16); c.moveTo(u,0); c.lineTo(u+16,16); c.stroke(); } c.restore(); }
  const ombre=(c,x,yb,rx,a=.22)=>ombreMS(c,x,yb+2,rx,13,a);

  /* ---------- les chemins : le plateau, le bord, la pente (en biais, vers nous), la pelouse du bas ---------- */
  /* un chemin de pieds (x, yBas) : liste de points ; renvoie la position à la distance s, et la longueur */
  function chemin(P){ const L=[0]; for(let i=1;i<P.length;i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
    return { long:L[L.length-1], at(s){ s=Math.max(0,Math.min(L[L.length-1],s)); let i=1; while(i<L.length-1&&L[i]<s) i++; const u=(s-L[i-1])/Math.max(1e-6,L[i]-L[i-1]); return [lerp(P[i-1][0],P[i][0],u),lerp(P[i-1][1],P[i][1],u)]; } }; }
  const prof=u=>{ u=Math.max(0,Math.min(1,u)); return u<.45?u*u/.45:.45+(1-.45)*(1-Math.pow(1-(u-.45)/.55,2)); };
  const CH_H=chemin([[620,Y_HAUT],[560,Y_CRETE+2],[345,Y_BAS],[165,Y_BAS]]);           /* le hérisson : vers la gauche (il s'arrête loin du bord de l'image) */
  const CH_B=chemin([[XQ[0],Y_HAUT],[XQ[0]+100,Y_CRETE+2],[470,Y_BAS],[480,Y_BAS]]);   /* la balle : en biais, vers la droite (à 40 px au moins des piquants du hérisson et de l'orange, sur tout le trajet) */
  const CH_O=chemin([[XQ[1],Y_HAUT],[XQ[1]+15,Y_CRETE+2],[735,Y_BAS],[760,Y_BAS]]);   /* l'orange : elle part la première, la balle la suit */
  /* la taille grandit un peu en descendant (la boule vient vers nous) */
  const grand=y=>1+.05*entreE(y,Y_HAUT,Y_BAS);

  /* ---------- le hérisson : où, comment ---------- */
  const T_W=[acc,tPeur-.6], T_C=[tBoule-.3,tBoule+.05], T_HOP=[tHop-.2,tHop+.25], T_R=[tHop+.15,tHerbe+1.6], T_O1=[K.fin('00-accroche')+.3,K.fin('00-accroche')+.65];
  const T_C2=[tHerQ-.3,tHerQ+.05];
  function herissonEtat(T){
    if(T<T_R[0]){ const u=passe(T,...T_W), x=lerp(820,620,u), bl=passe(T,...T_C), sau=Math.sin(PI*entreE(T,...T_HOP))*46*bl;
      return {x,y:Y_HAUT-sau,sens:-1,boule:bl,pas:T<T_W[1]?1:0,renifle:T<T_W[1]?0:T<T_C[0]?1:0,rot:0,visage:1}; }
    const u=entreE(T,...T_R), s=CH_H.long*prof(u), [x,y]=CH_H.at(s), R=62*SH;
    const boule=1;   /* il reste en boule jusqu'à la fin (calme, le petit visage visible) */
    return {x,y,sens:-1,boule,pas:0,renifle:0,rot:-s/(92*SH),visage:passe(T,T_R[1]-.4,T_R[1])}; }

  function dessiner(T){ K.debut(); const R=T>=r, Q=T>=q;
    /* la feuille : elle tombe en se balançant derrière le hérisson et se pose dans l'herbe du plateau */
    if(T<q){ const u=entreE(T,tPeur-1.3,tPeur-.05); if(u>0){ const x=860+Math.sin(u*PI*2.2)*50, y=lerp(150,Y_HAUT-14,douxE(u)), a=Math.sin(u*PI*2.2)*.5*(1-u)+(u>=1?.08:0); feuille44(fond,x,y,a,.95); } }
    /* le hérisson */
    { const h=herissonEtat(T), l=!Q?luMS(T,tHer-.3,tHer+1.4)*.8:(!R?luMS(T,tHerQ-.3,tHerQ+1.3)*.8:0);
      ombre(fond,h.x,h.y,lerp(110,80,h.boule)*SH,.2); herisson44(fond,h.x,h.y,SH,T,{sens:h.sens,boule:h.boule,pas:h.pas,renifle:h.renifle,rot:h.rot,visage:h.visage,lum:l}); }
    if(!Q){ if(T<acc+3.2) ceintureMS(fond,860,300,.7); K.nuit(T); return; }
    /* la question et la réponse : balle, orange, dé, sur le plateau */
    const ap=i=>passe(T,tObjets-.3+i*.2,tObjets+.2+i*.2), pa=R?(1-passe(T,r,r+.5))*luMS(T,tMontre-.3):luMS(T,tMontre-.3);
    const roule=(CH,Rr,t0,t1)=>{ const u=R?entreE(T,t0,t1):0, s=CH.long*prof(u), [x,y]=CH.at(s), g=grand(y); return [x,y,g,s/Rr]; };
    const lD=R?luMS(T,tDe-.35)*.9:0, faD=R?luMS(T,tFaces-.3,tPasR+.8):0;
    de44(fond,XQ[2],Y_HAUT,TD,{z:ap(2),l:Math.max(pa*.5,lD),fa:faD});
    { const [x,y,g,th]=roule(CH_O,RO,tRondes-.25,tRondes+2.7), l=R?luMS(T,tOrangeR-.3,tRoulentR+1.0)*.6:0; if(ap(1)>.99) ombre(fond,x,y,RO*g*.85); boule44(fond,x,y-RO*g,RO*g,th,'orange',{z:ap(1),l:Math.max(pa*.5,l)}); }
    { const [x,y,g,th]=roule(CH_B,RB,tRondes+.05,tRondes+3.0), l=R?luMS(T,tBalleR-.3,tRoulentR+1.0)*.6:0; if(ap(0)>.99) ombre(fond,x,y,RB*g*.85); boule44(fond,x,y-RB*g,RB*g,th,'balle',{z:ap(0),l:Math.max(pa*.5,l)}); }
    K.nuit(T); }

  miniMSv(q+9.2,'Lequel <span style="color:#e8590c">ne roule pas</span> ?',{y:215,fs:64,x:130,w:820});
  const f=K.film({ titre:'Le hérisson en boule', cuts:[q],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* gestes LOCAUX (aucun geste commun) : la main reste à plus de 40 px de la tête (coucou, montrer, pouce, regarder, main ouverte) */
      g.montre=()=>{ P.gesteD='index'; P.md.set(1.36,2.6+Math.sin(T*3)*.04,.42); P.cd.set(1.02,1.88,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; };
      g.fier=()=>{ P.gesteD='pouce'; P.md.set(1.38,2.28+Math.sin(T*4)*.05,.45); P.cd.set(1.0,1.7,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; };
      g.salut=(t,d=1.4)=>{ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.38,2.12+.58*e,.3); P.cd.set(1.04,1.84,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; };
      g.regarde=()=>{ P.gesteD='ouverte'; P.md.set(1.3,2.0,.4); P.cd.set(.98,1.6,.14); P.tetY=.34; P.regY=.32; };
      g.ouvre=()=>{ P.gesteD='ouverte'; P.md.set(1.22,2.06+Math.sin(T*3)*.05,.45); P.cd.set(.92,1.62,.18); P.tetY=.08+Math.sin(T*1.7)*.07; }; camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tPeur-.4?g.montre():T<tHop-.3?g.regarde():g.fier();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ouvre();
      else if(T<fin) T<tDe-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.regarde(); } });
  f.question.rebours=12; return f;
};
