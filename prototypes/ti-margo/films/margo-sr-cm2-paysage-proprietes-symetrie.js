/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 100 : « Le reflet du pilote de montgolfière », 19/12/2026 (mère n° 18).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-proprietes-symetrie-paysage.json.
   Jonas, pilote de montgolfière : le ballon et son reflet dans le lac ; l'axe = le bord de l'eau ; mêmes longueurs, mêmes angles ; [EE′] coupé à angle droit en son milieu.
   Q1 nacelle à 12 m au-dessus : profondeur du reflet ? → A 12 m sous l'eau ; Q2 qu'est-ce que la symétrie garde ? → B les longueurs et les angles.
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR100P). Ballon dessiné nacelle en (0, 0), haut E en (0, -255).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR100P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR100P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR100P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR100P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR100P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR100P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR100P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR100P(c,txt,0,0,taille,'','',false); texteSR100P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR100P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR100P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function polySR100P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR100P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR100P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR100P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR100P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* UNE MONTGOLFIÈRE : bas de la nacelle en (x, yb), échelle k ; jonas = le pilote dans la nacelle */
function ballonSR100P(c,x,yb,k,{jonas=false}={}){ c.save(); c.translate(x,yb); c.scale(k,k); c.lineJoin='round';
  c.strokeStyle='#5c3b1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,-98); c.lineTo(-28,-50); c.moveTo(34,-98); c.lineTo(28,-50); c.stroke();
  const coul=['#e03131','#ffd43b','#1c7ed6','#ffd43b','#e03131'];
  c.save(); c.beginPath(); c.arc(0,-170,85,Math.PI*.83,Math.PI*2.17); c.lineTo(34,-98); c.lineTo(-34,-98); c.closePath(); c.clip();
  coul.forEach((cl,i)=>{ c.fillStyle=cl; c.fillRect(-85+i*34,-260,34,170); }); c.restore();
  c.strokeStyle='#862e2e'; c.lineWidth=5; c.beginPath(); c.arc(0,-170,85,Math.PI*.83,Math.PI*2.17); c.lineTo(34,-98); c.lineTo(-34,-98); c.closePath(); c.stroke();
  if(jonas) persoSR100P(c,0,-20,.3,{peau:'#8d5524',cheveux:'#212529',haut:'#2b8a3e',mains:[[-40,-80],[60,-120]]});
  c.fillStyle='#a9713a'; c.fillRect(-30,-50,60,50); c.strokeStyle='#5c3b1e'; c.lineWidth=4; c.strokeRect(-30,-50,60,50);
  c.beginPath(); c.moveTo(-30,-25); c.lineTo(30,-25); c.stroke(); c.restore(); }
function pointilleSR100P(c,p,q,coul,lw=7,dash=[22,14]){ c.save(); c.setLineDash(dash); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.restore(); }
function flecheVSR100P(c,x,y0,y1,coul){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x,y0+12); c.lineTo(x,y1-12); c.stroke();
  for(const [y,s] of [[y0,1],[y1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x-11,y+s*22); c.lineTo(x+11,y+s*22); c.closePath(); c.fill(); } }

