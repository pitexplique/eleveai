/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 48 : « Le tournesol » (notion « Le temps », micro gs_temps_ordre), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 48). Voix : manim/voix/margo-gs-temps-ordre-short.json.
   Tout le film en PLEIN ÉCRAN. Un champ de tournesols géants ; Ti Margo, seul, tout petit à côté, montre une graine dans sa main.
   Question : une bande de trois grandes images, chacune au mot qui la dit : la graine dans la terre (d'abord), la grande fleur (enfin),
   au milieu une image cachée par un rideau (entre les deux). Dessous, les trois choix, plantés ou tenus, rien ne flotte :
   A la petite pousse ; B la graine dans ma main ; C la fleur fanée, la tête en bas → A. À la réponse, le rideau s'ouvre, la pousse sort.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['temps-ordre']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.685,'01-question':21.955,'01b-reponse':18.35,'02-fin':3.14};
  /* constantes lues par le décor : AVANT le kit */
  const PW=318, PH=390, PY=262, SX=[28,381,734], PCX=SX.map(x=>x+PW/2), CHX=[186,540,894], CHY=946;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tReg0=m0('Regarde'), tGeant=m0('géantes'), tTour=m0('tournesols'), tTout=m0('tout'), tGraine0=m0('graine');
  const mq=m('01-question'), tDabQ=mq("D'abord"), tPlante=mq('plante'), tGraQ=mq('graine'), tEnfQ=mq('enfin'), tFleurQ=mq('fleur'), tEntre=mq('entre'), tDeux=mq('deux'), noms=['pousse','main','fanée'].map(w=>mq(w));
  const mr=m('01b-reponse'), tDabR=mr("D'abord"), tTerre=mr('terre'), tEnsR=mr('Ensuite'), tPousR=mr('pousse'), tSort=mr('sort'), tEnfR=mr('Enfin'), tOuvre=mr("s'ouvre"), tGraR=mr('graine',2), tAvant=mr('avant'), tFanR=mr('fanée'), tApres=mr('après'), tEte=mr("l'été");
  const finTitre=tReg0-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=K.fin('01b-reponse')+.8;

  /* ---------- outils (suffixe TO) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const halo=(c,l,dessin)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; dessin(); c.restore(); };

  /* une graine de tournesol : (x, y) son milieu, k l'échelle, a l'angle (pointe en bas si a = 0) */
  function graineTO(c,x,y,k=1,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k); c.lineJoin='round';
    const corps=d=>{ d.moveTo(0,40); d.bezierCurveTo(-30,20,-28,-40,0,-42); d.bezierCurveTo(28,-40,30,20,0,40); d.closePath(); };
    forme(c,'#2b2b2b','#0d0d0d',4,corps); c.save(); c.beginPath(); corps(c); c.clip(); c.strokeStyle='#e9ecef'; c.lineWidth=5; for(const u of [-14,0,14]){ c.beginPath(); c.moveTo(u*.4,36); c.quadraticCurveTo(u*1.2,0,u*.7,-38); c.stroke(); } c.restore();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-9,-14,5,12,.2,0,7); c.fill(); c.restore(); }
  /* un tournesol : la tige part de (x, yb) dans la terre, la tête à la hauteur h ; r = le rayon du cœur ; ouvre (0 → 1) ; lueur */
  function tournesolTO(c,x,yb,h,r,T,{ouvre=1,lueur=0,penche=0}={}){ const hx=x+penche, hy=yb-h; c.save(); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#2b8a3e'; c.lineWidth=r*.36+6; c.beginPath(); c.moveTo(x,yb); c.quadraticCurveTo(x+penche*.2+r*.15,yb-h*.5,hx,hy); c.stroke(); c.strokeStyle='#51cf66'; c.lineWidth=r*.36-4; c.stroke();
    for(const [u,g] of [[.35,1],[.58,-1],[.78,1]]){ const lx=x+(hx-x)*u, ly=yb-h*u, L=r*1.5; forme(c,'#40c057','#1b6e2d',4,d=>{ d.moveTo(lx,ly); d.quadraticCurveTo(lx+g*L*.5,ly-L*.55,lx+g*L,ly-L*.15); d.quadraticCurveTo(lx+g*L*.55,ly+L*.1,lx,ly); d.closePath(); }); c.strokeStyle='#1b6e2d'; c.lineWidth=3; c.beginPath(); c.moveTo(lx,ly); c.lineTo(lx+g*L*.75,ly-L*.22); c.stroke(); }
    halo(c,lueur,()=>forme(c,null,'#ffd43b',16,ell(hx,hy,r*1.9)));
    const n=20, op=Math.max(.15,ouvre); for(const rang of [0,1]) for(let i=0;i<n;i++){ const a=(i+rang*.5)*2*PI/n+Math.sin(T*1.5)*.02, L=r*(.95+.55*op)-rang*r*.12, w=r*.3*op+r*.08;
      c.save(); c.translate(hx,hy); c.rotate(a); forme(c,rang?'#fcc419':'#ffd43b','#e67700',3,d=>{ d.moveTo(r*.55,0); d.quadraticCurveTo(r*.55+L*.5,-w,r*.55+L,0); d.quadraticCurveTo(r*.55+L*.5,w,r*.55,0); d.closePath(); }); c.restore(); }
    forme(c,'#7c4a1e','#4d2c12',4,ell(hx,hy,r)); c.fillStyle='#4d2c12'; for(let i=0;i<34;i++){ const a=i*2.4, d=r*.88*Math.sqrt((i+.5)/34); c.beginPath(); c.arc(hx+Math.cos(a)*d,hy+Math.sin(a)*d,r*.06,0,7); c.fill(); }
    /* un petit sourire */ c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(3,r*.07); c.beginPath(); c.arc(hx,hy+r*.05,r*.42,.35,PI-.35); c.stroke(); for(const g of [-1,1]) forme(c,'#ffd43b',null,0,ell(hx+g*r*.32,hy-r*.25,r*.08,r*.11));
    c.restore(); }
  /* la fleur fanée : la tige se courbe, la tête pend en bas, pétales bruns */
  function faneeTO(c,x,yb,h,r,{lueur=0}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; const tx=x+h*.42, ty=yb-h*.86;
    c.strokeStyle='#5c7a29'; c.lineWidth=r*.36+6; c.beginPath(); c.moveTo(x,yb); c.quadraticCurveTo(x-h*.05,yb-h*1.12,tx,ty); c.stroke(); c.strokeStyle='#94a83a'; c.lineWidth=r*.36-4; c.stroke();
    for(const [u,g] of [[.35,-1],[.6,1]]){ const lx=x-h*.02, ly=yb-h*u, L=r*1.3; forme(c,'#a9a33c','#5c5a1a',4,d=>{ d.moveTo(lx,ly); d.quadraticCurveTo(lx+g*L*.6,ly-L*.1,lx+g*L*.9,ly+L*.45); d.quadraticCurveTo(lx+g*L*.4,ly+L*.2,lx,ly); d.closePath(); }); }
    const hx=tx+r*.2, hy=ty+r*1.05; halo(c,lueur,()=>forme(c,null,'#ffd43b',16,ell(hx,hy,r*1.45)));
    for(let i=0;i<10;i++){ const a=PI/2+(i-4.5)*.2, L=r*1.1; c.save(); c.translate(hx,hy); c.rotate(a); forme(c,'#b08a3e','#6b4e1a',3,d=>{ d.moveTo(r*.5,0); d.quadraticCurveTo(r*.5+L*.5,-r*.16,r*.5+L,r*.05); d.quadraticCurveTo(r*.5+L*.5,r*.18,r*.5,0); d.closePath(); }); c.restore(); }
    forme(c,'#5a3a1c','#33200d',4,ell(hx,hy,r,r*.8,.25)); c.fillStyle='#33200d'; for(let i=0;i<14;i++){ const a=i*2.4, d=r*.75*Math.sqrt((i+.5)/14); c.beginPath(); c.arc(hx+Math.cos(a)*d,hy+Math.sin(a)*d*.8,r*.07,0,7); c.fill(); }
    c.restore(); }
  /* la petite pousse : deux feuilles rondes sur une tige ; u = elle sort (0 → 1) */
  function pousseTO(c,x,yb,k=1,u=1,{lueur=0}={}){ if(u<=.01) return; c.save(); c.translate(x,yb); c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; const h=150*u;
    halo(c,lueur,()=>forme(c,null,'#ffd43b',14,ell(0,-h*.7,110*u,90*u)));
    c.strokeStyle='#2b8a3e'; c.lineWidth=20; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-10,-h*.5,0,-h); c.stroke(); c.strokeStyle='#69db7c'; c.lineWidth=11; c.stroke();
    for(const g of [-1,1]) forme(c,'#51cf66','#1b6e2d',5,d=>{ d.moveTo(0,-h); d.quadraticCurveTo(g*40*u,-h-62*u,g*92*u,-h-26*u); d.quadraticCurveTo(g*52*u,-h+22*u,0,-h); d.closePath(); });
    for(const g of [-1,1]){ c.strokeStyle='#1b6e2d'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-h); c.lineTo(g*58*u,-h-26*u); c.stroke(); } c.restore(); }
  /* une motte de terre posée sur l'herbe : (x, yb) le bas, w la largeur */
  function motteTO(c,x,yb,w){ forme(c,'rgba(60,40,20,.25)',null,0,ell(x,yb+4,w*.55,14)); forme(c,'#8a5a2b','#4d2c12',5,d=>{ d.moveTo(x-w/2,yb); d.quadraticCurveTo(x-w*.42,yb-w*.22,x,yb-w*.24); d.quadraticCurveTo(x+w*.42,yb-w*.22,x+w/2,yb); d.closePath(); });
    c.fillStyle='#6b4423'; for(const [u,v] of [[-.25,.08],[.1,.14],[.3,.06],[-.05,.04]]){ c.beginPath(); c.ellipse(x+u*w,yb-v*w,8,5,0,0,7); c.fill(); } }
  /* la main verte de Ti Margo, paume ouverte vers le haut, le bras descend hors du cadre ; la graine posée dans la paume */
  function mainGraineTO(c,x,y,k=1,{lueur=0,court=0}={}){ c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
    halo(c,lueur,()=>forme(c,null,'#ffd43b',14,ell(0,-70,118,124)));
    const V='#8cc81e', B='#2c6b1f';
    if(court) forme(c,V,B,5,boite(-36,-10,72,62,30)); else forme(c,V,B,5,boite(-36,0,72,700,26)); c.fillStyle='#4aa02c'; for(let k2=0;k2<(court?0:8);k2++){ c.beginPath(); c.ellipse(k2%2?14:-12,40+k2*70,8,11,.4,0,7); c.fill(); }
    /* les quatre doigts levés, le pouce sur le côté, la paume */
    for(const [dx,h] of [[-51,88],[-17,104],[17,100],[51,84]]) forme(c,V,B,5,boite(dx-15,-56-h,30,h+20,15));
    forme(c,V,B,5,d=>{ d.save(); d.translate(-66,-40); d.rotate(-.75); d.roundRect(-15,-70,30,80,15); d.restore(); });
    forme(c,V,B,5,boite(-70,-70,140,104,40)); c.fillStyle='#4aa02c'; for(const [u,v] of [[-42,8],[46,-2],[30,20]]){ c.beginPath(); c.ellipse(u,v,7,9,.3,0,7); c.fill(); }
    graineTO(c,0,-36,1.05,.25); c.restore(); }

  /* ---------- le décor : le ciel, des collines, l'herbe ---------- */
  function decorTO(c,champ=true){ let g=c.createLinearGradient(0,0,0,1100); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,1100);
    c.fillStyle='#fff'; for(const [x,y,s] of [[200,150,.8],[820,110,.6]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    c.fillStyle='#a9d77f'; c.beginPath(); c.moveTo(0,1000); c.quadraticCurveTo(300,900,620,980); c.quadraticCurveTo(860,1030,1080,950); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    g=c.createLinearGradient(0,1000,0,1920); g.addColorStop(0,'#8cc56a'); g.addColorStop(1,'#5fa83d'); c.fillStyle=g; c.fillRect(0,1080,1080,840); c.fillStyle='#8cc56a'; c.beginPath(); c.moveTo(0,1100); c.quadraticCurveTo(540,1040,1080,1100); c.lineTo(1080,1110); c.lineTo(0,1110); c.closePath(); c.fill();
    c.lineCap='round'; for(let k=0;k<70;k++){ const x=(k*157+30)%1080, y=1120+(k*83)%780, s=.6+(y-1100)/900; c.strokeStyle=k%2?'#4c9a2a':'#3d8b1f'; c.lineWidth=5*s; for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(x+d*.4*s,y); c.lineTo(x+d*s,y-24*s); c.stroke(); } } }
  const DECOR=decorGF(c=>decorTO(c),true);
  /* le champ : de grands tournesols, plantés derrière Ti Margo (la tige descend jusque dans l'herbe) */
  const CHAMP=[[120,1560,1180,92],[360,1520,1300,104],[1000,1540,1240,98],[870,1600,1020,80],[220,1640,720,70]];
  function champTO(c,T,l=0){ for(const [x,yb,h,r] of CHAMP) tournesolTO(c,x,yb,h,r,T,{lueur:l}); }

  /* ---------- la bande : trois grandes images ---------- */
  function panneauTO(c,i,T,{z=1,lueur=0,dessin=null}={}){ if(z<=.01) return; const x=SX[i], y=PY; c.save(); c.translate(x+PW/2,y+PH/2); c.scale(z,z); c.translate(-x-PW/2,-y-PH/2);
    halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-12,y-12,PW+24,PH+24,28)));
    c.save(); c.beginPath(); c.roundRect(x,y,PW,PH,20); c.clip(); let g=c.createLinearGradient(0,y,0,y+PH); g.addColorStop(0,'#bfe3ff'); g.addColorStop(1,'#eef8ff'); c.fillStyle=g; c.fillRect(x,y,PW,PH);
    const ys=y+PH*.66; c.fillStyle='#8cc56a'; c.fillRect(x,ys-14,PW,18); g=c.createLinearGradient(0,ys,0,y+PH); g.addColorStop(0,'#9c6a3a'); g.addColorStop(1,'#6b4423'); c.fillStyle=g; c.fillRect(x,ys,PW,PH);
    c.fillStyle='rgba(60,35,15,.35)'; for(const [u,v,rr] of [[.15,.2,7],[.8,.35,9],[.3,.7,6],[.65,.8,8],[.9,.75,5],[.45,.45,5]]){ c.beginPath(); c.ellipse(x+u*PW,ys+v*(PH*.34),rr*1.4,rr,0,0,7); c.fill(); }
    if(dessin) dessin(c,x,y,ys); c.restore();
    forme(c,null,'#8a5530',9,boite(x,y,PW,PH,20)); if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); forme(c,null,'#ffd43b',11,boite(x,y,PW,PH,20)); c.restore(); } c.restore(); }
  /* la graine dans son trou, sous la terre ; d = elle descend (0 → 1) */
  const trouTO=(c,x,ys,d=1)=>{ const cx=x+PW/2, cy=ys+64; forme(c,'#b5835a',null,0,ell(cx,cy,60,48)); graineTO(c,cx,mel(ys-300,cy,d),.95,.3); };
  /* le rideau rouge : o = ouvert (0 → 1) */
  function rideauTO(c,x,y,o){ const w=PW/2*(1-o*.86); for(const g of [0,1]){ const x0=g?x+PW-w:x; c.save(); const gr=c.createLinearGradient(x0,0,x0+w,0); gr.addColorStop(0,'#c92a2a'); gr.addColorStop(.5,'#f03e3e'); gr.addColorStop(1,'#a61e1e'); c.fillStyle=gr; c.fillRect(x0,y,w,PH);
      c.strokeStyle='rgba(90,10,10,.45)'; c.lineWidth=5; for(let k=1;k<5;k++){ const xx=x0+w*k/5; c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y+PH); c.stroke(); } c.restore(); }
    forme(c,'#ffd43b','#a86f00',4,boite(x,y,PW,22,6)); }

  /* ---------- le film ---------- */
  const P=[0,1,2].map(i=>({type:'disque',x:CHX[i]-140,y:CHY-250+47.3+8,t:0})), O={dirs:[-PI/2,-PI/2,-PI/2],r:40,ep:4};
  /* les trois choix, sous la bande : plantés dans une motte, ou tenus dans la main */
  function choixTO(c,i,T,{z=1,lueur=0}={}){ if(z<=.01) return; const x=CHX[i], yb=CHY; c.save(); c.translate(x,yb-100); c.scale(z,z); c.translate(-x,-yb+100);
    if(i===0){ motteTO(c,x+20,yb,230); pousseTO(c,x+20,yb-50,1.05,1,{lueur}); }
    if(i===1){ c.save(); c.beginPath(); c.rect(x-200,yb-300,400,326); c.clip(); mainGraineTO(c,x,yb-60,1,{lueur,court:1}); c.restore(); }
    if(i===2){ motteTO(c,x-50,yb,230); faneeTO(c,x-50,yb-50,200,56,{lueur}); } c.restore(); }
  function bande(c,T,enR){ const zA=t=>passe(T,t-.12,t+.3), ouvert=enR?passe(T,tEnsR-.1,tEnsR+.6):0, sort=enR?passe(T,tSort-.35,tSort+.45):0, s1=enR?Math.sin(PI*entreE(T,tOuvre-.15,tOuvre+.9))*.18:0;
    panneauTO(c,0,T,{z:zA(tDabQ),lueur:enR?Math.max(lumGF(T,tDabR-.1,tEnsR-.3),lumGF(T,tAvant-.1,tFanR-.3)):lumGF(T,tGraQ-.1,tGraQ+1),dessin:(d,x,y,ys)=>trouTO(d,x,ys,passe(T,tPlante-.1,tPlante+.5))});
    panneauTO(c,2,T,{z:zA(tEnfQ),lueur:enR?Math.max(lumGF(T,tEnfR-.1,tGraR-.3),lumGF(T,tApres-.1)):lumGF(T,tFleurQ-.1,tFleurQ+1),dessin:(d,x,y,ys)=>tournesolTO(d,x+PW/2,ys+40,PH*.5,46*(1+s1),T,{ouvre:1})});
    panneauTO(c,1,T,{z:zA(tEntre),lueur:enR?lumGF(T,tEnsR-.1,tEnfR-.3):0,dessin:(d,x,y,ys)=>{ trouTO(d,x,ys); if(enR) pousseTO(d,x+PW/2,ys+20,.95,sort); if(ouvert<.995) rideauTO(d,x,y,ouvert); if(!enR&&T>=tDeux-.2) demandeCT(d,x+PW/2,y+PH*.42,58,zoom(T,tDeux-.2,.35)); }}); }
  function dessiner(T){ const c=K.fond; DECOR(c);
    if(T<q||T>=finR){ champTO(c,T,T<q?lumGF(T,tGeant-.2,tTour+.9):0); if(T<q&&T>=tTout-.2&&T<q-.2){ halo(c,lumGF(T,tGraine0-.15,q-.3),()=>forme(c,null,'#ffd43b',12,ell(SEM[0],SEM[1]-6,52,62))); graineTO(c,SEM[0],SEM[1],1.1*zoom(T,tTout-.2,.3),.15); } return; }
    const enR=T>=r; bande(c,T,enR);
    const L=enR?[lumGF(T,tPousR-.1,tGraR-.3),lumGF(T,tGraR-.1,tAvant+.9),lumGF(T,tFanR-.1,tApres+.9)]:noms.map(t=>lumGF(T,t,t+1.05));
    const tl=K.Qs[0][2]; [0,1,2].forEach(i=>choixTO(c,i,T,{z:T<tl[i]?0:zoom(T,tl[i],.35),lueur:L[i]})); K.pastilles(c,T,0,P,O); }
  /* la graine dans sa main, dans l'accroche */
  const SEM=[846,1312];

  /* la carte : les mêmes dessins */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=[puce('toA0',d=>{ motteTO(d,165,180,150); pousseTO(d,165,148,.62); }),
    puce('toA1',d=>{ d.save(); d.beginPath(); d.rect(0,0,330,186); d.clip(); mainGraineTO(d,165,140,.72); d.restore(); }),
    puce('toA2',d=>{ motteTO(d,135,180,150); faneeTO(d,135,148,128,36); })];
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : la graine, le rideau, la grande fleur */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(0,-300); decorTO(c); c.restore();
    c.save(); c.translate(500-540*.9,280-(PY+PH/2)*.9); c.scale(.9,.9); panneauTO(c,0,0,{dessin:(d,x,y,ys)=>trouTO(d,x,ys)}); panneauTO(c,1,0,{dessin:(d,x,y,ys)=>{ trouTO(d,x,ys); rideauTO(d,x,y,0); demandeCT(d,x+PW/2,y+PH*.42,58,1); }}); panneauTO(c,2,0,{dessin:(d,x,y,ys)=>tournesolTO(d,x+PW/2,ys+40,PH*.5,46,0)}); c.restore(); }
  miniShortGS(outils,q-.3,`Et entre les deux${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const GRAND={x:620,sol:1770,ech:205,ry:-.18}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=finR||T<q?GRAND:PETIT;
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
    geste:(P,T,g)=>{ if(T>=tTout-.2&&T<q-.2){ /* il montre la graine dans sa main */ mainVersGF(P,SEM[0],SEM[1]+30,GRAND,'poing'); P.regX=.15; P.regY=.3; return true; } return false; }});
  return { clips,FIN,titre:'Le tournesol',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
