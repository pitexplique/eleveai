/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 33 : « Les voiles des bateaux » (notion « Les formes », micro gs_forme_trier), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-trier-short.json.
   Tout le film en PLEIN ÉCRAN : un lac, le vent, la course de trois voiliers. Ti Margo est dans sa barque, en gilet de sauvetage.
   Question : un seul bateau a une voile en triangle ? A rouge (triangle long et pointu), B bleue (carré), C jaune (un bord courbé) → A.
   Réponse : les trois côtés de la rouge, les quatre de la bleue, le bord courbé de la jaune ; puis le bateau rouge passe la ligne d'arrivée.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire ; 3 et 4 seulement quand la voix les dit.
   ============================================================ */
FILMS['forme-trier']=function(outils){
  const NBSP=' ', PI=Math.PI, HZ=640;                       /* HZ = l'horizon */
  const DUR={'00-accroche':7.445,'01-question':17.52,'01b-reponse':12.995,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tCourse=m0("C'est"), tVent=m0('vent'), tVoiles=m0('voiles'), tEn=m0('En');
  const mq=m('01-question'), noms=['rouge','bleue','jaune'].map(w=>mq(w));
  const mr=m('01b-reponse'), tRou=mr('rouge'), t3=mr('trois'), tDroits=mr('droits'), tTri=mr('triangle'), tBleu=mr('bleue'), t4=mr('quatre'), tJau=mr('jaune'), tBord=mr('bord'), tGag=mr('Le')-.25, tArr=mr('gagné');
  const finTitre=tCourse-.15;

  /* ---------- le gilet de sauvetage de Ti Margo (3D) : orange, ouvert devant, deux bandes claires ---------- */
  { const mat=new THREE.MeshToonMaterial({color:0xff6b1a,gradientMap:degrade,side:THREE.DoubleSide}), V0=PI/2+.5, VL=PI*2-1;
    const g=new THREE.Mesh(new THREE.SphereGeometry(1,40,30,V0,VL,.42,PI-1.05).scale(.45,.72,.36),mat); g.position.set(0,.56,0); tronc.add(g);
    const c=new THREE.Mesh(new THREE.SphereGeometry(1,40,30,V0-.03,VL+.06,.4,PI-1.01).scale(.435,.715,.345),new THREE.MeshBasicMaterial({color:0x8a2f00,side:THREE.BackSide})); c.position.copy(g.position); tronc.add(c);
    for(const y of [-.2,.16]){ const k=Math.sqrt(1-(y/.72)**2), b=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.085,40,1,true,-V0-VL-PI/2+PI,VL),new THREE.MeshToonMaterial({color:0xfff3a0,gradientMap:degrade,side:THREE.DoubleSide})); b.scale.set(.462*k,1,.372*k); b.rotation.y=0; b.position.set(0,.56+y,0); tronc.add(b); window.bandeVB=b; } }

  /* ---------- le lac (suffixe VB) ---------- */
  const nuage=(c,x,y,s)=>{ c.fillStyle='#fff'; for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); };
  const LAC=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HZ); g.addColorStop(0,'#3fa9f5'); g.addColorStop(1,'#d6f0ff'); c.fillStyle=g; c.fillRect(0,0,1080,HZ+4);
    g=c.createRadialGradient(140,170,20,140,170,210); g.addColorStop(0,'#fff6b8'); g.addColorStop(.34,'#ffe45c'); g.addColorStop(.38,'rgba(255,236,130,.5)'); g.addColorStop(1,'rgba(255,236,130,0)'); c.fillStyle=g; c.fillRect(0,0,420,420);
    c.fillStyle='#8fb7d9'; c.beginPath(); c.moveTo(0,560); c.lineTo(150,430); c.lineTo(290,540); c.lineTo(470,400); c.lineTo(660,550); c.lineTo(820,440); c.lineTo(1080,570); c.lineTo(1080,HZ); c.lineTo(0,HZ); c.closePath(); c.fill(); c.fillStyle='#fff'; for(const [x,y,w] of [[150,430,34],[470,400,42],[820,440,34]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y+w*.82); c.lineTo(x+w*.3,y+w*.62); c.lineTo(x-w*.2,y+w*.9); c.lineTo(x-w,y+w*.84); c.closePath(); c.fill(); }
    c.fillStyle='#6fae5c'; c.beginPath(); c.moveTo(0,590); c.quadraticCurveTo(260,540,540,600); c.quadraticCurveTo(820,560,1080,604); c.lineTo(1080,HZ+4); c.lineTo(0,HZ+4); c.closePath(); c.fill(); for(let k=0;k<22;k++){ const x=k*52+(k*17)%23, h=36+(k*13)%22; c.fillStyle=k%2?'#4c9148':'#3d7f41'; c.beginPath(); c.moveTo(x,HZ-24-h); c.lineTo(x+17,HZ-6); c.lineTo(x-17,HZ-6); c.closePath(); c.fill(); }
    g=c.createLinearGradient(0,HZ,0,1920); g.addColorStop(0,'#7fd3f0'); g.addColorStop(.25,'#35aee0'); g.addColorStop(1,'#1577b8'); c.fillStyle=g; c.fillRect(0,HZ,1080,1920-HZ); },true);
  function eauVB(c,T,v){ c.save(); c.lineCap='round'; for(let k=0;k<64;k++){ const u=(k+.5)/64, y=HZ+14+u*u*(1920-HZ), s=.35+1.5*u, w=(60+(k*37)%70)*s, x=1200-(((k*283)+T*v*s)%1500+1500)%1500; c.strokeStyle=k%3?'rgba(255,255,255,.5)':'rgba(11,90,150,.35)'; c.lineWidth=2.5+4*u; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+w*.25,y-7*s,x+w*.5,y); c.quadraticCurveTo(x+w*.75,y+7*s,x+w,y); c.stroke(); } c.restore(); }
  function ventVB(c,T,l){ if(l<=0) return; c.save(); c.lineCap='round'; c.strokeStyle='#fff'; c.lineWidth=8; for(let k=0;k<4;k++){ const u=((T*.45+k*.27)%1), x=-420+u*1700, y=[250,395,700,880][k]; c.globalAlpha=l*.8*Math.sin(u*PI); c.beginPath(); c.moveTo(x,y); c.bezierCurveTo(x+110,y-34,x+190,y+30,x+300,y); c.bezierCurveTo(x+372,y-26,x+352,y-84,x+308,y-62); c.stroke(); } c.restore(); }

  /* ---------- un voilier : (0, 0) = le mât au ras de l'eau ; la voile est tenue par son bord droit, le long du mât ---------- */
  const COQUE=['#a61e1e','#0b4a8f','#a86f00'], N=22;
  const TRI=[[-70,-267],[140,133],[-70,133]], COUR=[[-120,-175],...Array.from({length:N},(_,k)=>{ const p=-PI/2+(k+1)/(N+1)*(PI/2+.3); return [-120+Math.cos(p)*262*1,-175+175*1+0+Math.sin(p)*175]; }),[120,175],[-120,175]];
  /* la voile jaune : le mât, le bas bien droit, et un grand bord rond */
  { COUR.length=0; COUR.push([-120,-170]); const [X0,Y0]=[-120,-170],[X1,Y1]=[120,170], CX=205, CY=-95; for(let k=1;k<=N;k++){ const u=k/(N+1), a=(1-u)*(1-u), b=2*u*(1-u), d=u*u; COUR.push([a*X0+b*CX+d*X1,a*Y0+b*CY+d*Y1]); } COUR.push([X1,Y1],[-120,170]); }
  const VOILE=[{type:'polygone',pts:TRI,t:1},{type:'carre',t:270},{type:'polygone',pts:COUR,t:1}], COULV=['rouge','bleu','jaune'];
  const DEC=[[70,-233],[135,-235],[120,-270]];                 /* le centre de la voile, depuis le pied du mât : le bas des voiles est à 100 au-dessus de l'eau */
  const HMAT=[520,392,462], DCO=[214,272,250];   /* DCO = l'avant de la coque */
  /* la voile i du bateau posé en (x, y), penché de a, à l'échelle s */
  const voileVB=(i,x,y,a=0,s=1)=>{ const [u,v]=[(DEC[i][0]+9)*s,DEC[i][1]*s], co=Math.cos(a), si=Math.sin(a); return {...VOILE[i],t:VOILE[i].t*s,x:x+u*co-v*si,y:y+u*si+v*co,a}; };
  const ondeVB=(k,T)=>6+7*Math.sin(k*1.1+T*4.2);              /* l'eau contre la coque : rien de peint dessous, la coque est coupée net par la vague */
  function bateauVB(c,T,i,x,y,a,s,o={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#c98a4b'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(-13,-HMAT[i],14,HMAT[i]-30,5); c.fill(); c.stroke();                                    /* le mât */
    const w=Math.sin(T*7+i*2)*7; c.fillStyle=COUL_GF[COULV[i]][0]; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(-6,-HMAT[i]); c.quadraticCurveTo(24,-HMAT[i]-6+w,52,-HMAT[i]+12+w); c.quadraticCurveTo(22,-HMAT[i]+18,-6,-HMAT[i]+26); c.closePath(); if(i!==0){ c.fill(); c.stroke(); }
    c.fillStyle=COUL_GF[COULV[i]][0]; c.strokeStyle=COQUE[i]; c.lineWidth=7; const D=DCO[i]; c.save(); c.beginPath(); c.moveTo(-200,-90); c.lineTo(400,-90); for(let k=25;k>=0;k-=.25) c.lineTo(-200+k*24,ondeVB(k,T)); c.closePath(); c.clip(); c.beginPath(); c.moveTo(-50,-62); c.lineTo(D,-62); c.quadraticCurveTo(D-26,8,D-80,34); c.lineTo(-14,34); c.quadraticCurveTo(-44,0,-50,-62); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-46,-46,D+36,15); c.restore(); c.restore();
    formeGF(c,voileVB(i,x,y,a,s*(o.g||1)),{coul:COULV[i],ep:15*s,...o}); }
  /* l'eau devant la coque : une vague et son écume */
  function vagueVB(c,T,i,x,y,s,v=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#fff'; c.lineWidth=7; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); for(let k=5;-200+k*24<DCO[i]+14;k+=.25) k>5?c.lineTo(-200+k*24,ondeVB(k,T)):c.moveTo(-200+k*24,ondeVB(k,T)); c.stroke();
    c.fillStyle='rgba(255,255,255,.9)'; for(let k=0;k<5;k++){ const u=(T*1.7+k*.2)%1; c.beginPath(); c.arc(-(62+u*46*v),6-Math.sin(u*PI)*20*v,9-6*u,0,7); c.fill(); } c.restore(); }

  /* la barque de Ti Margo : le fond derrière lui, le bordé DEVANT lui (une toile au-dessus de la 3D) */
  const av=document.createElement('canvas'); av.width=LARGEUR; av.height=HAUTEUR; av.style.cssText='position:fixed;left:0;top:0;z-index:3;'; document.body.append(av); const dv=av.getContext('2d');
  function barqueVB(c,T,x,y,s,devant){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineWidth=7; c.strokeStyle='#5c3317';
    if(!devant){ c.fillStyle='#8a5530'; c.beginPath(); c.ellipse(0,-96,236,30,0,0,7); c.fill(); c.stroke(); c.restore(); return; }
    const o=k=>18+9*Math.sin(k*1.05+T*2.6); c.save(); c.beginPath(); c.moveTo(-300,-130); c.lineTo(300,-130); for(let k=20;k>=0;k-=.25) c.lineTo(-300+k*30,o(k)); c.closePath(); c.clip();
    c.fillStyle='#d9853b'; c.beginPath(); c.moveTo(-240,-100); c.quadraticCurveTo(0,-44,240,-100); c.quadraticCurveTo(214,20,150,52); c.lineTo(-150,52); c.quadraticCurveTo(-214,20,-240,-100); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle='rgba(92,51,23,.5)'; c.lineWidth=5; for(const d of [38,76]){ c.beginPath(); c.moveTo(-240,-100+d); c.quadraticCurveTo(0,-44+d,240,-100+d); c.stroke(); } c.restore(); c.strokeStyle='#fff3d6'; c.lineWidth=13; c.beginPath(); c.moveTo(-232,-93); c.quadraticCurveTo(0,-38,232,-93); c.stroke(); c.restore();
    c.strokeStyle='#fff'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); for(let k=2;k<=18;k+=.25) k>2?c.lineTo(-300+k*30,o(k)):c.moveTo(-300+k*30,o(k)); c.stroke(); c.restore(); }

  /* ---------- les places ---------- */
  const PETIT={x:186,sol:1640,ech:150,ry:.14}, GRAND={x:390,sol:1710,ech:215,ry:.02}, bal=T=>5*Math.sin(T*1.5);
  const XB=[84,398,772], YB=[884,884,884];
  const penche=(T,i)=>.018*Math.sin(T*1.35+i*1.7), houle=(T,i)=>5*Math.sin(T*1.6+i*2.1);
  /* la ligne d'arrivée : deux bouées, un drapeau à damier */
  function boueeVB(c,T,x,y,s){ c.save(); c.translate(x,y+4*Math.sin(T*1.8+x)); c.rotate(.03*Math.sin(T*1.4+x)); c.scale(s,s); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-6,-330,12,300,4); c.fill(); c.stroke(); const w=k=>8*Math.sin(T*5-k*.9); for(let i=0;i<5;i++) for(let j=0;j<4;j++){ c.fillStyle=(i+j)%2?'#212529':'#fff'; c.beginPath(); c.moveTo(6+i*30,-326+j*28+w(i)); c.lineTo(36+i*30,-326+j*28+w(i+1)); c.lineTo(36+i*30,-298+j*28+w(i+1)); c.lineTo(6+i*30,-298+j*28+w(i)); c.closePath(); c.fill(); } c.lineWidth=4; c.beginPath(); c.moveTo(6,-326); for(let i=0;i<=5;i++) c.lineTo(6+i*30,-326+w(i)); for(let i=5;i>=0;i--) c.lineTo(6+i*30,-214+w(i)); c.closePath(); c.stroke();
    c.fillStyle='#ff922b'; c.strokeStyle='#a84300'; c.lineWidth=6; c.beginPath(); c.moveTo(-26,-60); c.lineTo(26,-60); c.lineTo(46,30); c.lineTo(-46,30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-33,-30,66,18); c.restore();
    c.save(); c.strokeStyle='#fff'; c.lineWidth=6*s; c.lineCap='round'; c.fillStyle='rgba(74,184,228,1)'; c.beginPath(); c.ellipse(x,y+30*s,66*s,15*s,0,0,PI); c.fill(); c.beginPath(); c.ellipse(x,y+26*s,60*s,10*s,0,.1,PI-.1); c.stroke(); c.restore(); }

  function dessiner(T){ const c=K.fond, fin2=T>=tGag, petit=T>=q&&T<tGag, B=petit?PETIT:GRAND; LAC(c); const dx=30*((T*.25)%60); nuage(c,(760+dx)%1500-200,250,.95); nuage(c,(1250+dx)%1500-200,130,.7); nuage(c,(300+dx*.8)%1500-200,350,.55);
    eauVB(c,T,T<tEn?150:petit?110:230); 
    if(T<q){ /* l'accroche : les trois voiliers passent ; le vent, puis « en avant ! » */ const l=lumGF(T,tVent-.1,1e9,.4), va=douxE(entreE(T,tEn-.05,q+.6)); ventVB(c,T,l);
      [[2,60,0.70],[1,395,.70],[0,745,.70]].forEach(([i,x,s],k)=>{ const X=x+18*(T-acc)+va*(70+k*45), Y=800+houle(T,i)*.7, a=penche(T,i)+.075*l*(.7+.3*Math.sin(T*2.4+i)); bateauVB(c,T,i,X,Y,a,s); vagueVB(c,T,i,X,Y,s,1+va); }); }
    else if(!fin2){ const enR=T>=r; ventVB(c,T,.35); const F=[0,1,2].map(i=>voileVB(i,XB[i],YB[i]+houle(T,i),penche(T,i)));
      const l3=enR?Math.max(lumGF(T,t3,tTri-.2),0):0, l4=enR?lumGF(T,t4,tJau-.35):0, lc=enR?lumGF(T,tBord):0;
      [0,1,2].forEach(i=>{ const l=enR?0:lumGF(T,noms[i],noms[i]+1), lu=enR?[Math.max(lumGF(T,tRou,t3-.1),lumGF(T,tTri,tBleu-.4)),lumGF(T,tBleu,t4-.1),lumGF(T,tJau,tBord-.1)][i]:l;
        bateauVB(c,T,i,XB[i],YB[i]+houle(T,i),penche(T,i),1,{lueur:lu,cotes:i===0?cotesGF(3,[0,1,2],l3):i===1?cotesGF(4,[0,1,2,3],l4):COUR.map((_,k)=>k<=N?lc:0)}); vagueVB(c,T,i,XB[i],YB[i]+houle(T,i),1); });
      const nb=(n,t,x,y)=>bulleNbGS(c,x,y,n,{r:50,z:zoom(T,t,.3)}); if(enR&&T>=t3&&T<tTri-.1) nb(3,t3,F[0].x+8,F[0].y+52); if(enR&&T>=t4&&T<tJau-.3) nb(4,t4,F[1].x,F[1].y); K.pastilles(c,T,0,F,{dirs:[-.75,-PI/2,-1],ep:15}); }
    else { /* l'arrivée : le rouge passe la ligne le premier, les autres sont loin derrière */ const u=douxE(entreE(T,tGag-.35,tArr+.35)), X=350+230*u, L=[[2,25,.40,735],[1,165,.42,760]];
      L.forEach(([i,x,s,y])=>{ const Xi=x+16*Math.min(6,T-tGag), Y=y+houle(T,i)*.4; bateauVB(c,T,i,Xi,Y,penche(T,i),s); vagueVB(c,T,i,Xi,Y,s); });
      boueeVB(c,T,800,838,1); const Y=915+houle(T,0), s=1.2; bateauVB(c,T,0,X,Y,.05*(1-u)+penche(T,0),s,{lueur:lumGF(T,tArr,f,.3,.4)}); vagueVB(c,T,0,X,Y,s,1.4);
      if(T>=tArr&&T<FIN){ const k0=T-tArr; for(let k=0;k<44;k++){ const v=(k*.137)%1, y=-60+((k*97)%300)-300+k0*(230+(k*31)%130), x=(k*263)%1080+26*Math.sin(T*2+k); if(y<-20||y>1000) continue; c.save(); c.translate(x,y); c.rotate(T*3+k); c.fillStyle=['#ff6b6b','#ffd43b','#69db7c','#fff','#b197fc'][k%5]; c.fillRect(-11,-6,22,12); c.restore(); } } }
    /* la barque */ const s=B.ech/150, y=B.sol+48*s+bal(T); barqueVB(c,T,B.x,y,s,false); dv.clearRect(0,0,LARGEUR,HAUTEUR); if(!window.MINI) barqueVB(dv,T,B.x,y,s,true); }

  const svg=(F,k)=>choixSvgGF(F,{coul:k,ep:15},{w:330,h:186,k:.4});
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:tGag,choix:VOILE.map((F,i)=>[svg({...F,a:0},COULV[i]),noms[i]])});
  const mb=(i,x,y)=>{ const F=voileVB(i,0,0); return `<g transform="translate(${x} ${y}) scale(.86)"><rect x="-13" y="${-HMAT[i]}" width="14" height="${HMAT[i]-30}" rx="5" fill="#c98a4b" stroke="#5c3317" stroke-width="5"/><path d="M-50 -62 H${DCO[i]} Q${DCO[i]-26} 8 ${DCO[i]-80} 34 H-14 Q-44 0 -50 -62 Z" fill="${COUL_GF[COULV[i]][0]}" stroke="${COQUE[i]}" stroke-width="7"/><rect x="-46" y="-46" width="${DCO[i]+36}" height="15" fill="#fff"/>${formeSvgGF(F,{coul:COULV[i],ep:15})}</g>`; };
  miniShortGS(outils,q-.3,`Quelle voile<br>est un triangle${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="cielVB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fa9f5"/><stop offset="1" stop-color="#d6f0ff"/></linearGradient><clipPath id="cadreVB"><rect width="1000" height="560" rx="40"/></clipPath></defs><g clip-path="url(#cadreVB)"><rect width="1000" height="560" fill="url(#cielVB)"/><rect y="400" width="1000" height="160" fill="#35aee0"/>${mb(0,78,490)}${mb(1,375,490)}${mb(2,712,490)}<path d="M-10 500 ${Array.from({length:21},(_,k)=>`q12.5 ${k%2?14:-14} 25 0 t25 0`).join(' ')} V570 H-10 V500 Z" fill="#4ab8e4" stroke="#fff" stroke-width="6"/></g></svg>`);
  const plein=T=>T>=q&&T<tGag?PETIT:GRAND;
  return { clips,FIN,titre:'Les voiles des bateaux',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tGag,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein:T=>{ const p=plein(T); return {...p,sol:p.sol+bal(T)}; }}) };
};
