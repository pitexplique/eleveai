/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 54 : « Le crabe sur la frise » (notion « Les motifs », micro gs_motif_cache), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 54). Voix : manim/voix/margo-gs-motif-cache-short.json.
   Tout le film en PLEIN ÉCRAN : une plage à marée basse, vue d'un peu au-dessus ; la mer en haut, un rocher plat, des flaques.
   La frise est dans le sable, en trois rangées (une rangée = le morceau qui revient : étoile, galet, galet) ; un sillon dans le sable relie les rangées.
   Une couleur par sorte : étoile de mer DESSINÉE dans le sable (sable foncé), galet gris, coquillage rose ; le crabe est orange.
   Accroche : Ti Margo dessine l'étoile et pose les deux galets de la première rangée ; le crabe arrive de côté (il n'est encore sur rien).
   Question : étoile, galet, galet, étoile, galet, [le crabe assis], étoile, galet, galet. A une étoile, B un coquillage, C un galet → C.
   Le crabe couvre entièrement ce qu'il cache (sous lui, rien n'est dessiné avant qu'il se lève). Réponse : il se lève et part DE CÔTÉ : un galet.
   À « va t'asseoir plus loin », il va s'asseoir sur le rocher plat, près de la mer.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans les dessins.
   ============================================================ */
