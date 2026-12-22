/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 42 : « Les trois serpents » (notion « Grandeurs », micro gs_longueur_comparer), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 42). Voix : manim/voix/margo-gs-longueur-comparer-short.json.
   Tout le film en PLEIN ÉCRAN : un grand rocher plat au soleil ; à gauche, une PIERRE debout (sa face en x = PX).
   Les trois serpents sont couchés sur le rocher ; dans l'accroche ils ondulent, puis s'allongent bien droit, la queue contre la pierre.
   Question : A le vert (moyen), B le jaune (long), C le rouge (court et très gros) → B. Ti Margo seul, un peu en retrait.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['longueur-comparer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.915,'01-question':16.675,'01b-reponse':14.26,'02-fin':3.14};
  /* constantes lues par le décor : AVANT le kit */
  const PX=120, YR=[440,620,830], SER=[['vert',600,70],['jaune',860,64],['rouge',360,112]];
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tChut=m0('Chut'), tSer0=m0('serpents'), tSol=m0('soleil'), tAll=m0("s'allongent"), tDroit=m0('droit'), tLoin0=m0('loin');
  const mq=m('01-question'), tQueue=mq('queue'), tPierre=mq('pierre'), noms=['vert','jaune','rouge'].map(w=>mq(w));
  const mr=m('01b-reponse'), tTete=mr('tête'), tLoinR=mr('loin'), tLong=mr('long'), tRouge=mr('rouge'), tGros=mr('gros'), tCourt=mr('court'), tVert=mr('vert'), tDeux=mr('deux'), tBonne=mr('Bonne');
  const finTitre=tChut-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=tBonne-.2;

  /* ---------- outils (suffixe TS) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI);
  const PEAUX={vert:['#69db7c','#237a33','#2f9e44','#d3f9d8'],jaune:['#ffd43b','#b5790a','#f76707','#fff3bf'],rouge:['#ff6b6b','#a51111','#c92a2a','#ffe3e3']};

  /* un serpent couché : la QUEUE (pointue) en (x0, y), la tête au bout ; L = de la pointe de la queue au bout du museau ; w = son épaisseur.
     A = l'ondulation (0 = tout droit), ph = sa phase ; joues = il gonfle les joues ; dort = les yeux fermés ; langue (0 → 1). */
  const teteTS=w=>Math.min(w*1.3,30+w*.75);
  function serpentTS(c,x0,y,L,w,coul,{A=0,ph=0,lueur=0,joues=0,dort=0,langue=0,hl=teteTS(w)}={}){ const [f,b,mo,cl]=PEAUX[coul], Lb=L-hl, n=90, ds=Lb/n, lam=Math.max(220,Lb*.42);
    const P=[[x0,y,0]]; for(let i=1;i<=n;i++){ const s=(i-.5)*ds, a=A*Math.sin(2*PI*s/lam-ph)*Math.min(1,s/(Lb*.2)), [px,py]=P[i-1]; P.push([px+Math.cos(a)*ds,py+Math.sin(a)*ds,a]); }
    const R=i=>{ const u=Math.min(1,i/n/.4); return Math.max(1.2,w/2*Math.pow(Math.sin(u*PI/2),.9)); };
    const haut=P.map(([x,yy,a],i)=>[x+Math.sin(a)*R(i),yy-Math.cos(a)*R(i)]), bas=P.map(([x,yy,a],i)=>[x-Math.sin(a)*R(i),yy+Math.cos(a)*R(i)]);
    const [ex,ey,ea]=P[n], hx=ex+Math.cos(ea)*hl*.42, hy=ey+Math.sin(ea)*hl*.42, rx=hl*.58, ry=w*.62*(1+.22*joues);
    const corps=d=>{ haut.forEach((p,i)=>i?d.lineTo(...p):d.moveTo(...p)); for(let i=n;i>=0;i--) d.lineTo(...bas[i]); d.closePath(); }, tete=d=>d.ellipse(hx,hy,rx,ry,ea,0,2*PI);
    c.save(); c.lineJoin='round'; c.lineCap='round';
    /* l'ombre sur le rocher */ c.save(); c.globalAlpha*=.22; c.translate(0,w*.28); forme(c,'#4a3b2a',null,0,corps); forme(c,'#4a3b2a',null,0,tete); c.restore();
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(10,w*.24); forme(c,null,'#ffd43b',Math.max(10,w*.24),corps); forme(c,null,'#ffd43b',Math.max(10,w*.24),tete); c.restore(); }
    if(langue>.01){ const u=langue, tx=hx+Math.cos(ea)*rx*.96, ty=hy+Math.sin(ea)*rx*.96+ry*.12, l=w*.55*u; c.strokeStyle='#e03131'; c.lineWidth=Math.max(3,w*.06); c.beginPath(); c.moveTo(tx,ty); c.lineTo(tx+l,ty); c.lineTo(tx+l+w*.16,ty-w*.1); c.moveTo(tx+l,ty); c.lineTo(tx+l+w*.16,ty+w*.1); c.stroke(); }
    const ep=Math.max(3,w*.07); forme(c,f,null,0,corps);
    /* le dos : une bande claire, des losanges */ c.save(); c.beginPath(); corps(c); c.clip(); c.strokeStyle=cl; c.globalAlpha=.55; c.lineWidth=w*.16; c.beginPath(); P.forEach(([x,yy,a],i)=>{ const q=[x+Math.sin(a)*R(i)*.45,yy-Math.cos(a)*R(i)*.45]; i?c.lineTo(...q):c.moveTo(...q); }); c.stroke(); c.globalAlpha=1;
      for(let i=Math.round(n*.18);i<n;i+=Math.max(4,Math.round(w*.95/ds))){ const [x,yy,a]=P[i], d=Math.min(R(i)*.62,14+w*.1); c.save(); c.translate(x,yy); c.rotate(a); forme(c,mo,null,0,e=>{ e.moveTo(-d*1.1,0); e.lineTo(0,-d); e.lineTo(d*1.1,0); e.lineTo(0,d); e.closePath(); }); c.restore(); } c.restore();
    forme(c,null,b,ep,corps); forme(c,f,b,ep,tete);
    /* le visage : l'œil, le sourire, la joue */ c.save(); c.translate(hx,hy); c.rotate(ea); const re=Math.max(8,w*.17);
    forme(c,`rgba(255,120,140,${.45+.3*joues})`,null,0,ell(rx*.12,ry*.36,w*.13*(1+.5*joues),w*.09*(1+.5*joues)));
    if(dort>.5){ c.strokeStyle='#212529'; c.lineWidth=Math.max(3,w*.06); c.beginPath(); c.arc(rx*.2,-ry*.3,re,.2,PI-.2); c.stroke(); }
    else { forme(c,'#fff','#212529',Math.max(2.5,w*.045),ell(rx*.2,-ry*.3,re,re*1.08)); forme(c,'#212529',null,0,ell(rx*.2+re*.25,-ry*.3+re*.08,re*.6)); forme(c,'#fff',null,0,ell(rx*.2+re*.42,-ry*.3-re*.2,re*.22)); }
    c.strokeStyle='#5c2d12'; c.lineWidth=Math.max(3,w*.055); c.beginPath(); c.moveTo(rx*.32,ry*.18); c.quadraticCurveTo(rx*.62,ry*.5,rx*.86,ry*.12); c.stroke(); forme(c,'#3b2a1a',null,0,ell(rx*.86,-ry*.12,w*.035+1,w*.025+1)); c.restore();
    c.restore(); return {hx,hy,rx,ry,ea}; }
  /* la tête qui va plus loin, la tête qui s'arrête : un anneau d'or autour */
  function anneauTS(c,S,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.ellipse(S.hx,S.hy,S.rx+20,S.ry+20,S.ea,0,2*PI); c.stroke(); c.restore(); }
  function depasseTS(c,xa,xb,y,w,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.fillStyle='rgba(255,230,90,.38)'; c.shadowColor='#ff9d00'; c.shadowBlur=24; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.beginPath(); c.roundRect(xa,y-w*.62-16,xb-xa+16,w*1.24+32,16); c.fill(); c.stroke(); c.restore(); }
  function repereTS(c,x,ya,yb,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.strokeStyle='#343a40'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(x,ya); c.lineTo(x,yb); c.stroke(); c.restore(); }

  /* ---------- le décor : le ciel, le soleil, le grand rocher plat, la pierre debout ---------- */
  function decorTS(c){ let g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,420);
    c.fillStyle='#fff'; for(const [x,y,s] of [[200,150,.8],[640,96,.6]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    c.fillStyle='#8cc56a'; c.beginPath(); c.moveTo(0,330); c.quadraticCurveTo(300,250,600,310); c.quadraticCurveTo(840,350,1080,290); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    g=c.createLinearGradient(0,900,0,1920); g.addColorStop(0,'#94d36b'); g.addColorStop(1,'#5fa83d'); c.fillStyle=g; c.fillRect(0,900,1080,1020);
    /* le rocher plat */ g=c.createLinearGradient(0,340,0,980); g.addColorStop(0,'#e9dcc2'); g.addColorStop(1,'#cbb894'); c.fillStyle=g; c.strokeStyle='#8a7656'; c.lineWidth=7; c.beginPath(); c.moveTo(60,360); c.quadraticCurveTo(540,322,1060,356); c.quadraticCurveTo(1092,640,1050,948); c.quadraticCurveTo(540,990,60,950); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#b4a07c'; c.beginPath(); c.moveTo(60,950); c.quadraticCurveTo(540,990,1050,948); c.lineTo(1046,986); c.quadraticCurveTo(540,1030,62,990); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(120,100,70,.35)'; c.lineWidth=4; for(const [a,b2,d,e,u,v] of [[300,540,420,560,520,548],[600,720,700,760,780,740],[820,400,900,430,960,420],[420,910,520,900,600,920]]){ c.beginPath(); c.moveTo(a,b2); c.quadraticCurveTo(d,e,u,v); c.stroke(); }
    /* la pierre debout, à gauche : sa face droite en PX */ g=c.createLinearGradient(0,0,PX,0); g.addColorStop(0,'#7c7468'); g.addColorStop(1,'#a59c8e'); c.fillStyle=g; c.strokeStyle='#4d463d'; c.lineWidth=7; c.beginPath(); c.moveTo(-10,300); c.quadraticCurveTo(50,262,PX-6,300); c.lineTo(PX,326); c.lineTo(PX,968); c.lineTo(-10,990); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#8f877a'; c.fillRect(PX-16,330,14,630); c.strokeStyle='rgba(60,54,46,.45)'; c.lineWidth=4; for(const [y0,y1] of [[420,470],[620,700],[820,860]]){ c.beginPath(); c.moveTo(20,y0); c.quadraticCurveTo(60,(y0+y1)/2,30,y1); c.stroke(); }
    g=c.createLinearGradient(PX,0,PX+40,0); g.addColorStop(0,'rgba(60,45,25,.28)'); g.addColorStop(1,'rgba(60,45,25,0)'); c.fillStyle=g; c.fillRect(PX,340,40,610);
    /* l'herbe et les fleurs, en bas */ c.lineCap='round'; for(let k=0;k<70;k++){ const x=(k*157+30)%1080, y=1010+(k*83)%880, s=.6+(y-1000)/900; c.strokeStyle=k%2?'#4c9a2a':'#3d8b1f'; c.lineWidth=5*s; for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(x+d*.4*s,y); c.lineTo(x+d*s,y-24*s); c.stroke(); } }
    for(const [x,y,k] of [[90,1130,'#ff8fc0'],[980,1080,'#ffd43b'],[930,1500,'#ffffff'],[120,1620,'#ffd43b'],[560,1860,'#ff8fc0']]){ for(let j=0;j<5;j++) forme(c,k,'rgba(0,0,0,.25)',2,ell(x+15*Math.cos(j*2*PI/5),y+15*Math.sin(j*2*PI/5),11)); forme(c,'#f59f00',null,0,ell(x,y,9)); } }
  const DECOR=decorGF(decorTS,true);
  function soleilTS(c,T,l){ const x=880, y=190, R=78; c.save(); const g=c.createRadialGradient(x,y,R*.4,x,y,R*3.4); g.addColorStop(0,`rgba(255,240,160,${.75+.25*l})`); g.addColorStop(1,'rgba(255,240,160,0)'); c.fillStyle=g; c.fillRect(x-R*3.4,y-R*3.4,R*6.8,R*6.8);
    c.strokeStyle='#ffc107'; c.lineCap='round'; c.lineWidth=12; for(let k=0;k<12;k++){ const a=k*PI/6+T*.25, r0=R+18, r1=R+46+12*l+6*Math.sin(T*3+k); c.beginPath(); c.moveTo(x+r0*Math.cos(a),y+r0*Math.sin(a)); c.lineTo(x+r1*Math.cos(a),y+r1*Math.sin(a)); c.stroke(); }
    forme(c,'#ffe066','#f59f00',7,ell(x,y,R*(1+.06*l))); c.restore(); }

  /* ---------- le film ---------- */
  const A0=.62, droit=T=>1-passe(T,tAll-.1,tDroit+.25);
  const F=YR.map((y,i)=>({type:'disque',x:250,y,t:SER[i][2]})), O={dirs:[-PI/2,-PI/2,-PI/2],r:40,ep:4};
  function rang(c,T,{L=[0,0,0],A=0,joues=0,dort=0,langue=0}={}){ return SER.map(([k,Ls,w],i)=>serpentTS(c,PX,YR[i],Ls,w,k,{A:A*(i===2?.45:1),ph:T*1.6+i*1.9,lueur:L[i],joues:i===2?joues:0,dort,langue:langue*(i===1?1:0)})); }
  function dessiner(T){ const c=K.fond; DECOR(c); soleilTS(c,T,lumGF(T,tSol-.1,tSol+1.2));
    if(T<q){ const a=A0*droit(T), lg=T<tAll-.4?Math.max(0,Math.sin((T-tChut)*2.2))*(T>tSer0?1:0):0; rang(c,T,{A:a,L:[0,1,2].map(i=>lumGF(T,tSer0-.1+i*.18,tSer0+.9+i*.18)),langue:lg}); return; }
    if(T<r){ rang(c,T,{L:noms.map(t=>lumGF(T,t,t+1.05))}); K.pastilles(c,T,0,F,O); return; }
    const S0=SER.map(([k,Ls])=>PX+Ls), jo=Math.max(0,Math.sin(PI*entreE(T,tGros-.35,tGros+1.25)))*.9+.1*lumGF(T,tGros-.35,tCourt+.6), dp=lumGF(T,tLoinR-.3,tRouge-.3);
    const S=rang(c,T,{L:[lumGF(T,tVert-.1,finR),lumGF(T,tLong-.15,tRouge-.3),lumGF(T,tRouge-.1,tCourt-.2)],joues:jo,dort:T>=tBonne+.3?1:0});
    repereTS(c,S0[0],YR[0]-70,YR[1]+70,dp); depasseTS(c,S0[0],S0[1],YR[1],SER[1][2],dp); anneauTS(c,S[1],lumGF(T,tTete-.1,tRouge-.3)); anneauTS(c,S[2],lumGF(T,tCourt-.1,tVert-.3));
    if(T<finR) K.pastilles(c,T,0,F,O); }

  /* la carte : les mêmes serpents, à la même échelle, la pierre à gauche */
  const css=document.createElement('style'), kc=296/860;
  const puce=(i,id)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); d.fillStyle='#a59c8e'; d.strokeStyle='#4d463d'; d.lineWidth=3; d.beginPath(); d.roundRect(-6,22,24,142,6); d.fill(); d.stroke();
    const [k,L,w]=SER[i]; serpentTS(d,18,93,L*kc,w*kc*1.5,k,{hl:teteTS(w)*kc*1.5}); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=[0,1,2].map(i=>puce(i,'tsA'+i)); document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : les trois serpents qui ondulent sur le rocher */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.82; c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.translate(500-540*s,-342*s); c.scale(s,s); DECOR(c); rang(c,0,{A:A0}); }
  miniShortGS(outils,q-.3,`Le plus long${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const GRAND={x:690,sol:1770,ech:205,ry:-.18}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=finR||T<q?GRAND:PETIT;
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
    geste:(P,T,g)=>{ if(T>=tChut-.2&&T<tChut+1.1){ /* « Chut… » : le doigt devant la bouche */ P.gesteD='index'; P.md.set(.04,2.88,1.0); P.cd.set(.42,1.98,.55); P.jaw=.06; return true; } return false; }});
  return { clips,FIN,titre:'Les trois serpents',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
