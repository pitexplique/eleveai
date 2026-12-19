/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 103 : « La carte de la cartographe », 19/12/2026 (mère n° 19).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-lire-coordonnees-paysage.json.
   Maëlys, cartographe : l'origine (0 ; 0) ; le refuge R (4 ; 3) ; l'ordre compte, (4 ; 3) ≠ (3 ; 4).
   Q1 le lac L : ses coordonnées ? → A (5 ; 2) ; Q2 le pont P sur l'axe du bas, à 6 → C (6 ; 0).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR103P). Repère des explications : carreau 90, origine (-40, 640) ; des questions : carreau 64, origine (-60, 610).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR103P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR103P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR103P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR103P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR103P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR103P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR103P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR103P(c,txt,0,0,taille,'','',false); texteSR103P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR103P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR103P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR103P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR103P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR103P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR103P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR103P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* LE REPÈRE : origine (ox, oy), carreau s, n carreaux vers la droite, m vers le haut ; axes fléchés, nombres sous l'axe du bas et à gauche */
function repereSR103P(c,ox,oy,s,n,m,{trait='#adb5bd',axe='#343a40',num='#343a40'}={}){ c.save(); c.lineCap='round';
  c.strokeStyle=trait; c.lineWidth=2.5; for(let i=1;i<=n;i++){ c.beginPath(); c.moveTo(ox+i*s,oy); c.lineTo(ox+i*s,oy-m*s-s*.2); c.stroke(); }
  for(let j=1;j<=m;j++){ c.beginPath(); c.moveTo(ox,oy-j*s); c.lineTo(ox+n*s+s*.2,oy-j*s); c.stroke(); }
  c.strokeStyle=axe; c.fillStyle=axe; c.lineWidth=5; const X=ox+n*s+s*.5, Y=oy-m*s-s*.5;
  c.beginPath(); c.moveTo(ox,oy); c.lineTo(X,oy); c.moveTo(ox,oy); c.lineTo(ox,Y); c.stroke();
  c.beginPath(); c.moveTo(X+14,oy); c.lineTo(X-6,oy-11); c.lineTo(X-6,oy+11); c.closePath(); c.fill(); c.beginPath(); c.moveTo(ox,Y-14); c.lineTo(ox-11,Y+6); c.lineTo(ox+11,Y+6); c.closePath(); c.fill();
  c.fillStyle=num; c.font=`800 ${s*.38}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<=n;i++) c.fillText(String(i),i?ox+i*s:ox-s*.26,oy+s*.4); for(let j=1;j<=m;j++) c.fillText(String(j),ox-s*.36,oy-j*s); c.restore(); }
/* Une flèche de (x1, y1) vers (x2, y2), tracée jusqu'à la fraction k */
function flecheSR103P(c,x1,y1,x2,y2,coul,k=1,lw=9){ if(k<=0) return; const x=x1+(x2-x1)*k, y=y1+(y2-y1)*k, a=Math.atan2(y2-y1,x2-x1); c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*lw,y-Math.sin(a)*lw); c.stroke(); c.translate(x,y); c.rotate(a); c.beginPath(); c.moveTo(lw*1.2,0); c.lineTo(-lw*1.6,-lw*1.5); c.lineTo(-lw*1.6,lw*1.5); c.closePath(); c.fill(); c.restore(); }
/* Un point sur un croisement, avec sa lettre (ou rien) décalée de (dx, dy) */
function pointSR103P(c,x,y,coul,L='',dx=22,dy=-22,r=11){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r+4,0,7); c.fill(); c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  if(L){ c.font=`800 ${r*3}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=6; c.strokeStyle='#fff'; c.strokeText(L,x+dx,y+dy); c.fillStyle=coul; c.fillText(L,x+dx,y+dy); } }
/* Le refuge (petite cabane), le lac, le pont ; posés au-dessus de (x, y) pour laisser le point visible */
function refugeSR103P(c,x,y,s){ c.fillStyle='#a9713a'; c.fillRect(x-s*.32,y-s*.42,s*.64,s*.34); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-s*.42,y-s*.4); c.lineTo(x,y-s*.75); c.lineTo(x+s*.42,y-s*.4); c.closePath(); c.fill(); c.fillStyle='#5c3d1e'; c.fillRect(x-s*.08,y-s*.3,s*.16,s*.22); }
function lacSR103P(c,x,y,s){ c.fillStyle='rgba(77,171,247,.75)'; c.beginPath(); c.ellipse(x,y,s*.62,s*.36,0,0,7); c.fill(); c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.stroke(); }
function pontSR103P(c,x,y,s){ c.strokeStyle='#8a5a2b'; c.lineWidth=s*.12; c.beginPath(); c.arc(x,y+s*.05,s*.45,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.lineWidth=s*.06; for(const d of [-.3,0,.3]){ c.beginPath(); c.moveTo(x+d*s,y-s*.35+Math.abs(d)*s*.35); c.lineTo(x+d*s,y-s*.05); c.stroke(); } }

FILMS['lire-coordonnees']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.25,"01-origine":4.94,"02-lire":11.455,"03-ordre":9.69,"04-question":13.955,"04b-reponse":11.39,"05-question":17.37,"05b-reponse":11.525,"06-appris":9.7,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-origine":1.2,"02-lire":1.2,"03-ordre":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['lire-coordonnees'];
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
  const m0=M('00-accroche'), m1=M('01-origine'), m2=M('02-lire'), m3=M('03-ordre'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Maëlys')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const X0=-40, Y0=640, S=90, pt=(i,j)=>[X0+i*S,Y0-j*S], QX=-60, QY=610, QS=64, cq=(i,j)=>[QX+i*QS,QY-j*QS], pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR103P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR103P(c,T,mA("l'origine"),`je pars de l'origine (0${NBSP};${NBSP}0)`,-60,200,54,CR,1180);
      ligneSR103P(c,T,mA("D'abord"),`d'abord →, ensuite ↑`,-60,350,54,CR,1180);
      ligneSR103P(c,T,mA("j'écris"),`(→${NBSP};${NBSP}↑)`,-60,500,64,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, t6=rep?p2('six'):1e9, t0=rep?p2('pas'):1e9, tf=rep?p2('six',2):1e9; /* question 2 : le pont P */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); repereSR103P(c,QX,QY,QS,6,5);
      flecheSR103P(c,QX,QY,...cq(6,0),ORANGE,pr(T,t6),8); pontSR103P(c,...cq(6,0),QS*1.1); pointSR103P(c,...cq(6,0),ROSE,'P',0,-58);
      if(!rep) et(n2('bas'),`sur l'axe du bas, à 6`,200,60,36,BLEU,{maxW:600});
      else { et(t6,'→ 6',QX+3*QS,QY-.55*QS,32,ORANGE); if(T>=t0) et(t0,'↑ 0',420,540,36,VERT,{maxW:190}); if(T>=tf) et(tf,`P (6${NBSP};${NBSP}0)`,200,60,44,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p2('mauvais')) et(p2('mauvais'),['A : le 0','mal placé'],420,300,30,ROUGE,{maxW:190});
        if(T>=p2('monte',2)) et(p2('monte',2),['B : monte','de 6'],420,420,30,ROUGE,{maxW:190}); }
    } else if(T>=q1){ const rep=T>=r1, t5=rep?p1('cinq'):1e9, t2=rep?p1('deux'):1e9, tf=rep?p1('cinq',2):1e9; /* question 1 : le lac L */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); repereSR103P(c,QX,QY,QS,6,5);
      lacSR103P(c,...cq(5,2),QS); flecheSR103P(c,QX,QY,...cq(5,0),ORANGE,pr(T,t5),8); flecheSR103P(c,...cq(5,0),...cq(5,2),VERT,pr(T,t2),8); pointSR103P(c,...cq(5,2),ROSE,'L',0,-40);
      if(!rep) et(n1('coordonnées'),`ses coordonnées${NBSP}?`,200,60,40,ROSE,{lueur:1,maxW:600});
      else { et(t5,'→ 5',QX+2.5*QS,QY-.55*QS,32,ORANGE); if(T>=t2) et(t2,'↑ 2',QX+5.62*QS,QY-1.1*QS,30,VERT); if(T>=tf) et(tf,`L (5${NBSP};${NBSP}2)`,200,60,44,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p1('inverse')) et(p1('inverse'),['B : ordre','inversé'],420,300,30,ROUGE,{maxW:190});
        if(T>=p1('trop')) et(p1('trop'),['C : trop','haut'],420,420,30,ROUGE,{maxW:190}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); repereSR103P(c,X0,Y0,S,7,5);
      if(T>=l3){ const a=pt(4,3), b=pt(3,4);
        pointSR103P(c,...a,ROSE); pointSR103P(c,...b,BLEU); et(l3+.2,`(4${NBSP};${NBSP}3)`,a[0]+90,a[1]+10,34,ROSE,{fond:'#fff'}); et(l3+.2,`(3${NBSP};${NBSP}4)`,b[0]-92,b[1]-10,34,BLEU,{fond:'#fff'});
        et(m3("L'ordre"),`l'ordre compte${NBSP}!`,880,170,50,BLEU,{maxW:480}); et(m3("D'abord"),['d\'abord →,','ensuite ↑'],880,340,48,VERT,{maxW:480}); et(m3('Quatre'),`(4${NBSP};${NBSP}3) ≠ (3${NBSP};${NBSP}4)`,880,520,44,ROSE,{lueur:1,maxW:480}); }
      else if(T>=l2){ const t4=m2('quatre'), t3=m2('trois'), tf=m2('quatre',2);
        flecheSR103P(c,X0,Y0,...pt(4,0),ORANGE,pr(T,t4)); flecheSR103P(c,...pt(4,0),...pt(4,3),VERT,pr(T,t3)); refugeSR103P(c,...pt(4,3),S*1.2); pointSR103P(c,...pt(4,3),ROSE,'R',30,18);
        et(m2("l'origine"),`je pars de l'origine`,880,140,44,BLEU,{maxW:480}); et(t4,'→ 4 vers la droite',880,280,44,ORANGE,{maxW:480}); et(t3,'↑ 3 vers le haut',880,420,44,VERT,{maxW:480});
        if(T>=tf) et(tf,`R (4${NBSP};${NBSP}3)`,880,570,56,ROSE,{lueur:1,maxW:480}); }
      else { const o=clig(T,m1("l'origine"),2.4)||ROSE; pointSR103P(c,X0,Y0,o,'',0,0,16);
        et(m1("l'origine"),[`(0${NBSP};${NBSP}0)`,`l'origine`],880,300,56,ROSE,{lueur:1,maxW:480}); et(m1('bas'),'en bas à gauche',880,500,44,BLEU,{maxW:480}); }
    } else { /* l'accroche : le bureau de la cartographe */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720);
      for(const [x,y,r] of [[430,90,-.06],[600,120,.05]]){ c.save(); c.translate(x,y); c.rotate(r); c.fillStyle='#fff3bf'; c.fillRect(0,0,150,110); c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.moveTo(10,90); c.bezierCurveTo(50,20,90,100,140,30); c.stroke(); c.restore(); }
      persoSR103P(c,200,720,.95,{peau:'#c68642',cheveux:'#2b1d0e',coupe:'long',haut:'#2b8a3e',bas:'#343a40',mains:[[130,-250],[190,-240]]});
      c.fillStyle='#a9713a'; c.fillRect(-120,520,1300,40); c.fillStyle='#8a5a2b'; c.fillRect(-120,560,1300,160);
      c.save(); c.translate(760,300); c.rotate(-.04); c.fillStyle='#fff9db'; c.fillRect(-30,-210,300,250); repereSR103P(c,0,0,36,6,4); refugeSR103P(c,144,-108,40); lacSR103P(c,180,-72,36); c.restore();
      et(m0('Maëlys'),'Maëlys',200,50,52,BLEU); et(m0('cartographe'),'cartographe',870,50,46,VERT,{maxW:600}); et(m0('coordonnées'),'des coordonnées',870,640,48,ORANGE,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE(`Quelles sont les coordonnées du lac L${NBSP}?`,[n1('Quelles'),n1('sont'),n1('les'),n1('coordonnées'),n1('du'),n1('lac'),n1('L')])],
      [`(5${NBSP};${NBSP}2)`,`(2${NBSP};${NBSP}5)`,`(5${NBSP};${NBSP}5)`],
      [phraseE('5 vers la droite, puis je monte de 2 :',[p1('cinq'),p1('vers'),p1('la'),p1('droite'),p1('puis'),p1('je'),p1('monte'),p1('deux'),p1('deux'),p1('deux')]),phraseE(`(5${NBSP};${NBSP}2)`,[p1('cinq',2)])]),
    question('05-question','05b-reponse','C',[phraseE(`Le pont P est posé sur l'axe du bas, à 6.`,[n2('Le'),n2('pont'),n2('P'),n2('est'),n2('posé'),n2('sur'),n2("l'axe"),n2('du'),n2('bas'),n2('à'),n2('six')]),phraseE(`Quelles sont ses coordonnées${NBSP}?`,[n2('Quelles'),n2('sont'),n2('ses'),n2('coordonnées')])],
      [`(0${NBSP};${NBSP}6)`,`(6${NBSP};${NBSP}6)`,`(6${NBSP};${NBSP}0)`],
      [phraseE('6 vers la droite, je ne monte pas :',[p2('six'),p2('vers'),p2('la'),p2('droite'),p2('je'),p2('ne'),p2('monte'),p2('pas'),p2('pas')]),phraseE(`(6${NBSP};${NBSP}0)`,[p2('six',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Quelles<br>coordonnées&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"La carte de la cartographe",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
