/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 98 : « Le robot de la réalisatrice », 19/12/2026 (mère n° 17).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-completer-symetrie-paysage.json.
   Yasmine complète la moitié d'un visage de robot par symétrie : compter les carreaux jusqu'à l'axe, reporter sur la même ligne, relier, plier.
   Q1 œil gauche à 2 carreaux : où l'œil droit ? → B en F (2 carreaux, même ligne) ; Q2 antenne gauche vers la gauche en montant → A vers la droite en montant.
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR98P). Quadrillage : carreau 40 px, axe x = 200.
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR98P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR98P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR98P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR98P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR98P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR98P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR98P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR98P(c,txt,0,0,taille,'','',false); texteSR98P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR98P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR98P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR98P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR98P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR98P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR98P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR98P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
const cl01SR98P=x=>Math.max(0,Math.min(1,x));
function pointSR98P(c,p,q,coul,lw=7,dash=[22,14]){ c.save(); c.setLineDash(dash); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.restore(); }
/* le quadrillage : colonnes cmin..cmax, lignes 0..rmax autour de l'axe ax (carreau s, haut y0) */
function grilleSR98P(c,ax,y0,s,cmin,cmax,rmax,{fond='#fff',trait='#a5d8ff'}={}){ c.fillStyle=fond; c.fillRect(ax+cmin*s,y0,(cmax-cmin)*s,rmax*s);
  c.strokeStyle=trait; c.lineWidth=2; for(let k=cmin;k<=cmax;k++){ c.beginPath(); c.moveTo(ax+k*s,y0); c.lineTo(ax+k*s,y0+rmax*s); c.stroke(); }
  for(let r=0;r<=rmax;r++){ c.beginPath(); c.moveTo(ax+cmin*s,y0+r*s); c.lineTo(ax+cmax*s,y0+r*s); c.stroke(); } }
function croixSR98P(c,x,y,coul,r=20){ c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke(); }