FILMS['proprietes-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.59,"01-axe":6.09,"02-longueurs":8.24,"03-perpendiculaire":7.365,"04-question":18.03,"04b-reponse":11.875,"05-question":15.535,"05b-reponse":12.285,"06-appris":11.9,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-axe":1.2,"02-longueurs":1.2,"03-perpendiculaire":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['proprietes-symetrie'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-axe'), m2=M('02-longueurs'), m3=M('03-perpendiculaire'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Jonas')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  /* un point du dessin du ballon (lx, ly) → l'écran, et son symétrique par rapport à l'eau y = Y */
  const G=(x,yb,k,lx,ly)=>[x+k*lx,yb+k*ly], Gs=(x,yb,k,Y,lx,ly)=>[x+k*lx,2*Y-(yb+k*ly)];
  const reflet=(c,x,yb,k,Y,o={})=>{ c.save(); c.translate(0,2*Y); c.scale(1,-1); c.globalAlpha=.6; ballonSR100P(c,x,yb,k,o); c.restore(); };
  const lac=(c,Y,x0,x1,axe)=>{ c.fillStyle='#ffe8cc'; c.fillRect(x0,0,x1-x0,Y); c.fillStyle='#74c0fc'; c.fillRect(x0,Y,x1-x0,720-Y);
    c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(let y=Y+40;y<720;y+=48){ c.beginPath(); c.moveTo(x0+30,y); c.lineTo(x1-30,y); c.stroke(); }
    if(axe){ pointilleSR100P(c,[x0,Y],[x1,Y],'#f8f9fa',14); pointilleSR100P(c,[x0,Y],[x1,Y],'#2b8a3e',8); } else { c.strokeStyle='#4dabf7'; c.lineWidth=5; c.beginPath(); c.moveTo(x0,Y); c.lineTo(x1,Y); c.stroke(); } };
  const arc=(c,p,a0,a1,coul,r=26)=>{ c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.arc(p[0],p[1],r,a0,a1); c.stroke(); };
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR100P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR100P(c,T,mA('longueurs'),'1. mêmes longueurs, mêmes angles',-60,200,52,CRAIE.jaune,1180);
      ligneSR100P(c,T,mA('distance'),`2. même distance de l'axe`,-60,350,52,CR,1180);
      ligneSR100P(c,T,mA('droit'),`3. [EE′] coupé à angle droit, en son milieu`,-60,500,52,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : ce que la symétrie garde */
      const X=200, Y=370, YB=355, K=.95; /* 19/12 : haut du ballon (E) plus bas que les étiquettes du haut ; corr-3b : encore 10 px plus bas */ lac(c,Y,-120,520,true); ballonSR100P(c,X,YB,K); reflet(c,X,YB,K,Y);
      if(!rep) et(n2('garde'),`qu'est-ce qui est gardé${NBSP}?`,200,58,36,ROSE,{lueur:1,maxW:600});
      else { if(T>=p2('longueurs')){ codeSR100P(c,G(X,YB,K,34,-98),G(X,YB,K,28,-50),1,VIOLET,30); codeSR100P(c,Gs(X,YB,K,Y,34,-98),Gs(X,YB,K,Y,28,-50),1,VIOLET,30);
          arc(c,G(X,YB,K,-30,-50),Math.PI,Math.PI*1.5,ORANGE); arc(c,Gs(X,YB,K,Y,-30,-50),Math.PI*.5,Math.PI,ORANGE); }
        et(p2('longueurs'),'mêmes longueurs, mêmes angles',200,58,32,VERT,{lueur:1,maxW:600});
        if(T>=p2("l'envers")){ const h=G(X,YB,K,0,-255), hs=Gs(X,YB,K,Y,0,-255); for(const p of [h,hs]){ c.fillStyle='#c2255c'; c.beginPath(); c.arc(p[0],p[1],11,0,7); c.fill(); }
          et(p2("l'envers"),'le haut',410,170,32,ROSE,{maxW:200}); et(p2('bas'),'… en bas',410,600,32,ROSE,{maxW:200}); }
        if(T>=p2('C')) et(p2('C'),`C : oublie que les tailles sont gardées`,200,678,26,ROUGE,{maxW:600}); } /* corr-3 (20/12) : la voix dit « Et C oublie que les tailles sont gardées » : c'est maintenant écrit */
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : la nacelle à 12 m */
      const X=90, Y=360, YB=250, K=.85; lac(c,Y,-120,520,true); ballonSR100P(c,X,YB,K);
      flecheVSR100P(c,X+70,YB,Y,BLEU); et(n1('douze'),'12 m',X+150,(YB+Y)/2,34,BLEU,{fond:'#fff'});
      if(!rep) et(n1('profondeur'),['son reflet :','à quelle',`profondeur${NBSP}?`],370,560,36,ROSE,{lueur:1,maxW:280});
      else { const vu=T>=p1('distance')||Math.sin(T*9)>0; if(vu) reflet(c,X,YB,K,Y);
        if(T>=p1('distance')){ flecheVSR100P(c,X+70,Y,2*Y-YB,ROSE); et(p1('distance'),'12 m',X+150,Y+(Y-YB)/2,34,ROSE,{fond:'#fff'}); }
        et(p1('distance'),[`même distance`,`de l'axe`],360,170,34,VERT,{lueur:1,maxW:240}); /* corr-3b : halo loin de la bande sombre */
        if(T>=p1('compté')) et(p1('compté'),['B : 24 m, de la','nacelle au reflet'],370,600,28,ROUGE,{maxW:280});
        if(T>=p1('moitié')) et(p1('moitié'),'C : la moitié',370,680,28,ROUGE,{maxW:280}); }
    } else if(T>=l1){ /* l'axe, les longueurs, le segment [EE′] */
      const X=250, Y=375, YB=355, K=1; /* corr-3b : ballon plus petit, E et E′ hors du ballon et loin du cadre */ lac(c,Y,-120,620,true); ballonSR100P(c,X,YB,K); reflet(c,X,YB,K,Y);
      if(T>=l3){ const E=G(X,YB,K,0,-255), E2=Gs(X,YB,K,Y,0,-255);
        if(T>=m3('relie')){ pointilleSR100P(c,E,E2,'#c2255c',6,[14,10]); for(const [p,n] of [[E,'E'],[E2,'E′']]){ c.fillStyle='#c2255c'; c.beginPath(); c.arc(p[0],p[1],11,0,7); c.fill(); etiqSR100P(c,T,m3('relie'),n,p[0]-55,p[1]+(n==='E'?-32:32),30,ROSE,{fond:'#fff3bf'}); } }
        if(T>=m3('angle')){ c.strokeStyle='#e03131'; c.lineWidth=4; c.strokeRect(X,Y-24,24,24); }
        if(T>=m3('milieu')){ codeSR100P(c,E,[X,Y],2,VIOLET,30); codeSR100P(c,[X,Y],E2,2,VIOLET,30); }
        et(m3('relie'),['je relie E','et son reflet E′'],880,170,44,ROSE,{maxW:480}); et(m3('angle'),`l'axe à angle droit`,880,340,44,ROUGE,{maxW:480}); et(m3('milieu'),['et coupé','en son milieu'],880,510,46,VERT,{lueur:1,maxW:480});
      } else if(T>=l2){
        if(T>=m2('longueurs')){ codeSR100P(c,G(X,YB,K,34,-98),G(X,YB,K,28,-50),1,VIOLET,30); codeSR100P(c,Gs(X,YB,K,Y,34,-98),Gs(X,YB,K,Y,28,-50),1,VIOLET,30); }
        if(T>=m2('angles')){ arc(c,G(X,YB,K,-30,-50),Math.PI,Math.PI*1.5,ORANGE); arc(c,Gs(X,YB,K,Y,-30,-50),Math.PI*.5,Math.PI,ORANGE); }
        et(m2('longueurs'),'même longueur',880,190,48,VIOLET,{maxW:480}); et(m2('taille'),'même taille',880,350,48,BLEU,{maxW:480}); et(m2('angles'),'mêmes angles',880,510,48,ORANGE,{lueur:1,maxW:480});
      } else { et(m1("l'axe"),[`le bord de l'eau :`,`l'axe de symétrie`],880,200,44,VERT,{maxW:480}); et(m1('symétrique'),['le reflet :','le symétrique du ballon'],880,440,44,ROSE,{lueur:1,maxW:480}); }
    } else { /* l'accroche : le lac au lever du jour */
      const Y=400, X=330, YB=375+Math.max(0,40-T*8)*Math.min(1,0), K=1.05; /* corr-3b : reflet loin du cadre du bas */ c.fillStyle='#ffd8a8'; c.fillRect(-120,0,1300,Y); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(900,Y,90,Math.PI,0); c.fill();
      c.fillStyle='#74c0fc'; c.fillRect(-120,Y,1300,720-Y); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(let y=Y+40;y<720;y+=48){ c.beginPath(); c.moveTo(-100,y); c.lineTo(1160,y); c.stroke(); }
      ballonSR100P(c,X,YB,K,{jonas:true}); if(T>=m0('reflet')) reflet(c,X,YB,K,Y,{jonas:true});
      et(m0('Jonas'),'Jonas',330,50,52,BLEU); et(m0('pilote'),'pilote de montgolfière',800,50,44,VERT,{maxW:700}); et(m0('symétrique'),'une figure symétrique',820,620,46,ORANGE,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const VIOLET='#5f3dc4';
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('La nacelle est à 12 m au\u2011dessus du lac.',[n1('La'),n1('nacelle'),n1('est'),n1('à'),n1('douze'),n1('mètres'),n1('au-dessus'),n1('du'),n1('lac')]),phraseE(`À quelle profondeur voit-on son reflet${NBSP}?`,[n1('à',2),n1('quelle'),n1('profondeur'),n1('voit-on'),n1('son'),n1('reflet')])],
      [`<span class="deux">12 m sous l'eau</span>`,`<span class="deux">24 m sous l'eau</span>`,`<span class="deux">6 m sous l'eau</span>`],
      [phraseE(`même distance`,[p1('même'),p1('distance')]),phraseE(`de l'axe :`,[p1('de'),p1("l'axe"),p1("l'axe")]), /* corr-3b : « l'axe : » n'est plus seul sur sa ligne */phraseE(`12 m sous l'eau`,[p1('douze'),p1('mètres'),p1('mètres'),p1('mètres')])]),
    question('05-question','05b-reponse','B',[phraseE('Dans le reflet,',[n2('Dans'),n2('le'),n2('reflet')]),phraseE(`que garde la symétrie${NBSP}?`,[n2('que'),n2('garde'),n2('garde'),n2('garde')])],
      [`<span class="deux">le haut reste${NBSP}en${NBSP}haut</span>`,`<span class="deux">les longueurs et${NBSP}les${NBSP}angles</span>`,`<span class="deux">rien, tout${NBSP}est${NBSP}changé</span>`], /* corr-3b : plus de mot seul sur sa ligne */
      [phraseE('les longueurs',[p2('Les'),p2('longueurs')]),phraseE('et les angles',[p2('et'),p2('les',2),p2('angles')]),phraseE('mais le reflet',[p2('Mais'),p2('le'),p2('reflet')]),phraseE(`est à l'envers`,[p2('est'),p2('à'),p2("l'envers")])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Où est<br>le reflet&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le reflet du pilote de montgolfière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();
      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
