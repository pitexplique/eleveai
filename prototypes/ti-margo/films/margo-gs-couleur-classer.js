/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 60 : « Les trésors de la plage » (micro gs_couleur_classer), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 60. Voix : manim/voix/margo-gs-couleur-classer-short.json.
   Tout le film en PLEIN ÉCRAN, sur une plage : la mer, le ciel, une mouette qui passe, une autre posée sur un rocher.
   Sur le sable, un rond tracé au doigt entoure mes trésors roses : une étoile de mer, un coquillage, une fleur (tous du même rose).
   Question : qu'est-ce qui va avec ? A crabe vert, B coquillage blanc, C crabe rose → C ; le crabe rose marche de côté jusque dans le rond.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['couleur-classer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.045,'01-question':15.975,'01b-reponse':15.03,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tTres0=m0('trésors'), tEt0=m0('étoile'), tCoq0=m0('coquillage'), tFl0=m0('fleur'), tEns0=m0('ensemble');
  const mq=m('01-question'), tTresQ=mq('trésors'), tParQ=mq('pareil'), noms=[mq('vert'),mq('blanc'),mq('rose')];
  const mr=m('01b-reponse'), tMemes=mr('mêmes'), tRose=mr('rose'), tCrabe=mr('crabe'), tEux=mr('eux'), tBlanc=mr('blanc'), tMon=mr('coquillage',2), tVert=mr('vert');
  const finTitre=tTres0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe TP) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI);
  const ROSE=['#ff8fc0','#a61e5a','#ffd0e4'], BLANC=['#ffffff','#868e96','#e9ecef'], VERT=['#40c057','#1b6e2d','#b2f2bb'];
  const COUL={rose:ROSE,blanc:BLANC,vert:VERT};
  /* une lueur d'or derrière un dessin */
  function lueurTP(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* l'étoile de mer : cinq bras arrondis, des petits points clairs ; centrée en (0, 0), environ 200 de large */
  function etoileTP(c,[k,b,cl]){ const P=[]; for(let i=0;i<10;i++){ const a=-PI/2+i*PI/5, R=i%2?40:100; P.push([Math.cos(a)*R,Math.sin(a)*R+8]); }
    c.lineJoin='round'; forme(c,k,b,6,d=>{ P.forEach(([x,y],i)=>{ const [px,py]=P[(i+9)%10]; if(i===0) d.moveTo((px+x)/2,(py+y)/2); d.quadraticCurveTo(x,y,(x+P[(i+1)%10][0])/2,(y+P[(i+1)%10][1])/2); }); d.closePath(); });
    for(let i=0;i<5;i++){ const a=-PI/2+i*2*PI/5; for(const R of [30,52,72]) forme(c,cl,null,0,ell(Math.cos(a)*R,Math.sin(a)*R+8,R>60?5:7)); } forme(c,cl,null,0,ell(0,8,10)); }
  /* le coquillage (une coquille Saint-Jacques) : la charnière en bas, des côtes, le bord en festons */
  function coquillageTP(c,[k,b,cl]){ c.lineJoin='round'; const N=7, R=96, cy=48;
    forme(c,k,b,5,d=>{ d.moveTo(-22,cy+10); d.lineTo(-40,cy+34); d.lineTo(40,cy+34); d.lineTo(22,cy+10); d.closePath(); });
    forme(c,k,b,6,d=>{ d.moveTo(0,cy+14); for(let i=0;i<=N;i++){ const a=PI+.32+i*(PI-.64)/N, x=Math.cos(a)*R, y=cy+Math.sin(a)*R*1.12; if(i===0) d.lineTo(x,y); else { const a0=PI+.32+(i-.5)*(PI-.64)/N; d.quadraticCurveTo(Math.cos(a0)*(R+16),cy+Math.sin(a0)*(R+16)*1.12,x,y); } } d.closePath(); });
    c.strokeStyle=b; c.globalAlpha=.55; c.lineWidth=4; for(let i=1;i<N;i++){ const a=PI+.32+i*(PI-.64)/N; c.beginPath(); c.moveTo(0,cy+10); c.lineTo(Math.cos(a)*(R-6),cy+Math.sin(a)*(R-6)*1.12); c.stroke(); } c.globalAlpha=1;
    forme(c,cl,null,0,d=>{ d.ellipse(-28,cy-58,14,24,-.5,0,2*PI); }); }
  /* la fleur (posée à plat sur le sable) : cinq pétales, le cœur rose foncé */
  function fleurTP(c,[k,b,cl]){ for(let i=0;i<5;i++){ const a=-PI/2+i*2*PI/5; c.save(); c.rotate(a); forme(c,k,b,5,ell(52,0,50,34)); forme(c,cl,null,0,ell(46,-6,22,10)); c.restore(); }
    forme(c,'#e64980',b,5,ell(0,0,30)); for(let i=0;i<6;i++){ const a=i*PI/3; forme(c,'#ffd0e4',null,0,ell(Math.cos(a)*14,Math.sin(a)*14,4)); } }
  /* le crabe, vu d'en haut : corps, trois pattes de chaque côté, deux pinces devant, les yeux au bout de leurs tiges ; pas = 0 → 1 (les pattes bougent) */
  function crabeTP(c,[k,b,cl],pas=0){ c.lineJoin='round'; c.lineCap='round';
    for(const g of [-1,1]) for(let i=0;i<3;i++){ const w=Math.sin(pas*2*PI*2+i*2+(g>0?PI:0))*.22, a=g>0?-.35+i*.42+w:PI+.35-i*.42-w, x0=g*56, y0=-6+i*18, x1=x0+Math.cos(a)*44, y1=y0+Math.sin(a)*44, x2=x1+g*24, y2=y1+26;
      for(const [s,l] of [[b,17],[k,10]]){ c.strokeStyle=s; c.lineWidth=l; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.lineTo(x2,y2); c.stroke(); } }
    for(const g of [-1,1]){ const w=Math.sin(pas*2*PI*2+(g>0?PI:0))*6; for(const [s,l] of [[b,19],[k,12]]){ c.strokeStyle=s; c.lineWidth=l; c.beginPath(); c.moveTo(g*44,-30); c.lineTo(g*70,-58+w); c.lineTo(g*78,-74+w); c.stroke(); }
      c.save(); c.translate(g*80,-90+w); forme(c,k,b,5,d=>{ d.moveTo(-g*4,22); d.bezierCurveTo(-g*30,14,-g*30,-24,-g*10,-34); d.lineTo(-g*2,-10); d.lineTo(g*8,-36); d.bezierCurveTo(g*30,-24,g*26,16,-g*4,22); d.closePath(); }); c.restore(); }
    forme(c,k,b,6,ell(0,0,74,52)); forme(c,cl,null,0,ell(-18,-18,26,12,-.2)); forme(c,'rgba(0,0,0,.12)',null,0,ell(0,26,50,14));
    for(const g of [-1,1]){ c.strokeStyle=b; c.lineWidth=8; c.beginPath(); c.moveTo(g*20,-46); c.lineTo(g*24,-70); c.stroke(); forme(c,'#fff',b,4,ell(g*24,-80,14)); forme(c,'#212529',null,0,ell(g*24+2,-80,7)); forme(c,'#fff',null,0,ell(g*24+4,-83,2.5)); }
    c.strokeStyle=b; c.lineWidth=4; c.beginPath(); c.arc(0,-8,16,.35,PI-.35); c.stroke(); }
  /* un dessin à sa place : (x, y) = son milieu ; l = il brille (lueur, un peu plus grand) ; a = l'angle */
  function poser(c,dessin,x,y,coul,{s=1,l=0,a=0,pas=0,rx=120,ry=110}={}){ lueurTP(c,x,y,rx*s*1.15,ry*s*1.15,l); c.save(); c.translate(x,y); c.rotate(a); const z=s*(1+.08*l); c.scale(z,z); dessin(c,COUL[coul],pas); c.restore(); }

  /* ---------- la plage ---------- */
  const LOOP={x:420,y:640,rx:400,ry:195}, PORTE=[-.2,.95];   /* la « porte » du rond : l'arc qui s'efface quand le crabe rose entre, puis se retrace */
  const PLAGE=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,260); g.addColorStop(0,'#3fa9f5'); g.addColorStop(1,'#bfe6ff'); c.fillStyle=g; c.fillRect(0,0,1080,262);
    c.fillStyle='#fff'; for(const [x,y,s] of [[820,90,.7],[180,150,.55]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    g=c.createLinearGradient(0,250,0,410); g.addColorStop(0,'#1c7ed6'); g.addColorStop(1,'#4dabf7'); c.fillStyle=g; c.fillRect(0,250,1080,170);
    g=c.createLinearGradient(0,400,0,520); g.addColorStop(0,'#e6c48c'); g.addColorStop(1,'#f6dfae'); c.fillStyle=g; c.fillRect(0,400,1080,130);
    g=c.createLinearGradient(0,500,0,1920); g.addColorStop(0,'#f8e3b4'); g.addColorStop(1,'#efcf8f'); c.fillStyle=g; c.fillRect(0,500,1080,1420);
    c.fillStyle='rgba(190,140,70,.25)'; for(let i=0;i<260;i++){ const x=(i*397)%1080, y=520+(i*263)%1400; c.beginPath(); c.arc(x,y,2+(i%3),0,7); c.fill(); }
    /* le rocher de la mouette, en bas à droite */ forme(c,'#868e96','#495057',6,d=>{ d.moveTo(760,1930); d.quadraticCurveTo(770,1820,880,1802); d.quadraticCurveTo(1000,1796,1030,1930); d.closePath(); }); forme(c,'rgba(255,255,255,.25)',null,0,ell(850,1840,50,16,-.2));
    forme(c,'#f4f0e6','#868e96',4,d=>{ d.moveTo(80,1880); d.quadraticCurveTo(70,1830,130,1820); d.quadraticCurveTo(190,1830,180,1880); d.closePath(); }); },true);
  /* les vagues qui arrivent sur le sable */
  function vaguesTP(c,T){ c.save(); for(let k=0;k<3;k++){ const y=262+k*52+4*Math.sin(T*1.3+k); c.strokeStyle='rgba(255,255,255,.65)'; c.lineWidth=6; c.beginPath(); for(let x=-40;x<=1120;x+=20) c.lineTo(x,y+7*Math.sin(x/60+T*1.6+k*2)); c.stroke(); }
    const u=(Math.sin(T*.9)+1)/2, y=404+26*u; forme(c,'rgba(255,255,255,.82)',null,0,d=>{ d.moveTo(0,400); for(let x=0;x<=1080;x+=30) d.lineTo(x,y+8*Math.sin(x/45+T*2)); d.lineTo(1080,400); d.closePath(); }); c.restore(); }
  /* le rond tracé dans le sable ; u = 0 → 1 (il se dessine) */
  function rondTP(c,u,l=0,ouvert=0){ if(u<=0) return; c.save(); c.lineCap='round';
    const arcs=u<1?[[-PI/2,-PI/2+2*PI*u,1]]:[[PORTE[1],PORTE[0]+2*PI,1],[PORTE[0],PORTE[1],1-ouvert]];
    for(const [a0,a1,al] of arcs){ if(al<=.01) continue; c.globalAlpha=al;
      if(l>.01){ c.save(); c.globalAlpha=al*Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=26; c.beginPath(); c.ellipse(LOOP.x,LOOP.y,LOOP.rx,LOOP.ry,0,a0,a1); c.stroke(); c.restore(); }
      c.strokeStyle='#c59a5c'; c.lineWidth=16; c.beginPath(); c.ellipse(LOOP.x,LOOP.y,LOOP.rx,LOOP.ry,0,a0,a1); c.stroke(); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; c.beginPath(); c.ellipse(LOOP.x,LOOP.y-7,LOOP.rx,LOOP.ry,0,a0,a1); c.stroke(); }
    c.restore(); }
  /* une mouette : en vol (ailes qui battent) ou posée */
  function mouetteTP(c,x,y,s,{vol=true,T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    if(vol){ const b=Math.sin(T*5)*.5; for(const g of [-1,1]){ forme(c,'#fff','#495057',4,d=>{ d.moveTo(g*10,0); d.quadraticCurveTo(g*40,-36-30*b,g*86,-18-46*b); d.quadraticCurveTo(g*48,-8-10*b,g*10,10); d.closePath(); }); forme(c,'#495057',null,0,d=>{ d.moveTo(g*72,-16-42*b); d.lineTo(g*86,-18-46*b); d.lineTo(g*74,-6-34*b); d.closePath(); }); }
      forme(c,'#fff','#495057',4,ell(0,4,30,14)); forme(c,'#fff','#495057',4,ell(30,-4,13,11)); forme(c,'#ffa94d','#d9480f',2,d=>{ d.moveTo(41,-4); d.lineTo(56,0); d.lineTo(41,2); d.closePath(); }); forme(c,'#212529',null,0,ell(34,-7,2.6)); }
    else { for(const g of [-8,8]){ c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.moveTo(g,30); c.lineTo(g,58); c.stroke(); }
      forme(c,'#fff','#495057',4,ell(0,10,44,30)); forme(c,'#adb5bd','#495057',4,d=>{ d.moveTo(-40,0); d.quadraticCurveTo(0,-14,30,6); d.quadraticCurveTo(0,30,-52,26); d.closePath(); });
      forme(c,'#fff','#495057',4,ell(34,-24,20,18)); forme(c,'#ffd43b','#e8590c',2.5,d=>{ d.moveTo(50,-24); d.lineTo(74,-19); d.lineTo(50,-14); d.closePath(); }); forme(c,'#212529',null,0,ell(40,-28,3.5)); forme(c,'#fff',null,0,ell(41,-29,1.2)); }
    c.restore(); }

  /* ---------- les places ---------- */
  const GRAND={x:360,sol:1760,ech:205,ry:.05}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  /* les trésors dans le rond, sur deux rangs ; la place libre en bas à droite, à la hauteur du crabe rose, qui attend dehors, à droite du rond */
  const ST=.85, SC=.75, TRESORS=[[etoileTP,230,557,120,112],[coquillageTP,470,562,120,104],[fleurTP,330,725,108,108]];
  const CH=[[crabeTP,'vert',125,915,SC],[coquillageTP,'blanc',335,922,ST],[crabeTP,'rose',950,712,SC]], DANS=[620,712];   /* posé dans le rond : 70 px de la corde à droite, 40 px en bas, ses pinces loin du coquillage */
  const ANCRES=[{type:'disque',x:125,y:915,t:130},{type:'disque',x:335,y:922,t:130},{type:'disque',x:950,y:712,t:150}];
  /* le crabe rose marche DE CÔTÉ (corps horizontal, il ne tourne pas), tout droit vers la gauche ; la porte du rond s'efface devant lui puis se retrace */
  const MARCHE=[tCrabe-.25,tEux+.4];
  function crabeRose(T){ const [t0,t1]=MARCHE, u=passe(T,t0+.25,t1-.25); return {x:mel(CH[2][2],DANS[0],u),y:DANS[1],a:0,pas:T>=t0&&T<t1?(T-t0)*1.4:0}; }
  const porteOuverte=T=>passe(T,MARCHE[0]-.45,MARCHE[0]+.1)*(1-passe(T,MARCHE[1]-.1,MARCHE[1]+.45));

  function dessiner(T){ const c=K.fond; PLAGE(c); vaguesTP(c,T); mouetteTP(c,((T*70)%1500)-220,150+18*Math.sin(T*.8),.9,{T}); mouetteTP(c,890,1752,1.05,{vol:false});
    const enQ=T>=q, enR=T>=r;
    /* le rond : il se dessine à « ensemble » ; il brille quand le crabe rose y entre */
    rondTP(c,T<q?passe(T,tEns0-.3,tEns0+.9):1,enR?lumGF(T,tRose-.1,tRose+1.2):lumGF(T,tEns0-.3,tEns0+1.6),enR?porteOuverte(T):0);
    /* mes trésors */
    const tous=T<q?lumGF(T,tTres0-.1,tEt0-.2):enR?lumGF(T,tRose-.1,tRose+1.2):lumGF(T,tTresQ-.1,tTresQ+1.1);
    TRESORS.forEach(([d,x,y,rx,ry],i)=>{ const n=T<q?[tEt0,tCoq0,tFl0][i]:enR?tMemes-.2+i*.38:-9, l=Math.max(tous,lumGF(T,n-.05,n+(T<q?1:.55)),i===1&&enR?lumGF(T,tMon-.1,tMon+1.2):0); poser(c,d,x,y,'rose',{l,rx,ry,s:ST}); });
    if(!enQ) return;
    /* les trois au choix ; le crabe rose marche jusqu'aux trésors */
    CH.forEach(([d,k,x,y,sc],i)=>{ let l=enR?0:lumGF(T,noms[i]-.1,noms[i]+1.05);
      if(enR){ if(i===0) l=lumGF(T,tVert-.1,tVert+1.4); if(i===1) l=lumGF(T,tBlanc-.1,tBlanc+1.6); if(i===2) l=Math.max(lumGF(T,tRose-.1,tRose+1.2),lumGF(T,MARCHE[0],MARCHE[1]+.6)); }
      if(i===2&&enR){ const P=crabeRose(T); poser(c,d,P.x,P.y,k,{l,a:P.a,pas:P.pas,rx:125,ry:100,s:sc}); } else poser(c,d,x,y,k,{l,rx:125,ry:100,s:sc}); });
    /* chaque pastille juste sous son choix, loin du rond ; la pastille C s'efface quand le crabe rose part */
    if(T<f){ const O={dirs:[PI/2,PI/2,PI/2]}, e=enR?passe(T,MARCHE[0]-.15,MARCHE[0]+.35):0;
      if(e<1){ c.save(); c.globalAlpha=1-e; K.pastilles(c,T,0,ANCRES,O); c.restore(); }
      if(e>0) K.pastilles(c,T,0,ANCRES.slice(0,2),O); } }   /* chaque pastille juste sous son choix, loin du rond */

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=186; const d=u.getContext('2d'); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE=CH.map(([d,k],i)=>puce(e=>{ e.save(); e.translate(165,i===1?84:100); e.scale(.82,.82); d(e,COUL[k],0); e.restore(); },'tpQ'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:f,choix:CARTE.map((s,i)=>[s,noms[i]])});
  /* la miniature : mes trois trésors roses dans le rond, et un « ? » à la place libre */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(-30,-330); c.scale(.98,.98); PLAGE(c); vaguesTP(c,0); rondTP(c,1);
    TRESORS.forEach(([d,x,y,rx,ry])=>poser(c,d,x,y,'rose',{rx,ry,s:ST})); c.restore(); demandeCT(c,(DANS[0]*.98-30),(DANS[1]*.98-330),70,1); }
  miniShortGS(outils,q-.3,`Lequel va avec${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  /* salut LOCAL de Ti Margo (le salut commun monte la paume à hauteur de l'œil, contre la tête) : bras plus écarté, main moins haute, paume à plus de 40 px de la tête */
  const salutL=(P,T,t,d=1.4)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; };
  const joue0=jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,geste:(P,T,g)=>{ if(window.MINI||T<q) return false; if(T>=r){ /* pouce LOCAL de la réponse, bras écarté, loin de la joue */ P.gesteD='pouce'; P.md.set(1.25,2.1+Math.sin(T*4)*.04,.3); P.cd.set(.95,1.7,.1); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; return true; } g.reflechit(); P.md.set(.38,1.78,.82); P.cd.set(.82,1.42,.36); return true; }});
  return { clips,FIN,titre:'Les trésors de la plage',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    /* geste LOCAL pendant la question : « je réfléchis », le poing posé sur la poitrine, loin de la bouche ouverte (le geste commun le posait contre la mâchoire) */
    jouer:(P,T,cam)=>{ joue0(P,T,cam); if(window.MINI){ P.gesteD='pouce'; P.md.set(1.3,2.2,.45); P.cd.set(.95,1.68,.14); return; }   /* miniature : pouce LOCAL, bras écarté */ if(T>=f) salutL(P,T,T-f,K.FIN-f+1); else if(T<acc+1.4) salutL(P,T,T-acc,1.4); } };
};