FILMS['motif-cache']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':11.145,'01-question':21.375,'01b-reponse':18.14,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tPlage=m0('plage'), tFrise0=m0('frise'), tDess=m0('dessine'), tEt0=m0('étoiles'), tPose=m0('pose'), tGal0=m0('galets'), tOh=m0('Oh'), tCrabe0=m0('crabe');
  const mq=m('01-question'), tCrQ=mq('crabe'), tAss=mq('assis'), W=[mq('étoile'),mq('galet'),mq('galet',2),mq('étoile',2),mq('galet',3)], tQu=mq("Qu'est-ce"), noms=[mq('étoile',3),mq('coquillage'),mq('galet',4)];
  const mr=m('01b-reponse'), tUneE=mr('étoile'), tDeuxG=mr('galets'), tRec=mr('recommence'), tManque=mr('manque'), tGalR=mr('galet'), tEtR=mr('étoile',2), tApR=mr('après'), tCoqR=mr('coquillage'), tAllez=mr('Allez'), tCrR=mr('crabe'), tLoin=mr('loin');
  const finTitre=tPlage-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=tAllez-.2;
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe CS) ---------- */
  function toileSvgCS(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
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

  /* ---------- les trésors de la plage : (x, y) = le centre ; l = lumière dorée, pale = « pas dans la règle » ---------- */
  const halo=(c,l,chemin,w=22)=>{ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=w; c.lineJoin='round'; chemin(); c.stroke(); c.stroke(); c.restore(); };
  const bleu=(c,l,chemin,w=20)=>{ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.9)'; c.lineWidth=w; c.lineJoin='round'; chemin(); c.stroke(); c.restore(); };
  /* l'étoile de mer DESSINÉE dans le sable : un creux de sable foncé, un bord en sillon ; trace (0 → 1) = le doigt qui la dessine */
  const ETR=74, etoileP=(c,R=ETR)=>{ c.beginPath(); for(let k=0;k<10;k++){ const a=-PI/2+k*PI/5, rr=k%2?R*.44:R; k?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr+R*.06):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr+R*.06); } c.closePath(); };
  function etoileCS(c,x,y,{s=1,l=0,pale=0,trace=1}={}){ if(trace<=0) return; c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    halo(c,l,()=>etoileP(c,ETR+8)); bleu(c,pale,()=>etoileP(c,ETR+8));
    if(trace>=1){ c.fillStyle='#c79a5c'; etoileP(c); c.fill(); c.fillStyle='rgba(120,80,30,.22)'; etoileP(c,ETR*.62); c.fill(); }
    const L=10*Math.hypot(ETR*(1-.44*Math.cos(PI/5)),ETR*.44*Math.sin(PI/5));
    for(const [k,w] of [['#7a5226',11],['#f2dcae',3.5]]){ c.strokeStyle=k; c.lineWidth=w; if(trace<1) c.setLineDash([L*trace,L]); etoileP(c); c.stroke(); }
    c.restore(); }
  /* le galet gris, posé : (x, y) = son centre */
  const GRX=66, GRY=48;
  function galetCS(c,x,y,{s=1,l=0,pale=0,ombre=true}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.12);
    const ch=(e=0)=>{ c.beginPath(); c.ellipse(0,0,GRX+e,GRY+e,0,0,2*PI); }; halo(c,l,()=>ch(8)); bleu(c,pale,()=>ch(8));
    if(ombre){ c.fillStyle='rgba(80,55,25,.3)'; c.beginPath(); c.ellipse(8,12,GRX,GRY,0,0,2*PI); c.fill(); }
    c.fillStyle='#a5adb6'; ch(); c.fill(); c.fillStyle='rgba(0,0,0,.1)'; c.beginPath(); c.ellipse(10,12,GRX*.8,GRY*.66,0,0,2*PI); c.fill();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-24,-20,22,10,-.3,0,2*PI); c.fill(); c.strokeStyle='#5f6872'; c.lineWidth=6; ch(); c.stroke(); c.restore(); }
  /* le coquillage rose (une coquille Saint-Jacques) */
  const coqP=c=>{ c.beginPath(); c.moveTo(0,52); c.lineTo(-66,-12); c.quadraticCurveTo(-60,-62,0,-66); c.quadraticCurveTo(60,-62,66,-12); c.closePath(); };
  function coquilleCS(c,x,y,{s=1,l=0,pale=0,ombre=true}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; halo(c,l,()=>coqP(c)); bleu(c,pale,()=>coqP(c));
    if(ombre){ c.save(); c.translate(8,12); c.fillStyle='rgba(80,55,25,.3)'; coqP(c); c.fill(); c.restore(); }
    c.fillStyle='#ffb3c6'; coqP(c); c.fill(); c.strokeStyle='#e0607e'; c.lineWidth=4; for(const a of [-.85,-.5,-.17,.17,.5,.85]){ c.beginPath(); c.moveTo(0,46); c.lineTo(Math.sin(a)*64,-Math.cos(a)*60+8); c.stroke(); }
    c.fillStyle='#ff8fab'; c.strokeStyle='#a61e5a'; c.lineWidth=5; c.beginPath(); c.moveTo(-22,40); c.lineTo(22,40); c.lineTo(14,62); c.lineTo(-14,62); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#a61e5a'; c.lineWidth=6; coqP(c); c.stroke(); c.restore(); }
  const tresor=(c,k,x,y,o)=>k==='etoile'?etoileCS(c,x,y,o):k==='galet'?galetCS(c,x,y,o):coquilleCS(c,x,y,o);

  /* ---------- le crabe, vu de dessus (les yeux et les pinces devant, en haut) ----------
     a = l'angle (il marche de côté : le long de son axe gauche-droite) ; pas = la phase des pattes ; leve = 0 assis, 1 debout ; salut = la pince droite fait coucou */
  function crabeCS(c,x,y,{s=1,a=0,pas=0,leve=1,l=0,salut=0,T=0}={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    const h=8+14*leve; c.fillStyle='rgba(80,55,25,.32)'; c.beginPath(); c.ellipse(h*.5,h,96,64,0,0,2*PI); c.fill();
    const k=1+.05*leve; c.scale(k,k);
    /* les pattes : quatre de chaque côté ; assis, elles sont repliées contre le corps */
    for(const g of [-1,1]) for(let i=0;i<4;i++){ const ph=Math.sin(pas+i*1.7+(g>0?PI:0)), ang=(-.5+i*.4), L1=28+8*leve, L2=24+8*leve, x0=g*54*Math.cos(ang*.6), y0=12+i*12-14;
      const x1=x0+g*L1*Math.cos(ang), y1=y0+L1*Math.sin(ang)+ph*6*leve, x2=x1+g*L2*Math.cos(ang+1.2), y2=y1+L2*Math.sin(ang+1.2)+ph*4*leve;
      for(const [kk,w] of [['#a63c06',14],['#ff8a3d',8]]){ c.strokeStyle=kk; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.lineTo(x2,y2); c.stroke(); } }
    /* les pinces */ for(const g of [-1,1]){ const up=g>0?salut:0, w=up*Math.sin(T*9)*.25, bx=g*52, by=-38, ex=g*(70+6*up), ey=-84-24*up, px=ex+g*8, py=ey-34-8*up;
      for(const [kk,lw] of [['#a63c06',16],['#ff8a3d',10]]){ c.strokeStyle=kk; c.lineWidth=lw; c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(g*80,-52,ex,ey); c.stroke(); }
      c.save(); c.translate(px,py); c.rotate(g*.25+w); c.fillStyle='#f76707'; c.strokeStyle='#a63c06'; c.lineWidth=5; c.beginPath(); c.moveTo(-18,22); c.quadraticCurveTo(-26,-14,-6,-34); c.lineTo(-2,-8); c.lineTo(6,-30); c.quadraticCurveTo(26,-10,18,22); c.quadraticCurveTo(0,32,-18,22); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    /* le corps (sa carapace) */ halo(c,l,()=>{ c.beginPath(); c.ellipse(0,0,86,62,0,0,2*PI); });
    c.fillStyle='#f76707'; c.strokeStyle='#a63c06'; c.lineWidth=6; c.beginPath(); c.ellipse(0,0,80,58,0,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-24,-22,30,14,-.25,0,2*PI); c.fill(); c.fillStyle='rgba(166,60,6,.45)'; for(const [u,v,rr] of [[-30,14,8],[26,18,9],[4,-6,7],[40,-8,6]]){ c.beginPath(); c.arc(u,v,rr,0,2*PI); c.fill(); }
    /* les yeux sur leurs tiges, devant ; il cligne */ const cl=((T*.41)%1)>.95?.15:1; for(const g of [-1,1]){ c.strokeStyle='#a63c06'; c.lineWidth=9; c.beginPath(); c.moveTo(g*18,-50); c.lineTo(g*24,-72); c.stroke();
      c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.ellipse(g*25,-80,15,15*cl,0,0,2*PI); c.fill(); c.stroke(); if(cl>.5){ c.fillStyle='#212529'; c.beginPath(); c.arc(g*25,-83,7,0,2*PI); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(g*25+3,-86,2.5,0,2*PI); c.fill(); } }
    c.strokeStyle='#7a2a03'; c.lineWidth=5; c.beginPath(); c.arc(0,-18,16,.35,PI-.35); c.stroke(); c.restore(); }

  /* ---------- la frise en trois rangées, et le sillon qui les relie ---------- */
  const seg=(a,b)=>{ const n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/5)); return Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]); };
  const arcP=(cx,cy,rr,a0,a1)=>{ const n=Math.max(8,Math.ceil(Math.abs(a1-a0)*rr/5)); return Array.from({length:n+1},(_,i)=>{ const a=a0+(a1-a0)*i/n; return [cx+rr*Math.cos(a),cy+rr*Math.sin(a)]; }); };
  const XS=[195,425,655], YS=[300,505,710], MF=100, SI=.9, XL=XS[0]-MF, XR=XS[2]+MF;
  const SILLON=(()=>{ const Q=[]; YS.forEach((y,i)=>{ Q.push(...seg([XL,y],[XR,y])); if(i<2){ const y2=YS[i+1], ym=(y+y2)/2; Q.push(...arcP(XR,(y+ym)/2,(ym-y)/2,-PI/2,PI/2),...seg([XR,ym],[XL,ym]),...arcP(XL,(ym+y2)/2,(y2-ym)/2,-PI/2,-3*PI/2)); } }); return Q; })();
  const L1=seg([XL,YS[0]],[XR,YS[0]]);
  function sillonCS(c,P,u=1){ const n=Math.max(2,Math.round(P.length*u)); c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,w] of [['#b48a52',16],['#d8b47c',6]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); for(let i=0;i<n;i++) i?c.lineTo(...P[i]):c.moveTo(...P[i]); c.stroke(); } c.restore(); }
  function cadreCS(c,i,l){ if(l<=.02) return; const y=YS[i]; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=28; for(const [k,w] of [['#e8590c',15],['#ffe34d',8]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(XL+8,y-98,XR-XL-16,196,44); c.stroke(); c.shadowBlur=0; } c.restore(); }
  const KS=[['etoile','galet','galet'],['etoile','galet',null],['etoile','galet','galet']];

  /* ---------- la plage à marée basse ---------- */
  const MER=170, ROC=[945,252];
  const PLAGE=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,MER); g.addColorStop(0,'#1c7ed6'); g.addColorStop(1,'#66c2f0'); c.fillStyle=g; c.fillRect(0,0,1080,MER+30);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.lineCap='round'; for(const [x,y] of [[120,50],[420,90],[760,40],[300,140],[900,120]]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-14,x+60,y); c.quadraticCurveTo(x+90,y-14,x+120,y); c.stroke(); }
    g=c.createLinearGradient(0,MER,0,1920); g.addColorStop(0,'#c9a46a'); g.addColorStop(.12,'#dcbc84'); g.addColorStop(1,'#efd6a4'); c.fillStyle=g; c.fillRect(0,MER,1080,1750);
    /* l'écume, puis le sable mouillé qui brille */ c.fillStyle='#f8fdff'; c.beginPath(); c.moveTo(0,MER); for(let x=0;x<=1080;x+=60) c.quadraticCurveTo(x+30,MER+22,x+60,MER); c.lineTo(1080,MER-14); c.lineTo(0,MER-14); c.closePath(); c.fill();
    c.fillStyle='rgba(255,255,255,.18)'; for(const [x,y,w] of [[200,214,160],[620,232,120]]){ c.beginPath(); c.ellipse(x,y,w,12,0,0,7); c.fill(); }
    /* les rides du sable */ c.strokeStyle='rgba(150,110,60,.22)'; c.lineWidth=4; for(let y=880;y<1920;y+=52) { c.beginPath(); c.moveTo(0,y); for(let x=0;x<=1080;x+=90) c.quadraticCurveTo(x+45,y-12,x+90,y); c.stroke(); }
    /* deux flaques, loin de la frise */ c.fillStyle='#8fd0f2'; c.strokeStyle='#d8b47c'; c.lineWidth=6; for(const [x,y,w,h] of [[900,1240,110,38],[880,1660,110,36]]){ c.beginPath(); c.ellipse(x,y,w,h,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-30,y-10,40,8,0,0,7); c.fill(); c.fillStyle='#8fd0f2'; }
    /* le rocher plat, avec un peu d'algues */ const [rx,ry]=ROC; c.fillStyle='rgba(60,40,20,.3)'; c.beginPath(); c.ellipse(rx+10,ry+14,108,58,0,0,7); c.fill(); c.fillStyle='#7d8a96'; c.strokeStyle='#45505b'; c.lineWidth=6; c.beginPath(); c.ellipse(rx,ry,104,56,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#93a1ad'; c.beginPath(); c.ellipse(rx-10,ry-10,80,34,0,0,7); c.fill(); c.fillStyle='#2f9e44'; for(const [u,v] of [[-86,20],[-70,34],[78,26]]){ c.beginPath(); c.ellipse(rx+u,ry+v,16,7,.5,0,7); c.fill(); } },true);
  /* le seau de Ti Margo : (x, y) = le haut de son anse */
  function seauCS(c,x,y,l=0,n=3){ c.save(); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(x-74,y+96); c.bezierCurveTo(x-74,y-8,x+74,y-8,x+74,y+96); c.stroke();
    for(const [u,v] of [[-34,92],[18,86],[44,98]].slice(0,n)) galetCS(c,x+u,y+v,{s:.42,ombre:false,l});
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.moveTo(x-90,y+100); c.lineTo(x+90,y+100); c.lineTo(x+70,y+230); c.lineTo(x-70,y+230); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x-92,y+92,184,18,8); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.roundRect(x-60,y+122,20,90,8); c.fill(); c.restore(); }

  /* ---------- le crabe : où il est, à chaque instant ---------- */
  const CRS=.95, CR_IN=[1200,610], CR_ARR=[880,610], CR_Q=[XS[2],YS[1]], CR_PARK=[930,YS[1]], CR_ROC=[ROC[0],ROC[1]-22];
  const tLeve=tManque-.25, tPart=tManque+.15, tLa=tGalR, tVa0=tCrR-.1, tVa1=tLoin+.15;
  function crabeEtat(T){
    if(T<q){ const u=passe(T,tOh-.15,tCrabe0+.35); return {x:mel(CR_IN[0],CR_ARR[0],u),y:CR_IN[1],pas:u*14,leve:1,a:0}; }
    if(T<tLeve) return {x:CR_Q[0],y:CR_Q[1],pas:0,leve:0,a:0};
    if(T<tVa0){ const lv=passe(T,tLeve,tPart), u=passe(T,tPart,tLa); return {x:mel(CR_Q[0],CR_PARK[0],u),y:CR_Q[1],pas:u*10,leve:lv*(1-.85*passe(T,tLa+.6,tLa+1.2)),a:0}; }
    const tu=passe(T,tVa0,tVa0+.35), u=passe(T,tVa0+.3,tVa1), si=passe(T,tVa1-.1,tVa1+.4);
    return {x:mel(CR_PARK[0],CR_ROC[0],u),y:mel(CR_PARK[1],CR_ROC[1],u),pas:u*16,leve:mel(.15,1,tu)*(1-.85*si),a:-PI/2*tu*(1-passe(T,tVa1,tVa1+.5))}; }

  /* ---------- Ti Margo ---------- */
  const HMG=[622,1160], GRAND={x:400,sol:1720,ech:205,ry:.1}, PETIT={x:160,sol:1650,ech:150,ry:.14}, MG=[200,1330];
  function mainGaucheCS(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  const plein=T=>T>=f||T<q?GRAND:PETIT;

  /* ---------- les choix, posés sur le sable ---------- */
  const XC=[210,520,830], YC=900, CHX=['etoile','coquille','galet'], disques=XC.map(x=>({type:'disque',x,y:YC,t:150})), DIRS={dirs:[PI,PI,PI],ep:6};
  const tEt=i=>tDess+.1+i*.05, tG=i=>tPose+.1+i*.32;
  function dessiner(T){ const c=K.fond; PLAGE(c); const cr=crabeEtat(T);
    if(T<q){ /* l'accroche : la première rangée seulement ; Ti Margo trace l'étoile, pose deux galets ; le crabe arrive */
      sillonCS(c,L1,passe(T,tFrise0-.3,tFrise0+.5)); etoileCS(c,XS[0],YS[0],{s:SI,trace:entreE(T,tDess,tEt0+.35),l:lumGF(T,tEt0+.35,tEt0+1.3)});
      let vole=0; for(let j=1;j<3;j++){ const t0=tG(j-1); if(T<t0) continue; vole++; const u=entreE(T,t0,t0+.55), x=mel(MG[0]+8,XS[j],u), y=mel(MG[1]+92,YS[0],u)-Math.sin(PI*u)*260;
        galetCS(c,x,y,{s:mel(.42,SI,u),ombre:u>=1,l:lumGF(T,tGal0,tGal0+1)}); }
      seauCS(c,...MG,lumGF(T,tPose-.1,tGal0+.8),3-vole);
      /* Ti Margo lève le doigt ; une traînée d'étincelles va de son doigt au tracé de l'étoile */
      const tr=entreE(T,tDess,tEt0+.35), en=1-passe(T,tDess-.8,tDess-.1), so=passe(T,tEt0+.45,tEt0+1.1);
      if(T>tDess-.8&&so<1){ const ep=k=>{ const a=-PI/2+(k%10)*PI/5, rr=k%2?ETR*.44:ETR; return [XS[0]+SI*Math.cos(a)*rr,YS[0]+SI*(Math.sin(a)*rr+ETR*.06)]; };
        const v=Math.min(tr,.9999)*10, k=Math.floor(v), [ax,ay]=ep(k), [bx,by]=ep(k+1); const px=mel(ax,bx,v-k), py=mel(ay,by,v-k), al=(1-en)*(1-so); c.save(); c.globalAlpha=al;
          /* la traînée d'étincelles : de son doigt levé jusqu'à la pointe du tracé ; c'est lui qui dessine */
          for(let i=0;i<14;i++){ const w=((i/14)+T*1.6)%1, x=mel(HMG[0],px,w), y=mel(HMG[1],py,w)-Math.sin(PI*w)*120, rr=5+7*Math.sin(PI*w); c.fillStyle=i%2?'#ffe066':'#fab005'; c.shadowColor='#ffd43b'; c.shadowBlur=14; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
          c.shadowBlur=24; c.fillStyle='#fff3bf'; c.beginPath(); c.arc(px,py,13,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(px,py,7,0,7); c.fill(); c.restore(); } if(T>tOh-.2) crabeCS(c,cr.x,cr.y,{s:CRS,pas:cr.pas,leve:1,T,l:lumGF(T,tCrabe0,tCrabe0+1)}); return; }
    const enR=T>=r, rev=T>=tLeve;
    sillonCS(c,SILLON);
    if(enR){ for(let i=0;i<3;i++) cadreCS(c,i,(i===0?lumGF(T,tDeuxG-.1,1e9,.4):i===2?lumGF(T,tRec,1e9,.4):lumGF(T,tLa+.1,1e9,.4))*.9); }
    KS.forEach((row,i)=>row.forEach((k,j)=>{ const n=i*3+j; if(!k){ if(rev) galetCS(c,XS[j],YS[i],{s:SI,l:enR?lumGF(T,tLa,tLa+1.4):0}); return; }
      const l=!enR?(n<5?lumGF(T,W[n],W[n]+.9):0):i===0?lumGF(T,[tUneE,tDeuxG,tDeuxG][j],[tUneE,tDeuxG,tDeuxG][j]+1):n===6?lumGF(T,tApR-.05,tApR+1.2):0; tresor(c,k,XS[j],YS[i],{s:SI,l}); }));
    if(T<f&&T<finR+.3){ const tl=K.Qs[0][2], ap=enR?1-passe(T,finR-.1,finR+.3):passe(T,tl[0]-.3,tl[0]);
      if(ap>0){ c.save(); c.globalAlpha=ap; c.fillStyle='rgba(120,160,190,.28)'; c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; c.setLineDash([16,12]); c.beginPath(); c.roundRect(40,YC-84,1000,168,40); c.fill(); c.stroke(); c.restore(); }
      XC.forEach((x,i)=>{ const o=!enR?{l:lumGF(T,noms[i],noms[i]+1.1)}:i===0?{pale:lumGF(T,tEtR-.1,tEtR+1.1)}:i===1?{pale:lumGF(T,tCoqR-.1,tCoqR+1.1)}:{l:lumGF(T,K.Qs[0][3],K.Qs[0][3]+1.3)};
      const sx=enR?(i===0?secoue(T,tEtR):i===1?secoue(T,tCoqR):0):0, al=enR?1-passe(T,finR-.1,finR+.3):passe(T,tl[i]-.3,tl[i]); c.save(); c.globalAlpha=al; tresor(c,CHX[i],x+sx,YC,o); c.restore(); }); }
    crabeCS(c,cr.x,cr.y,{s:CRS,pas:cr.pas,leve:cr.leve,a:cr.a,T,l:T<r?lumGF(T,tCrQ-.1,tAss+1):0,salut:T>=f?passe(T,f+.2,f+.6):0});
    if(!enR) demandeCT(c,CR_Q[0],CR_Q[1]+8,36,zoom(T,tQu,.4));
    if(T<finR) K.pastilles(c,T,0,disques,DIRS); }

  const svg=k=>{ const c=toileSvgCS(); tresor(c,k,0,k==='etoile'?-2:k==='coquille'?-4:0,{s:k==='galet'?1.25:1.12,ombre:false}); return `<svg width="330" height="186" viewBox="-165 -93 330 186" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR,choix:CHX.map((k,i)=>[svg(k),noms[i]])});
  /* la miniature : la frise sur le sable, le crabe assis à la sixième place ; rien ne donne la réponse */
  const cm=toileSvgCS(); cm.save(); cm.lineCap='round'; for(const [k,w] of [['#b48a52',14],['#d8b47c',5]]){ cm.strokeStyle=k; cm.lineWidth=w; cm.beginPath(); cm.moveTo(40,170); cm.lineTo(960,170); cm.moveTo(40,400); cm.lineTo(960,400); cm.stroke(); } cm.restore();
  [['etoile',150,170],['galet',500,170],['galet',850,170],['etoile',150,400],['galet',500,400]].forEach(([k,x,y])=>tresor(cm,k,x,y,{s:1.05})); crabeCS(cm,850,405,{leve:0,s:1.08});
  miniShortGS(outils,q-.3,`Sous le crabe${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="sableCS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6b47a"/><stop offset="1" stop-color="#efd6a4"/></linearGradient><clipPath id="cadreCS"><rect width="1000" height="560" rx="40"/></clipPath></defs><g clip-path="url(#cadreCS)"><rect width="1000" height="560" fill="url(#sableCS)"/>${cm.svg()}</g></svg>`);
  return { clips,FIN,titre:'Le crabe sur la frise',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T<q){ mainGaucheCS(P,...MG,GRAND); if(T>=tDess-.3&&T<tEt0+1.1){ g.montre(); return true; } return false; }
        if(T>=tAllez-.1&&T<f){ g.montre(); return true; } return false; }}) };
};