FILMS['completer-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":11.36,"01-compter":10.875,"02-relier":7.27,"03-verifier":5.8,"04-question":19.315,"04b-reponse":10.32,"05-question":20.98,"05b-reponse":11.895,"06-appris":9.585,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-compter":1.2,"02-relier":1.2,"03-verifier":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['completer-symetrie'];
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
  const m0=M('00-accroche'), m1=M('01-compter'), m2=M('02-relier'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Yasmine')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const AX=200, Y0=120, S=40, P=(k,r)=>[AX+k*S,Y0+r*S];
  const G=[[0,2],[-3,2],[-4,4],[-4,9],[-2,10],[0,10]].map(([k,r])=>P(k,r)), D=G.map(([x,y])=>[2*AX-x,y]);
  const COINS=[1,2,3,4];
  const ligne=(c,Q,coul,lw=8)=>{ c.strokeStyle=coul; c.lineWidth=lw; c.lineJoin='round'; c.lineCap='round'; c.beginPath(); Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); };
  const rond=(c,p,r,coul)=>{ c.fillStyle=coul; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); };
  const visage=(c,{droite=true,fond='#ced4da'}={})=>{ const Q=droite?[...G,...D.slice().reverse()]:G; c.fillStyle=fond; c.beginPath(); Q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(droite) c.fill(); ligne(c,G,'#495057'); if(droite) ligne(c,D,'#495057'); };
  const grille=c=>{ grilleSR98P(c,AX,Y0,S,-7,7,11); pointSR98P(c,[AX,Y0-20],[AX,Y0+11*S+20],'#2b8a3e',7); };
  const compte=(c,T,t,r,sens,n,coul,dy=-26)=>{ const y=Y0+r*S; for(let i=0;i<n;i++) if(T>=t+i*.3){ const k=n-1-i, x0=AX+sens*k*S, x1=AX+sens*(k+1)*S; c.save(); c.globalAlpha=.6; c.strokeStyle=coul; c.lineWidth=12; c.lineCap='butt'; c.beginPath(); c.moveTo(x0+sens*3,y); c.lineTo(x1-sens*3,y); c.stroke(); c.restore(); etiqSR98P(c,T,t+i*.3,String(i+1),(x0+x1)/2,y+dy,24,coul,{fond:'#fff'}); } };
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR98P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR98P(c,T,mA('compte'),`1. je compte les carreaux jusqu'à l'axe`,-60,200,52,CRAIE.jaune,1180);
      ligneSR98P(c,T,mA('reporte'),`2. je reporte de l'autre côté, même ligne`,-60,350,52,CR,1180);
      ligneSR98P(c,T,mA('relie'),'3. je relie dans le même ordre',-60,500,52,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : l'antenne */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); grille(c); visage(c);
      const a0=P(-2,2), a1=P(-4,0), b0=P(2,2), b1=P(4,0);
      ligne(c,[a0,a1],'#e67700',8); rond(c,a1,13,'#e03131');
      if(!rep){ et(n2('gauche',2),`l'antenne gauche`,AX-110,610,32,ORANGE,{maxW:420}); et(n2('Comment'),'?',b1[0],b1[1]+20,60,ROSE,{lueur:1}); et(n2('Comment'),`et l'antenne droite${NBSP}?`,200,662,36,ROSE,{lueur:1,maxW:600}); }
      else { const u=cl01SR98P((T-p2('droite'))/1), M=[b0[0]+(b1[0]-b0[0])*u,b0[1]+(b1[1]-b0[1])*u];
        if(T>=p2('droite')){ ligne(c,[b0,M],'#e67700',8); if(u>=1) rond(c,b1,13,'#e03131'); }
        et(p2('gauche'),'gauche ↔ droite',200,612,36,BLEU,{maxW:600}); et(p2('haut'),'le haut reste en haut',200,664,36,VERT,{lueur:1,maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : l'œil droit */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); grille(c); visage(c);
      const og=P(-2,5), E=P(4,5), F=P(2,5), Gp=P(2,4);
      rond(c,og,15,'#212529'); compte(c,T,n1('deux')-.45,5,-1,2,BLEU,32);
      if(!rep){ [[E,'E',48,0],[F,'F',0,50],[Gp,'G',-40,-40]].forEach(([p,L,dx,dy])=>{ c.strokeStyle='#c2255c'; c.lineWidth=5; c.beginPath(); c.arc(p[0],p[1],15,0,7); c.stroke(); et(n1(L),L,p[0]+dx,p[1]+dy,26,ROSE,{fond:'#fff3bf'}); }); /* 19/12 : étiquettes plus petites, écartées de leur rond (G en diagonale, loin de F) */
        et(n1('Où'),`où dessiner l'œil droit${NBSP}?`,200,630,38,ROSE,{lueur:1,maxW:600}); }
      else { if(T>=p1('Même')||Math.sin(T*9)>0) rond(c,F,15,'#212529'); compte(c,T,p1('distance'),5,1,2,VERT,32);
        if(T>=p1('E')) croixSR98P(c,...E,'#e03131'); if(T>=p1('G')) croixSR98P(c,...Gp,'#e03131');
        et(p1('Même'),'même distance, même ligne : F',200,612,34,VERT,{lueur:1,maxW:600}); if(T>=p1('loucherait')) et(p1('loucherait'),'sinon, le robot louche !',200,664,32,ROUGE,{maxW:600}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); grille(c);
      if(T>=l3){ /* je plie pour vérifier */
        const t0=m3('plie'), u=cl01SR98P((T-t0)/1.4), k=Math.cos(Math.PI*u);
        c.fillStyle='#ced4da'; c.beginPath(); G.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); ligne(c,G,'#495057');
        c.save(); c.translate(AX,0); c.scale(k,1); c.translate(-AX,0); if(k<0) c.globalAlpha=.7; c.fillStyle='#ffc9c9'; c.beginPath(); D.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); ligne(c,D,'#c2255c'); c.restore();
        et(m3('vérifier'),'pour vérifier :',880,170,44,BLEU,{maxW:480}); et(m3('plie'),[`je plie le long`,`de l'axe`],880,320,44,BLEU,{maxW:480});
        et(m3('superposer'),['les 2 moitiés','se superposent'],880,500,46,VERT,{lueur:1,maxW:480}); }
      else if(T>=l2){ /* les autres coins, puis relier */
        visage(c,{droite:false}); const t0=m2('pareil'), t1=m2('relie');
        COINS.forEach((i,j)=>{ if(T>=t0+j*.5){ rond(c,G[i],9,'#1c7ed6'); rond(c,D[i],11,'#c2255c'); pointSR98P(c,G[i],D[i],'rgba(194,37,92,.35)',3,[6,8]); } });
        const nS=Math.min(D.length-1,Math.floor((T-t1)/.4)); if(T>=t1) for(let i=0;i<nS;i++) ligne(c,[D[i],D[i+1]],'#c2255c');
        et(m2('pareil'),['chaque coin :','même méthode'],880,170,44,BLEU,{maxW:480}); et(m2('relie'),['je relie','dans le même ordre'],880,340,44,ROSE,{maxW:480});
        et(m2('apparaît'),`l'autre moitié !`,880,510,50,VERT,{lueur:1,maxW:480}); }
      else { /* compter jusqu'à l'axe */
        visage(c,{droite:false}); const coin=G[1], sym=D[1];
        rond(c,coin,11,'#1c7ed6'); compte(c,T,m1('trois')-.75,2,-1,3,BLEU);
        if(T>=m1('symétrique')){ compte(c,T,m1('trois',2)-.75,2,1,3,ROSE); if(T>=m1('trois',2)) rond(c,sym,12,'#c2255c'); }
        et(m1('compte'),[`je compte les carreaux`,`jusqu'à l'axe`],880,170,42,BLEU,{maxW:480}); et(m1('trois'),'3 carreaux à gauche',880,330,44,BLEU,{maxW:480});
        et(m1('trois',2),['3 carreaux à droite,','sur la même ligne'],880,500,44,ROSE,{lueur:1,maxW:480}); }
    } else { /* l'accroche : Yasmine au studio */
      c.fillStyle='#e5dbff'; c.fillRect(-120,0,1300,720); c.fillStyle='#b197fc'; c.fillRect(-120,560,1300,160);
      grilleSR98P(c,820,140,30,-6,6,11); c.save(); c.translate(820-AX*.75,140-Y0*.75); c.scale(.75,.75); visage(c,{droite:T>=m0('complète')}); c.restore();
      pointSR98P(c,[820,120],[820,490],'#2b8a3e',6);
      persoSR98P(c,200,720,.95,{peau:'#8d5524',cheveux:'#212529',coupe:'long',haut:'#f783ac',bas:'#343a40',mains:[[-60,-250],[100,-280]]});
      c.fillStyle='#343a40'; c.fillRect(290,380,90,120); c.fillStyle='#74c0fc'; c.fillRect(298,388,74,104);
      et(m0('Yasmine'),'Yasmine',200,50,52,BLEU); et(m0('réalisatrice'),'réalisatrice de dessins animés',700,50,44,VERT,{maxW:800}); et(m0('complète'),'je complète par symétrie',700,662,46,ORANGE,{lueur:1,maxW:800});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`L'œil gauche : 2 carreaux de l'axe.`,[n1("L'œil"),n1('gauche'),n1('gauche'),n1('deux'),n1('carreaux'),n1('de'),n1("l'axe")]),phraseE(`Où dessiner l'œil droit${NBSP}?`,[n1('Où'),n1('dessiner'),n1("l'œil",2),n1('droit')])],
      ['<span class="deux">en E, à 4 carreaux</span>','<span class="deux">en F, à 2 carreaux, sur la même ligne</span>','<span class="deux">en G, à 2 carreaux, une ligne plus haut</span>'],
      [phraseE('même distance de l\'axe',[p1('Même'),p1('distance'),p1('de'),p1("l'axe")]),phraseE('et même ligne : F',[p1('et'),p1('même',2),p1('ligne'),p1('ligne'),p1('F')])]),
    question('05-question','05b-reponse','A',[phraseE('À gauche, vers la gauche en montant.',[n2('À'),n2('gauche'),n2('vers'),n2('la'),n2('gauche',2),n2('en'),n2('montant')]),phraseE(`Et l'antenne symétrique${NBSP}?`,[n2("l'antenne",2),n2("l'antenne",2),n2('symétrique')])],
      ['<span class="deux">vers la droite, en montant</span>','<span class="deux">vers la gauche, en montant</span>','<span class="deux">vers la droite, en descendant</span>'],
      [phraseE('la gauche devient la droite,',[p2('la'),p2('gauche'),p2('devient'),p2('la',2),p2('droite')]),phraseE('le haut reste en haut',[p2('le',2),p2('haut'),p2('reste'),p2('en'),p2('haut',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Compléter<br>par symétrie&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le robot de la réalisatrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
