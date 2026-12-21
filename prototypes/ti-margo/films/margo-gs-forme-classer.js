/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 34 : « Les tapis de gymnastique » (notion « Les formes », micro gs_forme_classer), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-classer-short.json.
   Tout le film en PLEIN ÉCRAN. Accroche et fin : dans le gymnase, Ti Margo fait une roulade sur un gros tapis.
   Question : du haut du balcon, on voit le gymnase d'en haut : six tapis bien séparés, trois triangles (rouge, bleu la tête en bas, vert tout plat), deux carrés, un disque.
   Combien de triangles ? A deux, B trois, C cinq (mains + chiffre) → B.
   Réponse : le disque sort, le bleu monte à sa place : les trois triangles sont réunis en haut ; une seule bulle au-dessus d'eux : 1, 2, 3.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['forme-classer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.205,'01-question':16.065,'01b-reponse':20.11,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tJe=m0('Je'), tRou=m0('roulade'), tYou=m0('Youpi');
  const mq=m('01-question'), noms=['deux','trois','cinq'].map(w=>mq(w));
  const mr=m('01b-reponse'), tUn=mr('Un'), tRouge=mr('rouge'), tBleu=mr('bleu'), t2=mr('deux'), tVert=mr('vert'), tPlat=mr('plat'), t3=mr('trois'), tTris=mr('triangles'), tDeux=mr('oublié')-.5, tPlat2=mr('plat',2), tCinq=mr('cinq'), tCar=mr('carrés');
  const finTitre=tJe-.15;

  /* ---------- les tapis (suffixe TG) : une forme, une couture, une ombre ; vus d'en haut ---------- */
  const coutureTG=F=>{ const k=.8; return F.type==='disque'?null:pointsGF(F).map(([u,v])=>[u*k,v*k]); };
  function tapisTG(c,F,coul,o={}){ /* l'ombre du tapis sur le parquet, floue : les sommets restent nets */ c.save(); c.filter='blur(7px)'; c.globalAlpha=.42; formeGF(c,{...F,x:F.x+6,y:F.y+15},{coul:'#4a2508',bord:'#4a2508',ep:15}); c.restore();
    formeGF(c,F,{coul,ep:15,...o,decor:d=>{ const P=coutureTG(F); d.strokeStyle='rgba(255,255,255,.6)'; d.lineWidth=5; d.setLineDash([16,11]); d.lineJoin='miter'; d.beginPath(); if(P) P.forEach(([u,v],i)=>i?d.lineTo(u,v):d.moveTo(u,v)); else d.arc(0,0,F.t*.4,0,7); d.closePath(); d.stroke(); }}); }

  /* ---------- le gymnase, vu de face ---------- */
  const SOLG=1590;   /* le dessus du gros tapis */
  function gymTG(c,fin){ let g=c.createLinearGradient(0,0,0,1400); g.addColorStop(0,'#fff4d6'); g.addColorStop(1,'#ffe3ad'); c.fillStyle=g; c.fillRect(0,0,1080,1400);
    /* les hautes fenêtres */ for(const x of [70,400,730]){ c.fillStyle='#fff'; c.strokeStyle='#8a99a8'; c.lineWidth=6; c.beginPath(); c.rect(x,470,280,250); c.fill(); c.stroke(); g=c.createLinearGradient(0,480,0,710); g.addColorStop(0,'#6fc3ff'); g.addColorStop(1,'#d6f0ff'); c.fillStyle=g; c.fillRect(x+14,484,119,222); c.fillRect(x+147,484,119,222); c.fillStyle='rgba(255,255,255,.4)'; for(const d of [30,165]){ c.beginPath(); c.moveTo(x+d,706); c.lineTo(x+d+30,706); c.lineTo(x+d+80,484); c.lineTo(x+d+50,484); c.closePath(); c.fill(); } }
    /* le bas du mur */ c.fillStyle='#bfeaec'; c.fillRect(0,1040,1080,360); c.fillStyle='#3aa6b3'; c.fillRect(0,1040,1080,14); c.fillStyle='#8a5530'; c.fillRect(0,1382,1080,20);
    /* les espaliers */ if(!fin) for(const x of [70,730]){ c.fillStyle='#c98a4b'; c.strokeStyle='#7a4a1c'; c.lineWidth=5; for(let y=800;y<1370;y+=62){ c.beginPath(); c.roundRect(x+10,y,260,20,9); c.fill(); c.stroke(); } for(const d of [0,130,256]){ c.beginPath(); c.rect(x+d,774,24,614); c.fill(); c.stroke(); } }
    /* le parquet */ g=c.createLinearGradient(0,1400,0,1920); g.addColorStop(0,'#dca566'); g.addColorStop(1,'#efc07f'); c.fillStyle=g; c.fillRect(0,1400,1080,520); c.strokeStyle='rgba(120,70,25,.35)'; c.lineWidth=4; for(let k=-7;k<=7;k++){ c.beginPath(); c.moveTo(540+k*110,1400); c.lineTo(540+k*215,1920); c.stroke(); } for(const y of [1445,1510,1600,1730]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    if(fin) /* les trois triangles sont rangés contre le mur */ for(const [k,F] of [['rouge',{type:'triangle',x:104,y:0,t:160}],['bleu',{type:'triangle',x:304,y:0,t:160}],['vert',{type:'triangle',x:508,y:0,t:170,h:73}]]){ const h=F.h||F.t*Math.sqrt(3)/2; tapisTG(c,{...F,y:1402-h/3,a:0},k); }
    /* le gros tapis bleu, vu de côté */ c.fillStyle='rgba(80,40,10,.3)'; c.fillRect(34,1716,1022,24); c.fillStyle='#e8453c'; c.strokeStyle='#8f1111'; c.lineWidth=7; c.beginPath(); c.roundRect(24,1572,1032,152,22); c.fill(); c.stroke(); c.fillStyle='#ff7a70'; c.beginPath(); c.roundRect(30,1577,1020,34,16); c.fill(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; c.setLineDash([18,12]); c.beginPath(); c.moveTo(52,1694); c.lineTo(1028,1694); c.stroke(); c.setLineDash([]); c.strokeStyle='#8f1111'; c.lineWidth=5; for(const x of [368,712]){ c.beginPath(); c.moveTo(x,1576); c.lineTo(x,1720); c.stroke(); } }
  const GYM=[decorGF(c=>gymTG(c,false),true),decorGF(c=>gymTG(c,true),true)];

  /* ---------- le gymnase, vu d'en haut, depuis le balcon ---------- */
  const HAUT=decorGF(c=>{ c.fillStyle='#eec58c'; c.fillRect(0,0,1080,1920); for(let k=0;k<17;k++){ c.fillStyle=k%2?'rgba(255,255,255,.12)':'rgba(150,90,35,.10)'; c.fillRect(0,k*70,1080,70); } c.strokeStyle='rgba(130,80,30,.28)'; c.lineWidth=3; for(let k=0;k<17;k++){ c.beginPath(); c.moveTo(0,k*70); c.lineTo(1080,k*70); c.stroke(); for(let j=0;j<4;j++){ const x=(j*300+k*137)%1080; c.beginPath(); c.moveTo(x,k*70); c.lineTo(x,k*70+70); c.stroke(); } }
    /* le balcon : le sol, puis la rambarde */ let g=c.createLinearGradient(0,1230,0,1920); g.addColorStop(0,'#5f86ad'); g.addColorStop(1,'#86abcf'); c.fillStyle='rgba(70,40,10,.28)'; c.fillRect(0,1196,1080,40); c.fillStyle=g; c.fillRect(0,1230,1080,690); c.fillStyle='#44678a'; c.fillRect(0,1226,1080,20); c.strokeStyle='rgba(30,60,95,.3)'; c.lineWidth=4; for(let k=-6;k<=6;k++){ c.beginPath(); c.moveTo(540+k*150,1246); c.lineTo(540+k*260,1920); c.stroke(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#5c6b7a'; c.lineWidth=4; for(let x=30;x<1080;x+=102){ c.beginPath(); c.rect(x,1010,16,220); c.fill(); c.stroke(); } c.beginPath(); c.rect(-10,1168,1100,16); c.fill(); c.stroke(); c.fillStyle='#ffb84d'; c.strokeStyle='#8f5a00'; c.lineWidth=5; c.beginPath(); c.roundRect(-20,984,1120,34,8); c.fill(); c.stroke(); },true);

  /* ---------- les places : trois colonnes, deux rangées ---------- */
  const C1=192, C2=540, C3=878, L1=350, L2=756;
  const ROUGE={type:'triangle',x:C1,y:L1+40,t:272,a:0}, BLEU={type:'triangle',x:C2,y:L2-40,t:272,a:PI}, VERT={type:'triangle',x:C3+6,y:L1+20,t:270,h:116,a:0};
  const DISQ={type:'disque',x:C2,y:L1,t:262}, JAUNE={type:'carre',x:C3,y:L2,t:228,a:0}, ORANGE={type:'carre',x:C1,y:L2,t:226,a:.26};
  function tapis(T){ const R=T>=r, u=(a,b)=>R?douxE(entreE(T,a,b)):0;
    const d=u(r+.35,r+1.5), b=u(tBleu-.1,t2-.15);
    return { disque:{...DISQ,y:DISQ.y-560*d}, bleu:{...BLEU,y:BLEU.y+(L1-L2)*b}, vert:VERT, jaune:JAUNE, rouge:ROUGE, orange:ORANGE }; }
  function sceneHaut(T){ const c=K.fond; HAUT(c); const R=T>=r, P=tapis(T), l=(a,b=1e9)=>R?lumGF(T,a,b):0, tous=l(tTris-.25,tDeux-.2);
    const cot={rouge:Math.max(l(tUn,tTris-.6),tous),bleu:Math.max(l(tBleu,tTris-.6),tous),vert:Math.max(l(tVert,tTris-.6),tous,l(tPlat2-.4,tCinq-.2))}, car=l(tCar-.35);
    for(const k of ['disque','jaune','orange','rouge','bleu','vert']) tapisTG(c,P[k],k==='disque'?'violet':k,cot[k]!==undefined?{cotes:cotesGF(3,[0,1,2],cot[k]),lueur:Math.max(R?lumGF(T,{rouge:tUn,bleu:tBleu,vert:tVert}[k],{rouge:tRouge+.7,bleu:t2-.2,vert:t3-.2}[k]):0,k==='vert'?l(tPlat2-.4,tCinq-.2):0)}:{cotes:k==='disque'?[]:cotesGF(4,[0,1,2,3],car),lueur:k==='disque'?0:car});
    /* une seule bulle, au-dessus des triangles réunis ; elle grandit */
    if(R&&T>=tUn){ const n=T<t2?1:T<t3?2:3, a=douxE(entreE(T,t2-.12,t2+.25)), b=douxE(entreE(T,t3-.12,t3+.25)), t=[tUn,t2,t3][n-1], z=n===1?zoom(T,tUn,.3):1+.2*Math.sin(PI*entreE(T,t,t+.35)); bulleNbGS(c,C1+(C2-C1)/2*(a+b),94,n,{r:60+8*(a+b),z}); } }

  /* ---------- la roulade ---------- */
  const PETIT={x:176,sol:1650,ech:150,ry:.14}, X0=225, X1=700, ECH=205, T0=tRou-.32, T1=T0+1.45;   /* de T0 à T1 : un tour entier, vers la droite */
  const CX=.5, CY=.93, RB=1.02;   /* le milieu du corps en boule, vu de profil ; le rayon de la boule */
  /* le corps n'est pas tout à fait rond : de quoi le monter, tous les dixièmes de seconde, pour qu'il touche toujours le tapis (mesuré sur les images, à partir de T0 + 0,214) */
  const MONTE=[0,-.13,.05,.46,.55,.33,-.2,-.15,-.11,-.18,-.22,-.13,0], monteTG=T=>{ const z=(T-T0-.214)/.1, i=Math.floor(z); return i<0||i>=MONTE.length-1?0:MONTE[i]+(MONTE[i+1]-MONTE[i])*(z-i); };
  const rouleTG=T=>{ const w=entreE(T,T0,T1), u=w<.5?2*w*w*.9+.1*w:1-(1-w)*(1-w)*2*.9-.1*(1-w), bo=douxE(entreE(T,T0-.4,T0+.12))*(1-douxE(entreE(T,T1-.2,T1+.22))); return {u,bo,x:X0+(X1-X0)*u}; };
  const plein=T=>T>=q&&T<f?PETIT:T>=f?{x:752,sol:SOLG,ech:ECH,ry:-.05}:{x:rouleTG(T).x,sol:SOLG,ech:ECH,ry:.12+1.2*Math.max(rouleTG(T).bo,0)};
  function dessiner(T){ if(T>=q&&T<f){ sceneHaut(T); return; } const c=K.fond; GYM[T>=f?1:0](c); if(T<q&&rouleTG(T).bo>.02){ c.save(); c.fillStyle='rgba(90,10,10,.35)'; c.beginPath(); c.ellipse(rouleTG(T).x+85*rouleTG(T).bo,SOLG+4,150,15,0,0,7); c.fill(); c.restore(); } }
  const J=jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,geste:(P,T)=>{ if(T>=q) return false; const {u,bo}=rouleTG(T);
    if(bo>.02){ /* la boule : dos rond, tête rentrée, genoux contre le ventre ; elle tourne autour de son milieu */
      P.hanche+=(.86-P.hanche)*bo; P.tx+=(.95-P.tx)*bo; P.tetX+=(.75-P.tetX)*bo; P.tetY*=1-bo; P.tetZ*=1-bo; P.ty*=1-bo; P.gesteD='poing'; const va=(v,x,y,z)=>{ v.x+=(x-v.x)*bo; v.y+=(y-v.y)*bo; v.z+=(z-v.z)*bo; };
      va(P.mg,-.36,.92,.98); va(P.md,.36,.92,.98); va(P.cg,-.62,1.05,.62); va(P.cd,.62,1.05,.62); va(P.pg,-.24,.32,.5); va(P.pd,.24,.32,.5); P.qEnroule=1; P.qSway=0;
      const a=2*PI*u, x=scene.x, cy=CY+(RB-CY)*Math.sin(Math.min(PI,a/2)); racine.rotation.z=-a; scene.x=x+CX-CX*Math.cos(a)-CY*Math.sin(a); scene.y=monteTG(T)+cy+CX*Math.sin(a)-CY*Math.cos(a); scene.cacherOmbre=true; return true; }
    if(T>=T1){ const e=douxE(entreE(T,tYou-.15,tYou+.15))*(1-douxE(entreE(T,tYou+1.1,tYou+1.5))); if(e<=0) return false; P.gesteD='ouverte'; const va=(v,x,y,z)=>{ v.x+=(x-v.x)*e; v.y+=(y-v.y)*e; v.z+=(z-v.z)*e; }; va(P.md,1.0,3.0,.25); va(P.cd,.92,2.1,.05); va(P.mg,-1.0,3.0,.25); va(P.cg,-.92,2.1,.05); P.sautY=.32*Math.abs(Math.sin((T-tYou)*5.2))*e; return true; }
    return false; }});

  const mains=(n)=>`<span style="display:flex;align-items:center;justify-content:center;font-size:140px;line-height:1">${mainsSvgGS(n,168)}</span>`;
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:f,choix:[2,3,5].map((n,i)=>[mains(n),noms[i]])});
  const mt=(F,k)=>`<g opacity=".4" style="filter:blur(6px)">${formeSvgGF({...F,x:F.x+4,y:F.y+11},{coul:'#4a2508',bord:'#4a2508',ep:14})}</g>`+formeSvgGF(F,{coul:k,ep:14});
  miniShortGS(outils,q-.3,`Tous les triangles${NBSP}!`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><rect width="1000" height="560" rx="40" fill="#f3cf9b"/><g stroke="#d9ab6c" stroke-width="4"><path d="M0 93 H1000 M0 187 H1000 M0 280 H1000 M0 373 H1000 M0 467 H1000"/></g>${mt({type:'triangle',x:180,y:178,t:236,a:0},'rouge')}${mt({type:'disque',x:500,y:146,t:200},'violet')}${mt({type:'triangle',x:816,y:166,t:270,h:116,a:0},'vert')}${mt({type:'carre',x:178,y:412,t:176,a:.26},'orange')}${mt({type:'triangle',x:500,y:378,t:236,a:PI},'bleu')}${mt({type:'carre',x:816,y:410,t:184,a:0},'jaune')}</svg>`);
  return { clips,FIN,titre:'Les tapis de gymnastique',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:(P,T,cam)=>{ racine.rotation.order='ZYX'; racine.rotation.z=0; J(P,T,cam); } };
};
