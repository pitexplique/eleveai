/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 53 : « Le collier de la forêt » (notion « Les motifs », micro gs_motif_continuer), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md. Voix : manim/voix/margo-gs-motif-continuer-short.json.
   Tout le film en PLEIN ÉCRAN : une forêt d'automne, un grand tronc couché, vu d'un peu au-dessus ; une chouette sur sa branche.
   Le collier est POSÉ sur le tronc, en trois rangées (une rangée = le morceau qui revient : gland, feuille, feuille), le fil fait une boucle d'une rangée à l'autre.
   Chaque gland et chaque feuille est ENFILÉ sur le fil ; une aiguille au bout. Une couleur par sorte : gland marron, feuille orange, champignon rouge.
   Question : gland, feuille, feuille (deux fois), gland, feuille, la place vide ? A un gland, B une feuille, C un champignon → B.
   Réponse : la feuille s'envole du sol et se pose sur la place vide ; le vent emporte le collier, Ti Margo court derrière ; à la fin, il est accroché à la branche de la chouette.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['motif-continuer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.44,'01-question':20.175,'01b-reponse':16.52,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tFor=m0('forêt'), tGla0=m0('glands'), tFeu0=m0('feuilles'), tFais=m0('fais'), tColl0=m0('collier'), tTronc=m0('tronc');
  const mq=m('01-question'), W=[mq('gland'),mq('feuille'),mq('feuille',2),mq('gland',2),mq('feuille',3),mq('feuille',4),mq('gland',3),mq('feuille',5)], tQu=mq("Qu'est-ce"), noms=[mq('gland',4),mq('feuille',6),mq('champignon')];
  const mr=m('01b-reponse'), tB=mr('B'), tUnG=mr('gland'), tDeuxF=mr('feuilles'), tRec=mr('recommence'), tManque=mr('manque'), tFeuR=mr('feuille'), tGlaR=mr('gland',2), tChR=mr('champignon'), tOh=mr('Oh'), tVent=mr('vent'), tColR=mr('collier');
  const finTitre=tFor-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const tLeve=tVent-.25, tParti=tVent+2.1, tCourt=tVent+.15;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe CF) ---------- */
  function toileSvgCF(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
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

  /* ---------- les trésors : (x, y) = le point du fil ; a = la direction du fil ; l = lumière dorée, pale = « pas dans la règle » ---------- */
  const FIL=['#3b2a1e','#9a7452'];
  function contourCF(c,k){ c.beginPath(); if(k==='gland'){ c.ellipse(0,10,37,45,0,0,2*PI); c.moveTo(46,-20); c.ellipse(0,-20,46,30,0,0,2*PI); }
    else if(k==='feuille'){ c.moveTo(0,-80); c.bezierCurveTo(50,-52,54,24,0,54); c.bezierCurveTo(-54,24,-50,-52,0,-80); c.closePath(); }
    else { c.moveTo(-64,-8); c.ellipse(0,-8,64,50,0,PI,2*PI); c.closePath(); c.rect(-24,-12,48,62); } }
  function tresorCF(c,k,x,y,{s=1,a=0,l=0,pale=0,alpha=1,ombre=true,trous=true}={}){ if(alpha<=0) return; c.save(); c.translate(x,y); c.globalAlpha*=alpha; c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=24; contourCF(c,k); c.stroke(); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha*=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.85)'; c.lineWidth=22; contourCF(c,k); c.stroke(); c.restore(); }
    if(ombre){ c.save(); c.translate(8,12); c.fillStyle='rgba(40,25,10,.28)'; contourCF(c,k); c.fill(); c.restore(); }
    if(k==='gland'){ /* le fruit, puis son chapeau, sa queue */
      c.fillStyle='#d39a4a'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.ellipse(0,10,37,45,0,0,2*PI); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-15,6,8,18,-.15,0,2*PI); c.fill(); c.fillStyle='#6b3f1a'; c.beginPath(); c.arc(0,55,5,0,2*PI); c.fill();
      c.strokeStyle='#5c3417'; c.lineWidth=9; c.beginPath(); c.moveTo(0,-46); c.quadraticCurveTo(2,-60,10,-68); c.stroke();
      c.fillStyle='#8a5a2b'; c.strokeStyle='#3f2410'; c.lineWidth=6; c.beginPath(); c.moveTo(-46,-16); c.bezierCurveTo(-46,-56,46,-56,46,-16); c.quadraticCurveTo(0,-2,-46,-16); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='rgba(63,36,16,.6)'; c.lineWidth=3; for(const u of [-26,-8,10,28]){ c.beginPath(); c.moveTo(u-8,-38); c.lineTo(u+8,-16); c.moveTo(u+8,-38); c.lineTo(u-8,-16); c.stroke(); } }
    else if(k==='feuille'){ c.strokeStyle='#a14a00'; c.lineWidth=8; c.beginPath(); c.moveTo(0,52); c.quadraticCurveTo(2,70,8,84); c.stroke();
      c.fillStyle='#ff8a1c'; c.strokeStyle='#a14a00'; c.lineWidth=6; contourCF(c,k); c.fill(); c.stroke(); c.strokeStyle='#c45a00'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-68); c.lineTo(0,50); for(const v of [-42,-14,14]){ c.moveTo(0,v+14); c.lineTo(26,v-4); c.moveTo(0,v+14); c.lineTo(-26,v-4); } c.stroke();
      c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(-18,-28,8,20,.3,0,2*PI); c.fill(); }
    else { c.fillStyle='#fff5e6'; c.strokeStyle='#8a7258'; c.lineWidth=6; c.beginPath(); c.roundRect(-24,-14,48,64,[6,6,18,18]); c.fill(); c.stroke();
      c.fillStyle='#e8382f'; c.strokeStyle='#8f1111'; c.beginPath(); c.moveTo(-64,-8); c.ellipse(0,-8,64,50,0,PI,2*PI); c.quadraticCurveTo(0,4,-64,-8); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#fff'; for(const [u,v,rr] of [[-30,-28,9],[4,-44,10],[34,-24,8],[-6,-20,7]]){ c.beginPath(); c.arc(u,v,rr,0,2*PI); c.fill(); } }
    /* enfilé : les deux trous, et pour la feuille le fil qui passe dessus entre les trous */
    if(trous&&k!=='champignon'){ const e=k==='gland'?31:28; if(k==='feuille'){ for(const [kk,w] of [[FIL[0],12],[FIL[1],5]]){ c.strokeStyle=kk; c.lineWidth=w; c.beginPath(); c.moveTo(-e,0); c.lineTo(e,0); c.stroke(); } }
      c.fillStyle='#2b1a10'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*e,0,5,8,0,0,2*PI); c.fill(); } }
    c.restore(); }

  /* ---------- le fil en trois rangées, posé sur le tronc ---------- */
  const seg=(a,b)=>{ const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/5)); return Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]); };
  const arcP=(cx,cy,rr,a0,a1)=>{ const n=Math.max(8,Math.ceil(Math.abs(a1-a0)*rr/5)); return Array.from({length:n+1},(_,i)=>{ const a=a0+(a1-a0)*i/n; return [cx+rr*Math.cos(a),cy+rr*Math.sin(a)]; }); };
  function cheminCF(Q,aig){ const P=[Q[0]]; for(const p of Q) if(Math.hypot(p[0]-P[P.length-1][0],p[1]-P[P.length-1][1])>.5) P.push(p); const S=[0]; for(let i=1;i<P.length;i++) S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
    const L=S[S.length-1], at=s=>{ s=Math.max(0,Math.min(L,s)); let lo=0,hi=S.length-1; while(hi-lo>1){ const mi=(lo+hi)>>1; if(S[mi]<=s) lo=mi; else hi=mi; } const u=(s-S[lo])/((S[hi]-S[lo])||1), a=P[lo], b=P[hi]; return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])]; };
    const ou=(x,y)=>{ let k=0,d=1e9; P.forEach((p,i)=>{ const e=Math.hypot(p[0]-x,p[1]-y); if(e<d){ d=e; k=i; } }); return S[k]; };
    return {P,S,L,at,ou,sC:L-aig,aig}; }
  const XS=[230,520,810], YS=[250,470,690], MF=120, XL=XS[0]-MF, XR=XS[2]+MF;
  const COL=(()=>{ const Q=[]; YS.forEach((y,i)=>{ const der=i===2; Q.push(...seg([XL,y],[der?XR+120:XR,y])); if(!der){ const y2=YS[i+1], ym=(y+y2)/2; Q.push(...arcP(XR,(y+ym)/2,(ym-y)/2,-PI/2,PI/2),...seg([XR,ym],[XL,ym]),...arcP(XL,(ym+y2)/2,(y2-ym)/2,-PI/2,-3*PI/2)); } }); return cheminCF(Q,120); })();
  const SLOT=COL.ou(XS[2],YS[2]), KS=[['gland','feuille','feuille'],['gland','feuille','feuille'],['gland','feuille',null]], ST=1.12;
  function filCF(c){ c.save(); c.lineCap='round'; c.lineJoin='round'; const n=COL.S.findIndex(v=>v>COL.sC);
    for(const [k,w] of [[FIL[0],12],[FIL[1],5]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); for(let i=0;i<n;i++) i?c.lineTo(...COL.P[i]):c.moveTo(...COL.P[i]); c.stroke(); }
    /* un nœud au début */ const [x0,y0]=COL.P[0]; c.fillStyle=FIL[0]; c.beginPath(); c.arc(x0,y0,13,0,2*PI); c.fill(); c.fillStyle=FIL[1]; c.beginPath(); c.arc(x0-3,y0-3,5,0,2*PI); c.fill();
    /* l'aiguille */ const [xa,ya,an]=COL.at(COL.sC), L=COL.aig; c.translate(xa,ya); c.rotate(an); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-6,-9); c.lineTo(L*.8,-6); c.lineTo(L,0); c.lineTo(L*.8,6); c.lineTo(-6,9); c.quadraticCurveTo(-14,0,-6,-9); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(8,-3,L*.6,2.5); c.fillStyle='#495057'; c.beginPath(); c.ellipse(4,0,8,3.5,0,0,2*PI); c.fill(); c.restore(); }
  function cadreCF(c,i,l){ if(l<=.02) return; const y=YS[i]; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=28; for(const [k,w] of [['#e8590c',15],['#ffe34d',8]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(XL+16,y-104,XR-XL-32,208,44); c.stroke(); c.shadowBlur=0; } c.restore(); }
  function placeVideCF(c,T,alpha){ if(alpha<=.02) return; const [x,y]=[XS[2],YS[2]]; c.save(); c.globalAlpha*=alpha; c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(x,y,70,0,2*PI); c.fill(); c.strokeStyle='#6c6577'; c.lineWidth=7; c.setLineDash([16,12]); c.beginPath(); c.arc(x,y,70,0,2*PI); c.stroke(); c.restore(); if(alpha>.5) demandeCT(c,x,y,40,zoom(T,tQu,.4)); }

  /* ---------- la forêt d'automne, le grand tronc ---------- */
  const TH=150, TB=800;
  const FORET=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,900); g.addColorStop(0,'#bfe3ff'); g.addColorStop(1,'#fff1d6'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    /* les arbres du fond : troncs, feuillages roux */ for(const [x,w,k] of [[40,46,'#ffb347'],[300,40,'#ffd166'],[640,52,'#f4845f'],[950,44,'#ffb347']]){ c.fillStyle='#8c6a4f'; c.fillRect(x-w/2,0,w,900); c.fillStyle=k; for(const [u,v,rr] of [[-70,60,80],[10,20,90],[80,70,74],[0,110,70]]){ c.beginPath(); c.arc(x+u,v,rr,0,7); c.fill(); } }
    c.fillStyle='rgba(255,241,214,.45)'; c.fillRect(0,0,1080,900);
    /* le sol : feuilles mortes, mousse */ g=c.createLinearGradient(0,760,0,1920); g.addColorStop(0,'#b58b55'); g.addColorStop(.3,'#a7774a'); g.addColorStop(1,'#8c6239'); c.fillStyle=g; c.fillRect(0,760,1080,1160);
    for(let k=0;k<140;k++){ const x=(k*173)%1080, y=990+(k*97)%920; c.fillStyle=['#c97a2c','#d9a441','#8f5a2a','#b5652b'][k%4]; c.globalAlpha=.55; c.beginPath(); c.ellipse(x,y,16,7,(k%7)*.5,0,7); c.fill(); } c.globalAlpha=1;
    c.fillStyle='#7d9a3e'; for(const [x,y,w] of [[60,1010,120],[980,1060,110],[520,1880,160]]){ c.beginPath(); c.ellipse(x,y,w,26,0,0,7); c.fill(); }
    /* l'ombre du tronc sur le sol */ c.fillStyle='rgba(40,25,10,.3)'; c.beginPath(); c.ellipse(540,TB+18,640,34,0,0,7); c.fill();
    /* le tronc : une grosse écorce, plus claire au milieu (vu d'un peu au-dessus) */ g=c.createLinearGradient(0,TH,0,TB); g.addColorStop(0,'#6b4426'); g.addColorStop(.12,'#9c6c43'); g.addColorStop(.5,'#b98a5c'); g.addColorStop(.88,'#9c6c43'); g.addColorStop(1,'#5e3a20'); c.fillStyle=g; c.fillRect(-20,TH,1120,TB-TH);
    c.strokeStyle='rgba(70,40,18,.35)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<26;k++){ const y=TH+20+(k*53)%(TB-TH-40), x=(k*211)%1000; c.beginPath(); c.moveTo(x,y); c.bezierCurveTo(x+60,y-6,x+120,y+6,x+190,y); c.stroke(); }
    c.strokeStyle='#4a2c14'; c.lineWidth=7; c.beginPath(); c.moveTo(-20,TH); c.lineTo(1100,TH); c.moveTo(-20,TB); c.lineTo(1100,TB); c.stroke();
    /* un peu de mousse sur l'écorce, loin du collier */ c.fillStyle='#8db54b'; for(const [x,y,w] of [[40,TB-14,70],[1030,TH+16,60],[500,TB-10,50]]){ c.beginPath(); c.ellipse(x,y,w,14,0,0,7); c.fill(); } },true);
  /* la chouette, sur sa branche en haut à droite ; elle cligne des yeux */
  const BR=[[1100,132],[760,150]];
  function chouetteCF(c,T,x,y,s,tete=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#8a6240'; c.strokeStyle='#4a2c14'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-70,62,74,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e9d3b0'; c.beginPath(); c.ellipse(0,-56,40,52,0,0,7); c.fill();
    c.strokeStyle='rgba(138,98,64,.7)'; c.lineWidth=3; for(const [u,v] of [[-14,-60],[10,-50],[-6,-34],[16,-26],[-18,-20]]){ c.beginPath(); c.moveTo(u-7,v); c.quadraticCurveTo(u,v+7,u+7,v); c.stroke(); }
    c.fillStyle='#6b4426'; c.strokeStyle='#4a2c14'; c.lineWidth=5; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*54,-64,20,50,g*.15,0,7); c.fill(); c.stroke(); }
    c.save(); c.rotate(tete); c.fillStyle='#8a6240'; c.beginPath(); c.ellipse(0,-150,58,50,0,0,7); c.fill(); c.stroke(); for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*30,-190); c.lineTo(g*46,-222); c.lineTo(g*50,-180); c.closePath(); c.fill(); c.stroke(); }
    const cl=((T*.37)%1)>.94?.12:1; for(const g of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(g*24,-152,24,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc107'; c.beginPath(); c.ellipse(g*24,-152,17,17*cl,0,0,7); c.fill(); if(cl>.5){ c.fillStyle='#212529'; c.beginPath(); c.arc(g*24+2,-151,9,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(g*24+5,-155,3,0,7); c.fill(); } }
    c.fillStyle='#ff922b'; c.strokeStyle='#a84300'; c.lineWidth=3; c.beginPath(); c.moveTo(-9,-136); c.lineTo(9,-136); c.lineTo(0,-118); c.closePath(); c.fill(); c.stroke(); c.restore();
    c.strokeStyle='#e8590c'; c.lineWidth=6; c.lineCap='round'; for(const g of [-1,1]) for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(g*20+d,-4); c.lineTo(g*20+d*1.4,6); c.stroke(); } c.restore(); }
  /* la chouette, sur une souche en bas à droite (sous la carte pendant la question) */
  function souche(c,T,tete){ c.save(); c.fillStyle='rgba(40,25,10,.3)'; c.beginPath(); c.ellipse(935,1912,150,20,0,0,7); c.fill(); c.fillStyle='#8a5a33'; c.strokeStyle='#4a2c14'; c.lineWidth=6; c.beginPath(); c.moveTo(830,1930); c.lineTo(850,1806); c.lineTo(1020,1806); c.lineTo(1040,1930); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(935,1806,86,22,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(92,51,23,.6)'; c.lineWidth=3; for(const r of [60,38,16]){ c.beginPath(); c.ellipse(935,1806,r,r*.26,0,0,7); c.stroke(); } c.restore(); chouetteCF(c,T,935,1808,.6,tete); }
  function brancheCF(c){ c.save(); c.lineCap='round'; for(const [k,w] of [['#4a2c14',30],['#7a5230',22]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...BR[0]); c.quadraticCurveTo(930,128,BR[1][0],BR[1][1]); c.stroke(); } c.fillStyle='#ffb347'; for(const [x,y] of [[780,136],[840,124]]){ c.beginPath(); c.ellipse(x,y,22,12,-.5,0,7); c.fill(); } c.restore(); }
  /* le panier en osier : (x, y) = le haut de son anse */
  function panierCF(c,x,y,{lg=0,lf=0}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; for(const [k,w] of [['#6b3f1a',16],['#c8915a',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x-92,y+92); c.bezierCurveTo(x-92,y-12,x+92,y-12,x+92,y+92); c.stroke(); }
    tresorCF(c,'gland',x-40,y+78,{s:.62,a:-.3,l:lg,trous:false,ombre:false}); tresorCF(c,'feuille',x+30,y+64,{s:.62,a:.35,l:lf,trous:false,ombre:false}); tresorCF(c,'gland',x+4,y+86,{s:.55,a:.2,l:lg,trous:false,ombre:false});
    c.fillStyle='#c8915a'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.moveTo(x-112,y+90); c.lineTo(x+112,y+90); c.lineTo(x+86,y+210); c.lineTo(x-86,y+210); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(107,63,26,.55)'; c.lineWidth=4; for(let v=y+118;v<y+206;v+=26){ c.beginPath(); c.moveTo(x-104+(v-y-90)*.2,v); c.lineTo(x+104-(v-y-90)*.2,v); c.stroke(); } c.fillStyle='#a8743f'; c.beginPath(); c.roundRect(x-118,y+82,236,20,8); c.fill(); c.stroke(); c.restore(); }
  /* le vent : des souffles blancs */
  function ventCF(c,T,l){ if(l<=.02) return; c.save(); c.strokeStyle=`rgba(255,255,255,${.75*l})`; c.lineWidth=8; c.lineCap='round'; for(let k=0;k<6;k++){ const u=((T*.9+k*.29)%1), x=-400+u*1700, y=[180,420,620,330,760,520][k]; c.beginPath(); c.moveTo(x,y); c.bezierCurveTo(x+120,y-40,x+210,y+34,x+330,y); c.bezierCurveTo(x+410,y-30,x+390,y-92,x+340,y-68); c.stroke(); } c.restore(); }

  /* ---------- le collier : les trésors posés, au rythme de la voix ---------- */
  const tPose=i=>tFais+.05+i*.3;
  function collierCF(c,T,{pose=true,lum=()=>0,vide=0,feuilleArrivee=false}={}){ filCF(c); KS.forEach((row,i)=>row.forEach((k,j)=>{ const n=i*3+j; if(!k) return; const z=pose?1:(T<tPose(n)?0:zoom(T,tPose(n),.3)); if(z<=0) return;
      c.save(); c.translate(XS[j],YS[i]); c.scale(z,z); tresorCF(c,k,0,0,{s:ST,l:lum(i,j)}); c.restore(); })); if(vide>0) placeVideCF(c,T,vide); }
  /* les choix, posés sur le sol ; la feuille s'envole et se pose sur la place vide */
  const XC=[210,520,830], YC=878, CH=['gland','feuille','champignon'], disques=XC.map(x=>({type:'disque',x,y:YC,t:150}));
  const DIRS={dirs:[PI,PI,PI],ep:6};
  const tF1=tFeuR-.05, tF0=tF1-1.25;
  function feuilleVole(c,T,l){ const u=douxE(entreE(T,tF0,tF1)), x=mel(XC[1],XS[2],u)+Math.sin(u*PI*3)*60*(1-u), y=mel(YC,YS[2],u)-Math.sin(PI*u)*120, a=.5*Math.sin(u*PI*4)*(1-u); tresorCF(c,'feuille',x,y,{s:ST,a,l,trous:u>=1}); }

  /* ---------- les places de Ti Margo ---------- */
  const GRAND={x:400,sol:1720,ech:205,ry:.1}, PETIT={x:176,sol:1650,ech:150,ry:.14}, MG=[200,1330];
  /* sa main gauche (à gauche de l'écran) va au pixel (px, py) : mainVersGF en miroir */
  function mainGaucheCF(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  const course=T=>{ const u=entreE(T,tCourt,f-.3); return {x:mel(176,1320,u),sol:1650,ech:150,ry:1.25}; };
  const plein=T=>T>=f||T<q?GRAND:T>=tCourt?course(T):PETIT;

  function dessiner(T){ const c=K.fond; FORET(c);
    if(T>=f){ /* Ti Margo a rattrapé son collier : il est de nouveau sur le tronc, complet */ collierCF(c,T,{vide:0}); tresorCF(c,'feuille',XS[2],YS[2],{s:ST}); for(let i=0;i<3;i++) cadreCF(c,i,.9);
      souche(c,T,T>=f?.2*Math.sin(T*1.3):0); panierCF(c,820,1530); return; }
    souche(c,T,T>=tLeve&&T<f?-.35:.08*Math.sin(T*.9));
    if(T<q){ collierCF(c,T,{pose:false}); const lg=Math.max(lumGF(T,tGla0,tGla0+1),0), lf=lumGF(T,tFeu0,tFeu0+1); panierCF(c,...MG,{lg,lf}); return; }
    const enR=T>=r, vole=passe(T,tLeve,tParti);
    if(!enR){ collierCF(c,T,{lum:(i,j)=>{ const n=i*3+j; return n<8?lumGF(T,W[n],W[n]+.9):0; },vide:1});
      XC.forEach((x,i)=>tresorCF(c,CH[i],x,YC,{s:ST,trous:false,l:lumGF(T,noms[i],noms[i]+1.1)})); K.pastilles(c,T,0,disques,DIRS); return; }
    /* la réponse */ ventCF(c,T,lumGF(T,tOh-.1,tParti+.4,.4,.5));
    c.save(); if(vole>0){ const sx=XS[1], sy=YS[1]; c.translate(sx+vole*1100,sy-vole*900+Math.sin(vole*PI*3)*60); c.rotate(.7*vole+.12*Math.sin(T*6)*vole); c.scale(1-.35*vole,1-.35*vole); c.translate(-sx,-sy); }
    const arrive=T>=tF1;
    if(vole<1){ for(let i=0;i<3;i++) cadreCF(c,i,(i===0?lumGF(T,tDeuxF-.1,1e9,.4):i===1?lumGF(T,tRec,1e9,.4):lumGF(T,tF1+.1,1e9,.4))*.9*(1-passe(T,tOh-.25,tOh+.1)));
      collierCF(c,T,{lum:(i,j)=>i===0?lumGF(T,[tUnG,tDeuxF,tDeuxF][j],[tUnG,tDeuxF,tDeuxF][j]+1):i===2&&j===1?lumGF(T,tManque-.1,tManque+1.2):0,vide:arrive?0:1-passe(T,tF1-.3,tF1)});
      if(arrive) tresorCF(c,'feuille',XS[2],YS[2],{s:ST,l:lumGF(T,tF1,tF1+1.4)}); }
    c.restore();
    if(!arrive) feuilleVole(c,T,0);
    tresorCF(c,'gland',XC[0],YC,{s:ST,trous:false,l:lumGF(T,tGlaR,tGlaR+1.3)}); tresorCF(c,'champignon',XC[2]+secoue(T,tChR),YC,{s:ST,pale:lumGF(T,tChR-.1,tChR+1.1)});
    if(T<tOh-.2) K.pastilles(c,T,0,disques,DIRS); }

  const svg=k=>{ const c=toileSvgCF(); tresorCF(c,k,0,k==='gland'?-4:k==='feuille'?-2:10,{s:1.02,trous:false}); return `<svg width="330" height="186" viewBox="-165 -93 330 186" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:tOh-.2,choix:CH.map((k,i)=>[svg(k),noms[i]])});
  /* la miniature : le tronc, deux fois gland, feuille, feuille, puis la place vide ; rien ne donne la réponse */
  const cm=toileSvgCF(); cm.save(); cm.lineCap='round'; for(const [k,w] of [[FIL[0],12],[FIL[1],5]]){ cm.strokeStyle=k; cm.lineWidth=w; cm.beginPath(); cm.moveTo(30,280); cm.lineTo(970,280); cm.stroke(); } ['gland','feuille','feuille','gland','feuille','feuille'].forEach((k,i)=>tresorCF(cm,k,72+i*133,280,{s:.86})); cm.fillStyle='rgba(255,255,255,.55)'; cm.beginPath(); cm.arc(872,280,62,0,2*PI); cm.fill(); cm.strokeStyle='#6c6577'; cm.lineWidth=7; cm.setLineDash([16,12]); cm.stroke(); cm.restore();
  miniShortGS(outils,q-.3,`Et après${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="troncCF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4426"/><stop offset=".15" stop-color="#9c6c43"/><stop offset=".5" stop-color="#b98a5c"/><stop offset=".85" stop-color="#9c6c43"/><stop offset="1" stop-color="#5e3a20"/></linearGradient><clipPath id="cadreCF"><rect width="1000" height="560" rx="40"/></clipPath></defs><g clip-path="url(#cadreCF)"><rect width="1000" height="560" fill="#ffe8b8"/><rect y="90" width="1000" height="380" fill="url(#troncCF)"/>${cm.svg()}<text x="872" y="306" text-anchor="middle" font-size="76" font-weight="900" fill="#c2255c" font-family="Segoe UI">?</text></g></svg>`);
  return { clips,FIN,titre:'Le collier de la forêt',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T<q){ mainGaucheCF(P,...MG,GRAND); return false; }
        if(T>=tCourt&&T<f){ marcher((T-tCourt)*1.4,P); return true; } if(T>=tOh-.2&&T<tCourt){ g.oups(); return true; } return false; }}) };
};
