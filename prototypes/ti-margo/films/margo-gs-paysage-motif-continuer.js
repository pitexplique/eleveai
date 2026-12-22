/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 53 : « Les colliers de la bijoutière » (notion « Les motifs », micro gs_motif_continuer), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md. Voix : manim/voix/margo-gs-motif-continuer-paysage.json.
   Tout le film en PLEIN ÉCRAN. Céleste est bijoutière : son atelier, son établi, ses bols de perles, sa loupe à l'œil.
   Une couleur ET une forme par sorte de perle : rouge ronde, verte cube, bleue olive, violette diamant, jaune étoile, blanche ronde nacrée.
   Le collier est POSÉ sur la feutrine de l'établi, vu de dessus ; chaque perle est enfilée sur le fil ; une aiguille au bout du fil.
   01-02 : un collier en ligne. Q1 : rangées de deux (rouge, bleue), Q2 : rangées de trois (violette, jaune, jaune) : une rangée = le morceau qui revient.
   Q1 : rouge, bleue, rouge, bleue, rouge, la place vide ? A bleue, B rouge, C verte → A.
   Q2 : violette, jaune, jaune (deux fois), violette, jaune, la place vide ? A violette, B blanche, C jaune → C.
   La bonne perle saute de son bol sur l'aiguille et glisse sur le fil jusqu'à la place vide, seulement pendant la réponse.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['motif-continuer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.075,'01-regle':14.89,'02-dire':10.77,'03-question':16.99,'03b-reponse':14.02,'04-question':21.89,'04b-reponse':18.17,'05-appris':10.095,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-regle':1.4,'02-dire':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tCel=m0('Céleste'), tBij=m0('bijoutière'), tCol0=m0('colliers'), tBag=m0('bagues'), tPer0=m0('perles'), tCont0=m0('continuer');
  const m1=m('01-regle'), tReg1=m1('Regarde'), D1=[m1('rouge'),m1('verte'),m1('verte',2),m1('rouge',2),m1('verte',3),m1('verte',4)], tPar1=m1('pareil'), tUne1=m1('rouge',3), tVer1=m1('vertes'), tRec1=m1('recommence'), tRegle1=m1('règle');
  const m2=m('02-dire'), tDis2=m2('dis'), D2=[m2('rouge'),m2('verte'),m2('verte',2),m2('rouge',2),m2('verte',3),m2('verte',4)], tRec2=m2('recommence'), tRou2=m2('rouge',3);
  const mq=m('03-question'), W1=[mq('rouge'),mq('bleue'),mq('rouge',2),mq('bleue',2),mq('rouge',3)], tQuel1=mq('Quelle'), cq1=[mq('bleue',3),mq('rouge',4),mq('verte')];
  const mr=m('03b-reponse'), tA=mr('A'), tUneR=mr('rouge'), tUneB=mr('bleue'), tRecR=mr('recommence'), tApR=mr('rouge',2), tBleR=mr('bleue',2), tRouges=mr('rouges'), tVerR=mr('verte');
  const mq2=m('04-question'), W2=[mq2('violette'),mq2('jaune'),mq2('jaune',2),mq2('violette',2),mq2('jaune',3),mq2('jaune',4),mq2('violette',3),mq2('jaune',5)], tQuel2=mq2('Quelle'), tDoigt=mq2('doigt'), cq2=[mq2('violette',4),mq2('blanche'),mq2('jaune',6)];
  const ms=m('04b-reponse'), tC=ms('C'), tVioR=ms('violette'), tJauR=ms('jaunes'), tApV=ms('violette',2), tSeule=ms('jaune'), tEnc=ms('encore'), tUne3=ms('une',3), tVio3=ms('violette',3), tBlaR=ms('blanche'), tOh=ms('Oh');
  const mA=m('05-appris'), tCher=mA('cherche'), tRev=mA('revient'), tRegA=mA('règle'), tDisA=mA('dis'), tSais=mA('sais'), tApA=mA('après');
  const finTitre=tCel-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tFinQ=tOh-.3;
  /* « non » : la perle se secoue un peu */
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes perles (suffixe BJ) ---------- */
  function toileSvgBJ(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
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

  /* ---------- les perles : une couleur et une forme par sorte ; (x, y) = le centre, a = la direction du fil ---------- */
  const PERLE={rouge:['#f03e3e','#8f1111','ronde'],verte:['#40c057','#1b6e2d','cube'],bleue:['#3b8ef0','#0b4a8f','olive'],violette:['#9775fa','#4a2aa8','diamant'],jaune:['#ffd43b','#a86f00','etoile'],blanche:['#ffffff','#5c6670','ronde']};
  const RP=62, BORD={ronde:1,olive:1.12,cube:.86,diamant:1,etoile:.74};
  function contourBJ(c,forme,R){ c.beginPath();
    if(forme==='ronde') c.arc(0,0,R,0,2*PI); else if(forme==='olive') c.ellipse(0,0,R*1.12,R*.8,0,0,2*PI); else if(forme==='cube') c.roundRect(-R*.86,-R*.86,R*1.72,R*1.72,R*.24);
    else if(forme==='diamant'){ [[-R,0],[-R*.5,-R*.9],[R*.5,-R*.9],[R,0],[R*.5,R*.9],[-R*.5,R*.9]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); }
    else { for(let k=0;k<10;k++){ const a=-PI/2+k*PI/5, r=k%2?R*.52:R*1.1; k?c.lineTo(Math.cos(a)*r,Math.sin(a)*r+R*.08):c.moveTo(Math.cos(a)*r,Math.sin(a)*r+R*.08); } c.closePath(); } }
  function perleBJ(c,k,x,y,{s=1,a=0,l=0,pale=0,alpha=1,ombre=true,trous=true}={}){ if(alpha<=0) return; const [f,b,forme]=PERLE[k], R=RP*s; c.save(); c.translate(x,y); c.globalAlpha*=alpha;
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=44; c.strokeStyle='#ffd43b'; c.lineWidth=20*s; c.lineJoin='round'; c.rotate(a); contourBJ(c,forme,R*1.12); c.stroke(); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha*=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.85)'; c.lineWidth=18*s; c.lineJoin='round'; c.rotate(a); contourBJ(c,forme,R*1.12); c.stroke(); c.restore(); }
    c.rotate(a); c.lineJoin='round';
    if(ombre){ c.save(); c.translate(7*s,10*s); c.fillStyle='rgba(50,35,20,.25)'; contourBJ(c,forme,R); c.fill(); c.restore(); }
    c.fillStyle=f; contourBJ(c,forme,R); c.fill();
    /* les reflets, les facettes */
    c.fillStyle='rgba(255,255,255,.55)';
    if(forme==='ronde'){ if(k==='blanche'){ c.fillStyle='rgba(255,192,214,.45)'; c.beginPath(); c.arc(R*.18,R*.2,R*.62,0,2*PI); c.fill(); c.fillStyle='rgba(255,255,255,.9)'; } c.beginPath(); c.ellipse(-R*.36,-R*.38,R*.3,R*.18,-.7,0,2*PI); c.fill(); }
    else if(forme==='olive'){ c.beginPath(); c.ellipse(-R*.4,-R*.36,R*.34,R*.13,-.25,0,2*PI); c.fill(); }
    else if(forme==='cube'){ c.fillStyle='rgba(255,255,255,.32)'; c.beginPath(); c.roundRect(-R*.86,-R*.86,R*1.72,R*.5,[R*.24,R*.24,0,0]); c.fill(); c.strokeStyle='rgba(27,110,45,.55)'; c.lineWidth=4*s; c.beginPath(); c.roundRect(-R*.5,-R*.5,R,R,R*.12); c.stroke(); }
    else if(forme==='diamant'){ c.strokeStyle='rgba(74,42,168,.55)'; c.lineWidth=4*s; c.beginPath(); c.moveTo(-R*.5,-R*.9); c.lineTo(-R*.22,0); c.lineTo(-R*.5,R*.9); c.moveTo(R*.5,-R*.9); c.lineTo(R*.22,0); c.lineTo(R*.5,R*.9); c.moveTo(-R,0); c.lineTo(R,0); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(-R*.5,-R*.9); c.lineTo(-R*.22,0); c.lineTo(-R,0); c.closePath(); c.fill(); }
    else { c.beginPath(); c.ellipse(-R*.16,-R*.3,R*.16,R*.1,-.6,0,2*PI); c.fill(); }
    c.strokeStyle=b; c.lineWidth=6*s; contourBJ(c,forme,R); c.stroke();
    /* le trou du fil, des deux côtés */
    if(trous){ const e=R*BORD[forme]; c.fillStyle=b; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*(e-5*s),forme==='etoile'?R*.08:0,4.5*s,8*s,0,0,2*PI); c.fill(); } }
    c.restore(); }

  /* ---------- le fil : une suite de points serrés ; at(s) = [x, y, angle] à la longueur s ---------- */
  const seg=(a,b)=>{ const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/5)); return Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]); };
  const arcP=(cx,cy,r,a0,a1)=>{ const n=Math.max(8,Math.ceil(Math.abs(a1-a0)*r/5)); return Array.from({length:n+1},(_,i)=>{ const a=a0+(a1-a0)*i/n; return [cx+r*Math.cos(a),cy+r*Math.sin(a)]; }); };
  function cheminBJ(Q,aig){ const P=[Q[0]]; for(const p of Q) if(Math.hypot(p[0]-P[P.length-1][0],p[1]-P[P.length-1][1])>.5) P.push(p); const S=[0]; for(let i=1;i<P.length;i++) S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
    const L=S[S.length-1], at=s=>{ s=Math.max(0,Math.min(L,s)); let lo=0,hi=S.length-1; while(hi-lo>1){ const mi=(lo+hi)>>1; if(S[mi]<=s) lo=mi; else hi=mi; } const u=(s-S[lo])/((S[hi]-S[lo])||1), a=P[lo], b=P[hi]; return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])]; };
    const ou=(x,y)=>{ let k=0,d=1e9; P.forEach((p,i)=>{ const e=Math.hypot(p[0]-x,p[1]-y); if(e<d){ d=e; k=i; } }); return S[k]; };
    return {P,S,L,at,ou,sC:L-aig,aig}; }
  /* un collier en rangées (une rangée = un morceau), lues comme des lignes : au bout d'une rangée, le fil fait une boucle et revient au début de la suivante ;
     xs, ys = les places des perles ; m = le fil avant et après ; l'aiguille (aig) au bout de la dernière rangée, pointe vers la droite */
  function rangsBJ({xs,ys,m,aig=140}){ const xL=xs[0]-m, xR=xs[xs.length-1]+m, Q=[]; ys.forEach((y,i)=>{ const der=i===ys.length-1; Q.push(...seg([xL,y],[der?xR+aig:xR,y]));
      if(!der){ const y2=ys[i+1], ym=(y+y2)/2; Q.push(...arcP(xR,(y+ym)/2,(ym-y)/2,-PI/2,PI/2),...seg([xR,ym],[xL,ym]),...arcP(xL,(ym+y2)/2,(y2-ym)/2,-PI/2,-3*PI/2)); } });
    const C=cheminBJ(Q,aig); C.places=ys.map(y=>xs.map(x=>C.ou(x,y))); C.xs=xs; C.ys=ys; C.xL=xL; C.xR=xR; return C; }
  function filBJ(c,C,{dx=0,dy=0}={}){ c.save(); c.translate(dx,dy); c.lineCap='round'; c.lineJoin='round'; const n=C.S.findIndex(v=>v>C.sC);
    for(const [k,w] of [['#3b2a1e',12],['#9a7452',5]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); for(let i=0;i<(n<0?C.P.length:n);i++) i?c.lineTo(...C.P[i]):c.moveTo(...C.P[i]); c.stroke(); }
    /* le fermoir doré, au début */ const [x0,y0]=C.P[0]; c.strokeStyle='#a86f00'; c.lineWidth=11; c.beginPath(); c.arc(x0-14,y0,17,0,2*PI); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#a86f00'; c.lineWidth=4; c.beginPath(); c.ellipse(x0-46,y0,17,11,0,0,2*PI); c.fill(); c.stroke();
    /* l'aiguille : le fil passe dans son chas */ const [xa,ya,an]=C.at(C.sC), L=C.aig; c.translate(xa,ya); c.rotate(an); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-6,-9); c.lineTo(L*.8,-6); c.lineTo(L,0); c.lineTo(L*.8,6); c.lineTo(-6,9); c.quadraticCurveTo(-14,0,-6,-9); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(8,-3,L*.6,2.5); c.fillStyle='#495057'; c.beginPath(); c.ellipse(4,0,8,3.5,0,0,2*PI); c.fill(); c.restore(); }
  /* une lumière dorée autour d'un morceau */
  function cadreBJ(c,x0,y0,x1,y1,l){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=30; for(const [k,w] of [['#e8590c',16],['#ffe34d',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,40); c.stroke(); c.shadowBlur=0; } c.restore(); }
  /* la place vide : un rond en pointillés ; le « ? » arrive à « Quelle perle » */
  function placeVide(c,x,y,R,T,tQ,alpha=1){ if(alpha<=.02) return; c.save(); c.globalAlpha*=alpha; c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x,y,R+8,0,2*PI); c.fill(); c.strokeStyle='#6c6577'; c.lineWidth=7; c.setLineDash([16,12]); c.beginPath(); c.arc(x,y,R+8,0,2*PI); c.stroke(); c.restore(); if(alpha>.5) demandeCT(c,x,y,R*.62,zoom(T,tQ,.4)); }
  /* un bol en bois, vu de dessus, avec sa perle couchée dedans */
  function bolBJ(c,x,y,r){ c.save(); c.fillStyle='rgba(50,35,20,.25)'; c.beginPath(); c.arc(x+8,y+12,r,0,2*PI); c.fill(); c.fillStyle='#c8915a'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.arc(x,y,r,0,2*PI); c.fill(); c.stroke(); c.fillStyle='#ecc89c'; c.beginPath(); c.arc(x,y,r-16,0,2*PI); c.fill(); c.strokeStyle='rgba(107,63,26,.35)'; c.lineWidth=4; c.stroke(); c.restore(); }
  /* la feutrine de l'établi, vue de dessus */
  const FEUTRE=decorGF(c=>{ c.fillStyle='#b9804d'; c.fillRect(0,0,1920,1080); c.strokeStyle='rgba(90,50,20,.3)'; c.lineWidth=4; for(let y=54;y<1080;y+=108){ c.beginPath(); c.moveTo(0,y); c.bezierCurveTo(600,y+14,1200,y-14,1920,y+4); c.stroke(); }
    c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=24; c.fillStyle='#ddd6ca'; c.beginPath(); c.roundRect(24,20,1872,1040,26); c.fill(); c.restore(); c.strokeStyle='#8a5a33'; c.lineWidth=7; c.beginPath(); c.roundRect(24,20,1872,1040,26); c.stroke();
 },true);

  /* ---------- 01 et 02 : un collier en ligne : rouge, verte, verte, rouge, verte, verte (et la rouge qui recommence) ---------- */
  const XL=[200,420,640,860,1080,1300,1520], YL=470, SL=1.25, RL=RP*SL, LIGNE=(()=>{ const Q=seg([95,YL],[1860,YL]), C=cheminBJ(Q,240); C.places=XL.map(x=>C.ou(x,YL)); return C; })();
  const KL=['rouge','verte','verte','rouge','verte','verte','rouge'];
  const cadresL=(c,l1,l2,l3=0)=>{ cadreBJ(c,XL[0]-RL-26,YL-RL-30,XL[2]+RL+26,YL+RL+30,l1); cadreBJ(c,XL[3]-RL-26,YL-RL-30,XL[5]+RL+26,YL+RL+30,l2); if(l3>.02) cadreBJ(c,XL[6]-RL-26,YL-RL-30,XL[6]+RL+26,YL+RL+30,l3); };
  function regle(c,T){ FEUTRE(c); filBJ(c,LIGNE); const u=passe(T,tReg1-.05,D1[0]-.45), D=LIGNE.L-RL-45-LIGNE.places[0];
    const lt=lumGF(T,tRegle1,1e9,.4), g1=Math.max(lumGF(T,D1[2]+.25,1e9,.4)*.85,lt), g2=Math.max(lumGF(T,D1[5]+.25,1e9,.4)*.85,lt); cadresL(c,g1,g2);
    for(let i=0;i<6;i++){ const s=LIGNE.places[i]+D*(1-u); if(s>LIGNE.L-RL-45+2) continue; const [x,y,a]=LIGNE.at(s), k=KL[i];
      const l=Math.max(lumGF(T,D1[i],D1[i]+.9),k==='rouge'?lumGF(T,tUne1,tVer1-.2):lumGF(T,tVer1,tRec1-.1)); perleBJ(c,k,x,y,{s:SL,a,l}); } }
  /* 02 : le doigt vert de Ti Margo touche chaque perle au mot dit ; puis la rouge glisse sur le fil */
  function dire(c,T){ FEUTRE(c); filBJ(c,LIGNE); cadresL(c,lumGF(T,D2[2]+.25,tRec2-.4,.4)*.85,lumGF(T,D2[5]+.25,tRec2-.4,.4)*.85,lumGF(T,tRou2+.1,1e9,.4)*.85);
    const u7=passe(T,tRec2+.15,tRou2-.05), s7=mel(LIGNE.L-RL-45,LIGNE.places[6],u7);
    if(T<tRou2+.2) placeVide(c,XL[6],YL,RL,T,1e9,1-passe(T,tRou2-.35,tRou2-.05));
    for(let i=0;i<6;i++) perleBJ(c,KL[i],XL[i],YL,{s:SL,l:lumGF(T,D2[i],D2[i]+.9)});
    if(T>=tRec2+.15){ const [x,y,a]=LIGNE.at(s7); perleBJ(c,'rouge',x,y,{s:SL,a,l:lumGF(T,tRou2,1e9,.3)}); }
    /* le doigt : il arrive d'en bas, saute de perle en perle, va à la place vide, puis repart */
    const arr=[...D2,tRec2], xs=[...XL.slice(0,6),XL[6]], en=1-passe(T,D2[0]-.9,D2[0]-.25), so=passe(T,tRou2-.6,tRou2+.1);
    if(T>D2[0]-.9&&so<1){ let j=0; while(j<arr.length-1&&T>=arr[j+1]-.32) j++; const v=j<arr.length-1?passe(T,arr[j+1]-.32,arr[j+1]-.04):0, x=mel(xs[j],xs[Math.min(j+1,6)],v), hop=Math.sin(PI*v)*46;
      doigtGF(c,x,YL+RL+8+hop+560*(en+so),1.05,PI/2,{qui:'margo'}); } }

  /* ---------- les questions : le collier en rangées ; les trois perles des choix couchées dans trois bols ---------- */
  const XB=[280,600,920], YB=905, RB=112;
  const SQ1=1.2, R1=RP*SQ1, C1=rangsBJ({xs:[420,760],ys:[150,400,650],m:170,aig:230}), K1=[['rouge','bleue'],['rouge','bleue'],['rouge',null]], CH1=['bleue','rouge','verte'];
  const SQ2=1.1, R2=RP*SQ2, C2=rangsBJ({xs:[300,580,860],ys:[150,400,650],m:150,aig:210}), K2=[['violette','jaune','jaune'],['violette','jaune','jaune'],['violette','jaune',null]], CH2=['violette','blanche','jaune'];
  const disques=XB.map(x=>({type:'disque',x,y:YB,t:2*RB})), DIRS={dirs:[-2.3,-2.3,-2.3],ep:8};
  const cadreRang=(c,C,i,R,l)=>cadreBJ(c,C.xL+18,C.ys[i]-R-30,C.xR-18,C.ys[i]+R+30,l);
  /* le collier : lum(i, j) = la lumière de la perle de la rangée i, place j */
  function collier(c,C,KK,S,R,lum=()=>0,{vide=true,tQ=1e9}={}){ filBJ(c,C); KK.forEach((row,i)=>row.forEach((k,j)=>{ if(k) perleBJ(c,k,C.xs[j],C.ys[i],{s:S,l:lum(i,j)}); else if(vide) placeVide(c,C.xs[j],C.ys[i],R,T_,tQ); })); }
  let T_=0;
  /* la bonne perle saute de son bol sur la pointe de l'aiguille (t0 → t1), puis glisse sur le fil jusqu'à la place vide (t1 → t2) */
  function saute(c,C,k,S,ib,t0,t1,t2,T,l=0){ const [xt,yt]=C.at(C.L-RP*S-45), [xv,yv]=[C.xs[C.xs.length-1],C.ys[C.ys.length-1]];
    const nr=C.ys.length-1, nc=C.xs.length-1; if(T<t0) return perleBJ(c,k,XB[ib],YB,{s:S,l}); if(T>=t2) return perleBJ(c,k,C.xs[nc],C.ys[nr],{s:S,l});
    if(T<t1){ const u=douxE(entreE(T,t0,t1)); perleBJ(c,k,mel(XB[ib],xt,u),mel(YB,yt,u)-Math.sin(PI*u)*150,{s:S,l,a:-.4*Math.sin(PI*u)}); return; }
    const s=mel(C.L-RP*S-45,C.places[nr][nc],douxE(entreE(T,t1,t2))), [x,y,a]=C.at(s); perleBJ(c,k,x,y,{s:S,a,l}); }
  function bols(c,T,CH,S,cq,{sans=-1,lum=[],sec=[],pale=[]}={}){ XB.forEach((x,i)=>{ bolBJ(c,x,YB,RB); if(i!==sans) perleBJ(c,CH[i],x+(sec[i]||0),YB,{s:S,l:Math.max(lumGF(T,cq[i],cq[i]+1.1),lum[i]||0),pale:pale[i]||0}); }); }
  function question1(c,T){ FEUTRE(c); collier(c,C1,K1,SQ1,R1,(i,j)=>lumGF(T,W1[i*2+j],W1[i*2+j]+.9),{tQ:tQuel1}); bols(c,T,CH1,SQ1,cq1); K.pastilles(c,T,0,disques,DIRS); }
  function reponse1(c,T){ FEUTRE(c); const t2=tBleR-.05, t1=t2-.7, t0=t1-.9, arrive=T>=t2;
    cadreRang(c,C1,0,R1,lumGF(T,tUneB-.1,1e9,.4)*.85); cadreRang(c,C1,1,R1,lumGF(T,tRecR,1e9,.4)*.85); cadreRang(c,C1,2,R1,lumGF(T,t2+.1,1e9,.4)*.85);
    collier(c,C1,K1,SQ1,R1,(i,j)=>i===0?lumGF(T,[tUneR,tUneB][j],[tUneR,tUneB][j]+.9):i===2&&j===0?Math.max(lumGF(T,tApR,tApR+1),lumGF(T,tRouges-.15,tRouges+.9)):0,{vide:false});
    if(!arrive) placeVide(c,C1.xs[1],C1.ys[2],R1,T,-1,1-passe(T,t2-.3,t2));
    bols(c,T,CH1,SQ1,[1e9,1e9,1e9],{sans:0,sec:[0,secoue(T,tRouges),secoue(T,tVerR)],pale:[0,lumGF(T,tRouges-.1,tRouges+1.1),lumGF(T,tVerR-.1,tVerR+1.1)]});
    saute(c,C1,'bleue',SQ1,0,t0,t1,t2,T,lumGF(T,t2,t2+1.2)); K.pastilles(c,T,0,disques,DIRS); }
  function question2(c,T){ FEUTRE(c); collier(c,C2,K2,SQ2,R2,(i,j)=>i<2||j<2?lumGF(T,W2[i*3+j],W2[i*3+j]+.9):0,{tQ:tQuel2}); bols(c,T,CH2,SQ2,cq2); K.pastilles(c,T,1,disques,DIRS); }
  function reponse2(c,T){ FEUTRE(c); const t2=tUne3, t1=t2-.7, t0=t1-.9, arrive=T>=t2;
    cadreRang(c,C2,0,R2,lumGF(T,tVioR-.1,1e9,.4)*.85); cadreRang(c,C2,1,R2,lumGF(T,t2+.1,1e9,.4)*.85); cadreRang(c,C2,2,R2,lumGF(T,t2+.1,1e9,.4));
    const lv=[tVioR,tJauR,tJauR];
    collier(c,C2,K2,SQ2,R2,(i,j)=>i===0?lumGF(T,lv[j],lv[j]+1):i===2&&j===0?lumGF(T,tApV,tApV+1.1):i===2&&j===1?lumGF(T,tSeule,tSeule+1.2):0,{vide:false});
    if(!arrive) placeVide(c,C2.xs[2],C2.ys[2],R2,T,-1,1-passe(T,t2-.3,t2));
    bols(c,T,CH2,SQ2,[1e9,1e9,1e9],{sans:2,lum:[lumGF(T,tVio3,tVio3+1.3),0,0],sec:[0,secoue(T,tBlaR),0],pale:[0,lumGF(T,tBlaR-.1,tBlaR+1.1),0]});
    saute(c,C2,'jaune',SQ2,2,t0,t1,t2,T,lumGF(T,t2,t2+1.2)); K.pastilles(c,T,1,disques,DIRS); }

  /* ---------- l'atelier de Céleste ---------- */
  const SOL=850, TY=700;
  const murSol=c=>{ const g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#fdf1de'); g.addColorStop(1,'#f6dcb6'); c.fillStyle=g; c.fillRect(0,0,1920,SOL); const h=c.createLinearGradient(0,SOL,0,1080); h.addColorStop(0,'#b57a48'); h.addColorStop(1,'#d69f68'); c.fillStyle=h; c.fillRect(0,SOL,1920,230); c.strokeStyle='rgba(90,50,20,.3)'; c.lineWidth=4; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*130,SOL); c.lineTo(960+k*230,1080); c.stroke(); } c.fillStyle='#fffaf0'; c.fillRect(0,SOL-24,1920,24); c.fillStyle='rgba(120,80,40,.35)'; c.fillRect(0,SOL-26,1920,4); };
  /* un collier qui pend entre deux clous */
  function pendBJ(c,x0,x1,y,creux,ks,s){ const p=u=>[mel(x0,x1,u),y+creux*4*u*(1-u)]; c.strokeStyle='#3b2a1e'; c.lineWidth=4; c.beginPath(); for(let i=0;i<=30;i++) i?c.lineTo(...p(i/30)):c.moveTo(...p(0)); c.stroke();
    for(const x of [x0,x1]){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(x,y,7,0,2*PI); c.fill(); c.stroke(); }
    ks.forEach((k,i)=>{ const u=(i+1)/(ks.length+1), [x,yy]=p(u), a=Math.atan2(creux*4*(1-2*u),x1-x0); perleBJ(c,k,x,yy,{s,a,ombre:false,trous:false}); }); }
  const PENDS=[[110,560,105,112,['rouge','jaune','rouge','jaune','rouge','jaune','rouge'],.27],[140,530,150,100,['bleue','blanche','blanche','bleue','blanche','blanche','bleue'],.25],[170,500,200,80,['violette','verte','violette','verte','violette'],.27]];
  const atelierFond=miroir=>decorGF(c=>{ murSol(c);
    /* la fenêtre, au milieu */ const fx=820, fy=80, fw=380, fh=330; c.save(); c.shadowColor='#fff'; c.shadowBlur=60; c.fillStyle='#fff'; c.fillRect(fx-20,fy-20,fw+40,fh+40); c.restore(); const g=c.createLinearGradient(0,fy,0,fy+fh); g.addColorStop(0,'#7cc9ff'); g.addColorStop(1,'#e4f6ff'); c.fillStyle=g; c.fillRect(fx,fy,fw,fh);
    c.fillStyle='#fff'; for(const [u,v,r] of [[90,80,28],[124,68,34],[160,82,26],[280,150,22],[306,142,26]]){ c.beginPath(); c.arc(fx+u,fy+v,r,0,7); c.fill(); } c.fillStyle='#8fd16a'; c.beginPath(); c.moveTo(fx,fy+fh); c.quadraticCurveTo(fx+120,fy+fh-90,fx+230,fy+fh-40); c.quadraticCurveTo(fx+320,fy+fh-90,fx+fw,fy+fh-50); c.lineTo(fx+fw,fy+fh); c.closePath(); c.fill();
    c.strokeStyle='#b98a5a'; c.lineWidth=16; c.strokeRect(fx-6,fy-6,fw+12,fh+12); c.lineWidth=9; c.beginPath(); c.moveTo(fx+fw/2,fy); c.lineTo(fx+fw/2,fy+fh); c.stroke();
    /* le tableau de velours, les colliers pendus : au-dessus de Céleste */ c.fillStyle='#8a5530'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.roundRect(70,40,540,290,16); c.fill(); c.stroke(); c.fillStyle='#4b2f6b'; c.beginPath(); c.roundRect(88,58,504,254,10); c.fill();
    /* l'étagère à droite : des bocaux de perles */ c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; c.beginPath(); c.roundRect(1400,262,440,24,5); c.fill(); c.stroke();
    [['#f03e3e',1430],['#40c057',1530],['#3b8ef0',1630],['#ffd43b',1730]].forEach(([k,x])=>{ c.fillStyle='rgba(230,245,255,.8)'; c.strokeStyle='#6c7a89'; c.lineWidth=4; c.beginPath(); c.roundRect(x,150,80,112,14); c.fill(); c.stroke(); c.fillStyle=k; for(let i=0;i<9;i++){ c.beginPath(); c.arc(x+16+(i%3)*24,252-Math.floor(i/3)*22,11,0,7); c.fill(); } c.fillStyle='#a9744f'; c.beginPath(); c.roundRect(x-4,138,88,16,5); c.fill(); c.stroke(); });
    if(miroir){ /* la psyché : un grand miroir debout, posé sur le sol */ const mx=1560, my=600; c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(mx,1000,170,20,0,0,7); c.fill(); c.lineCap='round'; for(const [k,w] of [['#5c3317',26],['#a9744f',16]]){ c.strokeStyle=k; c.lineWidth=w; for(const g2 of [-1,1]){ c.beginPath(); c.moveTo(mx+g2*120,my); c.lineTo(mx+g2*150,996); c.stroke(); } }
      c.fillStyle='#a9744f'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.ellipse(mx,my,150,260,0,0,7); c.fill(); c.stroke(); const v=c.createLinearGradient(mx-130,my-240,mx+130,my+240); v.addColorStop(0,'#e8f6ff'); v.addColorStop(1,'#a9d6f5'); c.fillStyle=v; c.beginPath(); c.ellipse(mx,my,124,234,0,0,7); c.fill(); c.strokeStyle='#5c3317'; c.lineWidth=4; c.stroke();
      c.save(); c.beginPath(); c.ellipse(mx,my,124,234,0,0,7); c.clip(); c.fillStyle='rgba(255,255,255,.6)'; for(const [d,w] of [[-80,40],[-20,16]]){ c.beginPath(); c.moveTo(mx+d,my+260); c.lineTo(mx+d+w,my+260); c.lineTo(mx+d+w+150,my-260); c.lineTo(mx+d+150,my-260); c.closePath(); c.fill(); } c.restore(); } },true);
  const FONDS=[atelierFond(false),atelierFond(true)];
  /* les petites étoiles qui brillent */
  function etincelle(c,x,y,r,l){ if(l<=.02) return; c.save(); c.translate(x,y); c.scale(l,l); c.fillStyle='#fffbe0'; c.shadowColor='#ffd43b'; c.shadowBlur=16; c.beginPath(); for(let k=0;k<8;k++){ const a=k*PI/4, q=k%2?r*.28:r; k?c.lineTo(Math.cos(a)*q,Math.sin(a)*q):c.moveTo(q,0); } c.closePath(); c.fill(); c.restore(); }
  const brille=(T,i)=>Math.max(0,Math.sin(T*2.6+i*2.1));
  /* l'établi, devant Céleste */
  function etabliBJ(c){ c.save(); c.fillStyle='rgba(60,30,10,.25)'; c.beginPath(); c.ellipse(390,1010,400,22,0,0,7); c.fill(); c.fillStyle='#d9a066'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; for(const x of [60,680]){ c.beginPath(); c.rect(x,TY+20,40,290); c.fill(); c.stroke(); } c.fillStyle='#c98b50'; c.beginPath(); c.rect(40,TY+20,700,130); c.fill(); c.stroke(); c.fillStyle='#ecc08a'; c.beginPath(); c.roundRect(14,TY,752,34,8); c.fill(); c.stroke(); c.restore(); }
  /* un bol de perles posé sur l'établi, vu de face ; le porte-bagues */
  function bolEtabli(c,x,coul,l){ c.save(); if(l>.02){ c.shadowColor='#ffb700'; c.shadowBlur=40*l; } c.fillStyle=coul; for(const [u,v] of [[-34,-8],[-12,-14],[12,-12],[34,-8],[-22,-30],[2,-32],[24,-28],[-8,-50],[14,-48]]){ c.beginPath(); c.arc(x+u,TY-44+v,15,0,7); c.fill(); } c.shadowBlur=0; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; for(const [u,v] of [[-8,-50],[14,-48],[-22,-30],[2,-32],[24,-28]]){ c.beginPath(); c.arc(x+u,TY-44+v,15,0,7); c.stroke(); }
    c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(x-62,TY-50); c.quadraticCurveTo(x-58,TY+2,x,TY+2); c.quadraticCurveTo(x+58,TY+2,x+62,TY-50); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(x,TY-50,62,12,0,0,7); c.fill(); c.stroke(); c.restore(); }
  function bagues(c,x,l){ c.save(); if(l>.02){ c.shadowColor='#ffb700'; c.shadowBlur=40*l; } c.fillStyle='#a9744f'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.moveTo(x-16,TY-150); c.lineTo(x+16,TY-150); c.lineTo(x+30,TY-6); c.lineTo(x-30,TY-6); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,TY-4,46,10,0,0,7); c.fill(); c.stroke(); c.shadowBlur=0;
    [[TY-120,22,'#ffd43b','#f03e3e'],[TY-80,26,'#dee2e6','#3b8ef0'],[TY-40,30,'#ffd43b',null]].forEach(([y,w,k,p])=>{ c.strokeStyle='#8a6100'; c.lineWidth=12; c.beginPath(); c.ellipse(x,y,w,8,0,0,7); c.stroke(); c.strokeStyle=k; c.lineWidth=7; c.stroke(); if(p){ c.fillStyle=p; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(x,y-14,11,0,7); c.fill(); c.stroke(); } }); c.restore(); }
  /* Céleste : boucles noires, bandeau jaune, la loupe à l'œil, tablier de cuir sur un haut violet ; elle est derrière l'établi */
  const CX=330, CY=1010, CS=1.62;
  function celesteBJ(c,T,{parle=false,l=0,salut=0}={}){ const s=CS, X=u=>CX+u*s, Y=v=>CY+v*s, hoche=2.5*Math.sin(T*1.6), hy=v=>Y(v)+hoche; c.save(); c.lineJoin='round'; c.lineCap='round';
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.8; const g=c.createRadialGradient(X(0),Y(-260),40,X(0),Y(-260),300); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(X(0)-320,Y(-260)-320,640,640); c.restore(); }
    /* les boucles, derrière */ c.fillStyle='#2b1a12'; for(const [u,v,r] of [[-50,-350,30],[50,-350,30],[-56,-318,26],[56,-318,26],[-36,-386,30],[36,-386,30],[0,-398,32]]){ c.beginPath(); c.arc(X(u),hy(v),r*s,0,7); c.fill(); }
    c.fillStyle='#c98a5e'; c.beginPath(); c.rect(X(-13),Y(-304),26*s,24*s); c.fill();
    /* le haut violet, le tablier de cuir */ c.fillStyle='#7048e8'; c.strokeStyle='#3b1f9e'; c.lineWidth=5; c.beginPath(); c.moveTo(X(-20),Y(-291)); c.quadraticCurveTo(X(-46),Y(-288),X(-52),Y(-268)); c.lineTo(X(-54),Y(-110)); c.lineTo(X(54),Y(-110)); c.lineTo(X(52),Y(-268)); c.quadraticCurveTo(X(46),Y(-288),X(20),Y(-291)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a9744f'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.moveTo(X(-30),Y(-250)); c.lineTo(X(30),Y(-250)); c.lineTo(X(40),Y(-200)); c.lineTo(X(46),Y(-110)); c.lineTo(X(-46),Y(-110)); c.lineTo(X(-40),Y(-200)); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(X(-28),Y(-250)); c.lineTo(X(-20),Y(-292)); c.moveTo(X(28),Y(-250)); c.lineTo(X(20),Y(-292)); c.stroke(); c.fillStyle='#8a5a38'; c.beginPath(); c.roundRect(X(-26),Y(-180),52*s,30*s,5); c.fill(); c.stroke();
    /* la tête */ c.fillStyle='#c98a5e'; c.strokeStyle='#7a4a28'; c.lineWidth=3.5; for(const g of [-1,1]){ c.beginPath(); c.ellipse(X(g*44),hy(-332),8*s,11*s,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(X(0),hy(-334),43*s,0,7); c.fill(); c.stroke();
    /* le bandeau, les boucles du front */ c.fillStyle='#2b1a12'; c.beginPath(); c.moveTo(X(-45),hy(-336)); c.quadraticCurveTo(X(-48),hy(-386),X(0),hy(-386)); c.quadraticCurveTo(X(48),hy(-386),X(45),hy(-336)); c.quadraticCurveTo(X(24),hy(-358),X(0),hy(-360)); c.quadraticCurveTo(X(-24),hy(-358),X(-45),hy(-336)); c.closePath(); c.fill();
    c.strokeStyle='#fcc419'; c.lineWidth=7*s; c.beginPath(); c.arc(X(0),hy(-330),46*s,PI*1.12,PI*1.88); c.stroke();
    /* les yeux : la loupe sur l'œil droit */ c.fillStyle='#212529'; c.beginPath(); c.arc(X(17),hy(-333),6.6*s,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(X(19.5),hy(-335.5),2.4*s,0,7); c.fill(); c.strokeStyle='#2b1a12'; c.lineWidth=4.5; c.beginPath(); c.arc(X(17),hy(-338),12*s,PI*1.27,PI*1.73); c.stroke();
    c.fillStyle='#212529'; c.strokeStyle='#000'; c.lineWidth=3; c.beginPath(); c.arc(X(-15),hy(-334),17*s,0,7); c.fill(); c.fillStyle='#a5d8ff'; c.beginPath(); c.arc(X(-15),hy(-334),11.5*s,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(X(-15),hy(-333),5*s,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(X(-19),hy(-339),4*s,2.6*s,-.6,0,7); c.fill();
    c.fillStyle='rgba(255,100,90,.38)'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*28),hy(-315),8*s,0,7); c.fill(); }
    if(parle){ const o=(5+8*Math.abs(Math.sin(T*8)))*s; c.fillStyle='#7a1f1f'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(X(-12),hy(-314)); c.quadraticCurveTo(X(1),hy(-311),X(14),hy(-314)); c.quadraticCurveTo(X(12),hy(-314)+o*1.3,X(1),hy(-312)+o*1.3); c.quadraticCurveTo(X(-10),hy(-314)+o*1.3,X(-12),hy(-314)); c.closePath(); c.fill(); c.stroke(); }
    else { c.strokeStyle='#212529'; c.lineWidth=4.5; c.beginPath(); c.arc(X(1),hy(-320),14*s,.3,PI-.3); c.stroke(); }
    c.restore(); etabliBJ(c);
    /* les bras, posés sur l'établi (la main droite fait coucou à la fin) */ const bras=(g,[hx,hy2],coude)=>{ const ex=X(g*45), ey=Y(-262); c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,w] of [['#3b1f9e',46],['#7048e8',37]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo(...coude,hx,hy2); c.stroke(); } c.fillStyle='#c98a5e'; c.strokeStyle='#7a4a28'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy2,21,0,7); c.fill(); c.stroke(); c.restore(); };
    bras(-1,[CX-100,TY-8],[CX-138,TY-90]); const sw=salut*Math.sin(T*9)*24; bras(1,salut>0?[mel(CX+118,X(98)+sw,salut),mel(TY-8,Y(-330),salut)]:[CX+118,TY-8],salut>0?[mel(CX+150,X(110),salut),mel(TY-90,Y(-250),salut)]:[CX+150,TY-90]); }
  function atelier(c,T,{miroir=false}={}){ FONDS[miroir?1:0](c); const lc=lumGF(T,tCol0-.1,tBag-.2), lb=lumGF(T,tBag-.05,tBag+1.3), lp=lumGF(T,tPer0-.1,tPer0+1.5), fin=T>=tFinQ;
    PENDS.forEach(([x0,x1,y,cr,ks,s],i)=>{ pendBJ(c,x0,x1,y,cr,ks,s); }); if(lc>.02){ c.save(); c.globalAlpha=lc; c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=30; c.lineWidth=12; c.beginPath(); c.roundRect(82,52,516,266,12); c.stroke(); c.restore(); }
    [[180,160],[420,205],[300,270],[520,150],[960,500]].forEach(([x,y],i)=>etincelle(c,x,y,20,Math.max(brille(T,i)*.9,lc)));
    celesteBJ(c,T,{parle:false,l:lumGF(T,tCel-.1,tBij+.6),salut:T>=f?passe(T,f+.1,f+.5):0}); bagues(c,120,lb); bolEtabli(c,570,'#f03e3e',lp); bolEtabli(c,695,'#40c057',lp);
    etincelle(c,128,TY-134,16,Math.max(brille(T,7)*.9,lb)); if(fin) etincelle(c,1500,460,26,brille(T,3)); }

  /* ---------- 05 : trois établis, un par idée ---------- */
  const P5=j=>[606,26+j*345,1284,338], X5=[750,910,1070,1230,1390,1550,1710], S5=.84, R5=RP*S5;
  const LIG5=j=>{ const [x,y,w,h]=P5(j), Q=seg([660,y+h/2],[1880,y+h/2]), C=cheminBJ(Q,120); C.places=X5.map(u=>C.ou(u,y+h/2)); return C; };
  const L5=[0,1,2].map(LIG5);
  const FOND5=decorGF(c=>{ murSol(c); c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(586,8,1324,1064,18); c.fill(); c.stroke();
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j); c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=18; c.fillStyle='#ddd6ca'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.restore(); c.strokeStyle='#8a5a33'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); } },true);
  function appris(c,T){ FOND5(c); const vifs=[lumGF(T,tCher-.1,tRev-.2),lumGF(T,tRev-.1,tDisA-.3),lumGF(T,tDisA-.1)], lr=lumGF(T,tRegA-.1,tDisA-.2,.3,.4);
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j), C=L5[j], yc=y+h/2, n=j===0?3:6; if(vifs[j]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=20; c.lineWidth=12*vifs[j]; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); c.restore(); }
      filBJ(c,C); const g=(i0,i1,l)=>cadreBJ(c,X5[i0]-R5-20,yc-R5-24,X5[i1]+R5+20,yc+R5+24,l);
      if(j===0) g(0,2,Math.max(lumGF(T,tCher+.2,1e9,.4)*.85,lr)); if(j===1){ g(0,2,Math.max(lumGF(T,tRev-.3,1e9,.4)*.85,lr)); g(3,5,Math.max(lumGF(T,tRev+.1,1e9,.4)*.85,lr)); }
      for(let i=0;i<n;i++){ const t=tDisA-.25+i*.2; perleBJ(c,KL[i],X5[i],yc,{s:S5,l:j===2?lumGF(T,t,t+.35,.12,.2):0}); }
      if(j===2){ const t2=tApA+.05, u=passe(T,tSais-.2,t2); if(T<t2) placeVide(c,X5[6],yc,R5,T,-1,1-passe(T,t2-.3,t2)); if(T>=tSais-.2){ const [px,py,a]=C.at(mel(C.L-RP*S5-45,C.places[6],u)); perleBJ(c,'rouge',px,py,{s:S5,a,l:lumGF(T,t2,1e9,.3)}); } } } }

  /* ---------- le collier au cou de Ti Margo : une toile DEVANT lui ---------- */
  const toileAV=document.createElement('canvas'); toileAV.width=LARGEUR; toileAV.height=HAUTEUR; toileAV.style.cssText='position:fixed;left:0;top:0;z-index:2;'; document.body.append(toileAV); const av=toileAV.getContext('2d');
  /* en unités de ech, depuis ses pieds : le collier part des deux côtés du cou et descend sur la poitrine */
  function colTM(c,pl,T){ const e=pl.ech, cx=pl.x+(pl.cou||0)*e, cy=pl.sol-2.18*e; colierU(c,cx,cy,(pl.cl||.4)*e,(pl.ch||.66)*e,(pl.cr||.115)*e,7); }
  /* le collier en U : six perles violette, jaune, jaune, violette, jaune, jaune (le motif deux fois), perles de rayon R */
  function colierU(c,cx,cy,L,H,R,lw){ const p=u=>[cx+L*Math.cos(PI*u),cy+H*Math.sin(PI*u)];
    c.save(); c.strokeStyle='#3b2a1e'; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); for(let i=0;i<=30;i++) i?c.lineTo(...p(i/30)):c.moveTo(...p(0)); c.stroke(); c.restore();
    ['violette','jaune','jaune','violette','jaune','jaune'].forEach((k,i)=>{ const u=.92-i*.84/5, [x,y]=p(u), a=Math.atan2(H*Math.cos(PI*u),-L*Math.sin(PI*u)); perleBJ(c,k,x,y,{s:R/RP,a,ombre:false}); }); }
  /* le reflet de Ti Margo dans la psyché (dessin simple, vu de face, avec son collier) */
  function refletTM(c,T){ const mx=1560, my=600, b=Math.sin(T*2.2)*3; c.save(); c.beginPath(); c.ellipse(mx,my,124,234,0,0,7); c.clip(); c.globalAlpha=.92;
    c.lineWidth=6; c.strokeStyle='#2f7d1f'; c.fillStyle='#86c540'; c.beginPath(); c.ellipse(mx,my+250+b,118,230,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffe66d'; c.beginPath(); c.ellipse(mx,my+250+b,58,200,0,0,7); c.fill();
    c.strokeStyle='#1d5fa8'; c.lineWidth=18; for(const d of [-1,1]){ c.beginPath(); c.moveTo(mx+d*80,my+40+b); c.lineTo(mx+d*92,my+234); c.stroke(); }
    c.lineWidth=6; c.strokeStyle='#2f7d1f'; c.fillStyle='#86c540'; c.beginPath(); c.ellipse(mx,my-40+b,104,78,0,0,7); c.fill(); c.stroke();
    for(const d of [-1,1]){ const ex=mx+d*48, ey=my-112+b; c.fillStyle='#86c540'; c.beginPath(); c.arc(ex,ey,40,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey+4,30,0,7); c.fill(); c.fillStyle='#1f5fa0'; c.beginPath(); c.arc(ex+d*-4,ey+6,15,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(ex+d*-4,ey+6,8,0,7); c.fill(); }
    c.fillStyle='#5a1414'; c.beginPath(); c.ellipse(mx,my-14+b,52,26,0,0,PI); c.fill(); c.fillStyle='#f07a7a'; c.beginPath(); c.ellipse(mx,my+2+b,26,10,0,0,PI); c.fill();
    colierU(c,mx,my+40+b,80,140,22,6);
    c.globalAlpha=1; c.fillStyle='rgba(255,255,255,.35)'; for(const [d,w] of [[-80,40],[-20,16]]){ c.beginPath(); c.moveTo(mx+d,my+260); c.lineTo(mx+d+w,my+260); c.lineTo(mx+d+w+150,my-260); c.lineTo(mx+d+150,my-260); c.closePath(); c.fill(); } c.restore(); }

  /* ---------- Ti Margo ---------- */
  const TM={droite:{x:1610,sol:1010,ech:182,ry:-.05},cache:{x:-1500,sol:1010,ech:182,ry:0},miroir:{x:1105,sol:1012,ech:220,ry:.3,cou:.05},appris:{x:236,sol:1005,ech:178,ry:.12,cou:0,cl:.42,ch:.72,cr:.14}};
  const plein=T=>T>=f||T>=tFinQ&&T<ap?TM.miroir:T>=ap?TM.appris:T>=s1?TM.cache:TM.droite;
  function dessiner(T){ T_=T; const c=K.fond; av.clearRect(0,0,LARGEUR,HAUTEUR); toileAV.style.display=window.MINI?'none':'block';
    if(T>=f||(T>=tFinQ&&T<ap)){ atelier(c,T,{miroir:true}); refletTM(c,T); colTM(av,TM.miroir,T); }
    else if(T>=ap){ appris(c,T); colTM(av,TM.appris,T); }
    else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) dire(c,T); else if(T>=s1) regle(c,T); else atelier(c,T); }

  /* ---------- la carte : la même perle, écrite en SVG ---------- */
  const carteSvg=(k,S)=>{ const c=toileSvgBJ(); perleBJ(c,k,0,0,{s:S,trous:true}); return `<svg width="330" height="222" viewBox="-165 -111 330 222" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,finR:q2,choix:CH1.map((k,i)=>[carteSvg(k,1.45),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:tFinQ,choix:CH2.map((k,i)=>[carteSvg(k,1.45),cq2[i]])})];
  /* la miniature : un collier rouge, verte, verte, rouge, verte, verte et la place vide ; rien ne donne une réponse */
  const cm=toileSvgBJ(); cm.save(); cm.lineCap='round'; for(const [k,w] of [['#3b2a1e',12],['#9a7452',5]]){ cm.strokeStyle=k; cm.lineWidth=w; cm.beginPath(); cm.moveTo(40,300); cm.lineTo(960,300); cm.stroke(); } KL.slice(0,6).forEach((k,i)=>perleBJ(cm,k,85+i*138,300,{s:.78})); cm.fillStyle='rgba(255,255,255,.6)'; cm.beginPath(); cm.arc(913,300,56,0,2*PI); cm.fill(); cm.strokeStyle='#6c6577'; cm.lineWidth=7; cm.setLineDash([16,12]); cm.stroke(); cm.restore();
  miniPaysageGS(outils,s1+.5,`Et après${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><clipPath id="cadreBJ"><rect width="1000" height="560" rx="36"/></clipPath><g clip-path="url(#cadreBJ)"><rect width="1000" height="560" fill="#ddd6ca"/>${cm.svg()}<text x="913" y="326" text-anchor="middle" font-size="84" font-weight="900" fill="#c2255c" font-family="Segoe UI">?</text></g></svg></div>`);
  return { clips,FIN,titre:'Les colliers de la bijoutière',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tFinQ,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFinQ]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=f) return false; if(T>=ap){ g.pouce(); return true; } if(T>=tFinQ){ g.fier(); P.tetY=-.25; return true; } return false; }}) };
};
